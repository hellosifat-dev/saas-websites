// The unattended tour: ?reel on the home page.
import { $, wait } from './core.js?v=k2';
import { me, stage } from './teacher.js?v=k2';
export async function tour(h) {
  const go = (y, ms) => new Promise((done) => { const a = scrollY, t0 = performance.now(), f = (n) => { const k = Math.min(1, (n - t0) / ms), e = k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2; scrollTo({ top: a + (y - a) * e, behavior: 'instant' }); k < 1 ? requestAnimationFrame(f) : done(); }; requestAnimationFrame(f); }), top = (s, o = 0) => $(s).getBoundingClientRect().top + scrollY + o;
  await wait(2600); const wrong = h.bites.find((b) => b.w.k !== h.want.k); await h.eat(wrong); await wait(2300); await h.eat(h.bites.find((b) => b.w.k === h.want.k)); await wait(2300);
  await go(top('#ghor', 40), 1100); await wait(1600); await go(top('#likho', innerWidth < 860 ? 60 : 40), 1300); $('#keys button[data-v="ক"]').click(); await wait(900); await trace(h.tr); await wait(1900);
  await go(top('#mejaj'), 1200); await wait(700); for (const i of [1, 2, 3, 0]) { h.show(i); await wait(1050); }
  await go(top('#door', innerWidth < 860 ? 20 : 40), 1200); await wait(1800); await go(document.documentElement.scrollHeight, 1500); void me; void stage;
}
/* follow the first letter by hand: the strokes are fractions of the drawn glyph */
async function trace(tr) { const c = tr.c, r = () => c.getBoundingClientRect(), L = [[[0.22, 0.23], [0.78, 0.23]], [[0.5, 0.23], [0.5, 0.73]], [[0.5, 0.29], [0.27, 0.45], [0.49, 0.72]], [[0.52, 0.3], [0.66, 0.35], [0.71, 0.44], [0.69, 0.52], [0.64, 0.58]]]; const ev = (t, p) => { const b = r(); c.dispatchEvent(new PointerEvent(t, { pointerId: 1, clientX: b.left + p[0] * b.width, clientY: b.top + p[1] * b.height, bubbles: true })); }; const cap = c.setPointerCapture; c.setPointerCapture = () => {}; for (const l of L) { ev('pointerdown', l[0]); for (let i = 1; i < l.length; i++) for (let k = 1; k <= 14; k++) { ev('pointermove', [l[i - 1][0] + ((l[i][0] - l[i - 1][0]) * k) / 14, l[i - 1][1] + ((l[i][1] - l[i - 1][1]) * k) / 14]); await wait(16); } ev('pointerup', l.at(-1)); await wait(140); } c.setPointerCapture = cap; }
