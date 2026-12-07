import { $, reduce, fine, initReveals } from './site.js';

/* the broken waves lean towards the cursor, as if looking for the missing piece */
const w = $('#waves');
if (!reduce && fine && w) {
  let x = 0, y = 0, tx = 0, ty = 0, raf = 0;
  const tick = () => {
    x += (tx - x) * 0.08; y += (ty - y) * 0.08;
    w.style.transform = `translate(${x * 30}px, ${y * 22}px) rotate(${x * 3}deg)`;
    raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? requestAnimationFrame(tick) : 0;
  };
  addEventListener('pointermove', (e) => {
    tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5;
    if (!raf) raf = requestAnimationFrame(tick);
  }, { passive: true });
}
initReveals();
