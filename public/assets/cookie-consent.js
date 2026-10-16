/*! FinoVeda cookie consent 1.0.0 | FINOVEDA PRIVATE LIMITED | vanilla ES2018, no dependencies, no external requests */
(() => {
'use strict';
const w = window, d = document, nav = navigator;
if (w.FVConsent && w.FVConsent.version) return;

const NAME = 'fv_consent', YEAR = 365 * 864e5, OPT = ['functional', 'analytics'];
const u = w.FVConsentConfig || {};
const safe = (x) => (typeof x === 'string' && x && !/^\s*(javascript|data|vbscript):/i.test(x) ? x : '');
const cfg = {
  policyVersion: String(u.policyVersion || '1.0'),
  cookiePolicyUrl: safe(u.cookiePolicyUrl) || '/legal/cookies',
  logEndpoint: safe(u.logEndpoint),
  cookieDomain: String(u.cookieDomain || '').replace(/[^a-z0-9.-]/gi, ''),
  nonEssentialCookies: Array.isArray(u.nonEssentialCookies) ? u.nonEssentialCookies : [],
  reloadOnWithdraw: u.reloadOnWithdraw !== false
};
const signal = nav.globalPrivacyControl === true || nav.doNotTrack === '1'; // treated as "Reject non-essential"

let state = load();      // valid record (cookie, or memory when cookies are blocked)
let persisted = !!state; // record is in the cookie
const ran = {}, waiting = []; // categories whose code ran on this page; pending onConsent() callbacks
let root, banner, overlay, dialog, live, trigger, pad;

// --- cookies
function jar() { try { return d.cookie || ''; } catch (e) { return ''; } } // sandboxed frames throw
function setCookie(s) { try { d.cookie = s; } catch (e) { /* blocked */ } }
function read() {
  const m = jar().match(/(?:^|;\s*)fv_consent=([^;]*)/);
  try { return m ? decodeURIComponent(m[1]) : null; } catch (e) { return null; }
}
function write(rec) {
  setCookie(NAME + '=' + encodeURIComponent(JSON.stringify(rec)) + '; Path=/; Max-Age=' + YEAR / 1000 + '; SameSite=Lax' +
    (cfg.cookieDomain ? '; Domain=' + cfg.cookieDomain : '') + (location.protocol === 'https:' ? '; Secure' : ''));
  return (read() || '').indexOf(rec.id) > -1;
}
function drop(pattern) {
  const p = pattern.replace(/\*$/, ''), parts = location.hostname.split('.'), doms = ['', cfg.cookieDomain];
  for (let i = 0; i < parts.length - 1; i++) doms.push('.' + parts.slice(i).join('.'));
  const names = p === pattern ? [p] : jar().split(/;\s*/).map((c) => c.split('=')[0]).filter((n) => n && n.indexOf(p) === 0);
  names.forEach((n) => doms.forEach((dm, i) => {
    if (!i || dm) setCookie(n + '=; Path=/; Max-Age=0' + (dm ? '; Domain=' + dm : ''));
  }));
}

// --- the record
function uuid() { // v4; randomUUID needs a secure context
  const c = w.crypto;
  if (c.randomUUID && w.isSecureContext) return c.randomUUID();
  return '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, (x) => (x ^ c.getRandomValues(new Uint8Array(1))[0] & 15 >> x / 4).toString(16));
}
function make(c, src, id, ts) {
  return { v: cfg.policyVersion, ts: ts || new Date().toISOString(), id: id || uuid(),
    c: { necessary: true, functional: c.functional === true, analytics: c.analytics === true, marketing: false },
    src: /^(panel|gpc)$/.test(src) ? src : 'banner' };
}
function load() {
  let r;
  try { r = JSON.parse(read() || 'null'); } catch (e) { return null; }
  if (!r || typeof r.c !== 'object' || !r.c || String(r.v) !== cfg.policyVersion) return null;
  const t = Date.parse(r.ts);
  if (!(t > 0) || Date.now() - t > YEAR) return null; // re-prompt after 12 months
  return make(r.c, r.src, String(r.id || '').slice(0, 64), new Date(t).toISOString());
}
const has = (cat) => cat === 'necessary' || !!(state && state.c[cat] === true);
const get = () => (state ? JSON.parse(JSON.stringify(state)) : null);

// --- effects
function enforce() { // delete listed cookies for categories that are not allowed
  cfg.nonEssentialCookies.forEach((x) => {
    const e = typeof x === 'string' ? { name: x } : x || {};
    if (e.name && !(e.category ? has(e.category) : OPT.every(has))) drop(String(e.name));
  });
}
function run(cat, cb) {
  ran[cat] = true;
  try { cb(get()); } catch (err) { setTimeout(() => { throw err; }); }
}
function activate() {
  d.querySelectorAll('[data-fv-category]:not([data-fv-done])').forEach((el) => {
    const cat = el.getAttribute('data-fv-category');
    if (!has(cat)) return;
    if (el.tagName === 'SCRIPT') {
      if (!/^text\/plain$/i.test(el.type)) return;
      const s = d.createElement('script');
      Array.from(el.attributes).forEach((a) => {
        if (!/^(type|data-fv-(category|type|done))$/.test(a.name)) s.setAttribute(a.name, a.value);
      });
      s.type = el.getAttribute('data-fv-type') || 'text/javascript';
      if (el.nonce) s.nonce = el.nonce; // CSP nonce is hidden from getAttribute
      if (el.hasAttribute('src')) { if (!el.hasAttribute('async')) s.async = false; } else s.text = el.text;
      el.setAttribute('data-fv-done', '');
      el.parentNode.insertBefore(s, el.nextSibling);
    } else if (el.hasAttribute('data-fv-src')) { // iframes, images, embeds
      el.setAttribute('data-fv-done', '');
      el.setAttribute('src', el.getAttribute('data-fv-src'));
    } else return;
    ran[cat] = true;
  });
  for (let i = 0; i < waiting.length; i++) {
    if (has(waiting[i][0])) { const x = waiting.splice(i--, 1)[0]; run(x[0], x[1]); }
  }
}
function emit(initial) {
  const c = state ? state.c : make({}).c;
  d.dispatchEvent(new CustomEvent('fv:consent', { detail: { consent: Object.assign({}, c), record: get(), initial: !!initial, persisted } }));
}
function log(rec) { // async, never blocks the UI, no personal data
  if (!cfg.logEndpoint) return;
  const a = nav.userAgent;
  const ua = (/Edg/.test(a) ? 'Edge' : /OPR\/|Opera/.test(a) ? 'Opera' : /SamsungBrowser/.test(a) ? 'Samsung Internet'
    : /Firefox|FxiOS/.test(a) ? 'Firefox' : /Chrome|CriOS/.test(a) ? 'Chrome' : /Safari/.test(a) ? 'Safari' : 'Other') +
    (/Mobi|Android|iPhone|iPad/.test(a) ? ' mobile' : '');
  const body = JSON.stringify({ id: rec.id, v: rec.v, ts: rec.ts, c: rec.c, src: rec.src, ua });
  setTimeout(() => {
    try {
      w.fetch(cfg.logEndpoint, { method: 'POST', body, keepalive: true, credentials: 'omit', headers: { 'Content-Type': 'application/json' } }).catch(() => {});
    } catch (e) {
      try { nav.sendBeacon(cfg.logEndpoint, body); } catch (e2) { /* ignore */ }
    }
  });
}
function commit(rec) {
  const prev = state ? state.c : {};
  state = rec;
  persisted = write(rec);
  if (rec.src !== 'gpc' || persisted) log(rec);
  enforce();
  return OPT.filter((k) => prev[k] && !rec.c[k]);
}
function decide(c, src) {
  const withdrawn = commit(make(c, src, state && state.id));
  if (banner) banner.hidden = true;
  close();
  say('Your cookie choices have been saved.');
  emit();
  // code that already ran cannot be unloaded: reload when its consent is withdrawn
  if (cfg.reloadOnWithdraw && withdrawn.some((k) => ran[k])) location.reload();
  else activate();
}
function reset() {
  const prev = state ? state.c : {};
  state = null; persisted = false;
  drop(NAME);
  if (signal) commit(make({}, 'gpc')); // the browser signal still applies
  enforce();
  emit();
  if (cfg.reloadOnWithdraw && OPT.some((k) => prev[k] && ran[k])) location.reload();
  else if (!state && d.body) { build(); if (overlay.hidden) banner.hidden = false; }
}

// --- UI
const CATS = [
  ['necessary', 'Strictly necessary', 'Needed for the site and the client portal to work: security, load balancing, your cookie choice and checkout.', 'Always on'],
  ['functional', 'Functional', 'Remember choices such as a form you started or your display preferences.'],
  ['analytics', 'Analytics', 'Privacy-friendly statistics about pages visited, with IP addresses truncated. No cross-site tracking.'],
  ['marketing', 'Marketing', 'We do not use marketing cookies. If we introduce them, we will ask you first.', 'Not used']
];
const btn = (act, label) => '<button type="button" class="fvc-btn" data-fvc="' + act + '">' + label + '</button>';
function catHtml(x) {
  const id = 'fvc-c-' + x[0], fixed = !!x[3], on = x[0] === 'necessary';
  return '<li class="fvc-cat"><div class="fvc-cat-head"><label class="fvc-cat-name" for="' + id + '">' + x[1] + '</label>' +
    '<span class="fvc-ctl"><span class="fvc-state' + (on ? ' fvc-state-on' : '') + '" id="' + id + '-s"' +
    (fixed ? '' : ' aria-hidden="true"') + '>' + (x[3] || 'Off') + '</span>' +
    '<input class="fvc-switch" type="checkbox" role="switch" id="' + id + '" aria-describedby="' + (fixed ? id + '-s ' : '') + id + '-d"' +
    (fixed ? ' disabled' : '') + (on ? ' checked' : '') + '></span></div>' +
    '<p class="fvc-cat-desc" id="' + id + '-d">' + x[2] + '</p></li>';
}
function build() {
  if (root) return;
  const policy = '<p class="fvc-more"><a class="fvc-link">Read our Cookie Policy</a></p>';
  root = d.createElement('div');
  root.className = 'fvc';
  root.id = 'fvc-root';
  root.innerHTML =
    '<section class="fvc-banner" role="region" aria-label="Cookie consent" hidden><div>' +
    '<h2 class="fvc-title">Cookies on finoveda.com</h2>' +
    '<p class="fvc-body">We use strictly necessary cookies to run this site and keep it secure. With your permission we would also like to use analytics cookies to understand how the site is used, and functional cookies to remember your preferences. We do not use advertising cookies. You can change your choice at any time from \u201cCookie settings\u201d at the foot of every page.</p>' +
    policy + '</div><div class="fvc-actions">' + btn('accept', 'Accept all') + btn('reject', 'Reject non-essential') +
    btn('manage', 'Manage preferences') + '</div></section>' +
    '<div class="fvc-overlay" hidden><div class="fvc-dialog" role="dialog" aria-modal="true" aria-labelledby="fvc-dlg-title" aria-describedby="fvc-dlg-intro" tabindex="-1">' +
    '<div class="fvc-dlg-head"><h2 class="fvc-title" id="fvc-dlg-title">Your cookie choices</h2>' +
    '<button type="button" class="fvc-close" data-fvc="close" aria-label="Close"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 3.5l9 9m0-9l-9 9" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" fill="none"/></svg></button></div>' +
    '<div class="fvc-dlg-body"><p class="fvc-intro" id="fvc-dlg-intro">Choose which cookies we may use on this browser. Optional cookies stay off unless you switch them on, and you can change your choice here at any time.</p>' +
    policy + '<ul class="fvc-cats">' + CATS.map(catHtml).join('') + '</ul><p class="fvc-meta" hidden></p></div>' +
    '<div class="fvc-actions fvc-dlg-foot">' + btn('save', 'Save my choices') + btn('accept', 'Accept all') +
    btn('reject', 'Reject non-essential') + '</div></div></div><div class="fvc-sr" role="status" aria-live="polite"></div>';
  d.body.insertBefore(root, d.body.firstChild); // first in tab order, shown at the bottom
  [banner, overlay, dialog, live] = ['banner', 'overlay', 'dialog', 'sr'].map((c) => root.querySelector('.fvc-' + c));
  root.querySelectorAll('.fvc-link').forEach((a) => { a.href = cfg.cookiePolicyUrl; });
  root.addEventListener('click', onClick);
  root.addEventListener('change', (e) => sync(e.target));
}
const sw = (cat) => d.getElementById('fvc-c-' + cat);
function sync(el) {
  if (el.matches('.fvc-switch:not(:disabled)')) d.getElementById(el.id + '-s').textContent = el.checked ? 'On' : 'Off';
}
function say(msg) {
  live.textContent = '';
  setTimeout(() => { live.textContent = msg; }, 60);
}
function fit() { // big text or short screen: scroll the whole dialog, not just the list
  if (!overlay || overlay.hidden) return;
  dialog.classList.remove('fvc-flow');
  dialog.classList.toggle('fvc-flow', dialog.lastChild.offsetHeight > dialog.clientHeight * 0.4);
}
function open(from) {
  if (!d.body) return;
  build();
  if (!overlay.hidden) return;
  trigger = from && from.focus ? from : d.activeElement;
  OPT.forEach((k) => { const el = sw(k); el.checked = has(k); sync(el); });
  const meta = root.querySelector('.fvc-meta');
  meta.hidden = !state;
  if (state) {
    const day = new Date(state.ts).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
    meta.textContent = (state.src === 'gpc'
      ? 'Set to \u201cReject non-essential\u201d on ' + day + ' because your browser sends a Global Privacy Control or Do Not Track signal.'
      : 'Your current choice was saved on ' + day + '.') + ' Reference: ' + state.id.slice(0, 8) + '.' +
      (persisted ? '' : ' Cookies are blocked in this browser, so this choice lasts only until you leave the page.');
  }
  const de = d.documentElement, gap = w.innerWidth - de.clientWidth; // lock scroll, no layout shift
  pad = d.body.style.paddingRight;
  if (gap > 0) d.body.style.paddingRight = (parseFloat(w.getComputedStyle(d.body).paddingRight) || 0) + gap + 'px';
  de.classList.add('fvc-lock');
  overlay.hidden = false;
  fit();
  dialog.scrollTop = dialog.children[1].scrollTop = 0;
  dialog.focus();
}
function close() {
  if (!overlay || overlay.hidden) return;
  overlay.hidden = true;
  d.documentElement.classList.remove('fvc-lock');
  d.body.style.paddingRight = pad || '';
  const t = trigger;
  trigger = null;
  if (t && d.contains(t) && !t.closest('[hidden]')) t.focus();
}
function onKey(e) {
  if (!overlay || overlay.hidden) return;
  if (e.key === 'Escape') { e.preventDefault(); close(); return; }
  if (e.key !== 'Tab') return;
  const f = Array.from(dialog.querySelectorAll('a[href], button, input:not([disabled])')).filter((el) => el.offsetWidth || el.offsetHeight);
  const a = d.activeElement, first = f[0], last = f[f.length - 1], out = !dialog.contains(a) || a === dialog;
  if (e.shiftKey && (a === first || out)) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && (a === last || out)) { e.preventDefault(); first.focus(); }
}
function onClick(e) {
  if (e.target === overlay) { close(); return; }
  const b = e.target.closest('[data-fvc]'), act = b && b.getAttribute('data-fvc'), src = b && dialog.contains(b) ? 'panel' : 'banner';
  if (act === 'accept') decide({ functional: true, analytics: true }, src);
  else if (act === 'reject') decide({}, src);
  else if (act === 'save') decide({ functional: sw('functional').checked, analytics: sw('analytics').checked }, 'panel');
  else if (act === 'manage') open(b);
  else if (act === 'close') close();
}

// --- start
if (!state && signal) commit(make({}, 'gpc'));
enforce();

function init() {
  d.addEventListener('click', (e) => {
    const t = e.target.closest && e.target.closest('[data-fv-cookie-settings]');
    if (t) { e.preventDefault(); open(t); }
  });
  d.addEventListener('keydown', onKey, true);
  d.addEventListener('focusin', (e) => { if (overlay && !overlay.hidden && !dialog.contains(e.target)) dialog.focus(); });
  w.addEventListener('resize', fit);
  d.addEventListener('visibilitychange', () => { // a choice made in another tab
    const r = !d.hidden && !state && load();
    if (r) { state = r; persisted = true; if (banner) banner.hidden = true; enforce(); emit(); activate(); }
  });
  activate();
  if (state) emit(true);
  else { build(); banner.hidden = false; }
}
if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', init); else init();

w.FVConsent = {
  version: '1.0.0',
  open: () => open(d.activeElement),
  get,
  has,
  reset,
  onConsent(cat, cb) {
    if (typeof cb !== 'function') return;
    if (has(cat)) run(cat, cb); else waiting.push([cat, cb]);
  }
};
})();
