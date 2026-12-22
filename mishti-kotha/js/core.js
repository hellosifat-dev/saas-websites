// Shared by every page: helpers, the syrup menu, forms, small sounds and page transitions.
import * as rec from './voice.js?v=k4';
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const isReel = new URLSearchParams(location.search).has('reel');
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const wait = (ms) => new Promise((r) => setTimeout(r, ms));
export const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[m]);
export const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('mishti-' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('mishti-' + k, JSON.stringify(v)); } catch { /* private window */ } } };
export const first = (() => { try { const f = !sessionStorage.getItem('mishti'); sessionStorage.setItem('mishti', '1'); return f; } catch { return false; } })();
export const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
let lastPick; export const pick = (a) => { const b = a.length > 1 ? a.filter((x) => x !== lastPick) : a; return (lastPick = b[Math.floor(Math.random() * b.length)]); };

/* ---------- phone menu: syrup runs down the screen and the teacher swims in it ---------- */
const btn = $('.menu-btn'), nav = $('#nav'); let t0;
export function menu(open) { if (!btn) return; clearTimeout(t0); btn.setAttribute('aria-expanded', open); $('span', btn).textContent = open ? T('বন্ধ', 'Close') : T('মেনু', 'Menu'); if (open) { nav.classList.add('there'); void nav.offsetWidth; nav.classList.add('open'); } else { nav.classList.remove('open'); t0 = setTimeout(() => nav.classList.remove('there'), reduced ? 0 : 560); } document.body.classList.toggle('menu-open', open); dispatchEvent(new CustomEvent('menu', { detail: open })); }
btn?.addEventListener('click', () => menu(btn.getAttribute('aria-expanded') !== 'true'));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && btn?.getAttribute('aria-expanded') === 'true') { menu(false); btn.focus(); } });
nav?.addEventListener('click', (e) => { const a = e.target.closest('a'); if (a && a.hash && a.pathname === location.pathname) menu(false); });
matchMedia('(min-width: 860px)').addEventListener('change', (e) => e.matches && menu(false));
addEventListener('pageshow', (e) => { if (e.persisted) menu(false); });
for (const n of ['pagereveal', 'pageswap']) addEventListener(n, (e) => { e.viewTransition?.ready.catch(() => {}); e.viewTransition?.finished.catch(() => {}); });

/* ---------- the grown-up words come in বাংলা or English. The Bangla being learnt is always Bangla. ---------- */
const H = document.documentElement;
export let ui = H.dataset.ui === 'en' ? 'en' : 'bn';
/** Pick the text for the current language. */
export const T = (bn, en) => (ui === 'en' ? en : bn);
export function setUi(v) { ui = v === 'en' ? 'en' : 'bn'; H.dataset.ui = ui; H.lang = ui; store.set('ui', ui); label(); dispatchEvent(new CustomEvent('ui', { detail: ui })); }
$$('.ui-btn').forEach((b) => b.addEventListener('click', () => setUi(ui === 'en' ? 'bn' : 'en')));

/* ---------- sound: on unless a grown-up turned it off ---------- */
let ac = null, on = store.get('sound', true); const sb = $('#sound');
function label() { if (btn) $('span', btn).textContent = btn.getAttribute('aria-expanded') === 'true' ? T('বন্ধ', 'Close') : T('মেনু', 'Menu'); if (sb) { sb.setAttribute('aria-pressed', on); sb.querySelector('span').textContent = on ? T('শব্দ চালু', 'Sound on') : T('শব্দ বন্ধ', 'Sound off'); } } label();
export const soundOn = () => on;
export function setSound(v) { on = !!v; store.set('sound', on); label(); if (!on) hush(); }
sb?.addEventListener('click', () => { setSound(!on); if (on) blip([520, 700]); });
export function blip(notes, len = 0.09, type = 'triangle') { if (!on) return; try { ac ??= new AudioContext(); if (ac.state === 'suspended') ac.resume(); notes.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * len; o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 1.12, t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.14, t + 0.012); g.gain.exponentialRampToValueAtTime(0.001, t + len * 1.5); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len * 1.6); }); } catch { /* no audio here */ } }
export const babble = (text) => blip(Array.from({ length: Math.min(7, Math.max(2, Math.round(text.length / 5))) }, () => 360 + Math.random() * 260), 0.085);

/* ---------- talking: a recorded voice first (see voice.js), then the browser's own Bangla voice where the device has one ---------- */
const can = 'speechSynthesis' in window; let vb = null, ve = null;
const find = () => { const v = speechSynthesis.getVoices(); vb = v.find((x) => /^bn[-_]BD/i.test(x.lang)) || v.find((x) => /^bn/i.test(x.lang)) || null; ve = v.find((x) => /^en[-_](GB|IN)/i.test(x.lang)) || v.find((x) => /^en/i.test(x.lang)) || null; H.classList.toggle('has-voice', canSay()); dispatchEvent(new CustomEvent('voices')); };
if (can) { find(); speechSynthesis.addEventListener?.('voiceschanged', find); }
/** Which voices this device has: { bn, en } names, or null. */
export const voices = () => ({ bn: vb ? `${vb.name} (${vb.lang})` : null, en: ve ? ve.name : null });
export const rate = () => store.get('rate', 0.85);
/** Can the child hear Bangla right now? If not, the pages show a picture of what is asked. */
export function canSay() { return on && !!(rec.chosen() || vb); }
let turn = 0;
/** Say something out loud. Bangla by default. Resolves true when it was heard to the end. */
export function speak(text, lang = 'bn', { queue = false, slow = 1 } = {}) {
  text = String(text || '').replace(/<[^>]+>/g, '').trim(); if (!on || !text) return Promise.resolve(false); if (!queue) hush(); const mine = turn;
  if (lang === 'bn' && rec.chosen()) return rec.play(text, clamp((rate() / 0.85) * slow, 0.6, 1.3)).then((r) => (r !== null ? r : mine === turn ? aloud(text, lang, slow, mine) : false));
  return aloud(text, lang, slow, mine);
}
function aloud(text, lang, slow, mine) {
  const v = lang === 'bn' ? vb : ve; if (!can || !v) return Promise.resolve(false);
  return new Promise((done) => { const u = new SpeechSynthesisUtterance(text); u.voice = v; u.lang = v.lang; u.rate = rate() * slow * (lang === 'bn' ? 1 : 1.08); u.pitch = 1.12; let over = false; const end = (ok) => { if (!over) { over = true; done(ok && mine === turn); } }; u.onend = () => end(true); u.onerror = () => end(false); setTimeout(() => end(true), 1500 + (text.length * 160) / u.rate); speechSynthesis.speak(u); });
}
/** Stop talking now. */
export const hush = () => { turn++; rec.stop(); if (can) speechSynthesis.cancel(); };
export const warm = rec.warm, mouth = rec.mouth;

/* ---------- shaking the phone ---------- */
export function shaker(fn) { let live = false; return async () => { if (live || !('DeviceMotionEvent' in window)) return; live = true; try { if (DeviceMotionEvent.requestPermission && (await DeviceMotionEvent.requestPermission()) !== 'granted') return; } catch { return; } let last = 0; addEventListener('devicemotion', (e) => { const a = e.acceleration; if (!a || a.x === null) return; const m = Math.hypot(a.x, a.y, a.z), n = performance.now(); if (m > 13 && n - last > 450) { last = n; fn(Math.min(1.5, m / 18)); } }); }; }

/* ---------- forms: check, explain, confirm on the page. Nothing is sent anywhere. ---------- */
const RULES = { name: [(v) => v.trim().length > 1, 'What should your teacher call you?'], email: [(v) => /^\S+@\S+\.\S{2,}$/.test(v), 'That email address looks incomplete.'], password: [(v) => v.length > 7, 'Eight characters or more. Nobody is looking.'] };
export function form(el, done) {
  const all = () => $$('input,textarea', el), check = (f) => { const r = RULES[f.name]; if (!r) return true; const ok = r[0](f.value), m = $(`#${f.id}-e`); f.setAttribute('aria-invalid', !ok); if (m) m.textContent = ok ? '' : r[1]; return ok; };
  all().forEach((f) => { f.addEventListener('blur', () => f.value && check(f)); f.addEventListener('input', () => f.getAttribute('aria-invalid') === 'true' && check(f)); });
  el.addEventListener('submit', (e) => { e.preventDefault(); const bad = all().filter((f) => !check(f)); if (bad.length) { el.dispatchEvent(new CustomEvent('bad')); return bad[0].focus(); } done(Object.fromEntries(new FormData(el)), el); });
}
export function save(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
export const seg = (root, fn) => { const b = $$('button', root); b.forEach((x) => x.addEventListener('click', () => { b.forEach((y) => y.setAttribute('aria-pressed', y === x)); fn(x.dataset.v, x); })); };

/* ---------- works offline once opened: see sw.js ---------- */
if ('serviceWorker' in navigator && location.protocol === 'https:' && !isReel) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
