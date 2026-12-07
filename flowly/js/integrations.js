import { $, $$, store, fmt, esc, reduce, initReveals, validate, liveValidate, toast } from './site.js';
import { integrations, categories, markSVG } from './data.js';

const state = Object.assign({ q: '', cat: 'all', sort: 'popular' }, store.get('dir', {}));
const urlCat = new URLSearchParams(location.search).get('cat');
if (urlCat && categories.some((c) => c.id === urlCat)) state.cat = urlCat;

const grid = $('#apps'), q = $('#q'), sort = $('#sort'), cats = $('#cats'), count = $('#count'), empty = $('#empty');
const ico = (id) => `<svg class="ico" aria-hidden="true"><use href="icons.svg#${id}"/></svg>`;

/* hero: a wall of app marks that light up in pairs, like flows passing through */
const wall = $('#wall');
const wallApps = [...integrations].sort((a, b) => b.installs - a.installs).slice(0, 12);
wall.innerHTML = wallApps.map((a, i) => `<span class="app-tile" style="background:${a.bg};--i:${i}">${markSVG(a)}</span>`).join('');
if (!reduce) {
  const tiles = $$('.app-tile', wall);
  let on = true;
  const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; });
  io.observe(wall);
  setInterval(() => {
    if (!on || document.hidden) return;
    const a = tiles[Math.floor(Math.random() * tiles.length)];
    let b = tiles[Math.floor(Math.random() * tiles.length)];
    if (a === b) b = tiles[(tiles.indexOf(a) + 5) % tiles.length];
    [a, b].forEach((t, k) => setTimeout(() => { t.classList.remove('ping'); void t.offsetWidth; t.classList.add('ping'); }, k * 260));
  }, 1100);
}

/* category chips with counts */
cats.innerHTML = categories.map((c) => {
  const n = c.id === 'all' ? integrations.length : integrations.filter((a) => a.category === c.id).length;
  return `<button class="chip" type="button" data-cat="${c.id}" aria-pressed="${c.id === state.cat}">${c.label}<span class="n">${n}</span></button>`;
}).join('');

/* cards: built once, then filtered and reordered */
const cards = new Map();
function build() {
  grid.innerHTML = '';
  integrations.forEach((a) => {
    const el = document.createElement('a');
    el.className = 'app-card lit';
    el.href = `integration.html?id=${a.id}`;
    el.dataset.id = a.id;
    el.innerHTML = `<div class="row"><span class="app-tile" style="background:${a.bg};view-transition-name:int-${a.id}">${markSVG(a)}</span>
      <div><h2>${esc(a.name)}</h2><span class="kind">${esc(a.kind)}</span></div></div>
      <p>${esc(a.tagline)}</p>
      <div class="meta"><span class="pill ${a.plan.toLowerCase()}">${a.plan === 'Starter' ? 'All plans' : a.plan + ' and up'}</span><span>${fmt(a.installs)} teams</span></div>
      <span class="go">${ico('i-arrow')}</span>`;
    cards.set(a.id, el);
    grid.append(el);
  });
}

const words = (a) => `${a.name} ${a.kind} ${a.tagline} ${a.triggers.join(' ')} ${a.actions.join(' ')}`.toLowerCase();
function list() {
  const t = state.q.trim().toLowerCase();
  let out = integrations.filter((a) => (state.cat === 'all' || a.category === state.cat) && (!t || t.split(/\s+/).every((w) => words(a).includes(w))));
  if (state.sort === 'az') out.sort((a, b) => a.name.localeCompare(b.name));
  else if (state.sort === 'new') out.sort((a, b) => b.added.localeCompare(a.added));
  else out.sort((a, b) => b.installs - a.installs);
  return out;
}

let busy = 0;
function apply(animate = true) {
  const out = list(), ids = new Set(out.map((a) => a.id));
  const visible = [...cards.values()].filter((c) => !c.hidden);
  const first = new Map(visible.map((c) => [c, c.getBoundingClientRect()]));
  const leaving = visible.filter((c) => !ids.has(c.dataset.id));
  const run = ++busy;
  const layout = () => {
    if (run !== busy) return;
    leaving.forEach((c) => { c.hidden = true; c.classList.remove('gone'); });
    out.forEach((a) => grid.append(cards.get(a.id)));
    out.forEach((a, i) => {
      const c = cards.get(a.id);
      if (c.hidden) {
        c.hidden = false;
        if (animate && !reduce) { c.style.animationDelay = Math.min(i, 8) * 30 + 'ms'; c.classList.remove('enter'); void c.offsetWidth; c.classList.add('enter'); }
      } else if (animate && !reduce && first.has(c)) {
        const f = first.get(c), l = c.getBoundingClientRect();
        const dx = f.left - l.left, dy = f.top - l.top;
        if (dx || dy) c.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], { duration: 480, easing: 'cubic-bezier(.2,.8,.2,1)' });
      }
    });
    empty.classList.toggle('show', !out.length);
    if (!out.length) $('#emptyH').textContent = state.q ? `No integration matches “${state.q.trim()}” yet` : 'Nothing in this category yet';
  };
  if (animate && !reduce && leaving.length) { leaving.forEach((c) => c.classList.add('gone')); setTimeout(layout, 200); } else layout();
  count.innerHTML = `<b>${out.length}</b> of ${integrations.length} integrations${state.cat !== 'all' ? ` in ${esc(categories.find((c) => c.id === state.cat).label.toLowerCase())}` : ''}${state.q.trim() ? ` matching “${esc(state.q.trim())}”` : ''}`;
  store.set('dir', state);
}

cats.addEventListener('click', (e) => {
  const b = e.target.closest('[data-cat]');
  if (!b) return;
  state.cat = b.dataset.cat;
  $$('[data-cat]', cats).forEach((x) => x.setAttribute('aria-pressed', x === b));
  apply();
});
let t;
q.value = state.q;
q.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { state.q = q.value; apply(); }, 140); });
q.addEventListener('keydown', (e) => { if (e.key === 'Escape') { q.value = ''; state.q = ''; apply(); } });
sort.value = state.sort;
sort.addEventListener('change', () => { state.sort = sort.value; apply(); });
addEventListener('keydown', (e) => {
  if (e.key !== '/' || e.ctrlKey || e.metaKey) return;
  const tag = document.activeElement?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  e.preventDefault();
  q.focus({ preventScroll: true });
  $('#tools').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
});
$('#clear').addEventListener('click', () => {
  state.q = ''; state.cat = 'all'; q.value = '';
  $$('[data-cat]', cats).forEach((x) => x.setAttribute('aria-pressed', x.dataset.cat === 'all'));
  apply();
  toast('Filters cleared', 'i-x');
});
$('#reqLink').addEventListener('click', () => { if (state.q.trim()) $('#r-app').value = state.q.trim(); });

/* request form: validated, never sent */
const form = $('#reqForm'), card = form.parentElement;
const draft = store.get('req-draft', {});
['app', 'email', 'what'].forEach((n) => { if (draft[n]) form.elements[n].value = draft[n]; });
form.addEventListener('input', () => store.set('req-draft', { app: form.elements.app.value, email: form.elements.email.value, what: form.elements.what.value }));
liveValidate(form);
form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!validate(form)) return;
  $('#reqSum').textContent = `We have added ${form.elements.app.value.trim()} to the list and will email ${form.elements.email.value.trim()} when it ships. Nothing was sent anywhere; this is a demo.`;
  card.classList.add('sent');
  $('.form-ok', card).focus();
  store.set('req-draft', {});
  form.reset();
  toast('Integration request noted');
});
$('#reqAgain').addEventListener('click', () => { card.classList.remove('sent'); form.elements.app.focus(); });

/* fake a short load so the skeleton has a moment, then render */
setTimeout(() => { build(); apply(false); initReveals(grid); }, reduce ? 0 : 420);
initReveals();
