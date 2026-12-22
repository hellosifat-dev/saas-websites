// The child's own shop: every shondesh pressed for a guest stays on the shelf. Kept in this browser as a few letters, never as a picture.
import { $, $$, store, T, esc } from './core.js?v=k6';
import { PICS, gen } from './data.js?v=k6';
export const DOUGH = ['#f6dfb4', '#ffb3c6', '#c5e08a', '#ffc25a'], SHAPE = ['round', 'leaf', 'square', 'drop'], TOP = ['pista', 'rose', 'kesar'];
/** One pressed shondesh. o: { l: letter, c: dough, s: shape, t: topping or null } */
export const shondesh = (o) => `<i class="shd ${SHAPE[o.s] || 'round'}" style="--c:${DOUGH[o.c] || DOUGH[0]}" aria-hidden="true"><b lang="bn">${esc(o.l)}</b>${o.t == null ? '' : `<i class="tp ${TOP[o.t]}"></i>`}</i>`;
export const made = () => store.get('shop', []);
export function keepIt(o) { const l = made(); l.push(o); store.set('shop', l.slice(-60)); }
/** Fill a shelf element. Empty places show where the next ones go. */
export function shelf(el, onTap) {
  if (!el) return; const l = made(), rows = Math.max(2, Math.ceil(l.length / 4)), n = rows * 4;
  el.innerHTML = Array.from({ length: n }, (_, i) => { const o = l[i], w = o && PICS[o.g]; return w ? `<li><button type="button" data-g="${o.g}" aria-label="${T(`${gen(w.bn)} সন্দেশ`, `The shondesh for the ${w.en}`)}">${shondesh(o)}<img src="${w.img}" alt="" width="640" height="640" loading="lazy"></button></li>` : '<li class="gap"><i></i></li>'; }).join('');
  $$('button', el).forEach((b) => b.addEventListener('click', () => onTap?.(PICS[b.dataset.g], b)));
  const e = $('#sh-empty'); if (e) e.hidden = !!l.length;
}
