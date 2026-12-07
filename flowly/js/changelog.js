import { $, $$, store, esc, reduce, initReveals, onScrub, watch, validate, liveValidate, toast, clamp } from './site.js';
import { releases, markSVG, appById, flowlyApp } from './data.js';

const ico = (id) => `<svg class="ico" aria-hidden="true"><use href="icons.svg#${id}"/></svg>`;
const tile = (a) => `<span class="app-tile" style="background:${a.bg};width:36px;height:36px;border-radius:11px">${markSVG(a)}</span>`;
const date = (d) => new Date(d + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
const month = (d) => new Date(d + 'T12:00:00').toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
const label = { new: 'New', improved: 'Improved', fixed: 'Fixed' };

/* small drawn pictures for the bigger releases */
const visuals = {
  approve: () => { const h = appById('huddle'); return `<div class="rv-card">${tile(h)}<div><b>Approve invoice from Brightside?</b><br><span class="muted">€1,840 to Mill &amp; Co, due Friday</span></div></div><span class="rv-btn">Approve</span><span class="rv-btn ghost">Change</span>`; },
  replay: () => `<div class="rv-col">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, i) => `<div class="rv-day"><span>${d}</span><i style="width:${[78, 64, 90, 55, 70, 18, 10][i]}%;transition-delay:${i * 80}ms"></i></div>`).join('')}</div><div class="rv-card">${tile(flowlyApp)}<div><b>142 runs replayed</b><br><span class="muted">3 drafts need a look</span></div></div>`,
  branch: () => `<div class="rv-card"><b>If the project is over €5,000</b></div><span class="rv-arrow">${ico('i-split')}</span><div class="rv-col" style="min-width:200px"><div class="rv-card">Ask Lena to approve <span class="tag new" style="margin-left:auto">31 runs</span></div><div class="rv-card">Send the proposal <span class="tag improved" style="margin-left:auto">212 runs</span></div></div>`,
};

/* render, grouped by month */
const cl = $('#cl');
const groups = [];
releases.forEach((r) => { const m = month(r.date); let g = groups.find((x) => x.m === m); if (!g) groups.push(g = { m, items: [] }); g.items.push(r); });
cl.insertAdjacentHTML('beforeend', groups.map((g) => `<div class="cl-month" data-month><h2>${g.m}</h2><div class="cl-list">${g.items.map((r) => `
  <article class="card rel" data-tag="${r.tag}" id="v${r.v.replace(/\./g, '-')}" data-rv>
    <div class="rmeta"><span class="v">v${r.v}</span><time datetime="${r.date}">${date(r.date)}</time><span class="tag ${r.tag}">${label[r.tag]}</span></div>
    <h3>${esc(r.title)}</h3>
    <p>${esc(r.body)}</p>
    ${r.points.length ? `<ul>${r.points.map((p) => `<li>${ico('i-check')}<span>${esc(p)}</span></li>`).join('')}</ul>` : ''}
    ${r.visual ? `<div class="rel-vis" aria-hidden="true">${visuals[r.visual]()}</div>` : ''}
  </article>`).join('')}</div></div>`).join(''));
$$('.rel-vis', cl).forEach(watch);
$('#latest').textContent = `Latest: v${releases[0].v}, ${date(releases[0].date)}`;

/* tag filter */
const state = Object.assign({ tag: 'all' }, store.get('cl', {}));
const tags = $('#tags');
tags.innerHTML = ['all', 'new', 'improved', 'fixed'].map((t) => `<button class="chip" type="button" data-t="${t}" aria-pressed="${t === state.tag}">${t === 'all' ? 'Everything' : label[t]}<span class="n">${t === 'all' ? releases.length : releases.filter((r) => r.tag === t).length}</span></button>`).join('');
function apply(anim) {
  const go = () => {
    $$('.rel', cl).forEach((r) => r.classList.toggle('hide', state.tag !== 'all' && r.dataset.tag !== state.tag));
    $$('[data-month]', cl).forEach((m) => { m.hidden = !$$('.rel:not(.hide)', m).length; });
    $('#clEmpty').style.display = $$('.rel:not(.hide)', cl).length ? 'none' : 'block';
    $$('.rel:not(.hide)', cl).forEach((r) => r.classList.add('in'));
  };
  if (anim && !reduce && document.startViewTransition) document.startViewTransition(go); else go();
  store.set('cl', state);
}
tags.addEventListener('click', (e) => {
  const b = e.target.closest('[data-t]');
  if (!b) return;
  state.tag = b.dataset.t;
  $$('[data-t]', tags).forEach((x) => x.setAttribute('aria-pressed', x === b));
  apply(true);
});

/* the rail draws itself as you read */
const rail = $('.cl-rail i');
onScrub(cl, () => {
  const r = cl.getBoundingClientRect();
  rail.style.setProperty('--cp', clamp((innerHeight * 0.62 - r.top) / r.height).toFixed(4));
}, { mode: 'view', k: 0.2 });

/* subscribe */
const form = $('#subForm'), wrap = $('#subWrap');
liveValidate(form);
if (store.get('cl-sub')) { wrap.classList.add('done-sub'); form.hidden = true; $('#subOk').textContent = `You are subscribed as ${store.get('cl-sub')}.`; }
form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!validate(form)) return;
  const v = form.elements[0].value.trim();
  store.set('cl-sub', v);
  form.hidden = true;
  wrap.classList.add('done-sub');
  $('#subOk').textContent = `Done. Release notes will go to ${v} once a month (demo only, nothing was sent).`;
  toast('Subscribed to release notes');
});

apply(false);
initReveals();
if (location.hash) setTimeout(() => $(location.hash)?.scrollIntoView(), 60);
