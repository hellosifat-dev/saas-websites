// Shared by every page: helpers, the syrup menu, forms, small sounds and page transitions.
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
export function menu(open) { if (!btn) return; clearTimeout(t0); btn.setAttribute('aria-expanded', open); $('span', btn).textContent = open ? 'Close' : 'Menu'; if (open) { nav.classList.add('there'); void nav.offsetWidth; nav.classList.add('open'); } else { nav.classList.remove('open'); t0 = setTimeout(() => nav.classList.remove('there'), reduced ? 0 : 560); } document.body.classList.toggle('menu-open', open); dispatchEvent(new CustomEvent('menu', { detail: open })); }
btn?.addEventListener('click', () => menu(btn.getAttribute('aria-expanded') !== 'true'));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && btn?.getAttribute('aria-expanded') === 'true') { menu(false); btn.focus(); } });
nav?.addEventListener('click', (e) => { const a = e.target.closest('a'); if (a && a.hash && a.pathname === location.pathname) menu(false); });
matchMedia('(min-width: 860px)').addEventListener('change', (e) => e.matches && menu(false));
addEventListener('pageshow', (e) => { if (e.persisted) menu(false); });
for (const n of ['pagereveal', 'pageswap']) addEventListener(n, (e) => { e.viewTransition?.ready.catch(() => {}); e.viewTransition?.finished.catch(() => {}); });

/* ---------- sound: off until asked for ---------- */
let ac = null, on = store.get('sound', false); const sb = $('#sound');
const label = () => { if (sb) { sb.setAttribute('aria-pressed', on); sb.textContent = on ? 'Sound on' : 'Sound off'; } }; label();
sb?.addEventListener('click', () => { on = !on; store.set('sound', on); label(); if (on) blip([520, 700]); });
export function blip(notes, len = 0.09, type = 'triangle') { if (!on) return; try { ac ??= new AudioContext(); if (ac.state === 'suspended') ac.resume(); notes.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * len; o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 1.12, t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.14, t + 0.012); g.gain.exponentialRampToValueAtTime(0.001, t + len * 1.5); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len * 1.6); }); } catch { /* no audio here */ } }
export const babble = (text) => blip(Array.from({ length: Math.min(7, Math.max(2, Math.round(text.length / 5))) }, () => 360 + Math.random() * 260), 0.085);
/** Real Bangla speech, only where the device has a Bangla voice. */
let voice = null; const find = () => { voice = speechSynthesis.getVoices().find((v) => /^bn/i.test(v.lang)) || null; document.documentElement.classList.toggle('has-voice', !!voice); };
if ('speechSynthesis' in window) { find(); speechSynthesis.addEventListener?.('voiceschanged', find); }
export function speak(bn) { if (!voice) return false; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(bn); u.voice = voice; u.lang = voice.lang; u.rate = 0.8; speechSynthesis.speak(u); return true; }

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
