// The library: one loader on the stage, the dials beside it, all 24 below. The address keeps the one you chose.
import { $, $$, seg, copy, reduced } from './core.js';
import { LOADERS, tag, code } from './loaders.js';
const INKS = [['#2b22e0', '#ff5a3c', '#ffffff'], ['#14104a', '#ff5a3c', '#ffc62e'], ['#ffffff', '#ffc62e', '#2b22e0'], ['#14104a', '#ffffff', '#ff5a3c'], ['#9ff0cb', '#ffc62e', '#14104a'], ['#14104a', '#2b22e0', '#9ff0cb']];
const WAIT = { s: ['cradle', 'pancake', 'yoyo', 'snail', 'metronome', 'door', 'domino', 'flap'], m: ['kettle', 'zip', 'blinds', 'teabag', 'ticket', 'washing', 'lights', 'pencil', 'roundabout'], l: ['lift', 'stairs', 'queue', 'knit', 'tide', 'fishing', 'hourglass'] };
const stage = $('#l-stage'), ctx = $('#ctx'), rt = $('#r-t'), rs = $('#r-s'), cc = $('#c-c'), cd = $('#c-d'), cb = $('#c-b'), phone = innerWidth < 900; let l, v, where = 'alone', ink = 0;
const fresh = () => ({ c: INKS[ink][0], d: INKS[ink][1], b: INKS[ink][2], t: l.t, s: phone ? 130 : 260 });
const paint = () => {
  for (const [k, x] of [['--cc', v.c], ['--cd', v.d], ['--bg', v.b], ['--fs', `${v.s}px`]]) stage.style.setProperty(k, x);
  $$('.ld', ctx).forEach((e) => e.style.setProperty('--t', `${v.t}s`)); rt.value = v.t; rs.value = v.s; cc.value = v.c; cd.value = v.d; cb.value = v.b; $('#o-t').textContent = `${(+v.t).toFixed(1)} s`; $('#o-s').textContent = `${v.s} px`;
  $$('#inks button').forEach((b, i) => b.setAttribute('aria-pressed', INKS[i].join() === [v.c, v.d, v.b].join())); if ($('#code').open) codes();
};
const scene = () => {
  const t = tag(l, v.t); ctx.style.animation = 'none'; void ctx.offsetWidth; ctx.style.animation = reduced ? 'none' : '';
  ctx.innerHTML = { alone: t, button: `<span class="fb">${t}Saving</span>`, page: `<div class="fake fp"><header><i></i><i></i><i></i></header><div><section><i></i><i></i><i></i><i></i></section><span class="hole">${t}</span></div></div>`, phone: `<div class="ph">${t}<span>One moment</span></div>` }[where]; paint();
};
const show = (id) => {
  const n = LOADERS.find((x) => x.id === id) || LOADERS[0]; if (n === l) return; const keep = v; l = n; v = fresh(); if (keep) Object.assign(v, { c: keep.c, d: keep.d, b: keep.b });
  rt.max = Math.max(6, l.t * 2); $('#l-name').textContent = l.name; $('#l-use').textContent = l.use; document.title = `${l.name}: a loading animation with code | Nearly There`; $$('.cell').forEach((c) => (c.hash === `#${l.id}` ? c.setAttribute('aria-current', 'true') : c.removeAttribute('aria-current'))); scene();
};
$('#inks').innerHTML = INKS.map((a, i) => `<button type="button" aria-pressed="false" aria-label="Colours ${i + 1} of ${INKS.length}">${[a[2], a[0], a[1]].map((c) => `<i style="background:${c}"></i>`).join('')}</button>`).join('');
$$('#inks button').forEach((b, i) => b.addEventListener('click', () => { ink = i; [v.c, v.d, v.b] = INKS[i]; paint(); }));
rt.addEventListener('input', () => { v.t = +rt.value; paint(); }); rs.addEventListener('input', () => { v.s = +rs.value; paint(); }); for (const [e, k] of [[cc, 'c'], [cd, 'd'], [cb, 'b']]) e.addEventListener('input', () => { v[k] = e.value; paint(); });
$('#l-reset').addEventListener('click', () => { ink = 0; v = fresh(); paint(); }); seg($('#l-ctx'), (x) => { where = x; scene(); });
seg($('#l-long'), (x) => $$('#grid li').forEach((li) => (li.hidden = x !== 'all' && !WAIT[x].includes($('a', li).hash.slice(1)))));
const go = () => show(decodeURIComponent(location.hash.slice(1))); go();
$('#grid').addEventListener('click', (e) => { const a = e.target.closest('a'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); if (a.hash !== location.hash) history.pushState(null, '', a.hash); go(); scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }); $('#l-name').tabIndex = -1; $('#l-name').focus({ preventScroll: true }); });
addEventListener('popstate', go); addEventListener('hashchange', go);

/* ---------- the code ---------- */
const dlg = $('#code'); let now = {}; const codes = () => { now = code(l, v); $('#d-html').textContent = now.html; $('#d-css').textContent = now.css; };
$('#l-code').addEventListener('click', () => { codes(); $('#code-h').textContent = `${l.name}, yours`; dlg.showModal(); }); $('#d-x').addEventListener('click', () => dlg.close()); dlg.addEventListener('click', (e) => e.target === dlg && dlg.close()); $$('[data-copy]').forEach((b) => b.addEventListener('click', () => copy(now[b.dataset.copy], b)));
