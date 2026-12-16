// What every children's page shares: the child's age, the sweet jar, help when a child is stuck, and a shower of sweets.
import { $, $$, store, blip, reduced, T, voices } from './core.js?v=k3';

/* ---------- age, set by a grown-up in the parents' room ---------- */
export const AGES = {
  s: { choices: 2, max: 5, pass: 0.74, stray: 0.55, score: false },
  m: { choices: 3, max: 10, pass: 0.9, stray: 0.34, score: true },
  l: { choices: 4, max: 10, pass: 0.93, stray: 0.28, score: true },
};
export const ageKey = () => (AGES[store.get('age', 'm')] ? store.get('age', 'm') : 'm');
export const age = () => AGES[ageKey()];
document.documentElement.dataset.age = ageKey();

/* ---------- a picture in Golla's bubble when the words can't be heard ----------
   The youngest always see the picture. Older children on a device with no Bangla voice see a peek at part of it, so it is still a game. */
export function hint(w) {
  if (!w) return null; const s = ageKey() === 's'; if (!s && voices().bn) return null; if (w.c) return { c: w.c };
  const img = w.img || w.pic; if (!img) return null; return s ? img : { src: img, x: Math.round(32 + Math.random() * 36), y: Math.round(32 + Math.random() * 36) };
}

/* ---------- the sweet jar: every finished thing drops a sweet in ---------- */
export const JAR = {
  golla: { img: 'img/ball.webp', bn: 'রসগোল্লা', en: 'Rosogolla', why: ['ফল খাওয়ালে', 'for feeding fruit'] },
  laddu: { img: 'img/s-laddu.webp', bn: 'লাড্ডু', en: 'Laddu', why: ['অক্ষর লিখলে বা চিনলে', 'for a letter written or found'] },
  chomchom: { img: 'img/s-chomchom.webp', bn: 'চমচম', en: 'Chomchom', why: ['ঠিকঠাক গুনলে বা মেলালে', 'for counting or comparing right'] },
  kalojam: { img: 'img/s-kalojam.webp', bn: 'কালোজাম', en: 'Kalojam', why: ['পাঁচটা ছবি খুঁজে পেলে', 'for five pictures found'] },
  malai: { img: 'img/s-malai.webp', bn: 'রসমালাই', en: 'Roshmalai', why: ['পুরো ছড়া শুনলে', 'for a whole rhyme'] },
  shondesh: { img: 'img/s-shondesh.webp', bn: 'সন্দেশ', en: 'Shondesh', why: ['খেলা শেষ করলে', 'for finishing the game'] },
};
const FROM = { feed: 'golla', letter: 'laddu', first: 'laddu', more: 'chomchom', number: 'chomchom', find: 'kalojam', rhyme: 'malai', game: 'shondesh' };
export const jar = () => ({ ...Object.fromEntries(Object.keys(JAR).map((k) => [k, 0])), ...store.get('jar', {}) });
export const total = () => Object.values(jar()).reduce((a, b) => a + b, 0);
export const bnNum = (n) => String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);
const head = $('#jar'), headN = $('#jar-n');
const show = () => { if (headN) headN.textContent = bnNum(total()); if (head) head.setAttribute('aria-label', T(`মিষ্টির বয়াম, ${bnNum(total())}টা মিষ্টি`, `Sweet jar, ${total()} sweets`)); };
show(); addEventListener('ui', show);

/** A sweet for something finished: it flies from `from` (an element) into the jar in the header. */
export function drop(why, from) {
  const k = FROM[why] || 'golla', j = jar(); j[k]++; store.set('jar', j);
  // the header scrolls away on big screens: the jar then peeks in at the corner to catch the sweet
  let peek = false; if (head && head.offsetParent) { const r = head.getBoundingClientRect(); if (r.bottom < 4 || r.top > innerHeight) { head.classList.add('peek'); peek = true; } }
  const done = () => { show(); head?.classList.remove('pop'); void head?.offsetWidth; head?.classList.add('pop'); blip([660, 990], 0.07); dispatchEvent(new CustomEvent('jar', { detail: k })); if (peek) setTimeout(() => head.classList.remove('peek'), 1600); };
  const to = head && head.offsetParent ? head.getBoundingClientRect() : null, at = from?.getBoundingClientRect?.();
  if (reduced || !to || !at) { done(); return k; }
  const im = new Image(); im.src = JAR[k].img; im.alt = ''; im.className = 'fly-sweet'; const x0 = at.left + at.width / 2 - 28, y0 = at.top + at.height / 2 - 28, x1 = to.left + to.width / 2 - 28, y1 = to.top + to.height / 2 - 28;
  im.style.left = x0 + 'px'; im.style.top = y0 + 'px'; document.body.append(im);
  im.animate([{ transform: 'translate(0,0) scale(.4)' }, { transform: `translate(${(x1 - x0) * 0.4}px, ${Math.min(y1, y0) - y0 - 140}px) scale(1.1)`, offset: 0.45 }, { transform: `translate(${x1 - x0}px, ${y1 - y0}px) scale(.35)` }], { duration: 900, easing: 'cubic-bezier(.3,.1,.3,1)' }).finished.then(() => { im.remove(); done(); });
  return k;
}

/* ---------- help when stuck: ask again, then show which one ---------- */
/** Calls `again` after a quiet spell, then `hint`, then `again` once more. Any touch or key starts the wait again. */
export function stuck({ again, hint, ms = 7000 }) {
  let t = [], live = false;
  const clear = () => { t.forEach(clearTimeout); t = []; };
  const arm = () => { clear(); if (!live) return; t.push(setTimeout(() => again?.(), ms), setTimeout(() => hint?.(), ms * 2), setTimeout(() => again?.(), ms * 3.4)); };
  const any = () => arm();
  addEventListener('pointerdown', any, true); addEventListener('keydown', any, true);
  return { start() { live = true; arm(); }, stop() { live = false; clear(); } };
}
/** Make one element jiggle so a child sees where to tap. */
export function wiggle(el) { if (!el) return; el.classList.remove('hint'); void el.offsetWidth; el.classList.add('hint'); setTimeout(() => el.classList.remove('hint'), 2600); }

/* ---------- a shower of sweets for a big finish ---------- */
export function rain(n = 26) {
  blip([520, 660, 880, 1040, 1320], 0.07); if (reduced) return;
  const box = document.createElement('div'), keys = Object.keys(JAR); box.className = 'rain'; box.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < n; i++) { const im = new Image(); im.src = JAR[keys[i % keys.length]].img; im.alt = ''; im.style.left = Math.random() * 96 + 'vw'; im.style.animationDelay = Math.random() * 0.9 + 's'; im.style.setProperty('--r', (Math.random() * 720 - 360) + 'deg'); im.style.width = 40 + Math.random() * 40 + 'px'; box.append(im); }
  document.body.append(box); setTimeout(() => box.remove(), 3600);
}

/* ---------- the jar on the home page, piled with what was earned ---------- */
export function pile(el, list) {
  if (!el) return; const j = jar(), all = Object.entries(j).flatMap(([k, v]) => Array.from({ length: Math.min(v, 30) }, () => k)), shown = all.slice(-60).map((k, i) => [k, (i * 7919) % 97]).sort((a, b) => a[1] - b[1]).map((x) => x[0]);
  // a loose heap, not neat rows: each row sits a little off the one below
  el.innerHTML = ''; shown.forEach((k, i) => { const im = new Image(); im.src = JAR[k].img; im.alt = ''; im.loading = 'lazy'; const row = Math.floor(i / 6), col = i % 6, j = ((i * 53) % 9) - 4; im.style.left = (col * 15.5 + (row % 2) * 7 + 1 + j * 0.5) + '%'; im.style.bottom = (row * 10.5 + Math.abs(j) * 0.6) + '%'; im.style.rotate = ((i * 47) % 70 - 35) + 'deg'; im.style.zIndex = row; el.append(im); });
  if (list) list.innerHTML = Object.entries(JAR).map(([k, s]) => `<li><img src="${s.img}" alt="" width="160" height="160" loading="lazy"><span><b lang="bn">${s.bn}</b> <small>${T(s.why[0], s.why[1])}</small></span><output>${bnNum(j[k])}</output></li>`).join('');
}

/* ---------- time for a break: after the minutes a grown-up chose, Golla asks for a rest ----------
   Play time counts only while the page is in front, across pages, for this visit. A grown-up holds the button to carry on. */
(() => {
  const mins = +store.get('break', 0), cls = document.body.classList; if (!mins || cls.contains('p-par') || cls.contains('p-reel')) return;
  const K = 'mishti-play', got = () => +sessionStorage.getItem(K) || 0; let shown = false;
  setInterval(() => { if (document.hidden || shown) return; const t = got() + 5; sessionStorage.setItem(K, t); if (t >= mins * 60) rest(); }, 5000);
  function rest() {
    shown = true; const d = document.createElement('div'); d.className = 'rest'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'rest-h');
    d.innerHTML = `<div class="rest-in"><img src="img/golla.webp" alt="" width="320" height="320"><h2 id="rest-h">${T('চলো একটু বিশ্রাম নিই', 'Time for a little rest')}</h2><p>${T('চোখ দুটো একটু জিরোক। একটু পানি খাও, হাত-পা নাড়াও। পরে আবার খেলব!', 'Let your eyes rest. Have some water, stretch your arms and legs. We can play again later!')}</p><button type="button" class="hold" id="rest-go"><i></i><span>${T('বড়রা: চেপে ধরে রাখুন', 'Grown-ups: press and hold')}</span></button></div>`;
    document.body.append(d); document.documentElement.classList.add('resting'); blip([660, 520, 390], 0.06);
    try { speechSynthesis.cancel(); } catch { /* no voice */ }
    const b = d.querySelector('#rest-go'); let h; b.focus({ preventScroll: true });
    const go = () => { b.classList.add('on'); h = setTimeout(() => { sessionStorage.setItem(K, '0'); d.hidden = true; d.replaceChildren(); document.documentElement.classList.remove('resting'); shown = false; }, 2000); };
    const stop = () => { b.classList.remove('on'); clearTimeout(h); };
    b.addEventListener('pointerdown', go); b.addEventListener('pointerup', stop); b.addEventListener('pointerleave', stop); b.addEventListener('pointercancel', stop);
    b.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) go(); }); b.addEventListener('keyup', stop);
  }
})();
