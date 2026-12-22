// The unattended tour: ?reel on the home page.
import { $, wait } from './core.js?v=k7';
import { me, stage } from './teacher.js?v=k7';
export async function tour(h) {
  const go = (y, ms) => new Promise((done) => { const a = scrollY, t0 = performance.now(), f = (n) => { const k = Math.min(1, (n - t0) / ms), e = k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2; scrollTo({ top: a + (y - a) * e, behavior: 'instant' }); k < 1 ? requestAnimationFrame(f) : done(); }; requestAnimationFrame(f); }), top = (s, o = 0) => $(s).getBoundingClientRect().top + scrollY + o;
  await wait(2600); const wrong = h.bites.find((b) => b.w.k !== h.want.k); await h.eat(wrong); await wait(2300); await h.eat(h.bites.find((b) => b.w.k === h.want.k)); await wait(2300);
  await go(top('#ghor', 40), 1100); await wait(1600);
  await go(top('#mejaj'), 1200); await wait(700); for (const i of [1, 2, 3, 0]) { h.show(i); await wait(1050); }
  await go(top('#door', innerWidth < 860 ? 20 : 40), 1200); await wait(1800); await go(document.documentElement.scrollHeight, 1500); void me; void stage;
}
