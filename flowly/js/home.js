import { $, $$, reduce, fine, reel, clamp, lerp, ease, fmt, onScrub, initReveals, countUp, toast } from './site.js';
import { integrations, appById, markSVG } from './data.js';

const hero = $('#hero');
const stage = $('#stage');
const tilt = $('#tilt');

/* ---------- hero: fit the mock, tilt on scroll and pointer ---------- */
function fitMock() {
  const small = innerWidth <= 760;
  const s = Math.min(small ? 1 : 1.08, stage.clientWidth / (small ? 442 : 900));
  stage.style.setProperty('--s', s.toFixed(4));
}
fitMock();
addEventListener('resize', fitMock);

if (!reduce) {
  const onScroll = () => tilt.style.setProperty('--hp', clamp(scrollY / (hero.offsetHeight * 0.7)).toFixed(4));
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (fine) {
    let rx = 0, ry = 0, tx = 0, ty = 0, raf = 0;
    const loop = () => {
      rx = lerp(rx, tx, 0.08); ry = lerp(ry, ty, 0.08);
      tilt.style.setProperty('--rx', rx.toFixed(3)); tilt.style.setProperty('--ry', ry.toFixed(3));
      raf = Math.abs(rx - tx) + Math.abs(ry - ty) > 0.01 ? requestAnimationFrame(loop) : 0;
    };
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      hero.style.setProperty('--lx', (x * 100).toFixed(1) + '%');
      hero.style.setProperty('--ly', (y * 100).toFixed(1) + '%');
      tx = (x - 0.5) * 4; ty = -(y - 0.5) * 3;
      if (!raf) raf = requestAnimationFrame(loop);
    });
  }
}

/* live activity ticker inside the mock */
const ev = [
  ['i-send', 'ic-mint', 'Welcome email sent to Harbor Dental', 'just now'],
  ['i-coin', 'ic-sun', 'Invoice #2041 matched and marked paid', '1 min ago'],
  ['i-chat', 'ic-lilac', 'Timesheet summary posted to #studio', '3 min ago'],
  ['i-user', 'ic-sky', 'New lead from Pinecrest Realty added', '6 min ago'],
  ['i-cal', 'ic-mint', 'Kickoff booked with Studio Oko', '9 min ago'],
  ['i-bell', 'ic-coral', 'Approval requested from Dana', '12 min ago'],
  ['i-sheet', 'ic-sky', 'Stock sheet updated for Brightside', '15 min ago'],
];
const li = (e) => `<li><span class="ic ${e[1]}"><svg class="ico"><use href="icons.svg#${e[0]}"/></svg></span><p>${e[2]}<span>${e[3]}</span></p></li>`;
$('#tick').innerHTML = ev.map(li).join('') + ev.map(li).join('');
if (!reduce) { const big = $('#runsBig'); big.textContent = '0'; setTimeout(() => countUp(big, 284, 1200), 1000); }

// pause hero loops when it is off screen
const pauseIO = new IntersectionObserver(([e]) => hero.classList.toggle('paused', !e.isIntersecting));
pauseIO.observe(hero);

/* ---------- constellation: work moving between tools ---------- */
const NODES = ['mailroom', 'ledgerly', 'huddle', 'calendo', 'sheetwise', 'dealpad', 'signly', 'driftbox'];
const ROUTES = [
  ['mailroom', 'ledgerly', 'Invoice #2041'],
  ['signly', 'driftbox', 'Signed contract'],
  ['dealpad', 'calendo', 'Kickoff call'],
  ['sheetwise', 'huddle', 'Weekly totals'],
  ['mailroom', 'dealpad', 'New lead'],
  ['ledgerly', 'huddle', 'Approve €8,400?'],
  ['calendo', 'mailroom', 'Agenda email'],
  ['signly', 'ledgerly', 'Deposit invoice'],
];
const svgNS = 'http://www.w3.org/2000/svg';
const cg = $('#cgraph');
const cgText = $('#cgText');
let G = null;

function buildGraph() {
  const box = cg.getBoundingClientRect();
  const w = Math.round(box.width), h = Math.round(box.height);
  if (!w || !h) return;
  const small = w < 640;
  cg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  const cx = w / 2, cy = h / 2 - (small ? 20 : 10);
  const rx = small ? w * 0.36 : Math.min(w * 0.38, 560), ry = small ? h * 0.33 : h * 0.33;
  const T = small ? 54 : 66;
  const nodes = NODES.map((id, i) => {
    const a = -Math.PI / 2 + (i / NODES.length) * Math.PI * 2 + (small ? 0 : Math.PI / 8);
    return { app: appById(id), x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry };
  });
  const wire = (n) => {
    const dx = cx - n.x, dy = cy - n.y;
    const mx = (n.x + cx) / 2 - dy * 0.16, my = (n.y + cy) / 2 + dx * 0.16;
    return { out: `M${n.x.toFixed(1)} ${n.y.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${cx} ${cy}`, back: `M${cx} ${cy} Q${mx.toFixed(1)} ${my.toFixed(1)} ${n.x.toFixed(1)} ${n.y.toFixed(1)}` };
  };
  nodes.forEach((n) => Object.assign(n, wire(n)));
  const hub = small ? 76 : 96;
  cg.innerHTML = `<title id="cg-t">Diagram of work moving between eight tools through Flowly</title>
  <defs><filter id="cgs" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#0D3B32" flood-opacity=".18"/></filter></defs>
  <g class="cg-wires">${nodes.map((n) => `<path class="cg-wire" d="${n.out}"/>`).join('')}</g>
  <g class="cg-trails"></g>
  <g class="cg-hub" transform="translate(${cx} ${cy})">
    <rect class="pulse" x="${-hub / 2}" y="${-hub / 2}" width="${hub}" height="${hub}" rx="${hub * 0.3}"/>
    <rect x="${-hub / 2}" y="${-hub / 2}" width="${hub}" height="${hub}" rx="${hub * 0.3}" fill="#0D3B32" filter="url(#cgs)"/>
    <g transform="scale(${hub / 40}) translate(-12 -12)" fill="none" stroke="#8EE3B8" stroke-width="2.4" stroke-linecap="round"><path class="hw" d="M4 8c3-3 5 3 8 0s5 3 8 0"/><path class="hw" d="M4 16c3-3 5 3 8 0s5 3 8 0"/></g>
  </g>
  <g class="cg-nodes">${nodes.map((n) => `<g class="cg-node" data-id="${n.app.id}" transform="translate(${n.x.toFixed(1)} ${n.y.toFixed(1)})"><a href="integration.html?id=${n.app.id}" aria-label="${n.app.name}, ${n.app.kind}">
      <rect class="ring" x="${-T / 2 - 6}" y="${-T / 2 - 6}" width="${T + 12}" height="${T + 12}" rx="${T * 0.34}"/>
      <g class="bumper" style="transform-box:fill-box;transform-origin:center"><rect class="tile" x="${-T / 2}" y="${-T / 2}" width="${T}" height="${T}" rx="${T * 0.3}" fill="${n.app.bg}" filter="url(#cgs)"/>
      <svg x="${-T * 0.26}" y="${-T * 0.26}" width="${T * 0.52}" height="${T * 0.52}" viewBox="0 0 32 32" style="color:${n.app.fg}">${markSVG(n.app).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg></g>
      <text class="lab" y="${T / 2 + 22}" text-anchor="middle">${n.app.name}</text>${small ? '' : `<text class="sub" y="${T / 2 + 40}" text-anchor="middle">${n.app.kind}</text>`}
    </a></g>`).join('')}</g>
  <g class="cg-pkts"></g>`;
  const pathEl = (d) => { const p = document.createElementNS(svgNS, 'path'); p.setAttribute('d', d); return p; };
  nodes.forEach((n) => { n.outEl = pathEl(n.out); n.backEl = pathEl(n.back); n.len = n.outEl.getTotalLength(); });
  G = { nodes, map: Object.fromEntries(nodes.map((n) => [n.app.id, n])), trails: $('.cg-trails', cg), pkts: $('.cg-pkts', cg), hub: $('.cg-hub', cg), T, packets: [] };
}

let routeI = 0, lastSpawn = -9999, cgRun = false, cgRaf = 0;
function spawn(now) {
  const [a, b, label] = ROUTES[routeI++ % ROUTES.length];
  const A = G.map[a], B = G.map[b];
  const g = document.createElementNS(svgNS, 'g');
  g.setAttribute('class', 'cg-pkt');
  g.innerHTML = `<rect rx="13" height="26" y="-13"/><circle r="4" cx="0"/><text y="4.5"></text>`;
  $('text', g).textContent = label;
  G.pkts.append(g);
  const tw = $('text', g).getComputedTextLength();
  const W = tw + 34;
  $('rect', g).setAttribute('width', W); $('rect', g).setAttribute('x', -W / 2);
  $('circle', g).setAttribute('cx', -W / 2 + 13); $('text', g).setAttribute('x', -W / 2 + 23);
  const trail = (d) => { const p = document.createElementNS(svgNS, 'path'); p.setAttribute('class', 'cg-hot'); p.setAttribute('d', d); p.style.opacity = 0; G.trails.append(p); return p; };
  const pk = { A, B, g, label, t0: now, t1: trail(A.out), t2: trail(B.back), legA: 1300 + A.len * 1.2, legB: 1300 + B.len * 1.2, hubDone: false };
  G.packets.push(pk);
  cgText.textContent = `${label} moving from ${A.app.name} to ${B.app.name}`;
}
function drawPacket(pk, now) {
  const e = now - pk.t0;
  const TR = 90;
  const place = (path, len, t) => { const pt = path.getPointAtLength(len * t); pk.g.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`); };
  const trailAt = (el, len, t) => { const pos = len * t; el.style.opacity = 1; el.style.strokeDasharray = `${Math.min(TR, pos)} ${len + TR}`; el.style.strokeDashoffset = -Math.max(0, pos - TR); };
  if (e < pk.legA) {
    const t = ease.inOut(e / pk.legA);
    place(pk.A.outEl, pk.A.len, t); trailAt(pk.t1, pk.A.len, t);
    pk.g.style.opacity = Math.min(1, e / 200);
  } else if (e < pk.legA + 260) {
    if (!pk.hubDone) { pk.hubDone = true; G.hub.classList.remove('flash'); void G.hub.getBBox(); G.hub.classList.add('flash'); }
    pk.t1.style.opacity = Math.max(0, 1 - (e - pk.legA) / 260);
  } else if (e < pk.legA + 260 + pk.legB) {
    const t = ease.inOut((e - pk.legA - 260) / pk.legB);
    pk.t1.style.opacity = 0;
    place(pk.B.backEl, pk.B.len, t); trailAt(pk.t2, pk.B.len, t);
  } else {
    const n = $(`.cg-node[data-id="${pk.B.app.id}"]`, cg);
    n.classList.remove('bump'); void n.getBBox(); n.classList.add('bump');
    pk.g.remove(); pk.t1.remove(); pk.t2.remove();
    return false;
  }
  return true;
}
function cgLoop(now) {
  if (!cgRun || !G) { cgRaf = 0; return; }
  if (now - lastSpawn > 1500 && G.packets.length < 3) { spawn(now); lastSpawn = now; }
  G.packets = G.packets.filter((p) => drawPacket(p, now));
  cgRaf = requestAnimationFrame(cgLoop);
}
function cgStatic() {
  // reduced motion: two packets parked on their routes, no loop
  [[0, 0.55], [3, 0.4]].forEach(([r, t]) => {
    const [a, , label] = ROUTES[r];
    spawn(0);
    const pk = G.packets.at(-1);
    const pt = G.map[a].outEl.getPointAtLength(G.map[a].len * t);
    pk.g.setAttribute('transform', `translate(${pt.x} ${pt.y})`);
    pk.t1.style.opacity = 1; pk.t1.style.strokeDasharray = `${G.map[a].len * t} 9999`;
    pk.label = label;
  });
  cgText.textContent = 'Invoice #2041 moving from Mailroom to Ledgerly';
}
function initGraph() {
  buildGraph();
  if (!G) return;
  if (reduce) { cgStatic(); return; }
  const io = new IntersectionObserver(([e]) => {
    cgRun = e.isIntersecting && !document.hidden;
    if (cgRun && !cgRaf) { lastSpawn = -9999; cgRaf = requestAnimationFrame(cgLoop); }
  }, { rootMargin: '100px' });
  io.observe(cg);
  document.addEventListener('visibilitychange', () => { cgRun = !document.hidden && cg.getBoundingClientRect().top < innerHeight; if (cgRun && !cgRaf) cgRaf = requestAnimationFrame(cgLoop); });
  let rt, lw = innerWidth;
  addEventListener('resize', () => { if (innerWidth === lw) return; lw = innerWidth; clearTimeout(rt); rt = setTimeout(() => { buildGraph(); }, 200); });
}
initGraph();

/* ---------- one run, pinned and driven by scroll ---------- */
const run = $('#run');
const steps = $$('#runSteps li');
const times = $$('#rwTime li');
const scenes = $$('#rwStage .sc');
const runNow = $('#runNow');
const docRows = $$('.sc-read .doc-row');
const fieldsLi = $$('.sc-read .fields li');
const sheetRows = $$('.sc-match .sh-r');
const sheet = $('.sc-match .sheet');
const chat = $('.sc-chat .chat');
const apBtn = $('#apBtn');
const fcursor = $('#fcursor');
const meMsg = $('.sc-chat .msg.me');
const doneSec = $('#doneSec');
const doneLi = $$('.sc-done .done-list li');
let curStage = -1;

function setStage(s) {
  if (s === curStage) return;
  curStage = s;
  steps.forEach((li, i) => { li.classList.toggle('done', i < s); li.classList.toggle('on', i === s); });
  times.forEach((li, i) => { li.classList.toggle('done', i < s || (i === s && s === 4)); li.classList.toggle('on', i === s && s !== 4); });
  scenes.forEach((sc, i) => { sc.classList.toggle('on', i === s); sc.classList.toggle('past', i < s); });
  const li = steps[s];
  runNow.querySelector('b').textContent = li.querySelector('h3').textContent;
  runNow.querySelector('p').textContent = li.querySelector('p').textContent;
  runNow.classList.remove('swap'); void runNow.offsetWidth; runNow.classList.add('swap');
}
function renderRun(p) {
  const q = clamp((p - 0.03) / 0.9);
  const s = Math.min(4, Math.floor(q * 5));
  const t = s === 4 ? clamp(q * 5 - 4) : q * 5 - s;
  setStage(s);
  $('#runSteps').style.setProperty('--rp', q.toFixed(4));
  run.style.setProperty('--rp', q.toFixed(4));
  if (s === 0) scenes[0].style.setProperty('--t', ease.out(clamp(t * 2.5)).toFixed(3));
  if (s === 1) {
    scenes[1].style.setProperty('--scan', (0.12 + t * 0.86).toFixed(3));
    docRows.forEach((r) => { const on = t > 0.15 + (+r.dataset.f) * 0.2; r.classList.toggle('lit-on', on); });
    fieldsLi.forEach((f) => f.classList.toggle('got', t > 0.2 + (+f.dataset.f) * 0.2));
  } else { docRows.forEach((r) => r.classList.toggle('lit-on', s > 1)); fieldsLi.forEach((f) => f.classList.toggle('got', s > 1)); }
  if (s === 2) {
    const row = Math.min(3, Math.floor(t * 5));
    sheet.style.setProperty('--row', row);
    sheetRows[3].classList.toggle('match', t > 0.7);
    sheetRows[3].querySelector('.stx').textContent = t > 0.7 ? 'Matched' : 'Open';
    scenes[2].style.setProperty('--mn', clamp((t - 0.7) / 0.2).toFixed(3));
  }
  if (s === 3) {
    const cr = chat.getBoundingClientRect();
    const br = apBtn.getBoundingClientRect();
    const tx = br.left - cr.left + br.width * 0.45, ty = br.top - cr.top + br.height * 0.55;
    const k = ease.inOut(clamp(t / 0.5));
    fcursor.style.setProperty('--cx', lerp(cr.width * 0.92, tx, k).toFixed(1) + 'px');
    fcursor.style.setProperty('--cy', lerp(cr.height * 0.95, ty, k).toFixed(1) + 'px');
    apBtn.classList.toggle('press', t > 0.52 && t < 0.62);
    const ok = t > 0.6;
    apBtn.classList.toggle('ok', ok);
    apBtn.textContent = ok ? 'Approved' : 'Approve';
    meMsg.classList.toggle('show', t > 0.7);
  } else if (s > 3) { apBtn.classList.add('ok'); apBtn.textContent = 'Approved'; meMsg.classList.add('show'); }
  else { apBtn.classList.remove('ok'); apBtn.textContent = 'Approve'; meMsg.classList.remove('show'); }
  if (s === 4) {
    doneSec.textContent = Math.round(38 * ease.out(clamp(t * 2.2)));
    doneLi.forEach((d, i) => d.classList.toggle('got', t > 0.12 + i * 0.14));
  }
}
onScrub(run, renderRun, { mode: 'pin', k: 0.14 });

/* ---------- features ---------- */
const typed = $('#typed');
const built = $('#built');
const full = typed.textContent;
if (!reduce) {
  built.classList.add('wait');
  const art = typed.closest('.f');
  art.addEventListener('enter', () => {
    let i = 0;
    typed.textContent = '';
    const iv = setInterval(() => {
      typed.textContent = full.slice(0, ++i);
      if (i >= full.length) {
        clearInterval(iv);
        $$('span', built).forEach((s, k) => setTimeout(() => { s.style.opacity = 1; s.style.transform = 'none'; }, 160 + k * 170));
      }
    }, 24);
  }, { once: true });
}
const ap = $('#approve');
ap.addEventListener('click', () => {
  const on = ap.getAttribute('aria-pressed') !== 'true';
  ap.setAttribute('aria-pressed', on);
  ap.textContent = on ? 'Approved' : 'Approve';
  if (on) toast('Quote to Kestrel Legal approved and sent');
});
$('#toolGrid').innerHTML = ['mailroom', 'sheetwise', 'huddle', 'calendo', 'driftbox', 'ledgerly', 'dealpad', 'signly']
  .map((id) => { const a = appById(id); return `<a href="integration.html?id=${a.id}" style="background:${a.bg}" aria-label="${a.name} integration">${markSVG(a, 28)}</a>`; }).join('');

/* ---------- hours chart ---------- */
const HRS = [46, 43, 38, 33, 29, 24, 20, 17, 14, 12, 10, 9];
const RUNS = [60, 140, 260, 400, 560, 720, 900, 1100, 1320, 1540, 1750, 1940];
const NOTES = [[1, 'First flow live'], [4, 'Approvals in chat'], [8, '14 flows running']];
function buildChart() {
  const svg = $('#hchart');
  const W = 760, H = 460, L = 54, R = 24, Tp = 40, B = 44;
  const x = (i) => L + (i + 0.5) * ((W - L - R) / 12);
  const y = (v) => Tp + (1 - v / 50) * (H - Tp - B);
  const yb = (v) => (v / 2000) * (H - Tp - B) * 0.62;
  const pts = HRS.map((v, i) => [x(i), y(v)]);
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) { const p0 = pts[i - 2] || pts[i - 1], p1 = pts[i - 1], p2 = pts[i], p3 = pts[i + 1] || p2; const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]; d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`; }
  const bw = (W - L - R) / 12 * 0.42;
  svg.insertAdjacentHTML('beforeend', `
    <defs><linearGradient id="hcg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0D3B32" stop-opacity=".16"/><stop offset="1" stop-color="#0D3B32" stop-opacity="0"/></linearGradient>
    <clipPath id="hcclip"><rect id="hcclipr" x="0" y="0" width="0" height="${H}"/></clipPath></defs>
    <g class="hc-grid">${[0, 10, 20, 30, 40, 50].map((v) => `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}"/>`).join('')}</g>
    <g class="hc-axis">${[0, 10, 20, 30, 40, 50].map((v) => `<text x="${L - 12}" y="${y(v) + 4}" text-anchor="end">${v} h</text>`).join('')}
      ${HRS.map((_, i) => `<text x="${x(i)}" y="${H - 14}" text-anchor="middle">${i === 0 ? 'Week 1' : i + 1}</text>`).join('')}</g>
    <g class="hc-bars">${RUNS.map((v, i) => `<rect class="hc-bar" x="${x(i) - bw / 2}" y="${H - B - yb(v)}" width="${bw}" height="${yb(v)}" rx="4" style="transform-origin:${x(i)}px ${H - B}px"/>`).join('')}</g>
    <path class="hc-area" clip-path="url(#hcclip)" d="${d} L${pts.at(-1)[0]} ${H - B} L${pts[0][0]} ${H - B} Z"/>
    <path class="hc-line" id="hcLine" pathLength="1" d="${d}"/>
    ${NOTES.map(([i, t]) => { const w = t.length * 7.4 + 24; const nx = Math.min(W - R - w, Math.max(L, x(i) - w / 2)); return `<g class="hc-note" data-i="${i}"><line x1="${x(i)}" x2="${x(i)}" y1="${y(HRS[i]) - 12}" y2="${y(HRS[i]) - 34}"/><rect x="${nx}" y="${y(HRS[i]) - 66}" width="${w}" height="32" rx="10"/><text x="${nx + 12}" y="${y(HRS[i]) - 45}">${t}</text></g>`; }).join('')}
    <text class="hc-val hc-note" data-i="0" x="${x(0) + 12}" y="${y(46) - 12}">46 h</text>
    <text class="hc-val hc-note" data-i="11" x="${x(11)}" y="${y(9) - 18}" text-anchor="middle">9 h</text>
    <g class="hc-dot" id="hcDot"><circle r="7"/></g>`);
  const line = $('#hcLine'), dot = $('#hcDot'), clipR = $('#hcclipr');
  const len = line.getTotalLength();
  const bars = $$('.hc-bar', svg), notes = $$('.hc-note', svg);
  line.style.strokeDasharray = '1';
  const real = document.createElementNS('http://www.w3.org/2000/svg', 'path'); real.setAttribute('d', d);
  return (p) => {
    const dp = ease.inOut(clamp(p));
    line.style.strokeDashoffset = (1 - dp).toFixed(4);
    const pt = real.getPointAtLength(len * dp);
    dot.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
    dot.style.opacity = dp > 0.01 ? 1 : 0;
    clipR.setAttribute('width', pt.x.toFixed(1));
    bars.forEach((b, i) => { b.style.transform = `scaleY(${clamp(dp * 12 - i * 0.85).toFixed(3)})`; });
    notes.forEach((n) => n.classList.toggle('on', dp * 12 >= +n.dataset.i + 0.6 || dp > 0.98));
  };
}
const drawChart = buildChart();
onScrub($('#hoursChart'), drawChart, { mode: 'enter', span: 0.95, k: 0.1 });

/* how-it-works connector and final waves */
onScrub($('#steps'), (p) => $('#steps').style.setProperty('--sp', ease.out(clamp(p * 1.4)).toFixed(3)), { mode: 'enter', span: 0.8 });
const waves = $$('.final-waves path');
waves.forEach((w) => w.style.setProperty('--len', w.getTotalLength().toFixed(0)));
onScrub($('#final'), (p) => $('#final').style.setProperty('--fp', ease.out(clamp(p * 1.3)).toFixed(3)), { mode: 'enter', span: 0.9 });

initReveals();

/* ---------- reel mode: unattended tour for screen recording ---------- */
if (reel) {
  document.documentElement.classList.add('reel-run');
  history.scrollRestoration = 'manual';
  scrollTo(0, 0);
  const top = (el) => el.getBoundingClientRect().top + scrollY;
  const tween = (to, dur, fn = ease.inOut) => new Promise((res) => {
    const from = scrollY, t0 = performance.now();
    (function f(t) { const k = clamp((t - t0) / dur); scrollTo(0, from + (to - from) * fn(k)); k < 1 ? requestAnimationFrame(f) : res(); })(t0);
  });
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  (async () => {
    await wait(2400);
    await tween(top($('#connect')) + 40, 1500); await wait(1500);
    const r = top(run);
    await tween(r, 1000); await wait(150);
    await tween(r + run.offsetHeight - innerHeight, 5000, (k) => ease.inOut(k)); await wait(700);
    await tween(top($('#hours')) + 30, 1400); await wait(1400);
    const f = $('#final');
    await tween(top(f) - (innerHeight - f.offsetHeight) / 2, 1500); await wait(800);
    document.documentElement.classList.remove('reel-run');
  })();
}
