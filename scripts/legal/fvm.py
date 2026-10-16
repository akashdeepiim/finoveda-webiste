"""FVM — FinoVeda markup. Parses a policy source file into a JSON AST shared by the
HTML/PDF and DOCX renderers.

Block syntax
  ---\n key: "json value" ... \n---      front matter (JSON-encoded values; lists allowed)
  ## Title / ### Title / #### Title       headings (h2 numbered sections, h3, h4 minor)
  @lead text                              lead paragraph
  @pagebreak                              page break
  > **Callout title**                     callout box; following '> ' lines are body
  > body line / > - bullet / > 1. item
  ::: steps  ... :::                      numbered step flow; '#### ' lines start a step
  ::: box ... :::                         framed box (letters / formats); any blocks inside
  | a | b |  + |---|---|                  table (first row = header)
  1. item / - item                        lists (consecutive lines)
  plain line                              paragraph (consecutive lines are joined)

Inline syntax: **bold**, *italic*, [[fill-in field]], `code`, <br> (line break in cells)
"""
import json, re, sys, math

# ---------------------------------------------------------------- inline

def inline(s):
    """Return a list of runs: {text, b, i, field, code, br}."""
    runs = []
    b = i = False
    buf = ''
    pos = 0
    n = len(s)

    def flush():
        nonlocal buf
        if buf:
            runs.append({'text': buf, 'b': b, 'i': i})
            buf = ''

    while pos < n:
        if s.startswith('\\|', pos):
            buf += '|'; pos += 2; continue
        if s.startswith('<br>', pos):
            flush(); runs.append({'br': True}); pos += 4
            # swallow surrounding single spaces
            while pos < n and s[pos] == ' ': pos += 1
            buf = buf.rstrip()
            continue
        if s.startswith('[[', pos):
            end = s.find(']]', pos + 2)
            if end != -1:
                flush()
                runs.append({'text': s[pos + 2:end], 'b': b, 'i': i, 'field': True})
                pos = end + 2
                continue
        if s.startswith('**', pos):
            flush(); b = not b; pos += 2; continue
        if s[pos] == '*':
            # italic only if a closing single * exists later (not part of **)
            rest = s[pos + 1:]
            m = re.search(r'(?<!\*)\*(?!\*)', rest)
            if i or (m and not rest.startswith(' ')):
                flush(); i = not i; pos += 1; continue
        if s[pos] == '`':
            end = s.find('`', pos + 1)
            if end != -1:
                flush(); runs.append({'text': s[pos + 1:end], 'b': b, 'i': i, 'code': True})
                pos = end + 1; continue
        buf += s[pos]; pos += 1
    flush()
    # merge adjacent identical runs
    out = []
    for r in runs:
        if out and not r.get('br') and not out[-1].get('br') and \
           all(out[-1].get(k) == r.get(k) for k in ('b', 'i', 'field', 'code')):
            out[-1]['text'] += r['text']
        else:
            out.append(r)
    return out


def plain(s):
    return ''.join(r.get('text', ' ') for r in inline(s))

# ---------------------------------------------------------------- tables

def split_row(line):
    line = line.strip()
    if line.startswith('|'): line = line[1:]
    if line.endswith('|') and not line.endswith('\\|'): line = line[:-1]
    cells, cur, k = [], '', 0
    while k < len(line):
        if line[k] == '\\' and k + 1 < len(line) and line[k + 1] == '|':
            cur += '\\|'; k += 2; continue
        if line[k] == '|':
            cells.append(cur.strip()); cur = ''; k += 1; continue
        cur += line[k]; k += 1
    cells.append(cur.strip())
    return cells


def col_widths(header, rows):
    """Column fractions: content-weighted, but never narrower than the longest single token."""
    ncol = len(header)
    lens, mins = [], []
    TABLE_PT = 490.0
    for c in range(ncol):
        cells = [plain(header[c])] + [plain(r[c]) if c < len(r) else '' for r in rows]
        vals = [len(x) for x in cells]
        mx = max(vals) if vals else 1
        avg = sum(vals) / max(1, len(vals))
        lens.append(max(4.0, (0.55 * avg + 0.45 * min(mx, 90))))
        # longest unbreakable token (body cells at ~5pt/char, header caps at ~6.2pt/char)
        tok_body = max([len(t) for x in cells[1:] for t in x.split()] or [1])
        tok_head = max([len(t) for t in cells[0].split()] or [1])
        need = max(min(tok_body, 24) * 5.0, min(tok_head, 16) * 6.4) + 18
        mins.append(min(0.45, need / TABLE_PT))
    w = [math.pow(x, 0.85) for x in lens]
    tot = sum(w)
    fr = [x / tot for x in w]
    # enforce minimums, taking the shortfall from columns above their minimum
    for _ in range(8):
        short = [i for i in range(ncol) if fr[i] < mins[i]]
        if not short: break
        deficit = sum(mins[i] - fr[i] for i in short)
        for i in short: fr[i] = mins[i]
        donors = [i for i in range(ncol) if i not in short and fr[i] > mins[i]]
        room = sum(fr[i] - mins[i] for i in donors)
        if room <= 0: break
        for i in donors:
            fr[i] -= deficit * (fr[i] - mins[i]) / room
    tot = sum(fr)
    return [round(x / tot, 4) for x in fr]


# ---------------------------------------------------------------- blocks

def parse_blocks(lines):
    blocks = []
    i = 0
    n = len(lines)
    para = []

    def flush_para():
        nonlocal para
        if para:
            blocks.append({'t': 'p', 'runs': inline(' '.join(x.strip() for x in para))})
            para = []

    while i < n:
        line = lines[i].rstrip('\n')
        s = line.strip()
        if not s:
            flush_para(); i += 1; continue
        if s.startswith('::: '):
            flush_para()
            kind = s[4:].strip()
            j = i + 1
            depth = 1
            inner = []
            while j < n:
                t = lines[j].strip()
                if t.startswith('::: '): depth += 1
                elif t == ':::':
                    depth -= 1
                    if depth == 0: break
                inner.append(lines[j]); j += 1
            if kind == 'steps':
                items = []
                cur = None
                buf = []
                for L in inner:
                    if L.strip().startswith('#### '):
                        if cur is not None:
                            cur['body'] = parse_blocks(buf); items.append(cur)
                        cur = {'title': inline(L.strip()[5:]), 'body': []}
                        buf = []
                    else:
                        buf.append(L)
                if cur is not None:
                    cur['body'] = parse_blocks(buf); items.append(cur)
                elif buf:
                    blocks.extend(parse_blocks(buf))
                blocks.append({'t': 'steps', 'items': items})
            else:
                blocks.append({'t': 'box', 'kind': kind, 'body': parse_blocks(inner)})
            i = j + 1
            continue
        if s == ':::':
            i += 1; continue
        if s.startswith('#### '):
            flush_para(); blocks.append({'t': 'h4', 'runs': inline(s[5:])}); i += 1; continue
        if s.startswith('### '):
            flush_para(); blocks.append({'t': 'h3', 'runs': inline(s[4:])}); i += 1; continue
        if s.startswith('## '):
            flush_para()
            txt = s[3:].strip()
            m = re.match(r'^(\d+(?:\.\d+)*|[A-Z])\s+(.*)$', txt)
            if m:
                blocks.append({'t': 'h2', 'num': m.group(1), 'runs': inline(m.group(2))})
            else:
                blocks.append({'t': 'h2', 'num': '', 'runs': inline(txt)})
            i += 1; continue
        if s.startswith('@lead '):
            flush_para(); blocks.append({'t': 'lead', 'runs': inline(s[6:])}); i += 1; continue
        if s == '@pagebreak':
            flush_para(); blocks.append({'t': 'pagebreak'}); i += 1; continue
        if s.startswith('>'):
            flush_para()
            cl = []
            while i < n and lines[i].strip().startswith('>'):
                cl.append(lines[i].strip()[1:].lstrip() if lines[i].strip() != '>' else '')
                i += 1
            title = None
            if cl and re.fullmatch(r'\*\*[^*].*\*\*', cl[0].strip()) and cl[0].strip().count('**') == 2:
                title = inline(cl[0].strip()[2:-2])
                cl = cl[1:]
            blocks.append({'t': 'callout', 'title': title, 'body': parse_blocks(cl)})
            continue
        if s.startswith('|'):
            flush_para()
            rows = []
            while i < n and lines[i].strip().startswith('|'):
                rows.append(lines[i].strip()); i += 1
            parsed = [split_row(r) for r in rows if not re.fullmatch(r'\|?\s*:?-{2,}.*', r.replace('|', '|').strip()) or not set(r.replace('|', '').replace('-', '').replace(':', '').strip()) == set()]
            # remove separator rows explicitly
            parsed = [split_row(r) for r in rows if set(r.replace('|', '').replace('-', '').replace(':', '').strip()) != set()]
            if not parsed: continue
            header = parsed[0]
            body = parsed[1:]
            w = max(len(header), max((len(r) for r in body), default=0))
            header = header + [''] * (w - len(header))
            body = [r + [''] * (w - len(r)) for r in body]
            blocks.append({'t': 'table', 'widths': col_widths(header, body),
                           'header': [inline(c) for c in header],
                           'rows': [[inline(c) for c in r] for r in body]})
            continue
        m = re.match(r'^(\d+)[.)]\s+(.*)$', s)
        if m:
            flush_para()
            items = []
            while i < n:
                mm = re.match(r'^(\d+)[.)]\s+(.*)$', lines[i].strip())
                if not mm: break
                items.append(inline(mm.group(2))); i += 1
            blocks.append({'t': 'ol', 'items': items}); continue
        if re.match(r'^[-•]\s+', s):
            flush_para()
            items = []
            while i < n and re.match(r'^[-•]\s+', lines[i].strip()):
                items.append(inline(re.sub(r'^[-•]\s+', '', lines[i].strip()))); i += 1
            blocks.append({'t': 'ul', 'items': items}); continue
        para.append(s); i += 1
    flush_para()
    return blocks


def parse(text):
    meta = {}
    lines = text.split('\n')
    if lines and lines[0].strip() == '---':
        j = 1
        while j < len(lines) and lines[j].strip() != '---':
            L = lines[j]
            if ':' in L:
                k, v = L.split(':', 1)
                v = v.strip()
                try:
                    meta[k.strip()] = json.loads(v)
                except Exception:
                    meta[k.strip()] = v.strip('"')
            j += 1
        lines = lines[j + 1:]
    return {'meta': meta, 'blocks': parse_blocks(lines)}


if __name__ == '__main__':
    doc = parse(open(sys.argv[1]).read())
    json.dump(doc, sys.stdout, ensure_ascii=False, indent=1)
