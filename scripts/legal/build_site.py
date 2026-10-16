#!/usr/bin/env python3
"""Build the FinoVeda legal pages (www.finoveda.com/legal/*) from the W-series FVM sources.

Usage
  python3 build_site.py                  rebuild every page and refresh the copied assets
  python3 build_site.py --src DIR        read W-01 ... W-06 from another folder
  python3 build_site.py --package        also write finoveda-legal-upload.zip (only the files to upload)

Reads   ../../src_final/W-0*.md          (FVM markup with JSON front matter)
Uses    ../../build/fvm.py               (the shared FVM parser)
Copies  ../cookie-consent/               (cookie banner) and the brand kit icons into assets/
Writes  legal/*.html, contact-grievance.html

assets/legal.css and assets/legal.js are maintained by hand and are not touched.
Not for upload: this script, README.md, tests/, screenshots/, *.zip.
"""
import argparse
import datetime
import hashlib
import html
import json
import os
import posixpath
import re
import shutil
import sys
import zipfile

HERE = os.path.dirname(os.path.abspath(__file__))
WORK = os.path.abspath(os.path.join(HERE, '..', '..'))
DEFAULT_SRC = os.path.join(WORK, 'src_final')
FVM_DIR = os.path.join(WORK, 'build')
COOKIE_COMPONENT = os.path.join(WORK, 'web', 'cookie-consent')
BRAND_KIT = os.path.join(WORK, 'brandkit', 'FinoVeda-Brand-Kit')

# ------------------------------------------------------------------ settings to review before go-live

SITE = 'https://www.finoveda.com'
COMPANY = 'FINOVEDA PRIVATE LIMITED'
CIN = 'U70200DL2026PTC471184'
GSTIN = None            # TODO: set to the GSTIN string once allotted; it is then added to the footer line
ADDRESS = '105, Laxman Palace, 19 Veer Savarkar Block, Shakarpur, Delhi – 110 092'
EMAIL = 'governance@finoveda.com'
FOOTER_STATEMENT = ('FinoVeda is not a firm of Chartered Accountants. Attest and certification work '
                    'is carried out by independent licensed professionals.')

# Site-root paths. While there is no Contact page, the Grievance Officer link goes to the preview page.
# When the Contact page exists with the drop-in section, set GRIEVANCE_PAGE = 'contact' and rebuild.
PREVIEW_FILE = 'contact-grievance.html'   # standalone preview of the drop-in section (always written)
GRIEVANCE_PAGE = PREVIEW_FILE              # link target of "Grievance Officer" in every footer
GRIEVANCE_ANCHOR = 'grievance-officer'

# Cookie banner (see ../cookie-consent/README.md). The consent log endpoint must be on the India-hosted backend.
POLICY_VERSION = '1.0'
CONSENT_LOG_ENDPOINT = None   # TODO: '/api/consent-log' once the backend endpoint exists (W-03 section 5)

# The only place a person's name is published (SPDI Rules, 2011 r.5(9); Consumer Protection (E-Commerce) Rules, 2020).
GRIEVANCE_OFFICER = {
    'name': 'Mr. Aaradhya Singhal',
    'designation': 'Governance Contact & Grievance Officer, FINOVEDA PRIVATE LIMITED',
    'email': EMAIL,
    'address': ADDRESS,
    'telephone': None,          # TODO: office number; while None the row is left out and a TODO comment is written
}

PAGES = [  # slug, source file, short name used in the footer
    ('terms', 'W-01 Terms of Service.md', 'Terms of Service'),
    ('privacy', 'W-02 Privacy Policy.md', 'Privacy Policy'),
    ('cookies', 'W-03 Cookie Policy.md', 'Cookie Policy'),
    ('disclaimer', 'W-04 Disclaimer.md', 'Disclaimer'),
    ('refunds', 'W-05 Refund and Cancellation Policy.md', 'Refund & Cancellation'),
    ('delivery', 'W-06 Delivery of Digital Goods Policy.md', 'Delivery of Digital Goods'),
]
FOOTER_ORDER = ['privacy', 'terms', 'cookies', 'disclaimer', 'refunds', 'delivery']

ASSET_COPIES = [  # (source, destination in assets/)
    (os.path.join(COOKIE_COMPONENT, 'cookie-consent.css'), 'cookie-consent.css'),
    (os.path.join(COOKIE_COMPONENT, 'cookie-consent.js'), 'cookie-consent.js'),
    (os.path.join(COOKIE_COMPONENT, 'demo-assets', 'finoveda-logo.svg'), 'finoveda-logo.svg'),
    (os.path.join(COOKIE_COMPONENT, 'demo-assets', 'finoveda-logo-reversed.svg'), 'finoveda-logo-reversed.svg'),
    (os.path.join(BRAND_KIT, '03_App-and-Web-Icons', 'favicon.svg'), 'favicon.svg'),
    (os.path.join(BRAND_KIT, '03_App-and-Web-Icons', 'favicon.ico'), 'favicon.ico'),
    (os.path.join(BRAND_KIT, '03_App-and-Web-Icons', 'apple-touch-icon-180.png'), 'apple-touch-icon.png'),
    (os.path.join(BRAND_KIT, '03_App-and-Web-Icons', 'PWA-Icon-512.png'), 'finoveda-icon-512.png'),
    (os.path.join(BRAND_KIT, '04_Social-Media', 'Website-Share-Image-1200x630.png'), 'finoveda-share.png'),
]
UPLOAD = ['legal', 'assets', PREVIEW_FILE]

# ------------------------------------------------------------------ helpers


def esc(s):
    return html.escape(s, quote=False)


def attr(s):
    return html.escape(s, quote=True)


def iso(day):
    return datetime.datetime.strptime(day, '%d %B %Y').date().isoformat()


def plain(runs):
    return ''.join(r.get('text', ' ') for r in runs).strip()


def slugify(s, maxwords=7):
    s = s.lower().replace('&', ' and ')
    s = re.sub(r"[’']", '', s)
    return '-'.join(re.findall(r'[a-z0-9]+', s)[:maxwords])


def rel(target, here):
    """Relative URL from a page in folder `here` ('' or 'legal') to a site-root path ('' = home)."""
    if target in ('', '/'):
        return '../' if here else './'
    path, _, frag = target.partition('#')
    out = posixpath.relpath(path, here or '.')
    return out + ('#' + frag if frag else '')


ICONS = {
    'print': '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 9V3.5h10V9M7 17.5H5a2 2 0 0 1-2-2V11a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4.5a2 2 0 0 1-2 2h-2M7 14h10v6.5H7z" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"/></svg>',
    'sliders': '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 7h9m4 0h3M4 17h3m4 0h9" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/><circle cx="15" cy="7" r="2.25" fill="none" stroke="currentColor" stroke-width="1.75"/><circle cx="9" cy="17" r="2.25" fill="none" stroke="currentColor" stroke-width="1.75"/></svg>',
    'chev': '<svg class="toc-chev" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    'up': '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="M12 19V5M6 11l6-6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
}

# ------------------------------------------------------------------ inline rendering

TITLES = {'W-01': 'Terms of Service', 'W-02': 'Privacy Policy', 'W-03': 'Cookie Policy', 'W-04': 'Disclaimer',
          'W-05': 'Refund and Cancellation Policy', 'W-06': 'Delivery of Digital Goods Policy'}
CODE_SLUG = {'W-0%d' % (i + 1): p[0] for i, p in enumerate(PAGES)}
_TITLE_ALT = '|'.join(re.escape(t) for t in sorted(TITLES.values(), key=len, reverse=True))
TOKEN = re.compile(
    r'(?P<email>\b[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+)'
    r'|(?P<doc>(?:(?P<title>' + _TITLE_ALT + r')\s+)?\((?P<code>W-0[1-6])\))'
    r'|(?P<contact>\bContact page\b)')


class Ctx:
    """Rendering state for one page."""

    def __init__(self, here, slug=None):
        self.here = here            # folder of the page: 'legal' or ''
        self.slug = slug            # current notice, so it does not link to itself
        self.ids = set()
        self.level = 1
        self.h3_in_section = False
        self.last_label = ''

    def href(self, target):
        return rel(target, self.here)

    def uid(self, base):
        base = base or 'section'
        out, k = base, 2
        while out in self.ids:
            out, k = '%s-%d' % (base, k), k + 1
        self.ids.add(out)
        return out


def tidy(s):
    """Escape, and keep the PIN code together ("110 092") so it never splits across lines."""
    return esc(s).replace('110 092', '110&nbsp;092')


def linkify(text, ctx):
    """Escape text; link email addresses, references to the other notices and 'Contact page'."""
    out, pos = [], 0
    for m in TOKEN.finditer(text):
        out.append(tidy(text[pos:m.start()]))
        pos = m.end()
        if m.group('email'):
            e = m.group('email')
            out.append('<a href="mailto:%s">%s</a>' % (attr(e), esc(e)))
        elif m.group('doc'):
            code = m.group('code')
            slug = CODE_SLUG[code]
            ref = '<span class="nw">(%s)</span>' % code   # keep "(W-02)" on one line
            if slug == ctx.slug:
                out.append((esc(m.group('title')) + ' ' if m.group('title') else '') + ref)
            elif m.group('title'):
                out.append('<a href="%s">%s %s</a>' % (ctx.href('legal/%s.html' % slug), esc(m.group('title')), ref))
            else:
                out.append('<span class="nw">(<a href="%s">%s</a>)</span>' % (ctx.href('legal/%s.html' % slug), code))
        else:
            out.append('<a href="%s">%s</a>' % (ctx.href(GRIEVANCE_PAGE + '#' + GRIEVANCE_ANCHOR), esc(m.group(0))))
    out.append(tidy(text[pos:]))
    return ''.join(out)


def runs_html(runs, ctx, link=True):
    out = []
    for r in runs:
        if r.get('br'):
            out.append('<br>')
            continue
        t = r['text']
        h = '<code>%s</code>' % esc(t) if r.get('code') else (linkify(t, ctx) if link else esc(t))
        if r.get('field'):
            h = '<span class="fld">%s</span>' % h
        if r.get('i'):
            h = '<em>%s</em>' % h
        if r.get('b'):
            h = '<strong>%s</strong>' % h
        out.append(h)
    return ''.join(out)

# ------------------------------------------------------------------ block rendering


def heading(b, ctx):
    """Return (html, toc entry or None). Levels never skip: a source h4 with no h3 above it in the section is an h3."""
    src = int(b['t'][1])
    text = plain(b['runs'])
    num = b.get('num', '') if src == 2 else ''
    if src == 2:
        level, ctx.h3_in_section = 2, False
        hid = ctx.uid(('s%s-' % num if num else '') + slugify(text))
    elif src == 3:
        level, ctx.h3_in_section = 3, True
        hid = ctx.uid('s' + slugify(text) if re.match(r'\d', text) else slugify(text))
    else:
        level = 4 if ctx.h3_in_section else 3
        hid = ctx.uid(slugify(text))
    ctx.level = level
    label = ('%s ' % num if num else '') + text
    ctx.last_label = label
    inner = ('<span class="num">%s</span> ' % esc(num) if num else '') + runs_html(b['runs'], ctx, link=False)
    cls = ' class="h-minor"' if src == 4 else ''
    anchor = ('<a class="anchor" href="#%s"><span aria-hidden="true">#</span>'
              '<span class="sr-only">Link to section: %s</span></a>' % (hid, esc(label)))
    out = '<div class="hx hx-%d"><h%d id="%s"%s>%s</h%d>%s</div>' % (src, level, hid, cls, inner, level, anchor)
    return out, ((hid, num, text) if src == 2 else None)


def width_class(w):
    n = int(round(w * 20)) * 5
    return 'w%d' % min(90, max(5, n))


def table(b, ctx):
    ncol = len(b['header'])
    cols = ''.join('<col class="%s">' % width_class(w) for w in b['widths'])
    head = ''.join('<th scope="col">%s</th>' % runs_html(c, ctx) for c in b['header'])
    rows = []
    for r in b['rows']:
        cells = ['<th scope="row">%s</th>' % runs_html(r[0], ctx)] + ['<td>%s</td>' % runs_html(c, ctx) for c in r[1:]]
        rows.append('<tr>%s</tr>' % ''.join(cells))
    label = 'Table: ' + ctx.last_label if ctx.last_label else 'Table'
    return ('<div class="table-wrap" data-label="%s"><table class="cols-%d"><colgroup>%s</colgroup>'
            '<thead><tr>%s</tr></thead><tbody>%s</tbody></table></div>'
            % (attr(label), ncol, cols, head, '\n'.join(rows)))


def blocks(bl, ctx, toc=None):
    """Render blocks. At top level (toc given) every h2 opens a <section>."""
    out, open_section = [], False
    for b in bl:
        t = b['t']
        if t in ('h2', 'h3', 'h4'):
            h, entry = heading(b, ctx)
            if t == 'h2' and toc is not None:
                if open_section:
                    out.append('</section>')
                out.append('<section class="doc-section" aria-labelledby="%s">' % entry[0])
                open_section = True
                toc.append(entry)
            out.append(h)
        elif t == 'lead':
            out.append('<p class="lead">%s</p>' % runs_html(b['runs'], ctx))
        elif t == 'p':
            out.append('<p>%s</p>' % runs_html(b['runs'], ctx))
        elif t in ('ul', 'ol'):
            out.append('<%s>%s</%s>' % (t, ''.join('<li>%s</li>' % runs_html(i, ctx) for i in b['items']), t))
        elif t == 'callout':
            title = '<p class="callout-title">%s</p>' % runs_html(b['title'], ctx) if b.get('title') else ''
            out.append('<div class="callout" role="note">%s%s</div>' % (title, blocks(b['body'], ctx)))
        elif t == 'box':
            out.append('<div class="box">%s</div>' % blocks(b['body'], ctx))
        elif t == 'steps':
            items = ''.join('<li><p class="step-title">%s</p>%s</li>' % (runs_html(it['title'], ctx), blocks(it['body'], ctx))
                            for it in b['items'])
            out.append('<ol class="steps">%s</ol>' % items)
        elif t == 'table':
            out.append(table(b, ctx))
        elif t == 'pagebreak':
            continue
        else:
            raise ValueError('Unknown block type: %s' % t)
    if open_section:
        out.append('</section>')
    return '\n'.join(out)

# ------------------------------------------------------------------ page chrome


def org_jsonld():
    return {
        '@type': 'Organization',
        '@id': SITE + '/#organization',
        'name': 'FinoVeda',
        'legalName': COMPANY,
        'url': SITE + '/',
        'logo': SITE + '/assets/finoveda-icon-512.png',
        'email': EMAIL,
        'slogan': 'Finance, By The Book.',
        'identifier': {'@type': 'PropertyValue', 'propertyID': 'CIN', 'value': CIN},
        'address': {'@type': 'PostalAddress', 'streetAddress': '105, Laxman Palace, 19 Veer Savarkar Block, Shakarpur',
                    'addressLocality': 'Delhi', 'addressRegion': 'Delhi', 'postalCode': '110092', 'addressCountry': 'IN'},
    }


def page_jsonld(*, url, name, description, crumbs, page_type='WebPage', published=None, modified=None, version=None, extra=None):
    page = {
        '@type': page_type,
        '@id': url + '#webpage',
        'url': url,
        'name': name,
        'description': description,
        'inLanguage': 'en-IN',
        'isPartOf': {'@type': 'WebSite', '@id': SITE + '/#website', 'url': SITE + '/', 'name': 'FinoVeda',
                     'publisher': {'@id': SITE + '/#organization'}},
        'publisher': {'@id': SITE + '/#organization'},
        'breadcrumb': {'@type': 'BreadcrumbList', 'itemListElement': [
            {'@type': 'ListItem', 'position': i + 1, 'name': n, 'item': u} for i, (n, u) in enumerate(crumbs)]},
    }
    if published:
        page['datePublished'] = published
    if modified:
        page['dateModified'] = modified
    if version:
        page['version'] = version
    org = org_jsonld()
    if extra:
        org.update(extra)
    data = {'@context': 'https://schema.org', '@graph': [page, org]}
    return json.dumps(data, ensure_ascii=False, indent=1).replace('</', '<\\/')


def head(ctx, *, title, description, canonical, jsonld, robots='index, follow'):
    js_null = lambda v: 'null' if v is None else json.dumps(v)
    canon = '<link rel="canonical" href="%s">\n' % attr(canonical) if canonical else ''
    og_url = '<meta property="og:url" content="%s">\n' % attr(canonical) if canonical else ''
    return f'''<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)}</title>
<meta name="description" content="{attr(description)}">
<meta name="robots" content="{robots}">
{canon}<meta name="theme-color" content="#12284A">
<meta property="og:type" content="website">
<meta property="og:site_name" content="FinoVeda">
<meta property="og:locale" content="en_IN">
<meta property="og:title" content="{attr(title)}">
<meta property="og:description" content="{attr(description)}">
{og_url}<meta property="og:image" content="{SITE}/assets/finoveda-share.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{ctx.href('assets/favicon.ico')}" sizes="any">
<link rel="icon" href="{ctx.href('assets/favicon.svg')}" type="image/svg+xml">
<link rel="apple-touch-icon" href="{ctx.href('assets/apple-touch-icon.png')}">
<link rel="stylesheet" href="{ctx.href('assets/legal.css')}">
<link rel="stylesheet" href="{ctx.href('assets/cookie-consent.css')}">
<script src="{ctx.href('assets/legal.js')}"></script>
<script>
  window.FVConsentConfig = {{
    policyVersion: {json.dumps(POLICY_VERSION)},
    cookiePolicyUrl: {json.dumps(ctx.href('legal/cookies.html'))},
    logEndpoint: {js_null(CONSENT_LOG_ENDPOINT)},
    cookieDomain: /(^|\\.)finoveda\\.com$/.test(location.hostname) ? '.finoveda.com' : '',
    nonEssentialCookies: [
      {{ name: 'fv_prefs', category: 'functional' }},
      {{ name: 'fv_analytics', category: 'analytics' }}
    ],
    reloadOnWithdraw: true
  }};
</script>
<script src="{ctx.href('assets/cookie-consent.js')}" defer></script>
<script type="application/ld+json">
{jsonld}
</script>
</head>
'''


def site_header(ctx, current, exact=False):
    def item(label, target, key):
        # "page" only on the page itself; "true" marks the section a page belongs to
        cur = (' aria-current="%s"' % ('page' if exact else 'true')) if key == current else ''
        return '<li><a href="%s"%s>%s</a></li>' % (ctx.href(target), cur, label)
    return f'''<body>
<header class="site-header">
  <a class="skip" href="#main">Skip to content</a>
  <div class="wrap header-inner">
    <a class="brand" href="{ctx.href('')}"><img src="{ctx.href('assets/finoveda-logo.svg')}" alt="FinoVeda home" width="171" height="36"></a>
    <nav class="site-nav" aria-label="Site">
      <ul>
        {item('Home', '', 'home')}
        {item('Legal', 'legal/index.html', 'legal')}
      </ul>
    </nav>
  </div>
</header>
'''


def site_footer(ctx, names, current=None):
    links = []
    for slug in FOOTER_ORDER:
        cur = ' aria-current="page"' if slug == current else ''
        links.append('<li><a href="%s"%s>%s</a></li>' % (ctx.href('legal/%s.html' % slug), cur, esc(names[slug])))
    cur = ' aria-current="page"' if current == 'grievance' else ''
    links.append('<li><a href="%s"%s>Grievance Officer</a></li>' % (ctx.href(GRIEVANCE_PAGE + '#' + GRIEVANCE_ANCHOR), cur))
    links.append('<li><button type="button" class="linklike footer-cookie" data-fv-cookie-settings>%sCookie settings</button></li>'
                 % ICONS['sliders'])
    parts = [esc(COMPANY), 'CIN ' + CIN]
    if GSTIN:
        parts.append('GSTIN ' + esc(GSTIN))
    parts += [tidy(ADDRESS), '<a href="mailto:%s">%s</a>' % (EMAIL, EMAIL)]
    company = ' · '.join(parts)
    links_html = '\n        '.join(links)
    return f'''<footer class="site-footer">
  <div class="wrap">
    <a class="footer-brand" href="{ctx.href('')}"><img src="{ctx.href('assets/finoveda-logo-reversed.svg')}" alt="FinoVeda home" width="152" height="32"></a>
    <nav class="footer-nav" aria-labelledby="footer-legal-heading">
      <p class="footer-heading" id="footer-legal-heading">Legal</p>
      <ul class="footer-links">
        {links_html}
      </ul>
    </nav>
    <p class="statement">{esc(FOOTER_STATEMENT)}</p>
    <p class="company">{company}</p>
  </div>
</footer>
</body>
</html>
'''


def crumbs_html(ctx, items):
    lis = []
    for label, target in items:
        if target is None:
            lis.append('<li aria-current="page">%s</li>' % esc(label))
        else:
            lis.append('<li><a href="%s">%s</a></li>' % (ctx.href(target), esc(label)))
    return '<nav class="crumbs" aria-label="Breadcrumb"><ol>%s</ol></nav>' % ''.join(lis)


def meta_line(version, effective, updated):
    sep = '<span aria-hidden="true"> · </span>'
    return ('<p class="doc-meta"><span class="nw">Version %s</span>%s<span class="nw">Effective <time datetime="%s">%s</time></span>'
            '%s<span class="nw">Last updated <time datetime="%s">%s</time></span></p>'
            % (esc(version), sep, iso(effective), esc(effective), sep, iso(updated), esc(updated)))

# ------------------------------------------------------------------ pages


def doc_page(slug, doc, names):
    meta = doc['meta']
    title = meta['title']
    url = '%s/legal/%s' % (SITE, slug)
    ctx = Ctx('legal', slug)
    toc = []
    body = blocks(doc['blocks'], ctx, toc)
    hist = meta.get('history') or []
    effective = meta['effective']
    updated = hist[-1][1] if hist else effective
    version = meta.get('version', '1.0')

    # version history, at the end
    hid = ctx.uid('version-history')
    toc.append((hid, '', 'Version history'))
    rows = ''.join('<tr><th scope="row">%s</th><td>%s</td><td>%s</td></tr>' % (esc(h[0]), esc(h[1]), esc(h[2])) for h in hist)
    history = (f'<section class="doc-history" aria-labelledby="{hid}">'
               f'<div class="hx hx-2"><h2 id="{hid}">Version history</h2><a class="anchor" href="#{hid}"><span aria-hidden="true">#</span>'
               f'<span class="sr-only">Link to section: Version history</span></a></div>'
               f'<div class="table-wrap" data-label="Table: Version history"><table class="cols-3"><colgroup><col class="w15"><col class="w25"><col class="w60"></colgroup>'
               f'<thead><tr><th scope="col">Version</th><th scope="col">Date</th><th scope="col">Change</th></tr></thead>'
               f'<tbody>{rows}</tbody></table></div></section>')

    toc_items = ''.join('<li><a href="#%s">%s <span class="toc-text">%s</span></a></li>'
                        % (i, '<span class="toc-num">%s</span>' % esc(n) if n else '<span class="toc-num" aria-hidden="true"></span>', esc(t))
                        for i, n, t in toc)
    toc_html = f'''<nav class="toc" aria-label="On this page">
      <p class="toc-label" aria-hidden="true">On this page</p>
      <button type="button" class="toc-toggle" aria-expanded="false" aria-controls="toc-list"><span>On this page <span class="toc-count">· {len(toc)} sections</span></span>{ICONS['chev']}</button>
      <ol class="toc-list" id="toc-list">{toc_items}</ol>
    </nav>'''

    actions = []
    if slug == 'cookies':
        actions.append('<button type="button" class="btn" data-fv-cookie-settings>%sChange my cookie settings</button>' % ICONS['sliders'])
    actions.append('<button type="button" class="btn-quiet" data-print>%sPrint this page</button>' % ICONS['print'])

    description = meta.get('subtitle', '')
    jsonld = page_jsonld(url=url, name=title, description=description,
                         crumbs=[('Home', SITE + '/'), ('Legal', SITE + '/legal/'), (title, url)],
                         published=iso(effective), modified=iso(updated), version=version)
    out = head(ctx, title='%s — FinoVeda' % title, description=description, canonical=url, jsonld=jsonld)
    out += site_header(ctx, 'legal')
    out += f'''<main id="main" tabindex="-1">
  <div class="wrap">
    <div class="page-head">
      {crumbs_html(ctx, [('Home', ''), ('Legal', 'legal/index.html'), (title, None)])}
      <p class="print-only print-brand">{esc(COMPANY)}</p>
      <h1 id="top">{esc(title)}</h1>
      {meta_line(version, effective, updated)}
      <p class="print-only print-url">Published at {url} — check this address for the current version.</p>
      <div class="page-actions">{''.join(actions)}</div>
    </div>
    <div class="doc-layout">
    {toc_html}
    <article class="prose" aria-labelledby="top">
{body}
{history}
<p class="back-top"><a href="#top">Back to top {ICONS['up']}</a></p>
<p class="print-only print-foot">{esc(COMPANY)} · CIN {CIN} · {esc(ADDRESS)} · {EMAIL} · {url}</p>
    </article>
    </div>
  </div>
</main>
'''
    out += site_footer(ctx, names, slug)
    return out, toc


def hub_page(docs, names):
    ctx = Ctx('legal')
    url = SITE + '/legal/'
    effective = docs[0][1]['meta']['effective']
    cards = []
    for i, (slug, doc) in enumerate(docs):
        m = doc['meta']
        cards.append(f'''      <li class="notice">
        <p class="notice-ref">{esc(m.get('ref', ''))}</p>
        <h2><a href="{ctx.href('legal/%s.html' % slug)}">{esc(m['title'])}</a></h2>
        <p class="notice-desc">{esc(m.get('subtitle', ''))}</p>
        <p class="notice-meta">Version {esc(m.get('version', ''))} · Effective {esc(m['effective'])}</p>
      </li>''')
    description = ('The terms and policies for www.finoveda.com, the FinoVeda client portal and the FinoVeda store: '
                   'terms of service, privacy, cookies, disclaimer, refunds and delivery of digital goods.')
    jsonld = page_jsonld(url=url, name='Legal', description=description,
                         crumbs=[('Home', SITE + '/'), ('Legal', url)], page_type='CollectionPage')
    out = head(ctx, title='Legal — FinoVeda', description=description, canonical=url, jsonld=jsonld)
    out += site_header(ctx, 'legal', exact=True)
    grievance = ctx.href(GRIEVANCE_PAGE + '#' + GRIEVANCE_ANCHOR)
    out += f'''<main id="main" tabindex="-1">
  <div class="wrap">
    <div class="page-head">
      {crumbs_html(ctx, [('Home', ''), ('Legal', None)])}
      <h1 id="top">Legal</h1>
      <p class="page-lede">The terms and policies that apply when you visit www.finoveda.com, use the client portal at app.finoveda.com or buy from the FinoVeda store. All six take effect on <span class="nw">{esc(effective)}</span>.</p>
    </div>
    <div class="hub">
    <ul class="notice-grid">
{chr(10).join(cards)}
    </ul>
    <div class="hub-more">
      <section class="hub-panel" aria-labelledby="hub-grievance">
        <h2 id="hub-grievance">Grievance Officer</h2>
        <p>For complaints, legal notices and privacy requests, write to <a href="mailto:{EMAIL}">{EMAIL}</a>. Complaints are acknowledged within 48 hours and resolved within one month.</p>
        <p><a href="{grievance}">Grievance Officer details</a></p>
      </section>
      <section class="hub-panel" aria-labelledby="hub-cookies">
        <h2 id="hub-cookies">Your cookie choices</h2>
        <p>Change or withdraw your choice at any time. Only strictly necessary cookies are used unless you opt in.</p>
        <p><button type="button" class="btn" data-fv-cookie-settings>{ICONS['sliders']}Cookie settings</button></p>
      </section>
    </div>
    </div>
  </div>
</main>
'''
    out += site_footer(ctx, names)
    return out


def grievance_section(ctx, tocs):
    g = GRIEVANCE_OFFICER

    def sec(slug, num):
        for hid, n, _ in tocs.get(slug, []):
            if n == num:
                return ctx.href('legal/%s.html#%s' % (slug, hid))
        return ctx.href('legal/%s.html' % slug)
    if g.get('telephone'):
        tel = re.sub(r'[^\d+]', '', g['telephone'])
        phone = ('    <div class="fv-grievance-row"><dt>Telephone</dt><dd><a href="tel:%s">%s</a></dd></div>\n'
                 % (attr(tel), esc(g['telephone'])))
    else:
        phone = ('    <!-- TODO before go-live: add the office telephone number and remove this comment.\n'
                 '         Telephone: [office number to be added]\n'
                 '         Set GRIEVANCE_OFFICER["telephone"] in build_site.py and rebuild; the row then appears here.\n'
                 '         Do not publish a placeholder: the row stays hidden from visitors until the number is set. -->\n')
    return f'''<!-- ================= BEGIN DROP-IN: Grievance Officer section (Contact page) =================
     Paste this <section> into the Contact page. Its styles are the "Grievance Officer block" in assets/legal.css.
     Keep id="{GRIEVANCE_ANCHOR}": the footer of every page links to it.
     This is the only place on the site where a person's name is published
     (SPDI Rules, 2011 rule 5(9); Consumer Protection (E-Commerce) Rules, 2020). -->
<section class="fv-grievance" id="{GRIEVANCE_ANCHOR}" aria-labelledby="{GRIEVANCE_ANCHOR}-title">
  <h2 id="{GRIEVANCE_ANCHOR}-title">Grievance Officer</h2>
  <p class="fv-grievance-intro">If you have a complaint about our website, client portal or store, or a question or request about your personal data, please write to our Grievance Officer. The Grievance Officer is also the person who answers questions about how we process personal data.</p>
  <dl class="fv-grievance-list">
    <div class="fv-grievance-row"><dt>Name</dt><dd class="fv-grievance-name">{esc(g['name'])}</dd></div>
    <div class="fv-grievance-row"><dt>Designation</dt><dd>{esc(g['designation'])}</dd></div>
    <div class="fv-grievance-row"><dt>Email</dt><dd><a href="mailto:{attr(g['email'])}">{esc(g['email'])}</a></dd></div>
{phone}    <div class="fv-grievance-row"><dt>Postal address</dt><dd>{tidy(g['address'])}</dd></div>
    <div class="fv-grievance-row"><dt>Response</dt><dd><ul>
      <li>Complaints are acknowledged within 48 hours and resolved within one month of receipt.</li>
      <li>Requests about your personal data as a Data Principal are acknowledged within 2 working days and answered within 30 days, and never later than 90 days.</li>
    </ul></dd></div>
  </dl>
  <p class="fv-grievance-note">Please include your name, contact details, any order number or client name, and what you would like us to do. For a request about your personal data, write “Data request” in the subject line.</p>
  <p class="fv-grievance-note">How we handle complaints and requests: <a href="{sec('terms', '10')}">Terms of Service, section 10</a> · <a href="{sec('privacy', '10')}">Privacy Policy, section 10</a> · <a href="{sec('refunds', '8')}">Refund and Cancellation Policy, section 8</a>.</p>
</section>
<!-- ================= END DROP-IN: Grievance Officer section ================= -->'''


def contact_page(names, tocs):
    ctx = Ctx('')
    description = ('How to reach the Grievance Officer of FINOVEDA PRIVATE LIMITED about a complaint or a request '
                   'about your personal data, and how quickly we respond.')
    url = SITE + '/' + PREVIEW_FILE.replace('.html', '')
    jsonld = page_jsonld(url=url, name='Grievance Officer', description=description,
                         crumbs=[('Home', SITE + '/'), ('Grievance redressal', url)],
                         page_type='ContactPage',
                         extra={'contactPoint': {'@type': 'ContactPoint', 'contactType': 'grievance redressal',
                                                 'email': EMAIL, 'areaServed': 'IN', 'availableLanguage': 'en'}})
    # Stop-gap / preview page: not indexed; the Contact page is the canonical home of this block.
    out = head(ctx, title='Grievance Officer — FinoVeda', description=description, canonical=None,
               jsonld=jsonld, robots='noindex, follow')
    out += site_header(ctx, None)
    out += f'''<main id="main" tabindex="-1">
  <div class="wrap">
    <div class="page-head">
      {crumbs_html(ctx, [('Home', ''), ('Grievance redressal', None)])}
      <h1 id="top">Grievance redressal</h1>
      <p class="page-lede">How to raise a complaint, or a request about your personal data, with {esc(COMPANY)}.</p>
    </div>
    <div class="contact-page">
{grievance_section(ctx, tocs)}
    </div>
  </div>
</main>
'''
    out += site_footer(ctx, names, 'grievance')
    return out

# ------------------------------------------------------------------ build


def copy_assets():
    os.makedirs(os.path.join(HERE, 'assets'), exist_ok=True)
    for src, dst in ASSET_COPIES:
        target = os.path.join(HERE, 'assets', dst)
        if os.path.exists(src):
            shutil.copyfile(src, target)
        elif os.path.exists(target):
            print('  note: %s not found; keeping assets/%s' % (src, dst))
        else:
            sys.exit('Missing asset source %s and no copy in assets/' % src)


def check(written):
    """Guard rails: the officer's name only on the grievance page; no unfilled FVM fields."""
    name = GRIEVANCE_OFFICER['name']
    surname = name.split()[-1]
    for path in written:
        txt = open(path, encoding='utf-8').read()
        is_contact = os.path.basename(path) == PREVIEW_FILE
        if not is_contact and (name in txt or surname in txt):
            sys.exit('Stopped: a person\'s name appears in %s' % path)
        if '[[' in txt or 'class="fld"' in txt:
            sys.exit('Stopped: an unfilled field ([[...]]) is in %s' % path)


def package():
    zpath = os.path.join(HERE, 'finoveda-legal-upload.zip')
    with zipfile.ZipFile(zpath, 'w', zipfile.ZIP_DEFLATED) as z:
        for item in UPLOAD:
            p = os.path.join(HERE, item)
            if os.path.isdir(p):
                for root, _, files in os.walk(p):
                    for f in sorted(files):
                        full = os.path.join(root, f)
                        z.write(full, os.path.relpath(full, HERE))
            else:
                z.write(p, item)
    print('Wrote %s' % os.path.relpath(zpath, HERE))


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--src', default=DEFAULT_SRC, help='folder with the W-01 ... W-06 sources')
    ap.add_argument('--package', action='store_true', help='also write finoveda-legal-upload.zip')
    args = ap.parse_args()

    sys.path.insert(0, FVM_DIR)
    try:
        from fvm import parse
    except ImportError:
        sys.exit('Cannot import the FVM parser from %s' % FVM_DIR)

    copy_assets()
    os.makedirs(os.path.join(HERE, 'legal'), exist_ok=True)
    names = {slug: short for slug, _, short in PAGES}
    docs, tocs, written = [], {}, []
    for slug, fname, _ in PAGES:
        path = os.path.join(args.src, fname)
        if not os.path.exists(path):
            sys.exit('Source not found: %s' % path)
        text = open(path, encoding='utf-8').read()
        doc = parse(text)
        docs.append((slug, doc))
        page, toc = doc_page(slug, doc, names)
        stamp = ('<!doctype html>\n<!-- Generated by build_site.py from "%s" (version %s, sha256 %s). '
                 'Edit the source and rebuild; do not edit this file. -->'
                 % (fname, doc['meta'].get('version', ''), hashlib.sha256(text.encode('utf-8')).hexdigest()[:16]))
        page = page.replace('<!doctype html>', stamp, 1)
        tocs[slug] = toc
        out = os.path.join(HERE, 'legal', slug + '.html')
        open(out, 'w', encoding='utf-8').write(page)
        written.append(out)
        print('  legal/%s.html  <- %s (%d sections)' % (slug, fname, len(toc) - 1))
    out = os.path.join(HERE, 'legal', 'index.html')
    open(out, 'w', encoding='utf-8').write(hub_page(docs, names))
    written.append(out)
    print('  legal/index.html')
    out = os.path.join(HERE, PREVIEW_FILE)
    open(out, 'w', encoding='utf-8').write(contact_page(names, tocs))
    written.append(out)
    print('  %s' % PREVIEW_FILE)
    check(written)
    if args.package:
        package()
    print('Done.')


if __name__ == '__main__':
    main()
