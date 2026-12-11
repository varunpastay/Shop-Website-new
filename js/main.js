/* =========================================================
   SRI VIJAYALAXMI TEXTILES — main script
   To change a saree name (English), edit SAREES below.
   Kannada names and all other text are in js/i18n.js
   ========================================================= */

const PHONE = '919449187851';
const SITE_URL = 'https://shrivijaylaxmitextiles.in/';

const SAREES = {
  0:  { name: 'Temple Maroon Silk',  type: 'Zari silk',              tab: 'silk' },
  1:  { name: 'Rose Garden Silk',    type: 'Printed silk',           tab: 'printed',  bg: '#1F6F5C', fg: '#FFD6E2' },
  2:  { name: 'Golden Tissue',       type: 'Tissue silk',            tab: 'tissue',   bg: '#7B1C2E', fg: '#F6D77A' },
  3:  { name: 'Royal Purple Zari',   type: 'Zari silk',              tab: 'silk',     bg: '#F2B705', fg: '#3B0F5C' },
  4:  { name: 'Parrot Green Silk',   type: 'Silk · maroon border',   tab: 'silk',     bg: '#B5175E', fg: '#E6F28C' },
  5:  { name: 'Rani Pink Zari',      type: 'Zari silk',              tab: 'silk',     bg: '#0F5E7A', fg: '#FFC2DA' },
  6:  { name: 'Midnight Gold Silk',  type: 'Zari silk',              tab: 'silk',     bg: '#E07A2E', fg: '#1A1A1A' },
  7:  { name: 'Haldi Bandhani',      type: 'Bandhani silk',          tab: 'bandhani', bg: '#2B3A8C', fg: '#FFD447' },
  8:  { name: 'Peacock Teal Silk',   type: 'Zari silk',              tab: 'silk',     bg: '#F28C28', fg: '#08343F' },
  9:  { name: 'Copper Tissue',       type: 'Tissue silk',            tab: 'tissue',   bg: '#1E4D3A', fg: '#F3B37A' },
  10: { name: 'Ivory Sindoor Silk',  type: 'Silk · red zari border', tab: 'silk',     bg: '#233D4D', fg: '#FFE1D6' }
};

const MOODS = [
  { name: 'Festive', id: 5 }, { name: 'Royal', id: 3 }, { name: 'Classic', id: 10 },
  { name: 'Midnight', id: 6 }, { name: 'Haldi', id: 7 }, { name: 'Everyday', id: 1 }
];
const LOOKS = [1, 2, 3, 6, 7, 8, 9, 10];
const DECK  = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const RAIL  = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const WORN  = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const REELS = [
  { file: 'reel-1', id: 3 }, { file: 'reel-2', id: 6 }, { file: 'reel-3', id: 7 },
  { file: 'reel-4', id: 8 }, { file: 'reel-5', id: 9 }, { file: 'reel-6', id: 10 }
];
const BRIDAL = [
  { img: 'bridal-1', name: 'Temple Maroon Bridal', kn: 'ಕಡುಗೆಂಪು ಮದುವೆ ರೇಷ್ಮೆ' },
  { img: 'bridal-2', name: 'Golden Tissue Bridal', kn: 'ಬಂಗಾರದ ಟಿಶ್ಯೂ ಮದುವೆ ಸೀರೆ' },
  { img: 'bridal-3', name: 'Royal Purple Bridal',  kn: 'ರಾಜ ನೇರಳೆ ಮದುವೆ ಸೀರೆ' },
  { img: 'bridal-4', name: 'Rani Pink Bridal',     kn: 'ರಾಣಿ ಗುಲಾಬಿ ಮದುವೆ ಸೀರೆ' },
  { img: 'bridal-5', name: 'Copper Tissue Bridal', kn: 'ತಾಮ್ರ ಬಣ್ಣದ ಮದುವೆ ಸೀರೆ' },
  { img: 'bridal-6', name: 'Ivory Sindoor Bridal', kn: 'ಕೆನೆಬಿಳಿ ಕೆಂಪಂಚು ಮದುವೆ ಸೀರೆ' }
];
const COLOURS = [3, 5, 6, 9, 7, 4];

/* ---------- REVIEWS ----------
   Copy REAL reviews from your Google page here. Example:
   { name: 'Lakshmi R', stars: 5, text: 'Beautiful silk collection and very kind staff.', when: 'Nov 2026' },
   Cards only show when this list has reviews.                                   */
const REVIEWS = [];
/* Your overall Google rating, e.g. { rating: 4.8, count: 120 }. Leave null to hide. */
const REVIEW_SUMMARY = null;
/* Your direct "write a review" link from Google Business Profile (optional). */
const GOOGLE_REVIEW_LINK = '';
const INSTA = [5, 3, 7, 8, 10, 2];

/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ICON = name => `<svg class="ic"><use href="#i-${name}"/></svg>`;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

function waLink(msg) { return 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(msg); }
function setWa(el, href) { el.href = href; el.target = '_blank'; el.rel = 'noopener'; }
function vib(ms) { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {} }

/* swipe + tap on any element */
function onSwipe(el, left, right, tap) {
  let x0 = null, y0 = null;
  el.addEventListener('pointerdown', e => { x0 = e.clientX; y0 = e.clientY; });
  el.addEventListener('pointercancel', () => { x0 = null; });
  el.addEventListener('pointerup', e => {
    if (x0 === null) return;
    const dx = e.clientX - x0, dy = e.clientY - y0;
    x0 = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { vib(6); dx < 0 ? left() : right(); }
    else if (Math.abs(dx) < 8 && Math.abs(dy) < 8 && tap) tap(e);
  });
}
function wrapOffset(i, cur, n) { let d = i - cur; if (d > n / 2) d -= n; if (d < -n / 2) d += n; return d; }
function whenVisible(el, onIn, onOut, threshold = 0.25) {
  new IntersectionObserver(en => en.forEach(x => x.isIntersecting ? onIn && onIn() : onOut && onOut()), { threshold }).observe(el);
}
/* one shared scroll loop */
const scrollFns = [];
let scrollTick = false;
addEventListener('scroll', () => {
  if (scrollTick) return;
  scrollTick = true;
  requestAnimationFrame(() => { scrollFns.forEach(f => f()); scrollTick = false; });
}, { passive: true });

/* ---------- language ---------- */
const I = window.I18N, IS = window.I18N_SAREES;
let lang = (() => {
  try { const s = localStorage.getItem('svt-lang'); if (s === 'en' || s === 'kn') return s; } catch (e) {}
  return (navigator.language || '').toLowerCase().startsWith('kn') ? 'kn' : 'en';
})();
const t = k => (I[lang] && I[lang][k] != null) ? I[lang][k] : (I.en[k] != null ? I.en[k] : k);
const nm = id => lang === 'kn' ? (IS.names[id] || SAREES[id].name) : SAREES[id].name;
const tp = id => lang === 'kn' ? (IS.types[SAREES[id].type] || SAREES[id].type) : SAREES[id].type;
/* each saree has its own small share page (s/3.html) with its photo, so WhatsApp shows the picture */
const BASE = /^https?:$/.test(location.protocol) ? new URL('.', location.href).href : SITE_URL;
const code = id => 'SVT-' + String(id === 0 ? 11 : id).padStart(2, '0');
const sareeLink = id => BASE + 's/' + id + '.html';
const waSaree = id => waLink(t('msg_saree')
  .replace('{name}', SAREES[id].name).replace('{type}', tp(id))
  .replace('{code}', code(id)).replace('{link}', sareeLink(id)));
const langHooks = [];
const onLang = fn => langHooks.push(fn);

function splitWords(el) {
  let i = 0;
  (function walk(node) {
    [...node.childNodes].forEach(ch => {
      if (ch.nodeType === 3) {
        const frag = document.createDocumentFragment();
        ch.textContent.split(/(\s+)/).forEach(p => {
          if (!p) return;
          if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
          const w = document.createElement('span'); w.className = 'w';
          const s = document.createElement('span'); s.textContent = p; s.style.setProperty('--d', (i++ * 70) + 'ms');
          w.appendChild(s); frag.appendChild(w);
        });
        node.replaceChild(frag, ch);
      } else if (ch.nodeType === 1 && ch.tagName !== 'BR') walk(ch);
    });
  })(el);
}

function applyLang() {
  document.documentElement.lang = lang;
  $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); if (el.classList.contains('split')) splitWords(el); });
  $$('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  $$('.js-wa[data-msg]').forEach(a => setWa(a, waLink(t('msg_' + a.dataset.msg))));
  langHooks.forEach(fn => fn());
}
function setLang(l) {
  if (l === lang) return;
  document.body.classList.add('lang-fade');
  setTimeout(() => {
    lang = l;
    try { localStorage.setItem('svt-lang', l); } catch (e) {}
    applyLang();
    requestAnimationFrame(() => document.body.classList.remove('lang-fade'));
  }, 230);
}
$('#langBtn').addEventListener('click', () => setLang(lang === 'en' ? 'kn' : 'en'));
$$('.lang-switch [data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

/* ---------- toast + heart burst ---------- */
let toastT;
function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(() => el.classList.remove('show'), 1800);
}
function burst(el) {
  const r = el.getBoundingClientRect();
  const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  const cols = ['#D61F5F', '#E8C96A', '#B5175E', '#C9A84C'];
  for (let k = 0; k < 10; k++) {
    const d = document.createElement('i');
    d.className = 'burst';
    const a = (k / 10) * Math.PI * 2, dist = 26 + Math.random() * 16;
    d.style.cssText = `left:${cx - 3}px;top:${cy - 3}px;background:${cols[k % 4]};--x:${Math.cos(a) * dist}px;--y:${Math.sin(a) * dist}px`;
    document.body.appendChild(d);
    setTimeout(() => d.remove(), 750);
  }
}

/* ---------- favourites (saved sarees) ---------- */
let favs = [];
try { favs = JSON.parse(localStorage.getItem('svt-fav') || '[]').filter(id => SAREES[id]); } catch (e) {}
const isFav = id => favs.includes(id);
function setHeart(el, id) { el.dataset.favId = id; el.classList.toggle('is-fav', isFav(id)); }
function toggleFav(id, el) {
  const on = !isFav(id);
  favs = on ? [...favs, id] : favs.filter(x => x !== id);
  try { localStorage.setItem('svt-fav', JSON.stringify(favs)); } catch (e) {}
  syncFavs();
  toast(t(on ? 'toast_saved' : 'toast_removed'));
  if (on && el) burst(el);
  vib(on ? 14 : 6);
}
function syncFavs() {
  $$('[data-fav-count]').forEach(el => { el.textContent = favs.length || ''; });
  $$('[data-fav-id]').forEach(el => el.classList.toggle('is-fav', isFav(+el.dataset.favId)));
  const sf = $('#sheetFav');
  if (sf.dataset.favId) $('span', sf).textContent = t(isFav(+sf.dataset.favId) ? 'saved' : 'save');
  renderFavList();
}
document.addEventListener('click', e => {
  const h = e.target.closest('[data-fav-id]');
  if (!h) return;
  e.preventDefault(); e.stopPropagation();
  toggleFav(+h.dataset.favId, h);
  h.classList.remove('pop'); void h.offsetWidth; h.classList.add('pop');
}, true);

function renderFavList() {
  const list = $('#favList');
  list.innerHTML = favs.map(id => `
    <div class="fav-item">
      <button class="fav-open" type="button" data-open="${id}">
        <img src="img/s${id}-shop.jpg" alt="">
        <div><h4>${nm(id)}</h4><p>${tp(id)}</p></div>
      </button>
      <button class="fav-rm" type="button" data-rm="${id}" aria-label="Remove">${ICON('close')}</button>
    </div>`).join('');
  $('#favEmpty').classList.toggle('on', !favs.length);
  $('#favSend').classList.toggle('off', !favs.length);
  const msg = t('msg_list') + '\n\n' + favs.map((id, i) => (i + 1) + '. *' + SAREES[id].name + '* (' + code(id) + ')\n' + sareeLink(id)).join('\n\n') + '\n\n' + t('msg_list_end');
  setWa($('#favSend'), waLink(msg));
}
$('#favList').addEventListener('click', e => {
  const rm = e.target.closest('[data-rm]');
  if (rm) { toggleFav(+rm.dataset.rm); return; }
  const op = e.target.closest('[data-open]');
  if (op) openSaree(+op.dataset.open);
});
$$('.js-fav-open').forEach(b => b.addEventListener('click', () => { renderFavList(); openSheet($('#favSheet')); }));

/* ---------- share ---------- */
async function shareSaree(id) {
  const url = sareeLink(id);
  const text = t('share_text').replace('{name}', nm(id));
  if (navigator.share) {
    try { await navigator.share({ title: t('shopName'), text, url }); return; }
    catch (e) { if (e && e.name === 'AbortError') return; }
  }
  window.open('https://wa.me/?text=' + encodeURIComponent(text + ' ' + url), '_blank', 'noopener');
}

/* ---------- sheets / modals ---------- */
function lockScroll() {
  const any = $('.sheet.open') || $('#viewer.open') || $('#zoom.open') || $('#menu.open');
  document.body.classList.toggle('modal-open', !!any);
  document.documentElement.style.overflow = any ? 'hidden' : '';
}
function openSheet(el) {
  $$('.sheet.open').forEach(s => { if (s !== el) { s.classList.remove('open'); s.setAttribute('aria-hidden', 'true'); } });
  el.classList.add('open'); el.setAttribute('aria-hidden', 'false'); lockScroll();
}
function closeSheet(el) { el.classList.remove('open'); el.setAttribute('aria-hidden', 'true'); lockScroll(); }
$$('.sheet').forEach(s => {
  $$('[data-close]', s).forEach(b => b.addEventListener('click', () => closeSheet(s)));
  const box = $('.sheet-box', s);
  let y0 = null;
  box.addEventListener('touchstart', e => { y0 = box.scrollTop <= 0 ? e.touches[0].clientY : null; }, { passive: true });
  box.addEventListener('touchend', e => {
    if (y0 === null) return;
    const dy = e.changedTouches[0].clientY - y0; y0 = null;
    if (dy > 80 && !e.target.closest('input,textarea')) closeSheet(s);
  }, { passive: true });
});

let sheetId = null;
function fillSaree() {
  const id = sheetId;
  $('#sheetImg').src = id === 0 ? 'img/s0-shop.jpg' : 'img/s' + id + '-hanger.jpg';
  $('#sheetImg').alt = nm(id);
  $('#sheetName').textContent = nm(id);
  $('#sheetType').textContent = tp(id) + ' · ' + code(id);
  setWa($('#sheetWa'), waSaree(id));
  setHeart($('#sheetFav'), id);
  $('span', $('#sheetFav')).textContent = t(isFav(id) ? 'saved' : 'save');
}
function openSaree(id) { sheetId = id; fillSaree(); openSheet($('#sheet')); }
onLang(() => { if (sheetId !== null) fillSaree(); });
$('#sheetZoom').addEventListener('click', () => openZoom(sheetId));
$('#sheetShare').addEventListener('click', () => shareSaree(sheetId));

/* ---------- zoom (pinch / double-tap) ---------- */
const openZoom = (function zoom() {
  const box = $('#zoom'), stage = $('#zoomStage'), img = $('#zoomImg'), hint = $('#zoomHint');
  let s = 1, tx = 0, ty = 0, start = null, lastTap = 0, hintT, curId = null;
  const pts = new Map();
  const apply = anim => { img.classList.toggle('anim', !!anim); img.style.transform = `translate(${tx}px,${ty}px) scale(${s})`; };
  const rel = (x, y) => { const r = stage.getBoundingClientRect(); return [x - r.left - r.width / 2, y - r.top - r.height / 2]; };
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  function bound() {
    const r = stage.getBoundingClientRect();
    const mx = Math.max(0, (img.offsetWidth * s - r.width) / 2), my = Math.max(0, (img.offsetHeight * s - r.height) / 2);
    tx = clamp(tx, -mx, mx); ty = clamp(ty, -my, my);
  }
  function zoomAt(ns, px, py) {
    ns = clamp(ns, 1, 4);
    tx = px - (px - tx) * ns / s; ty = py - (py - ty) * ns / s; s = ns;
    if (s === 1) { tx = 0; ty = 0; }
    bound();
  }
  function begin() {
    const p = [...pts.values()];
    if (p.length >= 2) start = { s, tx, ty, d: dist(p[0], p[1]), m: rel(...mid(p[0], p[1])) };
    else if (p.length === 1) start = { s, tx, ty, x: p[0][0], y: p[0][1] };
    else start = null;
  }
  stage.addEventListener('pointerdown', e => {
    stage.setPointerCapture(e.pointerId);
    pts.set(e.pointerId, [e.clientX, e.clientY]);
    begin();
    hint.classList.add('off');
    if (pts.size === 1) {
      const now = Date.now();
      if (now - lastTap < 320) {
        if (s > 1.2) { s = 1; tx = 0; ty = 0; } else { const [px, py] = rel(e.clientX, e.clientY); zoomAt(2.6, px, py); }
        apply(true); lastTap = 0; begin();
      } else lastTap = now;
    }
  });
  stage.addEventListener('pointermove', e => {
    if (!pts.has(e.pointerId)) return;
    pts.set(e.pointerId, [e.clientX, e.clientY]);
    const p = [...pts.values()];
    if (p.length >= 2 && start && start.d) {
      const ns = clamp(start.s * dist(p[0], p[1]) / start.d, 1, 4);
      const m = rel(...mid(p[0], p[1]));
      tx = m[0] - (start.m[0] - start.tx) * ns / start.s;
      ty = m[1] - (start.m[1] - start.ty) * ns / start.s;
      s = ns; bound(); apply(false);
    } else if (p.length === 1 && start && start.x != null && s > 1) {
      tx = start.tx + (p[0][0] - start.x); ty = start.ty + (p[0][1] - start.y);
      bound(); apply(false);
    }
  });
  const end = e => { pts.delete(e.pointerId); if (s < 1.05) { s = 1; tx = 0; ty = 0; apply(true); } begin(); };
  stage.addEventListener('pointerup', end);
  stage.addEventListener('pointercancel', end);
  stage.addEventListener('wheel', e => {
    e.preventDefault();
    const [px, py] = rel(e.clientX, e.clientY);
    zoomAt(s * (e.deltaY < 0 ? 1.15 : 1 / 1.15), px, py); apply(false);
  }, { passive: false });

  function close() { box.classList.remove('open'); box.setAttribute('aria-hidden', 'true'); lockScroll(); }
  $('#zoomX').addEventListener('click', close);
  box._close = close;
  onLang(() => { if (curId !== null) { $('#zoomName').textContent = nm(curId); } });
  return function open(id) {
    curId = id;
    s = 1; tx = 0; ty = 0; apply(false);
    img.src = id === 0 ? 'img/s0-shop.jpg' : 'img/s' + id + '-hanger.jpg';
    const big = new Image();
    big.onload = () => { if (curId === id) img.src = big.src; };
    big.src = 'img/z' + id + '.jpg';
    img.alt = nm(id);
    $('#zoomName').textContent = nm(id);
    box.classList.add('open'); box.setAttribute('aria-hidden', 'false'); lockScroll();
    hint.classList.remove('off');
    clearTimeout(hintT); hintT = setTimeout(() => hint.classList.add('off'), 2800);
  };
})();

/* ---------- opening animation ---------- */
(function loader() {
  const el = $('#loader');
  let seen = false;
  try { seen = sessionStorage.getItem('svt-seen') === '1'; sessionStorage.setItem('svt-seen', '1'); } catch (e) {}
  const fromLink = /^#saree-\d+$/.test(location.hash);
  if (seen || fromLink) el.classList.add('quick');
  const minT = (seen || fromLink) ? 350 : 1750, t0 = performance.now();
  let ready = false;
  const poster = new Image();
  poster.onload = poster.onerror = () => { ready = true; };
  poster.src = 'media/hero-1.jpg';
  function finish() {
    el.classList.add('done');
    document.body.classList.remove('is-loading');
    setTimeout(() => el.classList.add('gone'), 1200);
    const m = location.hash.match(/^#saree-(\d+)$/);
    if (m && SAREES[+m[1]]) setTimeout(() => openSaree(+m[1]), 450);
  }
  (function check() {
    const dt = performance.now() - t0;
    if ((ready && dt > minT) || dt > 3200) finish(); else setTimeout(check, 80);
  })();
})();

/* ---------- nav, menu, progress, bottom bar ---------- */
(function chrome() {
  const nav = $('#nav'), menu = $('#menu'), dock = $('#dock'), bar = $('#progress');
  const hero = $('.hero');
  let lastY = scrollY;
  const groups = [
    { link: '#top', ids: ['top'] },
    { link: '#rail', ids: ['moods', 'looks', 'story', 'silks', 'rail', 'worn', 'drape', 'reels', 'bridal', 'colours', 'insta'] },
    { link: null, ids: ['wholesale'] },
    { link: '#visit', ids: ['visit'] }
  ];
  const secs = groups.flatMap(g => g.ids.map(id => ({ el: document.getElementById(id), link: g.link })));
  const dockLinks = $$('a[href^="#"]', dock);
  function update() {
    const y = scrollY;
    nav.classList.toggle('scrolled', y > 40);
    const menuOpen = menu.classList.contains('open');
    if (!menuOpen) nav.classList.toggle('hide', y > 700 && y > lastY + 4 ? true : (y < lastY - 4 ? false : nav.classList.contains('hide')));
    if (y < 200) nav.classList.remove('hide');
    lastY = y;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    dock.classList.toggle('show', y > hero.offsetHeight * 0.6);
    let cur = null;
    secs.forEach(s => { if (s.el && s.el.getBoundingClientRect().top < innerHeight * 0.45) cur = s.link; });
    dockLinks.forEach(a => a.classList.toggle('is-on', a.getAttribute('href') === cur));
  }
  scrollFns.push(update);
  update();

  function setMenu(open) {
    menu.classList.toggle('open', open);
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (open) nav.classList.remove('hide');
    lockScroll();
  }
  $('#burger').addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  $$('.menu-links a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));
  window._setMenu = setMenu;
  $('#year').textContent = new Date().getFullYear();
})();

/* ---------- install as app ---------- */
(function install() {
  let deferred = null;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const btns = $$('[data-install]');
  const show = v => btns.forEach(b => { b.hidden = !v; });
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; if (!standalone) show(true); });
  if (isIOS && !standalone) show(true);
  btns.forEach(b => b.addEventListener('click', async () => {
    if (deferred) {
      deferred.prompt();
      try { await deferred.userChoice; } catch (e) {}
      deferred = null; show(false);
    } else if (isIOS) { if (window._setMenu) window._setMenu(false); openSheet($('#iosSheet')); }
  }));
  addEventListener('appinstalled', () => show(false));
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }
})();

/* ---------- HERO video sequence ---------- */
(function hero() {
  const vids = $$('.hero-vid'), titles = $$('.ht'), bars = $$('.hero-bars i');
  let cur = 0, visible = true;
  const load = v => { if (!v.getAttribute('src') && v.dataset.src) { v.src = v.dataset.src; v.preload = 'auto'; } };
  function show(i) {
    vids.forEach((v, k) => v.classList.toggle('is-on', k === i));
    titles.forEach((tt, k) => tt.classList.toggle('is-on', k === i));
    const v = vids[i];
    load(v); v.muted = true; v.currentTime = 0; v._done = false;
    if (visible) { const p = v.play(); if (p) p.catch(() => {}); }
    load(vids[(i + 1) % vids.length]);
  }
  function next() { const prev = vids[cur]; cur = (cur + 1) % vids.length; show(cur); setTimeout(() => prev.pause(), 1300); }
  vids.forEach((v, i) => {
    v.muted = true;
    v.addEventListener('timeupdate', () => {
      if (i !== cur) return;
      const d = v.duration || 8;
      bars.forEach((b, k) => { b.style.width = k < i ? '100%' : k === i ? (v.currentTime / d * 100) + '%' : '0%'; });
      if (!v._done && v.currentTime > d - 1) { v._done = true; next(); }
    });
    v.addEventListener('ended', () => { if (i === cur && !v._done) { v._done = true; next(); } });
  });
  whenVisible($('.hero'),
    () => { visible = true; const p = vids[cur].play(); if (p) p.catch(() => {}); },
    () => { visible = false; vids.forEach(v => v.pause()); }, 0.1);
  show(0);
})();

/* ---------- marquee + big moving words ---------- */
(function words() {
  const mq = $('#marquee');
  const a = $('#bandA'), b = $('#bandB'), band = $('#band');
  function render() {
    const items = t('marquee').map(w => `<span>${w}</span><b>✦</b>`).join('');
    mq.innerHTML = items + items;
    const row = t('band').map(w => `<span>${w}${ICON('star')}</span>`).join('');
    a.innerHTML = row + row + row;
    b.innerHTML = row + row + row;
    move();
  }
  function move() {
    const r = band.getBoundingClientRect();
    if (r.bottom < -100 || r.top > innerHeight + 100) return;
    const p = (innerHeight - r.top) / (innerHeight + r.height);
    a.style.transform = `translateX(${-p * 40}%)`;
    b.style.transform = `translateX(${-40 + p * 40}%)`;
  }
  onLang(render);
  scrollFns.push(move);
})();

/* ---------- reveal on scroll ---------- */
const revealer = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); revealer.unobserve(en.target); } });
}, { threshold: 0.15 });
function watchReveal(root = document) { $$('.reveal, .img-reveal', root).forEach(el => revealer.observe(el)); }

/* ---------- SIX MOODS (moves right to left non-stop) ---------- */
(function moods() {
  const row = $('#moodsRow');
  const all = [...MOODS, ...MOODS];
  row.innerHTML = all.map((m, i) => `
    <a class="mood reveal" style="--i:${i % MOODS.length}" href="#" data-id="${m.id}" ${i >= MOODS.length ? 'aria-hidden="true" tabindex="-1"' : ''}>
      <div class="mood-arch"><img src="img/s${m.id}-shop.jpg" alt="" loading="lazy"></div>
      <h3></h3><p></p>
    </a>`).join('');
  const items = $$('.mood', row);
  items.forEach(a => a.addEventListener('click', e => { e.preventDefault(); if (!dragged) openSaree(+a.dataset.id); }));
  onLang(() => items.forEach((a, i) => {
    const m = all[i];
    $('h3', a).textContent = lang === 'kn' ? (IS.moods[m.name] || m.name) : m.name;
    $('p', a).textContent = nm(m.id);
    $('img', a).alt = nm(m.id);
  }));

  let pos = 0, hold = 0, visible = false, dragged = false, x0 = 0;
  const loopW = () => items[MOODS.length].offsetLeft - items[0].offsetLeft;
  const pause = () => { hold = Infinity; };
  const resume = () => { hold = Date.now() + 2500; pos = row.scrollLeft; };
  row.addEventListener('pointerdown', e => { pause(); dragged = false; x0 = e.clientX; });
  row.addEventListener('pointermove', e => { if (Math.abs(e.clientX - x0) > 8) dragged = true; });
  row.addEventListener('touchstart', pause, { passive: true });
  ['pointerup', 'pointercancel', 'touchend', 'mouseleave'].forEach(ev => row.addEventListener(ev, resume, { passive: true }));
  row.addEventListener('wheel', () => { hold = Date.now() + 2500; pos = row.scrollLeft; }, { passive: true });
  row.addEventListener('scroll', () => {
    const L = loopW();
    if (row.scrollLeft >= L) { row.scrollLeft -= L; pos = row.scrollLeft; }
    else if (row.scrollLeft < 1 && hold > Date.now()) { row.scrollLeft += L; pos = row.scrollLeft; }
  }, { passive: true });
  whenVisible(row, () => { visible = true; }, () => { visible = false; }, 0.1);
  const speed = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 0.6;
  (function tick() {
    if (visible && speed && Date.now() > hold && !document.body.classList.contains('modal-open')) {
      pos += speed;
      const L = loopW();
      if (L > 0 && pos >= L) pos -= L;
      row.scrollLeft = pos;
    }
    requestAnimationFrame(tick);
  })();
})();

/* ---------- SEE IT STYLED ---------- */
(function looks() {
  const thumbs = $('#looksThumbs'), img = $('#lookImg');
  let idx = 0;
  thumbs.innerHTML = LOOKS.map((id, i) => `
    <button class="thumb ${i === 0 ? 'is-on' : ''}" type="button" data-i="${i}">
      <img src="img/s${id}-cut.webp" alt="" loading="lazy">
    </button>`).join('');
  function text() {
    const id = LOOKS[idx];
    $('#lookName').textContent = nm(id);
    $('#lookType').textContent = tp(id);
    setWa($('#lookWa'), waSaree(id));
    setHeart($('#lookFav'), id);
    $$('.thumb', thumbs).forEach((tb, i) => tb.setAttribute('aria-label', nm(LOOKS[i])));
  }
  function setLook(i) {
    idx = (i + LOOKS.length) % LOOKS.length;
    const id = LOOKS[idx];
    img.classList.add('swap');
    setTimeout(() => {
      img.src = 'img/s' + id + '-cut.webp';
      const done = () => img.classList.remove('swap');
      img.onload = done; setTimeout(done, 700);
    }, 260);
    $('#lookHanger').src = 'img/s' + id + '-hanger.jpg';
    $$('.thumb', thumbs).forEach((tb, k) => tb.classList.toggle('is-on', k === idx));
    text();
  }
  $$('.thumb', thumbs).forEach(tb => tb.addEventListener('click', () => setLook(+tb.dataset.i)));
  onSwipe($('.looks-figure'), () => setLook(idx + 1), () => setLook(idx - 1), () => openSaree(LOOKS[idx]));
  $('#lookShare').addEventListener('click', () => shareSaree(LOOKS[idx]));
  onLang(text);
})();

/* ---------- OUR STORY (counters + year parallax) ---------- */
(function story() {
  const years = new Date().getFullYear() - 1983;
  $$('.count').forEach(el => {
    const target = el.dataset.count === 'years' ? years : +el.dataset.count;
    whenVisible(el, () => {
      if (el._done) return; el._done = true;
      const t0 = performance.now();
      (function step(now) {
        const p = Math.min(1, (now - t0) / 1600), e = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * e);
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    }, null, 0.6);
  });
  const sec = $('#story'), yr = $('.story-year');
  scrollFns.push(() => {
    const r = sec.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    yr.style.transform = `translateY(${(r.top) * -0.25}px)`;
  });
})();

/* ---------- SWIPE YOUR SILK (card deck) ---------- */
(function deck() {
  const el = $('#deck');
  el.innerHTML = DECK.map(id => {
    const s = SAREES[id];
    return `<div class="card" style="background:${s.bg}">
      <div class="card-name" style="color:${s.fg}"></div>
      <img src="img/s${id}-cut.webp" alt="" draggable="false" loading="lazy">
      <span class="card-tag"></span>
    </div>`;
  }).join('');
  const cards = $$('.card', el), n = cards.length;
  let cur = 0, lastTouch = 0, visible = false;
  function layout() {
    cards.forEach((c, i) => {
      const d = wrapOffset(i, cur, n), ad = Math.abs(d);
      c.style.transform = `translateX(${d * 56}%) rotate(${d * 7}deg) scale(${1 - ad * 0.1})`;
      c.style.zIndex = 100 - ad;
      c.style.opacity = ad > 2 ? 0 : 1;
    });
    const id = DECK[cur];
    $('#deckName').textContent = nm(id);
    setWa($('#deckWa'), waSaree(id));
    setHeart($('#deckFav'), id);
  }
  function text() {
    cards.forEach((c, i) => {
      $('.card-name', c).textContent = nm(DECK[i]);
      $('.card-tag', c).textContent = tp(DECK[i]);
      $('img', c).alt = nm(DECK[i]);
    });
    layout();
  }
  const go = step => { cur = (cur + step + n) % n; layout(); };
  onSwipe(el, () => { lastTouch = Date.now(); go(1); }, () => { lastTouch = Date.now(); go(-1); }, () => openSaree(DECK[cur]));
  $('#deckNext').addEventListener('click', () => { lastTouch = Date.now(); go(1); });
  $('#deckPrev').addEventListener('click', () => { lastTouch = Date.now(); go(-1); });
  whenVisible(el, () => { visible = true; }, () => { visible = false; });
  setInterval(() => { if (visible && Date.now() - lastTouch > 6000 && !document.body.classList.contains('modal-open')) go(1); }, 3800);
  onLang(text);
})();

/* ---------- STRAIGHT OFF OUR RAIL ---------- */
(function rail() {
  const rail = $('#railTrack');
  rail.innerHTML = RAIL.map((id, i) => `
    <div class="hang" data-id="${id}" data-tab="${SAREES[id].tab}">
      <div class="hang-swing" style="--sd:${(i * 0.9) % 3.8}s">
        <img src="img/s${id}-hanger.jpg" alt="" draggable="false" loading="lazy">
        <p class="hang-name"></p>
      </div>
    </div>`).join('');
  const items = $$('.hang', rail);
  function focus() {
    const r = rail.getBoundingClientRect(), cx = r.left + r.width / 2;
    let best = null, bd = Infinity;
    items.forEach(it => {
      if (it.classList.contains('hide')) return;
      const b = it.getBoundingClientRect(), d = Math.abs(b.left + b.width / 2 - cx);
      if (d < bd) { bd = d; best = it; }
    });
    items.forEach(it => it.classList.toggle('is-focus', it === best));
  }
  let ticking = false;
  rail.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(() => { focus(); ticking = false; }); }
  }, { passive: true });
  const centerOn = it => rail.scrollTo({ left: it.offsetLeft - (rail.clientWidth - it.offsetWidth) / 2, behavior: 'smooth' });
  items.forEach(it => it.addEventListener('click', () => {
    if (it.classList.contains('is-focus')) openSaree(+it.dataset.id); else centerOn(it);
  }));
  let lastTouch = 0, visible = false;
  ['pointerdown', 'touchstart', 'wheel'].forEach(ev => rail.addEventListener(ev, () => { lastTouch = Date.now(); }, { passive: true }));
  whenVisible(rail, () => { visible = true; }, () => { visible = false; }, 0.4);
  setInterval(() => {
    if (!visible || Date.now() - lastTouch < 5000 || document.body.classList.contains('modal-open')) return;
    const vis = items.filter(it => !it.classList.contains('hide'));
    if (vis.length < 2) return;
    const cur = vis.findIndex(it => it.classList.contains('is-focus'));
    centerOn(vis[(cur + 1) % vis.length]);
  }, 2800);
  $$('#railTabs .tab').forEach(tab => tab.addEventListener('click', () => {
    lastTouch = Date.now();
    $$('#railTabs .tab').forEach(x => x.classList.toggle('is-on', x === tab));
    const f = tab.dataset.tab;
    items.forEach(it => it.classList.toggle('hide', f !== 'all' && it.dataset.tab !== f));
    rail.scrollTo({ left: 0 });
    setTimeout(focus, 60);
  }));
  onLang(() => items.forEach(it => {
    const id = +it.dataset.id;
    $('.hang-name', it).textContent = nm(id);
    $('img', it).alt = nm(id);
  }));
  addEventListener('load', focus);
  addEventListener('resize', focus);
  setTimeout(focus, 300);
})();

/* ---------- WORN IN OUR SHOP ---------- */
(function worn() {
  const row = $('#wornRow'), dots = $('#wornDots');
  row.innerHTML = WORN.map(id => `
    <article class="wcard reveal" data-id="${id}">
      <div class="wimg">
        <img src="img/s${id}-shop.jpg" alt="" loading="lazy">
        <button class="heart" type="button" data-fav-id="${id}" aria-label="Save">${ICON('heart')}</button>
      </div>
      <div class="wbody">
        <div><h3></h3><p></p></div>
        <a class="wbtn" href="#" aria-label="WhatsApp">${ICON('wa')}</a>
      </div>
    </article>`).join('');
  const cards = $$('.wcard', row);
  cards.forEach(c => $('.wimg', c).addEventListener('click', () => openSaree(+c.dataset.id)));
  dots.innerHTML = cards.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('');
  const ds = $$('i', dots);
  row.addEventListener('scroll', () => {
    const w = cards[0].offsetWidth + 14;
    const k = clamp(Math.round(row.scrollLeft / w), 0, ds.length - 1);
    ds.forEach((d, i) => d.classList.toggle('on', i === k));
  }, { passive: true });
  onLang(() => cards.forEach(c => {
    const id = +c.dataset.id;
    $('h3', c).textContent = nm(id);
    $('p', c).textContent = tp(id);
    $('img', c).alt = nm(id);
    setWa($('.wbtn', c), waSaree(id));
  }));
})();

/* ---------- WATCH IT FALL (collage parallax) ---------- */
(function collage() {
  const el = $('#collage');
  const a = $('.col-a', el), b = $('.col-b', el), c = $('.col-c', el);
  scrollFns.push(() => {
    const r = el.getBoundingClientRect();
    const p = (innerHeight - r.top) / (innerHeight + r.height);
    if (p < 0 || p > 1) return;
    const m = p - 0.5;
    a.style.transform = `translateY(${m * -70}px)`;
    c.style.transform = `translateY(${m * -70}px)`;
    b.style.transform = `translateY(${m * 50}px)`;
  });
})();
$$('.lazy-vid').forEach(v => {
  v.muted = true;
  whenVisible(v, () => { if (!v.getAttribute('src')) v.src = v.dataset.src; const p = v.play(); if (p) p.catch(() => {}); }, () => v.pause(), 0.2);
});

/* ---------- SAREES IN MOTION (reels + viewer) ---------- */
(function reels() {
  const row = $('#reelsRow');
  row.innerHTML = REELS.map((r, i) => `
    <button class="reel" type="button" data-i="${i}">
      <video muted loop playsinline preload="none" poster="media/${r.file}.jpg" data-src="media/${r.file}.mp4"></video>
      <span class="reel-play"></span>
      <span class="reel-name"></span>
    </button>`).join('');
  let viewerOpen = false;
  $$('.reel video', row).forEach(v => {
    v.muted = true;
    whenVisible(v, () => {
      if (viewerOpen) return;
      if (!v.getAttribute('src')) v.src = v.dataset.src;
      const p = v.play(); if (p) p.catch(() => {});
    }, () => v.pause(), 0.6);
  });
  const viewer = $('#viewer'), stage = $('#viewerStage');
  stage.innerHTML = REELS.map(r => `<div class="vcard-r"><video muted loop playsinline preload="none" poster="media/${r.file}.jpg" data-src="media/${r.file}.mp4"></video></div>`).join('');
  const vcards = $$('.vcard-r', stage);
  let cur = 0;
  function text() {
    $$('.reel', row).forEach((b, i) => { $('.reel-name', b).textContent = nm(REELS[i].id); b.setAttribute('aria-label', nm(REELS[i].id)); });
    const id = REELS[cur].id;
    $('#viewerName').textContent = nm(id);
    $('#viewerType').textContent = tp(id);
    setWa($('#viewerWa'), waSaree(id));
    setHeart($('#viewerFav'), id);
  }
  function layout() {
    vcards.forEach((c, i) => {
      const d = i - cur, ad = Math.abs(d);
      c.style.transform = `translateX(-50%) translateX(${d * 82}%) rotateY(${d * -30}deg) scale(${d ? 0.8 : 1})`;
      c.style.opacity = ad > 1 ? 0 : (d ? 0.45 : 1);
      c.style.zIndex = 10 - ad;
      const v = $('video', c);
      if (d === 0 && viewerOpen) {
        if (!v.getAttribute('src')) v.src = v.dataset.src;
        v.currentTime = 0;
        const p = v.play(); if (p) p.catch(() => {});
      } else v.pause();
    });
    text();
  }
  function open(i) {
    cur = i; viewerOpen = true;
    $$('.reel video', row).forEach(v => v.pause());
    viewer.classList.add('open'); viewer.setAttribute('aria-hidden', 'false');
    lockScroll(); layout();
  }
  function close() {
    viewerOpen = false;
    viewer.classList.remove('open'); viewer.setAttribute('aria-hidden', 'true');
    $$('video', stage).forEach(v => v.pause());
    lockScroll();
  }
  viewer._close = close;
  const go = step => { const k = cur + step; if (k >= 0 && k < vcards.length) { cur = k; layout(); } };
  $$('.reel', row).forEach(b => b.addEventListener('click', () => open(+b.dataset.i)));
  $('#viewerX').addEventListener('click', close);
  $('#viewerNext').addEventListener('click', () => go(1));
  $('#viewerPrev').addEventListener('click', () => go(-1));
  onSwipe(stage, () => go(1), () => go(-1));
  addEventListener('keydown', e => {
    if (!viewerOpen) return;
    if (e.key === 'ArrowRight') go(1);
    if (e.key === 'ArrowLeft') go(-1);
  });
  onLang(text);
})();

/* ---------- THE BRIDAL EDIT (arch fan) + booking ---------- */
let bridalCur = 0;
(function bridal() {
  const fan = $('#fan');
  fan.innerHTML = BRIDAL.map(b => `<div class="fcard"><img src="img/${b.img}.jpg" alt="" draggable="false" loading="lazy"></div>`).join('');
  const cards = $$('.fcard', fan), n = cards.length;
  let lastTouch = 0, visible = false;
  const bname = b => lang === 'kn' ? b.kn : b.name;
  function layout() {
    cards.forEach((c, i) => {
      const d = wrapOffset(i, bridalCur, n), ad = Math.abs(d);
      c.style.transform = `rotate(${d * 13}deg) scale(${d ? 0.86 : 1})`;
      c.style.zIndex = 50 - ad;
      c.style.opacity = ad > 2 ? 0 : 1;
      $('img', c).alt = bname(BRIDAL[i]);
    });
    $('#fanName').textContent = bname(BRIDAL[bridalCur]);
  }
  const go = step => { bridalCur = (bridalCur + step + n) % n; layout(); };
  onSwipe(fan, () => { lastTouch = Date.now(); go(1); }, () => { lastTouch = Date.now(); go(-1); });
  cards.forEach((c, i) => c.addEventListener('click', () => { lastTouch = Date.now(); if (i !== bridalCur) { bridalCur = i; layout(); } }));
  whenVisible(fan, () => { visible = true; }, () => { visible = false; });
  setInterval(() => { if (visible && Date.now() - lastTouch > 6000 && !document.body.classList.contains('modal-open')) go(1); }, 3600);
  onLang(layout);

  // booking form
  const today = new Date();
  const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  $('#bkDate').min = iso(today);
  $('#fanBook').addEventListener('click', () => {
    $('#bkSaree').value = BRIDAL[bridalCur].name;
    $('#bkSaree').dataset.b = bridalCur + 1;
    $('#bkErr').textContent = '';
    openSheet($('#bookSheet'));
  });
})();

/* ---------- chips + forms ---------- */
$$('.chips').forEach(group => {
  const multi = group.classList.contains('multi');
  group.addEventListener('click', e => {
    const c = e.target.closest('.chip'); if (!c) return;
    if (multi) c.classList.toggle('is-on');
    else $$('.chip', group).forEach(x => x.classList.toggle('is-on', x === c ? !x.classList.contains('is-on') : false));
    vib(5);
  });
});
const chipVals = group => $$('.chip.is-on', group).map(c => c.dataset.v);
function flag(el) { el.classList.remove('invalid'); void el.offsetWidth; el.classList.add('invalid'); setTimeout(() => el.classList.remove('invalid'), 1600); }
function sendWa(lines) { window.open(waLink(lines.filter(Boolean).join('\n')), '_blank', 'noopener'); }

$('#bookForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = $('#bkName'), date = $('#bkDate');
  const bad = [name, date].filter(x => !x.value.trim());
  if (bad.length) { bad.forEach(flag); $('#bkErr').textContent = t('err_book'); return; }
  $('#bkErr').textContent = '';
  const time = chipVals($('#bkTime'))[0], people = chipVals($('#bkPeople'))[0];
  const d = new Date(date.value + 'T00:00:00');
  const dateTxt = isNaN(d) ? date.value : d.toLocaleDateString(lang === 'kn' ? 'kn-IN' : 'en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  sendWa([
    t('msg_book'),
    t('m_name') + ': ' + name.value.trim(),
    t('m_date') + ': ' + dateTxt,
    time ? t('m_time') + ': ' + t('t_' + time + '_full') : '',
    people ? t('m_people') + ': ' + people : '',
    $('#bkSaree').value.trim() ? t('m_liked') + ': ' + $('#bkSaree').value.trim() : '',
    $('#bkSaree').value.trim() === BRIDAL[(+$('#bkSaree').dataset.b || 1) - 1].name ? t('msg_book_photo') + ': ' + BASE + 's/b' + ($('#bkSaree').dataset.b || 1) + '.html' : ''
  ]);
});

$('#whForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = $('#whName'), town = $('#whTown');
  const bad = [name, town].filter(x => !x.value.trim());
  if (bad.length) { bad.forEach(flag); $('#whErr').textContent = t('err_wh'); return; }
  const need = chipVals($('#whNeed'));
  if (!need.length) { flag($('#whNeed')); $('#whErr').textContent = t('err_need'); return; }
  $('#whErr').textContent = '';
  const qty = chipVals($('#whQty'))[0];
  sendWa([
    t('msg_whole'),
    t('m_name') + ': ' + name.value.trim(),
    $('#whShop').value.trim() ? t('m_shop') + ': ' + $('#whShop').value.trim() : '',
    t('m_town') + ': ' + town.value.trim(),
    t('m_need') + ': ' + need.map(v => t('c_' + v)).join(', '),
    qty ? t('m_qty') + ': ' + qty : '',
    $('#whNote').value.trim() ? t('m_note') + ': ' + $('#whNote').value.trim() : ''
  ]);
});

/* ---------- FIND YOUR COLOUR (saree photos) ---------- */
(function colours() {
  const flow = $('#cflow'), sw = $('#swatches');
  flow.innerHTML = COLOURS.map(id => `
    <div class="cf">
      <img class="cf-photo" src="img/s${id}-shop.jpg" alt="" draggable="false" loading="lazy">
      <span class="cf-tex" style="background-image:url(img/tex-${id}.jpg)"></span>
    </div>`).join('');
  sw.innerHTML = COLOURS.map((id, i) => `<button class="sw" type="button" data-i="${i}" style="background-image:url(img/tex-${id}.jpg)"></button>`).join('');
  const cards = $$('.cf', flow), sws = $$('.sw', sw), n = cards.length;
  let cur = 0, lastTouch = 0, visible = false;
  function layout() {
    cards.forEach((c, i) => {
      const d = wrapOffset(i, cur, n), ad = Math.abs(d);
      c.style.transform = `translateX(${d * 64}%) translateZ(${-ad * 150}px) rotateY(${-d * 26}deg)`;
      c.style.zIndex = 20 - ad;
      c.style.opacity = ad > 2 ? 0 : 1;
      c.style.filter = ad ? 'brightness(.5) saturate(.8)' : 'none';
      c.classList.toggle('is-on', d === 0);
    });
    sws.forEach((s, i) => s.classList.toggle('is-on', i === cur));
    text();
  }
  function text() {
    const id = COLOURS[cur];
    $('#colName').textContent = nm(id);
    $('#colType').textContent = tp(id);
    setWa($('#colWa'), waSaree(id));
    cards.forEach((c, i) => { $('img', c).alt = nm(COLOURS[i]); });
    sws.forEach((s, i) => s.setAttribute('aria-label', nm(COLOURS[i])));
  }
  const goTo = i => { cur = (i + n) % n; layout(); };
  sws.forEach((s, i) => s.addEventListener('click', () => { lastTouch = Date.now(); goTo(i); }));
  cards.forEach((c, i) => c.addEventListener('click', () => {
    lastTouch = Date.now();
    if (i === cur) openSaree(COLOURS[i]); else goTo(i);
  }));
  onSwipe(flow, () => { lastTouch = Date.now(); goTo(cur + 1); }, () => { lastTouch = Date.now(); goTo(cur - 1); });
  whenVisible(flow, () => { visible = true; }, () => { visible = false; });
  setInterval(() => { if (visible && Date.now() - lastTouch > 6000 && !document.body.classList.contains('modal-open')) goTo(cur + 1); }, 4200);
  onLang(layout);
})();

/* ---------- REVIEWS + rate your visit ---------- */
(function reviews() {
  const STAR = '<svg class="ic"><use href="#i-star5"/></svg>';
  const starsHtml = n => Array.from({ length: 5 }, (_, i) => `<i class="${i < Math.round(n) ? 'on' : ''}">${STAR}</i>`).join('');
  if (GOOGLE_REVIEW_LINK) $('#rateGoogle').href = GOOGLE_REVIEW_LINK;
  if (REVIEW_SUMMARY) {
    $('#revSummary').hidden = false;
    $('#revScore').textContent = REVIEW_SUMMARY.rating.toFixed(1);
    $('#revStars').innerHTML = starsHtml(REVIEW_SUMMARY.rating);
    onLang(() => { $('#revCount').textContent = t('rev_count').replace('{n}', REVIEW_SUMMARY.count); });
  }
  if (REVIEWS.length) {
    const row = $('#revRow');
    row.hidden = false;
    row.innerHTML = REVIEWS.map((r, i) => `
      <article class="rev reveal" style="--i:${i}">
        <span class="stars">${starsHtml(r.stars)}</span>
        <p class="rev-text"></p>
        <div class="rev-who"><b class="rev-av"></b><span><strong></strong><small></small></span></div>
      </article>`).join('');
    $$('.rev', row).forEach((c, i) => {
      const r = REVIEWS[i];
      $('.rev-text', c).textContent = '“' + r.text + '”';
      $('.rev-av', c).textContent = (r.name || '?').trim().charAt(0).toUpperCase();
      $('strong', c).textContent = r.name || '';
      $('small', c).textContent = (r.when ? r.when + ' · ' : '') + 'Google';
    });
    let lastTouch = 0, visible = false;
    ['pointerdown', 'touchstart', 'wheel'].forEach(ev => row.addEventListener(ev, () => { lastTouch = Date.now(); }, { passive: true }));
    whenVisible(row, () => { visible = true; }, () => { visible = false; }, .4);
    setInterval(() => {
      if (!visible || Date.now() - lastTouch < 5000 || document.body.classList.contains('modal-open')) return;
      const w = row.firstElementChild.offsetWidth + 14;
      const end = row.scrollLeft + row.clientWidth >= row.scrollWidth - 4;
      row.scrollTo({ left: end ? 0 : row.scrollLeft + w, behavior: 'smooth' });
    }, 4000);
  }

  // rate your visit
  const box = $('#rateStars');
  box.innerHTML = [1, 2, 3, 4, 5].map(n => `<button type="button" role="radio" aria-checked="false" data-n="${n}" aria-label="${n}">${STAR}</button>`).join('');
  const btns = $$('button', box);
  let pick = 0;
  function paint(n, hover) {
    btns.forEach((b, i) => { b.classList.toggle('on', i < n); if (!hover) b.setAttribute('aria-checked', i === n - 1 ? 'true' : 'false'); });
    $('#rateLabel').textContent = n ? t('rate_labels')[n - 1] : t('rate_hint');
  }
  btns.forEach(b => {
    b.addEventListener('click', () => {
      pick = +b.dataset.n; paint(pick); vib(8);
      btns.slice(0, pick).forEach((x, i) => { x.classList.remove('pop'); setTimeout(() => { void x.offsetWidth; x.classList.add('pop'); }, i * 60); });
      $('#rateErr').textContent = '';
    });
    b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') paint(+b.dataset.n, true); });
    b.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') paint(pick, true); });
  });
  onLang(() => paint(pick, true));
  $('#rateSend').addEventListener('click', () => {
    if (!pick) { $('#rateErr').textContent = t('rate_err'); flag(box); return; }
    const text = $('#rateText').value.trim();
    sendWa([t('msg_rate').replace('{stars}', '⭐'.repeat(pick)).replace('{n}', pick), text ? '"' + text + '"' : '']);
  });
})();

/* ---------- INSTAGRAM grid ---------- */
(function insta() {
  $('#igGrid').innerHTML = INSTA.map((id, i) => `
    <a class="ig reveal" style="--i:${i}" target="_blank" rel="noopener" href="https://www.instagram.com/sri_vijayalaxmi_textiles_rnr_/" aria-label="Instagram">
      <img src="img/ig-${id}.jpg" alt="" loading="lazy">${ICON('ig')}
    </a>`).join('');
})();

/* ---------- open now / closed (shop time, India) ---------- */
(function openNow() {
  const pill = $('#openPill');
  function update() {
    const now = new Date();
    const ist = new Date(now.getTime() + (now.getTimezoneOffset() + 330) * 60000);
    const mins = ist.getHours() * 60 + ist.getMinutes();
    const open = mins >= 630 && mins < 1230;
    pill.classList.toggle('closed', !open);
    $('#openText').textContent = t(open ? 'open_now' : 'closed_now');
  }
  onLang(update);
  setInterval(update, 60000);
})();

/* ---------- gold dust (bridal) ---------- */
(function dust() {
  const cv = $('#bridalDust');
  const ctx = cv.getContext('2d');
  if (!ctx) return;
  let w = 0, h = 0, parts = [], running = false, raf = 0;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const cols = ['201,168,76', '232,201,106', '214,31,95'];
  function size() {
    w = cv.offsetWidth; h = cv.offsetHeight;
    cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    parts = Array.from({ length: 42 }, () => ({
      x: Math.random() * w, y: Math.random() * h, r: .6 + Math.random() * 1.8,
      vy: .15 + Math.random() * .35, vx: (Math.random() - .5) * .2, ph: Math.random() * 6.28, c: cols[Math.random() < .8 ? (Math.random() < .5 ? 0 : 1) : 2]
    }));
  }
  function frame(now) {
    ctx.clearRect(0, 0, w, h);
    parts.forEach(p => {
      p.y -= p.vy; p.x += p.vx + Math.sin(now / 1600 + p.ph) * .15;
      if (p.y < -5) { p.y = h + 5; p.x = Math.random() * w; }
      const a = .35 + .45 * Math.sin(now / 700 + p.ph);
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283);
      ctx.fillStyle = `rgba(${p.c},${Math.max(0, a)})`; ctx.fill();
    });
    if (running) raf = requestAnimationFrame(frame);
  }
  size();
  addEventListener('resize', size);
  whenVisible(cv, () => { if (!running) { running = true; raf = requestAnimationFrame(frame); } }, () => { running = false; cancelAnimationFrame(raf); }, 0.05);
})();

/* ---------- shared saree links (#saree-5) ---------- */
addEventListener('hashchange', () => {
  const m = location.hash.match(/^#saree-(\d+)$/);
  if (m && SAREES[+m[1]]) openSaree(+m[1]);
});

/* ---------- keyboard ---------- */
addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if ($('#zoom.open')) { $('#zoom')._close(); return; }
  if ($('#viewer.open')) { $('#viewer')._close(); return; }
  const s = $('.sheet.open'); if (s) { closeSheet(s); return; }
  if ($('#menu.open') && window._setMenu) window._setMenu(false);
});

/* ---------- start ---------- */
window.SV = { SAREES, openSaree, setLang };
applyLang();
syncFavs();
watchReveal();
