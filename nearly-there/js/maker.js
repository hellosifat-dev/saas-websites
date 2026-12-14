// The maker: every choice is drawn with the same engine that writes the code.
import { $, $$, seg, copy, store, reduced } from './core.js';
import { SHAPES, PLACES, MOVES, START, tidy, make, live } from './make.js';
const q = Object.fromEntries(new URLSearchParams(location.search)), drum = $('#drum'), KEYS = ['shape', 'place', 'move']; let c = tidy(q.shape ? q : store.get('made', START)), now;
const SETS = { shape: SHAPES, place: PLACES, move: MOVES }, SAMPLE = { shape: (k) => ({ shape: k, place: 'row', move: 'hop', n: 2, mix: 'none' }), place: (k) => ({ shape: 'dot', place: k, move: 'fade', n: k === 'grid' ? 9 : 7, mix: 'none' }), move: (k) => ({ shape: 'square', place: 'row', move: k, n: 3, mix: 'none' }) };
for (const k of KEYS) {
  const root = $(`#o-${k}`); root.innerHTML = Object.entries(SETS[k]).map(([v, a]) => `<button type="button" data-v="${v}" aria-pressed="${c[k] === v}"><span class="pv"></span>${a[0]}</button>`).join('');
  $$('button', root).forEach((b) => { live($('.pv', b), { ...tidy(SAMPLE[k](b.dataset.v)), t: 1.8, c: '#ff5a3c', d: '#ff5a3c' }, '46px'); b.addEventListener('click', () => { c[k] = b.dataset.v; draw(); }); });
}
const R = { n: $('#m-n'), t: $('#m-t'), s: $('#m-s') }, C = { c: $('#m-c'), d: $('#m-d') };
function draw(turn) {
  c = tidy(c); live($('#mk-live'), c, innerWidth < 900 ? `min(${c.s}px, 44vw, 26svh)` : undefined); now = make(c); $('#d-html').textContent = now.html; $('#d-css').textContent = now.css; for (const k of KEYS) $$(`#o-${k} button`).forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === c[k])); $$('#m-mix button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === c.mix));
  for (const k in R) R[k].value = c[k]; for (const k in C) C[k].value = c[k]; $('#q-n').textContent = c.n; $('#q-t').textContent = `${c.t.toFixed(1)} s`; $('#q-s').textContent = `${c.s} px`; store.set('made', c); if (turn && !reduced) { drum.classList.remove('spin'); void drum.offsetWidth; drum.classList.add('spin'); }
}
for (const k in R) R[k].addEventListener('input', () => { c[k] = +R[k].value; draw(); }); for (const k in C) C[k].addEventListener('input', () => { c[k] = C[k].value; draw(); }); seg($('#m-mix'), (v) => { c.mix = v; draw(); });
const any = (o) => { const a = Object.keys(o); return a[(Math.random() * a.length) | 0]; }, INK = [['#2b22e0', '#ff5a3c'], ['#ff5a3c', '#14104a'], ['#14104a', '#ffb71c'], ['#0a8f5c', '#ff5a3c'], ['#2b22e0', '#ffb71c']];
$('#mk-dice').addEventListener('click', () => { const [a, b] = INK[(Math.random() * INK.length) | 0]; c = { ...c, shape: any(SHAPES), place: any(PLACES), move: any(MOVES), n: 3 + ((Math.random() * 10) | 0), t: +(0.8 + Math.random() * 1.6).toFixed(1), mix: ['two', 'one', 'none'][(Math.random() * 3) | 0], c: a, d: b }; draw(true); });
$('#mk-share').addEventListener('click', (e) => { const u = `${location.pathname}?${new URLSearchParams(c)}`; history.replaceState(null, '', u); copy(location.origin + u, e.currentTarget); });
$$('[data-copy]').forEach((b) => b.addEventListener('click', () => copy(now[b.dataset.copy], b))); draw();
