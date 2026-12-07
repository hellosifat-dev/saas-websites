import { $, $$, store, esc, reduce, initReveals, validate, liveValidate, toast, watch } from './site.js';

const form = $('#bookForm'), card = $('#bookCard');
const days = $('#days'), slots = $('#slots');
const draft = Object.assign({ day: '', slot: '' }, store.get('book-draft', {}));

/* the next ten working days */
const list = [];
const d = new Date();
d.setHours(12, 0, 0, 0);
while (list.length < 10) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) list.push(new Date(d)); }
const key = (x) => x.toISOString().slice(0, 10);
const long = (x) => x.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
days.innerHTML = list.map((x) => `<button class="day" type="button" role="radio" aria-checked="false" data-day="${key(x)}" aria-label="${long(x)}"><small>${x.toLocaleDateString('en-GB', { weekday: 'short' })}</small><b>${x.getDate()}</b><small>${x.toLocaleDateString('en-GB', { month: 'short' })}</small></button>`).join('');
if (!list.some((x) => key(x) === draft.day)) { draft.day = ''; draft.slot = ''; }

/* times: some already taken, the same ones every visit */
const TIMES = [];
for (let h = 9; h < 17; h++) for (const m of ['00', '30']) TIMES.push(`${String(h).padStart(2, '0')}:${m}`);
const taken = (day, t) => { let s = 0; for (const c of day + t) s = (s * 31 + c.charCodeAt(0)) % 997; return s % 3 === 0; };

function renderSlots(animate) {
  if (!draft.day) { slots.innerHTML = '<p class="muted" style="margin:0;grid-column:1/-1">Choose a day to see open times.</p>'; return; }
  slots.innerHTML = TIMES.map((t, i) => {
    const off = taken(draft.day, t);
    return `<button class="slot" type="button" role="radio" style="--i:${i}" data-slot="${t}" aria-checked="${t === draft.slot}" ${off ? 'disabled aria-label="' + t + ', taken"' : ''}>${t}</button>`;
  }).join('');
  if (animate && !reduce) { slots.classList.remove('swap'); void slots.offsetWidth; slots.classList.add('swap'); }
  const free = TIMES.filter((t) => !taken(draft.day, t)).length;
  $('#tz').textContent = `${free} of ${TIMES.length} times open on ${long(new Date(draft.day + 'T12:00:00'))}.`;
}
function paint() {
  $$('.day', days).forEach((b) => b.setAttribute('aria-checked', b.dataset.day === draft.day));
  $$('.slot', slots).forEach((b) => b.setAttribute('aria-checked', b.dataset.slot === draft.slot));
  $('#sumText').innerHTML = draft.day && draft.slot
    ? `<b>${esc(long(new Date(draft.day + 'T12:00:00')))}</b> at <b>${draft.slot}</b>, 30 minutes on video`
    : draft.day ? 'Now pick a time.' : 'Pick a day and time above.';
  saveDraft();
}
function saveDraft() {
  store.set('book-draft', { day: draft.day, slot: draft.slot, name: form.elements.name.value, email: form.elements.email.value, company: form.elements.company.value, size: form.elements.size.value, what: form.elements.what.value });
}
['name', 'email', 'company', 'size', 'what'].forEach((n) => { if (draft[n]) form.elements[n].value = draft[n]; });

days.addEventListener('click', (e) => {
  const b = e.target.closest('.day');
  if (!b) return;
  if (draft.day !== b.dataset.day) { draft.day = b.dataset.day; if (draft.slot && taken(draft.day, draft.slot)) draft.slot = ''; renderSlots(true); }
  form.classList.remove('bad-pick');
  paint();
});
slots.addEventListener('click', (e) => {
  const b = e.target.closest('.slot');
  if (!b || b.disabled) return;
  draft.slot = b.dataset.slot;
  form.classList.remove('bad-pick');
  paint();
});
/* arrow keys move through a radio group */
[days, slots].forEach((g) => g.addEventListener('keydown', (e) => {
  if (!['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(e.key)) return;
  const items = $$('button:not(:disabled)', g), i = items.indexOf(document.activeElement);
  if (i < 0) return;
  e.preventDefault();
  const n = items[(i + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : items.length - 1)) % items.length];
  n.focus(); n.click();
}));
form.addEventListener('input', saveDraft);
liveValidate(form);

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const picked = draft.day && draft.slot;
  form.classList.toggle('bad-pick', !picked);
  const ok = validate(form);
  if (!picked) { $('#dayField').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' }); return; }
  if (!ok) return;
  const name = form.elements.name.value.trim().split(' ')[0];
  $('#okText').textContent = `Thanks, ${name}. A calendar invite for the call is on its way to ${form.elements.email.value.trim()}.`;
  const rows = [['When', `${long(new Date(draft.day + 'T12:00:00'))}, ${draft.slot} CET`], ['Length', '30 minutes on video'], ['Company', form.elements.company.value.trim()], ['First routine', form.elements.what.value.trim()]];
  $('#okList').innerHTML = rows.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join('');
  card.classList.add('booked');
  $('#bookOk').focus();
  card.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  store.set('book-draft', {});
  toast('Demo booked (nothing was sent)');
});
$('#again').addEventListener('click', () => {
  card.classList.remove('booked');
  form.reset();
  draft.day = ''; draft.slot = '';
  renderSlots(); paint();
  $('.day', days).focus();
});

/* office map: canal lines draw in, the pin pulses while visible */
const canal = $('#canal');
$$('path.draw', canal).forEach((p) => p.style.setProperty('--len', Math.ceil(p.getTotalLength())));
watch(canal);
new IntersectionObserver(([en]) => canal.classList.toggle('paused', !en.isIntersecting)).observe(canal);

renderSlots();
paint();
initReveals();
if (location.hash === '#office') setTimeout(() => $('#office').scrollIntoView(), 60);
