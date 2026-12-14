// Shared by every page: helpers, the clock, the menu, forms, small sounds, the sand at the foot of the page.
import { Sand, onscreen } from './sand.js';
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const isReel = new URLSearchParams(location.search).has('reel');
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const wait = (ms) => new Promise((r) => setTimeout(r, ms));
export const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[m]);
export const SAND = ['#ffc62e', '#ffb71c', '#ffd65c', '#ff9f2a', '#ffe9a6'];
export const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('nearly-' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('nearly-' + k, JSON.stringify(v)); } catch { /* private window */ } } };
const ses = { get(k) { try { return sessionStorage.getItem('nearly-' + k); } catch { return null; } }, set(k, v) { try { sessionStorage.setItem('nearly-' + k, v); } catch { /* private window */ } } };
export const first = (() => { const f = !ses.get('seen'); ses.set('seen', '1'); return f; })();

/* ---------- the clock: how long this visit has lasted, over all pages ---------- */
let spent = Number(ses.get('spent')) || 0; const chip = $('#clock'); export const seconds = () => Math.floor(spent);
export const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const tick = () => { if (!document.hidden) { spent += 1; ses.set('spent', spent); } if (chip) chip.textContent = mmss(spent); dispatchEvent(new CustomEvent('second')); }; if (chip) chip.textContent = mmss(spent); setInterval(tick, 1000);

/* ---------- phone menu: columns of sand rise and the rows flip over like a departure board ---------- */
const btn = $('.menu-btn'), nav = $('#nav'); let t0;
export function menu(open) { if (!btn) return; clearTimeout(t0); btn.setAttribute('aria-expanded', open); $('span', btn).textContent = open ? 'Close' : 'Menu'; if (open) { nav.classList.add('there'); void nav.offsetWidth; nav.classList.add('open'); } else { nav.classList.remove('open'); t0 = setTimeout(() => nav.classList.remove('there'), reduced ? 0 : 620); } document.body.classList.toggle('menu-open', open); }
btn?.addEventListener('click', () => menu(btn.getAttribute('aria-expanded') !== 'true'));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && btn?.getAttribute('aria-expanded') === 'true') { menu(false); btn.focus(); } });
matchMedia('(min-width: 900px)').addEventListener('change', (e) => e.matches && menu(false));
addEventListener('pageshow', (e) => { if (e.persisted) menu(false); });
for (const n of ['pagereveal', 'pageswap']) addEventListener(n, (e) => { e.viewTransition?.ready.catch(() => {}); e.viewTransition?.finished.catch(() => {}); });

/* ---------- loaders that nobody can see do not run ---------- */
const seen = new IntersectionObserver((l) => l.forEach((e) => e.target.classList.toggle('off', !e.isIntersecting)), { rootMargin: '40px' });
const watch = (n) => { if (n.matches?.('.ld, .pv, .ring, #mk-live, .c-scr')) seen.observe(n); n.querySelectorAll?.('.ld, .pv, .ring, #mk-live, .c-scr').forEach((e) => seen.observe(e)); }; watch(document.body);
new MutationObserver((l) => l.forEach((m) => m.addedNodes.forEach(watch))).observe($('#main'), { childList: true, subtree: true });

/* ---------- sound: off until asked for ---------- */
let ac = null, on = store.get('sound', false); const sb = $('#sound');
const label = () => { if (sb) { sb.setAttribute('aria-pressed', on); sb.textContent = on ? 'Sound on' : 'Sound off'; } }; label();
sb?.addEventListener('click', () => { on = !on; store.set('sound', on); label(); if (on) ding(); });
export function blip(notes, len = 0.09, type = 'triangle', vol = 0.12) { if (!on) return; try { ac ??= new AudioContext(); if (ac.state === 'suspended') ac.resume(); notes.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * len; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.001, t + len * 2.4); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len * 2.5); }); } catch { /* no audio here */ } }
export const ding = () => blip([784, 622], 0.26, 'sine', 0.2);

/* ---------- which way the phone is held, and whether it is shaken ---------- */
export function motion(onTilt, onShake) { let live = false; return async () => { if (live || !('DeviceMotionEvent' in window)) return false; live = true; try { if (DeviceMotionEvent.requestPermission && (await DeviceMotionEvent.requestPermission()) !== 'granted') return false; } catch { return false; } let last = 0; addEventListener('devicemotion', (e) => { const g = e.accelerationIncludingGravity, a = e.acceleration, n = performance.now(); if (g && g.x !== null && Math.hypot(g.x, g.y) > 3) { const s = /iP(hone|ad|od)/.test(navigator.userAgent) ? -1 : 1; onTilt?.(g.x * s, g.y * s); } if (a && a.x !== null && Math.hypot(a.x, a.y, a.z) > 14 && n - last > 600) { last = n; onShake?.(); } }); return true; }; }

/* ---------- forms: check, explain, confirm on the page. Nothing is sent anywhere. ---------- */
const RULES = { name: [(v) => v.trim().length > 1, 'We need a name to call out.'], email: [(v) => /^\S+@\S+\.\S{2,}$/.test(v), 'That email address looks incomplete.'], what: [(v) => v.trim().length > 9, 'Tell us a little more: what are people waiting for?'] };
export function form(el, done) { const all = () => $$('input,textarea,select', el), check = (f) => { const r = RULES[f.name]; if (!r) return true; const ok = r[0](f.value), m = $(`#${f.id}-e`); f.setAttribute('aria-invalid', !ok); if (m) m.textContent = ok ? '' : r[1]; return ok; }; all().forEach((f) => { f.addEventListener('blur', () => f.value && check(f)); f.addEventListener('input', () => f.getAttribute('aria-invalid') === 'true' && check(f)); }); el.addEventListener('submit', (e) => { e.preventDefault(); const bad = all().filter((f) => !check(f)); if (bad.length) return bad[0].focus(); done(Object.fromEntries(new FormData(el)), el); }); }
export const seg = (root, fn) => { const b = $$('button', root); b.forEach((x) => x.addEventListener('click', () => { b.forEach((y) => y.setAttribute('aria-pressed', y === x)); fn(x.dataset.v, x); })); };
export async function copy(text, b) { const old = b.dataset.t ??= b.textContent; let ok = true; try { await navigator.clipboard.writeText(text); } catch { const t = document.createElement('textarea'); t.value = text; t.style.cssText = 'position:fixed;opacity:0'; document.body.append(t); t.select(); ok = document.execCommand('copy'); t.remove(); } b.textContent = ok ? 'Copied' : 'Select the code and copy it'; blip([660, 880]); setTimeout(() => (b.textContent = old), 1800); return ok; }

/* ---------- numbers and words in sand ---------- */
export const fontReady = document.fonts.load('40px Boldonse', '0123456789%').catch(() => {});
/** Paint lines of text so that they fill a box: x, y, width, height in CSS pixels. */
export const text = (lines, bx, by, bw, bh) => (x) => { x.font = '100px Boldonse, sans-serif'; x.textBaseline = 'alphabetic'; const m = lines.map((l) => x.measureText(l)), w = Math.max(...m.map((a) => a.actualBoundingBoxLeft + a.actualBoundingBoxRight)), h = Math.max(...m.map((a) => a.actualBoundingBoxAscent + Math.max(0, a.actualBoundingBoxDescent))), gap = h * 0.16, k = Math.min(bw / w, bh / (h * lines.length + gap * (lines.length - 1))); x.font = `${100 * k}px Boldonse, sans-serif`; const top = by + (bh - (h * lines.length + gap * (lines.length - 1)) * k) / 2; lines.forEach((l, i) => x.fillText(l, bx + (bw - (m[i].actualBoundingBoxRight - m[i].actualBoundingBoxLeft) * k) / 2, top + (m[i].actualBoundingBoxAscent + i * (h + gap)) * k)); };

/* ---------- the foot of every page: the time you spent here has been falling as sand ---------- */
const foot = $('.foot'), fc = $('#f-sand');
if (fc) {
  const phone = innerWidth < 900, s = new Sand(fc, { grain: phone ? 4 : 5, colors: SAND, wall: '#ffffff' }), PER = phone ? 30 : 90, MAX = phone ? 5200 : 17000; let poured = 0, up = false, acc = 0;
  const walls = async () => { await fontReady; const w = fc.clientWidth, h = fc.clientHeight; s.walls(text(phone ? ['Nearly', 'there'] : ['Nearly there'], w * 0.05, h * (phone ? 0.47 : 0.36), w * 0.9, h * (phone ? 0.33 : 0.34))); };
  const say = () => { $('#f-time').textContent = spent < 60 ? `${seconds()} seconds` : `${Math.floor(spent / 60)} min ${Math.floor(spent % 60)} s`; }; say(); addEventListener('second', say); walls();
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (s.size()) walls(); }, 200); });
  onscreen(fc, (dt) => { const want = Math.min(MAX, spent * PER), left = want - poured, w = fc.clientWidth; if (!up && left > 0) { acc += Math.min(left, Math.max(PER, left * 0.5) * dt); const n = Math.floor(acc); acc -= n; for (let i = 0; i < n; i++) s.put((w / s.grain) * (0.5 + (Math.random() - 0.5) * (Math.random() < 0.5 ? 0.02 : 0.86)), Math.random() * 3); poured += n; } if (!reduced || (s.tick || 0) < 900) { s.step(); s.step(); } s.draw(dt); });
  const at = (e) => { const r = fc.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }; let lx, ly; foot.addEventListener('pointermove', (e) => { const [x, y] = at(e); if (lx !== undefined) s.push(x, y, x - lx, y - ly, 26); lx = x; ly = y; });
  $('#f-turn').addEventListener('click', async () => { if (up) return; up = true; s.turn(4); blip([392, 494, 587, 784], 0.08); await wait(reduced ? 0 : 1050); scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }); dispatchEvent(new CustomEvent('turned')); await wait(1600); s.turn(0); up = false; });
}
