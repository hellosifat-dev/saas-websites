// The child's own teacher, the night pot in the footer and the menu: the same on every page.
import { $, $$, pick, babble, reduced, esc, T, ui, speak, mouth } from './core.js?v=k4';
import { Stage, mine } from './stage.js?v=k4';
import { LINES, CAST } from './data.js?v=k4';
import { SAY } from './lines.js?v=k4';
import './kid.js?v=k4';
export const stage = new Stage();
export const spec = mine();
/** Its name in Bangla letters: the four who live here have one, a name typed in the maker stays as it was typed. */
export const nameBn = () => CAST.find((c) => c.name === spec.name)?.bn || spec.name || 'গোল্লা';
/** A line for the current temper: returns [bn, en] with the teacher's name and the word filled in. w is Bangla, e its English. */
export const line = (k, o = {}) => { const l = LINES[spec.mood][k], p = Array.isArray(l[0]) ? pick(l) : l, n = esc(spec.name || 'Golla'); return [p[0].replace('{n}', () => esc(nameBn())).replace('{w}', o.w ? `<b lang="bn">${o.w}</b>` : ''), p[1].replace('{n}', n).replace('{w}', o.w ? `<b lang="bn">${o.w}</b>${o.e ? ` (${esc(o.e)})` : ''}` : '')]; };
export let me = null;
const bub = $('#bubble'); let bt, turn = 0;
/**
 * Say something in the bubble and out loud. t is [bn, en] or one string of trusted html.
 * In Bangla the whole line is spoken; in English only the Bangla words in it are, so the child hears how they sound.
 */
/** Golla speaks: t is [bangla, english] or html. pic is an optional picture of what it means, for children who cannot read yet. */
const ph = (p) => (!p ? '' : typeof p === 'string' ? `<img class="b-pic" src="${p}" alt="">` : p.c ? `<i class="b-pic b-col" style="--c:${p.c}"></i>` : `<span class="b-pic b-peek"><img src="${p.src}" alt="" style="transform-origin:${p.x}% ${p.y}%"></span>`);
export function say(t, then, pic) {
  const html = Array.isArray(t) ? T(t[0], t[1]) : t; if (bub) { bub.dataset.t = Array.isArray(t) ? JSON.stringify(t) : ''; bub.dataset.p = pic ? JSON.stringify(pic) : ''; bub.classList.toggle('has-pic', !!pic); bub.innerHTML = `${ph(pic)}<span>${html}</span>`; bub.classList.remove('pop'); void bub.offsetWidth; bub.classList.add('pop'); }
  const tmp = document.createElement('div'); tmp.innerHTML = html; const own = nameBn(), typed = !CAST.some((c) => c.bn === own); // a typed name cannot have been recorded, so the sentence that holds it is shown but not said
  const words = ui === 'bn' ? (typed ? (tmp.textContent.match(/[^।!?]+[।!?]*/g) || []).filter((s) => !s.includes(own)).join(' ') : tmp.textContent) : $$('[lang="bn"]', tmp).map((e) => e.textContent).join('। ');
  const spoken = words.trim() ? speak(words) : Promise.resolve(false); const mine = ++turn; me?.w.talk(Math.min(2.4, 0.4 + tmp.textContent.length * 0.05)); clearTimeout(bt);
  spoken.then((ok) => { if (mine !== turn) return; if (!ok && bub) babble(tmp.textContent); if (then) bt = setTimeout(then, ok ? 420 : 2300); }); return spoken;
}
// the bubble keeps its words when the language changes
addEventListener('ui', () => { if (bub && bub.dataset.t) bub.innerHTML = `${bub.dataset.p ? ph(JSON.parse(bub.dataset.p)) : ''}<span>${T(...JSON.parse(bub.dataset.t))}</span>`; });

export function start(slot) {
  if (!stage.ok) return null; const el = $(slot), f = $('#f-pot'), m = $('#m-slot'), np = f && stage.pot(f, { night: true }); me = stage.add(spec, el); me.home = el; me.w.voiceOpen = mouth;
  addEventListener('menu', (e) => { if (e.detail) { me.before = me.slot; stage.only = me; me.eye = null; me.slot = m; me.snap(); me.w.pokeSq(1.2); me.w.feel('happy', 'wave', 2.2); } else if (me.before) { const b = me.before; me.before = null; setTimeout(() => { stage.only = null; me.slot = b; me.snap(); }, reduced ? 0 : 420); } });
  if (f) { // it goes to bed when you reach the bottom of a page, and gets up again when you leave
    let bed = false; stage.hooks.push(() => { if (me.before || me.busy) return; const r = f.getBoundingClientRect(), now = performance.now(), b = r.top + r.height * 0.45 < innerHeight; if (b !== bed) { bed = me.bed = b; me.eye = null; me.w.keep = b ? 'rim' : null; me.go(b ? f : me.next?.() || me.home, 0.6); if (!b) me.w.wake(); } const deep = bed && !me.j && now > (me.up || 0); np.want = bed && !deep ? 1 : 0; np.hat = deep; me.sink = deep ? 0.36 : 0; if (deep && now > (me.up || 0) + 900) me.w.idle = Math.max(me.w.idle, 99); });
    $('#f-hit').addEventListener('click', () => { me.up = performance.now() + 2600; me.w.wake(); me.w.feel('wow', 'up', 1.2); np.wob = 1; say(SAY.night); });
  }
  return me;
}
export const poke = (sel, then) => $$(sel).forEach((b) => me?.touch(b, () => (then ? then() : say(line('poke')))));
