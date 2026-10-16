"""Render FinoVeda's public notices into content/legal/*.json for the website.

Sources (the masters, under H-11) live in content/legal-src/*.md. This script reuses the Policy Library's own
parser (fvm.py) and page generator (build_site.py), so the text is exactly what the library adopts; it only lifts
the pieces the Next.js pages need (title, description, meta line, table of contents, article body) and turns the
generator's relative links into site routes.

Run:  python3 scripts/legal/build_legal.py
"""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
SRC = os.path.join(ROOT, 'content', 'legal-src')
OUT = os.path.join(ROOT, 'content', 'legal')
sys.path.insert(0, HERE)

import build_site as B  # noqa: E402
from fvm import parse  # noqa: E402

B.GRIEVANCE_PAGE = 'contact'          # the Contact page carries the Grievance Officer block
B.CONSENT_LOG_ENDPOINT = '/api/consent-log'

DOCS = [  # slug, source, short name
    ('terms', 'W-01 Terms of Service.md', 'Terms of Service'),
    ('privacy', 'W-02 Privacy Policy.md', 'Privacy Policy'),
    ('cookies', 'W-03 Cookie Policy.md', 'Cookie Policy'),
    ('disclaimer', 'W-04 Disclaimer.md', 'Disclaimer'),
    ('refunds', 'W-05 Refund and Cancellation Policy.md', 'Refund & Cancellation'),
    ('delivery', 'W-06 Delivery of Digital Goods Policy.md', 'Delivery of Digital Goods'),
    ('data-protection', 'D-04 Data Privacy and Protection Policy.md', 'Data Protection Policy'),
]


def routes(html):
    """Generator links are relative to /legal/; make them site routes."""
    html = re.sub(r'<!--.*?-->\s*', '', html, flags=re.S)  # build notes and TODOs never reach the page
    html = re.sub(r'href="(?:\.\./|/)?legal/([a-z-]+)\.html(#[^"]*)?"', lambda m: 'href="/legal/%s%s"' % (m.group(1), m.group(2) or ''), html)
    html = re.sub(r'href="([a-z-]+)\.html(#[^"]*)?"', lambda m: 'href="/legal/%s%s"' % (m.group(1), m.group(2) or '') if m.group(1) != 'index' else 'href="/legal%s"' % (m.group(2) or ''), html)
    html = html.replace('href="../contact#', 'href="/contact#').replace('href="contact#', 'href="/contact#')
    html = html.replace('href="../"', 'href="/"')
    return html


def between(s, a, b):
    i = s.index(a) + len(a)
    return s[i:s.index(b, i)]


def lift(page):
    title = between(page, '<h1 id="top">', '</h1>')
    desc = between(page, '<meta name="description" content="', '"')
    meta = between(page, '<p class="doc-meta">', '</p>')
    toc = between(page, '<ol class="toc-list" id="toc-list">', '</ol>')
    actions = between(page, '<div class="page-actions">', '</div>')
    art = page[page.index('<article class="prose" aria-labelledby="top">') + len('<article class="prose" aria-labelledby="top">'):page.index('</article>')]
    art = re.sub(r'<p class="print-only[^"]*">.*?</p>', '', art, flags=re.S)
    art = re.sub(r'<p class="back-top">.*?</p>', '', art, flags=re.S)
    return {k: routes(v.strip()) for k, v in dict(title=title, description=desc, meta=meta, toc=toc, actions=actions, html=art).items()}


CODE = r'(?:Matrix\s+)?[A-Z]{1,3}-\d{1,2}(?:\.\d+)?'
CODES = re.compile(r'\s*\((?:see\s+)?' + CODE + r'(?:\s*[,;]\s*' + CODE + r')*\)')
ARROW = re.compile(r'\s*→\s*' + CODE + r'(?:\s*,\s*' + CODE + r')*\s*$')


def strip_codes_runs(runs):
    out = []
    for r in runs:
        if 'text' in r:
            r = dict(r, text=ARROW.sub('', CODES.sub('', r['text'])))
        out.append(r)
    return out


def strip_codes(block):
    t = block.get('t')
    if 'runs' in block:
        block = dict(block, runs=strip_codes_runs(block['runs']))
    if t in ('ol', 'ul') and 'items' in block:
        block = dict(block, items=[strip_codes_runs(i) if isinstance(i, list) else i for i in block['items']])
    if t == 'table':
        block = dict(block, rows=[[strip_codes_runs(c) for c in row] for row in block['rows']])
    if t == 'callout':
        block = dict(block, body=[strip_codes(b) for b in block['body']])
    return block


def drop_columns(block, names):
    heads = [B.plain(h).strip() for h in block['header']]
    keep = [i for i, h in enumerate(heads) if h not in names]
    w = [block['widths'][i] for i in keep]
    tot = sum(w) or 1
    return dict(block, header=[block['header'][i] for i in keep], rows=[[row[i] for i in keep] for row in block['rows']],
                widths=[x / tot for x in w])


def charter():
    """Sections 2 to 4 (publishable under the charter) and, at the Managing Director's request, 6 and 7, without internal columns."""
    doc = parse(open(os.path.join(SRC, 'S-01 Corporate Charter.md'), encoding='utf-8').read())
    sections, cur = {}, None
    for b in doc['blocks']:
        if b.get('t') == 'h2':
            cur = b.get('num')
            sections[cur] = [b]
        elif cur:
            sections[cur].append(b)
    pick = []
    for num in ('2', '3', '4', '6', '7'):
        for b in sections[num]:
            if b.get('t') == 'lead' and num in ('4', '6', '7'):
                continue  # these leads describe internal mechanics (owners, budget codes)
            if b.get('t') == 'table':
                b = drop_columns(b, {'Governed by', 'Owner', 'Owner (Matrix position)', 'Review'})
            pick.append(strip_codes(b))
    ctx = B.Ctx('legal', 'charter')
    toc = []
    body = B.blocks(pick, ctx, toc)
    toc_items = ''.join('<li><a href="#%s">%s <span class="toc-text">%s</span></a></li>'
                        % (i, '<span class="toc-num">%s</span>' % B.esc(n) if n else '', B.esc(t)) for i, n, t in toc)
    m = doc['meta']
    body = re.sub(r'<span class="num">[^<]*</span>\s*', '', body)
    body = re.sub(r'(<h3[^>]*>)\d+\.\d+\s+', r'\1', body)
    toc_items = re.sub(r'<span class="toc-num">[^<]*</span>\s*', '', toc_items)
    return {'title': 'Vision, mission, values, goals and objectives', 'source_title': m['title'],
            'description': 'Why FinoVeda exists, where it is going, how it behaves, and what it has set out to achieve: purpose, Vision 2036, mission, values, three-year goals and FY2026-27 objectives.',
            'meta': 'From the Corporate Charter (S-01), version %s · effective %s' % (m.get('version', ''), m.get('effective', '')),
            'toc': routes(toc_items), 'html': routes(body)}


def main():
    os.makedirs(OUT, exist_ok=True)
    names = {slug: short for slug, _, short in DOCS}
    hub, tocs = [], {}
    for slug, fname, short in DOCS:
        text = open(os.path.join(SRC, fname), encoding='utf-8').read()
        doc = parse(text)
        page, toc = B.doc_page(slug, doc, names)
        tocs[slug] = toc
        data = lift(page)
        m = doc['meta']
        data.update(slug=slug, ref=m.get('ref', ''), short=short, subtitle=m.get('subtitle', ''), version=m.get('version', ''),
                    effective=m.get('effective', ''), updated=(m.get('history') or [[None, m.get('effective')]])[-1][1])
        json.dump(data, open(os.path.join(OUT, slug + '.json'), 'w', encoding='utf-8'), ensure_ascii=False)
        hub.append({k: data[k] for k in ('slug', 'ref', 'title', 'short', 'subtitle', 'version', 'effective')})
        print('  %-16s <- %s (%d sections)' % (slug, fname, len(toc) - 1))
    json.dump(hub, open(os.path.join(OUT, 'index.json'), 'w', encoding='utf-8'), ensure_ascii=False)
    g = B.grievance_section(B.Ctx(''), tocs)
    g = re.sub(r'<!--.*?-->\s*', '', g, flags=re.S)
    g = g[g.index('<section'):g.index('</section>') + len('</section>')]
    json.dump({'html': routes(g.replace('href="legal/', 'href="/legal/'))}, open(os.path.join(OUT, 'grievance.json'), 'w', encoding='utf-8'), ensure_ascii=False)
    json.dump(charter(), open(os.path.join(OUT, 'charter.json'), 'w', encoding='utf-8'), ensure_ascii=False)
    # guard rails, as in the library's own build: the officer's name only in the grievance block
    name = B.GRIEVANCE_OFFICER['name']
    for f in os.listdir(OUT):
        if f != 'grievance.json' and name in open(os.path.join(OUT, f), encoding='utf-8').read():
            sys.exit('Stopped: a person\'s name appears in %s' % f)
    print('  grievance block, charter page and index written to content/legal/')


if __name__ == '__main__':
    main()
