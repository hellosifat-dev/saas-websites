import { $, $$, store, euro, fmt, reduce, initReveals, toast } from './site.js';
import { plans, compare, billingFaq } from './data.js';

const ico = (id) => `<svg class="ico" aria-hidden="true"><use href="icons.svg#${id}"/></svg>`;
const state = Object.assign({ bill: 'y', seats: 4, appr: 6, runs: 12, sso: false, audit: false }, store.get('pricing', {}));
const save = () => store.set('pricing', state);

/* runs slider: a stepped scale that is fine at the low end and coarse at the top */
const RUNS = [];
for (let v = 0; v <= 2000; v += 250) RUNS.push(v);
for (let v = 2500; v <= 10000; v += 500) RUNS.push(v);
for (let v = 12500; v <= 30000; v += 2500) RUNS.push(v);
for (let v = 40000; v <= 150000; v += 10000) RUNS.push(v);
const runsAt = (i) => RUNS[Math.min(RUNS.length - 1, Math.max(0, i))];

/* ---------- plan cards with rolling digits ---------- */
const grid = $('#plansGrid');
const odo = (n, digits) => String(n).padStart(digits, ' ').split('').map((c) => c === ' '
  ? '<span class="odo" style="width:0"></span>'
  : `<span class="odo" data-d="${c}"><span style="transform:translateY(-${+c}em)">${[...Array(10).keys()].map((d) => `<i>${d}</i>`).join('')}</span></span>`).join('');

function renderPlans() {
  grid.innerHTML = plans.map((p, i) => {
    const digits = String(Math.max(p.m, p.y)).length;
    const pro = p.popular ? ' pro' : '';
    return `<article class="plan lit${pro}" id="plan-${p.id}" data-rv data-rvi="${i}" ${p.popular ? '' : 'data-tilt'}>
      <span class="rec-tag">Fits your team</span>
      ${p.popular ? '<span class="badge">Most teams pick this</span>' : ''}
      <h2>${p.name}</h2>
      <p class="for">${p.for}</p>
      <div class="price"><span class="amt" aria-hidden="true">€${odo(state.bill === 'y' ? p.y : p.m, digits)}</span><span class="sr" data-sr></span><span class="per">${p.m ? 'per builder<br>a month' : 'for up to<br>3 people'}</span></div>
      <p class="price-note" data-note></p>
      <a class="btn ${p.popular ? 'btn-sun' : 'btn-ghost'} magnetic" href="${p.id === 'business' ? 'contact.html' : 'contact.html'}">${p.cta}</a>
      <ul>${p.features.map((f) => `<li>${ico('i-check')}<span>${f}</span></li>`).join('')}</ul>
    </article>`;
  }).join('');
  initReveals(grid);
  updatePrices(true);
}

function updatePrices(first) {
  plans.forEach((p) => {
    const card = $('#plan-' + p.id);
    const v = state.bill === 'y' ? p.y : p.m;
    const digits = String(Math.max(p.m, p.y)).length;
    const str = String(v).padStart(digits, ' ');
    $$('.odo[data-d]', card).forEach((o, k) => {
      const c = str[k + (str.length - $$('.odo[data-d]', card).length)];
      const d = c === ' ' ? 0 : +c;
      o.firstElementChild.style.transitionDelay = first ? '0ms' : k * 60 + 'ms';
      o.firstElementChild.style.transform = `translateY(-${d}em)`;
      o.style.width = o.firstElementChild.children[d].getBoundingClientRect().width + 'px';
    });
    $('[data-sr]', card).textContent = p.m ? `€${v} per builder a month` : 'Free for up to 3 people';
    const note = $('[data-note]', card);
    note.textContent = !p.m ? 'Free forever, no card needed' : state.bill === 'y' ? `€${p.y * 12} a year per builder, or €${p.m} monthly` : `or €${p.y} a month billed yearly`;
  });
}

/* ---------- billing toggle with a sliding pill ---------- */
const seg = $('#billSeg');
function placePill() {
  const on = $('[aria-pressed="true"]', seg);
  const pill = $('.pill', seg);
  pill.style.setProperty('--pw', on.offsetWidth + 'px');
  pill.style.setProperty('--px', on.offsetLeft - 5 + 'px');
}
function setBill(b, user) {
  state.bill = b;
  $$('button', seg).forEach((x) => x.setAttribute('aria-pressed', x.dataset.bill === b));
  placePill();
  updatePrices();
  calc();
  save();
  if (user) toast(b === 'y' ? 'Showing yearly prices, 20% lower' : 'Showing monthly prices');
}
$$('button', seg).forEach((x) => x.addEventListener('click', () => setBill(x.dataset.bill, true)));
addEventListener('resize', placePill);

/* ---------- seat calculator ---------- */
const f = $('#calcForm');
const sSeats = $('#cSeats'), sAppr = $('#cAppr'), sRuns = $('#cRuns');
sSeats.value = state.seats; sAppr.value = state.appr; sRuns.value = state.runs;
const setPressed = (b, v) => b.setAttribute('aria-pressed', v);
setPressed($('#cSso'), state.sso); setPressed($('#cAudit'), state.audit);

const fill = (r) => r.style.setProperty('--fill', ((r.value - r.min) / (r.max - r.min)) * 100 + '%');
let lastPlan = '';
function bump(el) { if (reduce) return; el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }

function calc() {
  const seats = +sSeats.value, appr = +sAppr.value, runs = runsAt(+sRuns.value);
  Object.assign(state, { seats, appr, runs: +sRuns.value });
  $('#oSeats').textContent = seats;
  $('#oAppr').textContent = appr;
  $('#oRuns').textContent = fmt(runs);
  [sSeats, sAppr, sRuns].forEach(fill);

  let plan;
  if (state.sso || state.audit || seats > 50 || runs > 60000) plan = plans[2];
  else if (seats <= 3 && runs <= 500) plan = plans[0];
  else plan = plans[1];

  const rate = plan.id === 'team' ? 8 : plan.id === 'business' ? 5 : 0;
  const extraRuns = Math.max(0, runs - plan.runs);
  const extra = Math.ceil(extraRuns / 1000) * rate;
  const perM = plan.m * seats + extra, perY = plan.y * seats + extra;
  const now = state.bill === 'y' ? perY : perM;

  $('#rPlan').textContent = plan.name;
  $('#rTotal').textContent = euro(now);
  $('#rPer').textContent = plan.m ? (state.bill === 'y' ? 'a month, billed yearly' : 'a month, billed monthly') : 'a month, free for up to 3 people';
  $('#lSeats').textContent = plan.m ? `${seats} builder${seats > 1 ? 's' : ''} × €${state.bill === 'y' ? plan.y : plan.m}` : `${seats} builder${seats > 1 ? 's' : ''}, free`;
  $('#vSeats').textContent = euro((state.bill === 'y' ? plan.y : plan.m) * seats);
  $('#lRuns').textContent = extraRuns ? `${fmt(extraRuns)} extra runs` : `Runs (${fmt(plan.runs)} included)`;
  $('#vRuns').textContent = euro(extra);
  $('#vAppr').textContent = `${appr} free`;
  $('#vSave').textContent = euro((plan.m - plan.y) * seats * 12);
  const yM = perM * 12, yY = perY * 12, max = Math.max(yM, yY, 1);
  $('#tM').textContent = euro(yM) + ' a year';
  $('#tY').textContent = euro(yY) + ' a year';
  $('#bM').style.setProperty('--w', (yM / max).toFixed(3));
  $('#bY').style.setProperty('--w', (yY / max).toFixed(3));
  const cta = $('#rCta');
  cta.textContent = plan.id === 'business' ? 'Talk to us about Business' : `Start with ${plan.name}`;
  bump($('#rTotal'));

  $$('.plan').forEach((c) => c.classList.toggle('rec', c.id === 'plan-' + plan.id));
  if (lastPlan && lastPlan !== plan.id) bump($('#rPlan'));
  lastPlan = plan.id;
  save();
}
[sSeats, sAppr, sRuns].forEach((r) => r.addEventListener('input', calc));
$$('[data-step]', f).forEach((b) => b.addEventListener('click', () => { sSeats.value = +sSeats.value + +b.dataset.step; calc(); }));
['#cSso', '#cAudit'].forEach((id) => $(id).addEventListener('click', (e) => {
  const b = e.currentTarget, on = b.getAttribute('aria-pressed') !== 'true';
  setPressed(b, on);
  state[id === '#cSso' ? 'sso' : 'audit'] = on;
  calc();
}));
f.addEventListener('submit', (e) => e.preventDefault());

/* ---------- comparison table ---------- */
const cell = (v) => v === true ? `<td class="yes">${ico('i-check')}<span class="sr">Included</span></td>`
  : v === false ? `<td class="no">${ico('i-minus')}<span class="sr">Not included</span></td>` : `<td>${v}</td>`;
$('#ctable').insertAdjacentHTML('beforeend', `<thead><tr><th scope="col"><span class="sr">Feature</span></th>${plans.map((p) => `<th scope="col"${p.popular ? ' class="hl"' : ''}>${p.name}</th>`).join('')}</tr></thead>
<tbody>${compare.map((g) => `<tr class="grp"><th colspan="4" scope="colgroup">${g.group}</th></tr>${g.rows.map((r) => `<tr><th scope="row" style="font-weight:500">${r[0]}</th>${r.slice(1).map(cell).join('')}</tr>`).join('')}`).join('')}</tbody>`);
$$('#ctable tbody tr:not(.grp) td:nth-child(3)').forEach((td) => td.classList.add('hl'));

/* ---------- FAQ ---------- */
$('#billFaq').innerHTML = billingFaq.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${q}<i aria-hidden="true"></i></summary><div class="a"><p>${a}</p></div></details>`).join('');

renderPlans();
document.fonts?.ready.then(() => updatePrices(true));
setBill(state.bill);
initReveals();
if (location.hash === '#calc' || location.hash === '#billing') setTimeout(() => $(location.hash)?.scrollIntoView(), 50);
