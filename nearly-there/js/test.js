// The test: three waits of exactly the same length, a tape measure after each, and the truth at the end.
import { $, $$, clamp, wait, seg, reduced, ding, blip } from './core.js';
import { LOADERS, tag } from './loaders.js';
const root = $('#ts'), box = $('#ts-wait'), tape = $('#tape'), input = $('#tp-i'), MAX = 20; let len = 5, run = 0, felt = 4, g = null;
const KETTLE = LOADERS.find((l) => l.id === 'kettle'), SCREENS = {
  empty: { name: 'The empty one', k: '#14104a', html: '<p>Please wait</p>' }, ring: { name: 'The ring', k: '#2b22e0', html: '<i class="ring"></i><p>Loading</p>' },
  kettle: { name: 'The kettle', k: '#ff5a3c', html: `<span class="big">${tag(KETTLE, 1.6, ';--c:#ffffff;--d:#ffc62e')}</span><p id="w-say">Filling the kettle</p>`, say: ['Filling the kettle', 'Finding the good cup', 'Nearly boiling', 'Pouring'] },
};
const step = (s) => (root.dataset.step = s), unit = () => (innerWidth - (innerWidth < 900 ? 124 : 170)) / MAX;
seg($('#ts-len'), (v) => (len = +v));
const set = (v) => { felt = clamp(Math.round(v * 10) / 10, 1, MAX); tape.style.setProperty('--u', `${unit()}px`); tape.style.setProperty('--x', `${felt * unit()}px`); $('#tp-o').textContent = `${felt.toFixed(1)} s`; input.value = felt; };
$('.tp-strip i').innerHTML = Array.from({ length: MAX }, (_, i) => `<b style="left:calc(var(--u) * ${i + 1})">${(i + 1) % (innerWidth < 900 ? 5 : 1) ? '' : i + 1}</b>`).join('');
input.addEventListener('input', () => set(+input.value)); addEventListener('resize', () => set(felt));
tape.addEventListener('pointerdown', (e) => { e.preventDefault(); g = { x: e.clientX, f: e.target.closest('.tp-case') ? felt : (e.clientX - tape.getBoundingClientRect().left) / unit() }; set(g.f); tape.setPointerCapture(e.pointerId); }); let last = 0;
tape.addEventListener('pointermove', (e) => { if (!g) return; set(g.f + (e.clientX - g.x) / unit()); if (Math.floor(felt) !== last) { last = Math.floor(felt); blip([700], 0.012, 'square', 0.03); } }); for (const n of ['pointerup', 'pointercancel']) tape.addEventListener(n, () => (g = null));
// Right after a swipe a phone can swallow the click, so a finger lifted on the button counts too.
const measured = () => new Promise((r) => { const b = $('#tp-ok'), end = () => { b.removeEventListener('click', end); b.removeEventListener('pointerup', late); r(felt); }, late = (e) => { if (e.pointerType === 'touch' && document.elementFromPoint(e.clientX, e.clientY) === b) setTimeout(end, 350); }; b.addEventListener('click', end); b.addEventListener('pointerup', late); });
async function go() {
  const me = ++run, order = Object.keys(SCREENS).sort(() => Math.random() - 0.5), got = [];
  for (const k of order) {
    const s = SCREENS[k]; box.innerHTML = s.html; box.classList.add('on'); step('wait'); const t0 = performance.now(); if (s.say) (async () => { for (const line of s.say) { const p = $('#w-say'); if (!p || me !== run) return; p.textContent = line; await wait((len * 1000) / s.say.length); } })();
    while (performance.now() - t0 < len * 1000) await wait(Math.min(60, Math.max(1, len * 1000 - (performance.now() - t0)))); if (me !== run) return; box.classList.remove('on'); box.innerHTML = ''; ding(); step('tape'); set(1); $('#tp-h').focus({ preventScroll: true }); got.push([k, await measured()]); if (me !== run) return;
  }
  const top = Math.max(len, ...got.map((a) => a[1])) * 1.12, pc = (v) => `${(v / top) * 100}%`, sorted = [...got].sort((a, b) => b[1] - a[1]), [hi, lo] = [sorted[0], sorted.at(-1)], gap = hi[1] - lo[1];
  $('#en-h').textContent = gap < 0.15 ? 'They all felt the same' : `${SCREENS[lo[0]].name} was ${gap.toFixed(1)} s shorter`;
  $('#en-l').innerHTML = sorted.map(([k, v], i) => `<li${k === 'ring' ? ' class="blue"' : ''} style="--w:${pc(v)};--k:${{ empty: '#ffc62e', ring: '#2b22e0', kettle: '#ff5a3c' }[k]};--dl:${i * 0.18}s"><i></i><span>${SCREENS[k].name} <b>${v.toFixed(1)} s</b></span></li>`).join('') + `<li class="real" style="--w:${pc(len)}"><em>Really ${len} s</em></li>`;
  $('#en-p').textContent = gap < 0.15 ? 'You have a steady clock in your head. Most people do not.' : `At least, it felt that way to you. All three lasted exactly ${len} seconds, in a random order.`; step('end'); $('#en-h').focus({ preventScroll: true });
}
$('#ts-go').addEventListener('click', go); $('#ts-again').addEventListener('click', () => { step('start'); $('#ts-go').focus(); }); set(4);
