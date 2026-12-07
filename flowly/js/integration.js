import { $, $$, store, fmt, esc, reduce, initReveals, toast, split, clamp } from './site.js';
import { integrations, categories, markSVG, appById, flowlyApp } from './data.js';

const ico = (id) => `<svg class="ico" aria-hidden="true"><use href="icons.svg#${id}"/></svg>`;
const byId = (id) => (id === 'flowly' ? flowlyApp : appById(id));
const tile = (a, cls = '') => `<span class="app-tile ${cls}" style="background:${a.bg}">${markSVG(a)}</span>`;
const id = new URLSearchParams(location.search).get('id') || '';
const app = appById(id);

if (!app) {
  document.body.classList.add('not-found');
  $('#intName').textContent = 'We could not find that integration';
  $('#crumbName').textContent = 'Not found';
  document.title = 'Integration not found | Flowly';
  initReveals();
} else render();

function render() {
  const cat = categories.find((c) => c.id === app.category);
  document.title = `${app.name} integration | Flowly`;
  $('meta[name="description"]').setAttribute('content', `${app.name} and Flowly: ${app.tagline}`);
  $('#crumbName').textContent = app.name;
  $('#intName').textContent = `${app.name} + Flowly`;
  $('#tagline').textContent = app.tagline;
  const ht = $('#heroTile');
  ht.style.background = app.bg;
  ht.style.viewTransitionName = 'int-' + app.id;
  ht.innerHTML = markSVG(app);
  $('#kindLine').innerHTML = `${esc(app.kind)}<br>Built by ${esc(app.builtBy)}`;

  /* connect button keeps its state */
  const connected = new Set(store.get('connected', []));
  const btn = $('#connect');
  const paint = () => { const on = connected.has(app.id); btn.innerHTML = on ? `${ico('i-check')}Connected` : `Connect ${esc(app.name)}`; btn.setAttribute('aria-pressed', on); };
  paint();
  btn.addEventListener('click', () => {
    if (connected.has(app.id)) { connected.delete(app.id); toast(`${app.name} disconnected`, 'i-x'); } else { connected.add(app.id); toast(`${app.name} connected to your demo workspace`); }
    store.set('connected', [...connected]);
    paint();
  });

  /* spec strip */
  const spec = [['Teams using it', fmt(app.installs)], ['Category', cat.label], ['Triggers', app.triggers.length], ['Actions', app.actions.length], ['Setup', `${app.setup} min`], ['Available on', app.plan === 'Starter' ? 'All plans' : `${app.plan} and up`]];
  $('#spec').innerHTML = spec.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');

  $('#about').innerHTML = app.about.map((p) => `<p>${esc(p)}</p>`).join('');
  $('#taSub').textContent = `Everything a flow can listen for in ${app.name}, and everything it can do there.`;
  const dots = ['var(--mint)', 'var(--sun)', 'var(--lilac)', 'var(--sky)', 'var(--coral)'];
  $('#triggers').innerHTML = app.triggers.map((t, i) => `<li><span class="dot" style="background:${dots[i % 5]}"></span>${esc(t)}</li>`).join('');
  $('#actions').innerHTML = app.actions.map((t, i) => `<li><span class="dot" style="background:${dots[(i + 2) % 5]}"></span>${esc(t)}</li>`).join('');

  $('#recipes').innerHTML = app.recipes.map((r, i) => `<article class="card recipe lit" data-rv data-rvi="${i}" data-tilt style="color:var(--ink)">
    <h3>${esc(r.title)}</h3>
    <ol class="chain">${r.steps.map(([sid, txt]) => `<li>${tile(byId(sid))}<span>${esc(txt)}</span></li>`).join('')}</ol>
    <span class="saves">${ico('i-clock')}Saves about ${esc(r.saves)}</span></article>`).join('');

  $('#setupMin').textContent = app.setup;
  $('#step1').textContent = `Choose the ${app.name} account to connect and approve the access on the right.`;
  $('#scopes').innerHTML = app.scopes.map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('');

  /* related: same category first, then apps that share a recipe */
  const partners = [...new Set(app.recipes.flatMap((r) => r.steps.map((s) => s[0])))].filter((x) => x !== app.id && x !== 'flowly');
  const rel = [...integrations.filter((a) => a.category === app.category && a.id !== app.id), ...partners.map(appById).filter(Boolean)]
    .filter((a, i, arr) => a.id !== app.id && arr.findIndex((b) => b.id === a.id) === i).slice(0, 4);
  $('#related').innerHTML = rel.map((a, i) => `<a class="app-card lit" href="integration.html?id=${a.id}" data-rv data-rvi="${i}">
    <div class="row">${tile(a)}<div><h3 style="margin:0;font-size:20px;letter-spacing:-.02em">${esc(a.name)}</h3><span class="kind">${esc(a.kind)}</span></div></div>
    <p>${esc(a.tagline)}</p><span class="go">${ico('i-arrow')}</span></a>`).join('');

  const k = integrations.indexOf(app), prev = integrations[(k - 1 + integrations.length) % integrations.length], next = integrations[(k + 1) % integrations.length];
  $('#pn').innerHTML = `<a class="prev" href="integration.html?id=${prev.id}" rel="prev">${tile(prev)}<span><small>Previous</small><b>${esc(prev.name)}</b></span></a>
    <a class="next" href="integration.html?id=${next.id}" rel="next"><span><small>Next</small><b>${esc(next.name)}</b></span>${tile(next)}</a>`;

  frames(partners);
  diagram(partners);
  initReveals();
  split($('#intName'));
}

/* ---------- three drawn screens in tabs ---------- */
function frames(partners) {
  const p1 = byId(partners[0] || 'huddle');
  const times = ['09:42', '09:17', '08:55', 'Yesterday', 'Yesterday'];
  const status = [['Done', ''], ['Waiting for approval', 'style="background:var(--sun-soft);color:#7A5800"'], ['Done', ''], ['Done', ''], ['Retried, then done', 'style="background:var(--sky-soft);color:var(--sky-ink)"']];
  const html = [
    `<div class="fr-row">${tile(app)}<span class="k">When</span><span class="v">${esc(app.triggers[0])}</span><span class="chipv">Live</span></div>
     <div class="fr-row"><span class="k">Only if</span><span class="v">${esc(app.triggers[1] || 'Any event')}</span></div>
     <div class="fr-row"><span class="k">Account</span><span class="v">studio@marlowfinch.example</span></div>
     <div class="fr-row"><span class="k">Last event</span><span class="v">4 minutes ago</span><span class="chipv">Received</span></div>`,
    `<div class="fr-row">${tile(app)}<span class="k">Step 2</span><span class="v">${esc(app.actions[0])}</span></div>
     <div class="fr-row"><span class="k">Use</span><span class="v">Client name</span><span class="arrow">from</span><span class="v">the trigger</span></div>
     <div class="fr-row"><span class="k">Use</span><span class="v">Amount</span><span class="arrow">from</span><span class="v">the invoice</span></div>
     <div class="fr-row">${tile(p1)}<span class="k">Then</span><span class="v">Ask for approval in ${esc(p1.name)}</span><span class="chipv">Over €1,000</span></div>`,
    times.map((t, i) => `<div class="fr-row"><span class="k">${t}</span><span class="v">${esc(app.recipes[i % app.recipes.length].title)}</span><span class="chipv" ${status[i][1]}>${status[i][0]}</span></div>`).join(''),
  ];
  const frame = $('#frame');
  html.forEach((h, i) => frame.insertAdjacentHTML('beforeend', `<div class="panel-f" role="tabpanel" id="f-${i}" aria-labelledby="t-${i}" ${i ? 'hidden' : ''}>${h}</div>`));
  $('#frameTitle').textContent = `${app.name} in Flowly`;
  const tabs = $$('[role="tab"]'), bg = $('.tabs .pill-bg');
  const place = () => { const on = tabs.find((t) => t.getAttribute('aria-selected') === 'true'); bg.style.setProperty('--pw', on.offsetWidth + 'px'); bg.style.setProperty('--px', on.offsetLeft - 5 + 'px'); };
  const select = (n, focus) => {
    tabs.forEach((t, i) => { t.setAttribute('aria-selected', i === n); t.tabIndex = i === n ? 0 : -1; });
    $$('.panel-f', frame).forEach((p, i) => { p.hidden = i !== n; if (i === n && !reduce) { p.classList.remove('in'); void p.offsetWidth; p.classList.add('in'); } });
    if (focus) tabs[n].focus();
    place();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(i));
    t.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') select((i + 1) % 3, true);
      if (e.key === 'ArrowLeft') select((i + 2) % 3, true);
    });
  });
  place();
  addEventListener('resize', place);
  document.fonts?.ready.then(place);
}

/* ---------- hero diagram: this app, the Flowly hub, and two partners ---------- */
function diagram(partners) {
  const box = $('#diagram');
  const others = [byId(partners[0] || 'huddle'), byId(partners[1] || 'sheetwise')];
  const routes = app.recipes.map((r) => ({ a: r.steps[0][1], b: r.steps[r.steps.length - 1][1], to: r.steps[r.steps.length - 1][0] }));
  let W, H, paths, nodes, raf = 0, visible = true;
  function build() {
    W = box.clientWidth; H = box.clientHeight;
    const P = [{ x: W * 0.14, y: H * 0.26 }, { x: W * 0.5, y: H * 0.58 }, { x: W * 0.86, y: H * 0.16 }, { x: W * 0.8, y: H * 0.86 }];
    const d = (a, b, bend) => `M${a.x} ${a.y} C ${a.x + (b.x - a.x) * 0.5} ${a.y + bend}, ${b.x - (b.x - a.x) * 0.5} ${b.y - bend}, ${b.x} ${b.y}`;
    const ds = [d(P[0], P[1], 60), d(P[1], P[2], -50), d(P[1], P[3], 30)];
    box.innerHTML = `<svg viewBox="0 0 ${W} ${H}">${ds.map((x) => `<path class="idg-wire" d="${x}"/>`).join('')}</svg>
      <div class="idg-node" style="left:${P[0].x}px;top:${P[0].y}px">${tile(app)}<span>${esc(app.name)}</span></div>
      <div class="idg-node hub" style="left:${P[1].x}px;top:${P[1].y}px">${tile(flowlyApp)}<span>Flowly</span></div>
      <div class="idg-node" style="left:${P[2].x}px;top:${P[2].y}px">${tile(others[0])}<span>${esc(others[0].name)}</span></div>
      <div class="idg-node" style="left:${P[3].x}px;top:${P[3].y}px">${tile(others[1])}<span>${esc(others[1].name)}</span></div>
      <span class="idg-chip" id="chip"><i></i><b></b></span>`;
    paths = $$('path', box);
    nodes = $$('.idg-node', box);
  }
  build();
  if (reduce) { const c = $('#chip', box); c.style.display = 'none'; return; }
  let r = 0, t0 = performance.now();
  const LEG = 1700, GAP = 500;
  function frame(now) {
    raf = 0;
    if (!visible || document.hidden) return;
    const route = routes[r % routes.length];
    const el = (now - t0);
    const chip = $('#chip', box);
    let path, txt, p;
    if (el < LEG) { path = paths[0]; txt = route.a; p = el / LEG; }
    else if (el < LEG + GAP) { path = null; }
    else if (el < LEG * 2 + GAP) { path = paths[route.to === others[1].id || r % 2 ? 2 : 1]; txt = route.b; p = (el - LEG - GAP) / LEG; }
    else { r++; t0 = now; path = undefined; }
    if (path) {
      const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      const pt = path.getPointAtLength(path.getTotalLength() * e);
      chip.style.transform = `translate(${pt.x}px, ${pt.y}px)`;
      chip.style.opacity = clamp(Math.min(p, 1 - p) * 8);
      if ($('b', chip).textContent !== txt) $('b', chip).textContent = txt;
    } else if (path === null) {
      chip.style.opacity = 0;
      nodes[1].classList.add('flash');
      setTimeout(() => nodes[1].classList.remove('flash'), 300);
    }
    raf = requestAnimationFrame(frame);
  }
  const go = () => { if (!raf) raf = requestAnimationFrame(frame); };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { t0 = performance.now(); go(); } }).observe(box);
  document.addEventListener('visibilitychange', go);
  let rt;
  addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(build, 150); });
}
