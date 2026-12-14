// index.html?reel walks through the home page on its own.
import { $, wait, clamp } from './core.js';
const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2), phone = innerWidth < 900;
const over = (ms, fn) => new Promise((r) => { const t0 = performance.now(), f = (n) => { const t = clamp((n - t0) / ms); fn(t); t < 1 ? requestAnimationFrame(f) : r(); }; requestAnimationFrame(f); });
const to = (y, ms = 1300) => { const a = scrollY; document.documentElement.style.scrollBehavior = 'auto'; return over(ms, (t) => scrollTo(0, a + (y - a) * ease(t))); };
const top = (s, extra = 0) => $(s).getBoundingClientRect().top + scrollY + extra;
const send = (el, type, x, y) => el.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: 1, button: 0 }));
await wait(2600);
{ const c = $('#sand'), r = c.getBoundingClientRect(); await over(2600, (t) => send(c, 'pointermove', r.width * (0.08 + t * 0.86), r.height * (0.68 + Math.sin(t * 9) * 0.2))); } await wait(1500);
await to(top('#five')); $('#h-what [data-v="kettle"]').click(); await wait(500); $('#h-btn').dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true, cancelable: true })); await wait(4600); $('#h-btn').dispatchEvent(new KeyboardEvent('keyup', { key: ' ', bubbles: true })); await wait(2400);
await to(top('#belt', phone ? -60 : 0)); await wait(900); { const r = $('#run').getBoundingClientRect(); send($('#run'), 'pointerdown', r.width * 0.8, r.top + 60); await over(650, (t) => send($('#run'), 'pointermove', r.width * (0.8 - 0.7 * t), r.top + 60)); send($('#run'), 'pointerup', 0, 0); } await wait(2600);
await to(top('#pull')); { const p = $('#p-range'), set = (v) => { p.value = v; p.dispatchEvent(new Event('input')); }; await over(1200, (t) => set(46 - 46 * ease(t))); await wait(500); await over(3000, (t) => set(100 * ease(t))); } await wait(1300);
await to(top('#slot', phone ? -60 : 0)); for (let i = 0; i < 2; i++) { $('#lever').click(); await wait(3100); }
await to(document.documentElement.scrollHeight - innerHeight, 1600); await wait(4200); $('#f-turn').click();
