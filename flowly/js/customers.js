import { $, $$, store, fmt, euro, esc, reduce, initReveals, onScrub, watch, countUp } from './site.js';
import { stories, unsplash } from './data.js';

/* ---------- stories ---------- */
const box = $('#stories');
box.innerHTML = stories.map((s) => `<article class="story" id="${s.id}" style="view-transition-name:st-${s.id}" data-size="${s.team < 15 ? 's' : 'm'}">
  <figure class="story-img" data-rv="clip" style="margin:0">
    <img src="${unsplash(s.img, 1100, 70, 820)}" srcset="${unsplash(s.img, 700, 70, 520)} 700w, ${unsplash(s.img, 1100, 70, 820)} 1100w" sizes="(max-width:1100px) 92vw, 46vw" alt="Inside ${esc(s.company)}, ${esc(s.city)}" width="1100" height="820" loading="lazy">
    <figcaption class="tag">${esc(s.industry)}, ${esc(s.city)}</figcaption>
  </figure>
  <div>
    <div class="co"><h3>${esc(s.company)}</h3><span>${s.team} people, ${s.flows} flows</span></div>
    <blockquote>“${esc(s.quote)}”</blockquote>
    <div class="ba"><span class="v b">${esc(s.before)}</span><span class="arr" aria-hidden="true"></span><span class="v a">${esc(s.after)}</span><span class="what">${esc(s.metric)}, before and after Flowly</span></div>
    <div class="who"><img src="${unsplash(s.face, 120, 70, 120)}" alt="" width="52" height="52" loading="lazy"><div><b>${esc(s.person)}</b><span>${esc(s.role)}</span></div></div>
    <p class="more">${esc(s.story)}</p>
  </div>
</article>`).join('');

$$('.ba', box).forEach(watch);
$$('.story-img', box).forEach((f) => onScrub(f, (p) => f.style.setProperty('--ip', p.toFixed(3)), { mode: 'view', k: 0.18 }));

/* size filter: fade out, collapse, fade in */
$('#ind').addEventListener('click', (e) => {
  const b = e.target.closest('[data-size]');
  if (!b) return;
  $$('[data-size]', $('#ind')).forEach((x) => x.setAttribute('aria-pressed', x === b));
  const want = b.dataset.size;
  const swap = () => $$('.story', box).forEach((s) => { s.hidden = want !== 'all' && s.dataset.size !== want; });
  if (reduce || !document.startViewTransition) swap();
  else document.startViewTransition(swap);
});

/* ---------- savings calculator ---------- */
const f = $('#roiForm');
const inputs = { team: $('#rTeam'), hrs: $('#rHrs'), cost: $('#rCost'), pct: $('#rPct') };
const saved = store.get('roi', null);
if (saved) Object.keys(inputs).forEach((k) => { if (saved[k] != null) inputs[k].value = saved[k]; });

let shown = { hours: 0 };
function tween(el, from, to, fmtFn) {
  if (reduce) { el.textContent = fmtFn(to); return; }
  const t0 = performance.now();
  (function step(t) {
    const p = Math.min(1, (t - t0) / 500), e = 1 - Math.pow(1 - p, 3);
    el.textContent = fmtFn(from + (to - from) * e);
    if (p < 1) requestAnimationFrame(step);
  })(t0);
}
let prev = { hours: 0, saved: 0, cost: 0, net: 0 };
function calc() {
  const team = +inputs.team.value, hrs = +inputs.hrs.value, cost = +inputs.cost.value, pct = +inputs.pct.value / 100;
  $('#oTeam').textContent = team; $('#oHrs').textContent = hrs; $('#oCost').textContent = '€' + cost; $('#oPct').textContent = Math.round(pct * 100) + '%';
  const monthNow = team * hrs * 52 / 12;
  const hours = monthNow * pct;
  const savedY = hours * 12 * cost;
  const seats = Math.max(1, Math.ceil(team / 5));
  const costY = seats * 19 * 12;
  const net = savedY - costY;
  const payDays = savedY > 0 ? Math.max(1, Math.round(costY / (savedY / 365))) : 0;
  const now = { hours: Math.round(hours), saved: savedY, cost: costY, net };
  tween($('#vHours'), prev.hours, now.hours, (v) => fmt(Math.round(v)));
  tween($('#vSaved'), prev.saved, now.saved, (v) => euro(Math.round(v / 10) * 10));
  tween($('#vCost'), prev.cost, now.cost, (v) => euro(Math.round(v)));
  tween($('#vNet'), prev.net, now.net, (v) => (v < 0 ? '−' : '') + euro(Math.abs(Math.round(v / 10) * 10)));
  prev = now;
  $('#vDays').textContent = fmt(Math.round(hours / 8));
  $('#vPay').textContent = payDays + (payDays === 1 ? ' day' : ' days');
  $('#fNow').style.setProperty('--w', 1);
  $('#fNew').style.setProperty('--w', (1 - pct).toFixed(3));
  store.set('roi', Object.fromEntries(Object.entries(inputs).map(([k, v]) => [k, +v.value])));
}
Object.values(inputs).forEach((i) => i.addEventListener('input', calc));
$$('[data-pre]', f).forEach((b) => b.addEventListener('click', () => {
  const [t, h, c, p] = b.dataset.pre.split(',');
  Object.assign(inputs.team, { value: t }); inputs.hrs.value = h; inputs.cost.value = c; inputs.pct.value = p;
  $$('[data-pre]', f).forEach((x) => x.setAttribute('aria-pressed', x === b));
  calc();
}));
$$('[data-pre]', f).forEach((x) => x.setAttribute('aria-pressed', 'false'));
f.addEventListener('submit', (e) => e.preventDefault());

/* start the calculator when it scrolls into view, so the numbers count up in front of you */
const roi = $('.roi');
roi.addEventListener('enter', calc, { once: true });
initReveals();
if (reduce) calc();
