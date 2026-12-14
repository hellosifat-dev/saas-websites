// The visitor's own teacher, the night pot in the footer and the menu: the same on every page.
import { $, $$, pick, babble, reduced, esc } from './core.js';
import { Stage, mine } from './stage.js';
import { LINES } from './data.js';
export const stage = new Stage();
export const spec = mine();
export const line = (k, o = {}) => { const l = LINES[spec.mood][k]; return (Array.isArray(l) ? pick(l) : l).replace('{n}', esc(spec.name || 'Golla')).replace('{w}', o.w || ''); };
export let me = null;
const bub = $('#bubble'); let bt;
/** Say something in the bubble. The text is ours or already escaped. */
export function say(html, then) { if (!bub) return; bub.innerHTML = `<span>${html}</span>`; bub.classList.remove('pop'); void bub.offsetWidth; bub.classList.add('pop'); const t = bub.textContent; babble(t); me?.w.talk(Math.min(1.8, 0.35 + t.length * 0.035)); clearTimeout(bt); if (then) bt = setTimeout(then, 2600); }

export function start(slot) {
  if (!stage.ok) return null; const el = $(slot), f = $('#f-pot'), m = $('#m-slot'), np = f && stage.pot(f, { night: true }); me = stage.add(spec, el); me.home = el;
  addEventListener('menu', (e) => { if (e.detail) { me.before = me.slot; stage.only = me; me.eye = null; me.slot = m; me.snap(); me.w.pokeSq(1.2); me.w.feel('happy', 'wave', 2.2); } else if (me.before) { const b = me.before; me.before = null; setTimeout(() => { stage.only = null; me.slot = b; me.snap(); }, reduced ? 0 : 420); } });
  if (f) { // it goes to bed when you reach the bottom of a page, and gets up again when you leave
    let bed = false; stage.hooks.push(() => { if (me.before || me.busy) return; const r = f.getBoundingClientRect(), now = performance.now(), b = r.top + r.height * 0.45 < innerHeight; if (b !== bed) { bed = me.bed = b; me.eye = null; me.w.keep = b ? 'rim' : null; me.go(b ? f : me.next?.() || me.home, 0.6); if (!b) me.w.wake(); } const deep = bed && !me.j && now > (me.up || 0); np.want = bed && !deep ? 1 : 0; np.hat = deep; me.sink = deep ? 0.36 : 0; if (deep && now > (me.up || 0) + 900) me.w.idle = Math.max(me.w.idle, 99); });
    $('#f-hit').addEventListener('click', () => { me.up = performance.now() + 2600; me.w.wake(); me.w.feel('wow', 'up', 1.2); np.wob = 1; });
  }
  return me;
}
export const poke = (sel, then) => $$(sel).forEach((b) => me?.touch(b, () => (then ? then() : say(line('poke')))));
