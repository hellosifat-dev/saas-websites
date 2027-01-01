/* Tonight on the river: the map, the clock you can pull, the board, and the launch you picked. */
(function () {
  'use strict';
  const G = window.GHAT, L = window.LINE, { $, el, money, clock } = G, NS = 'http://www.w3.org/2000/svg';
  const svg = (t, a, text) => { const n = document.createElementNS(NS, t); Object.entries(a || {}).forEach(([k, v]) => n.setAttribute(k, v)); if (text != null) n.textContent = text; return n; };
  const map = $('#map'), pull = $('#pull'), run = $('#run'); let now = 1180, picked = 'panshi', playing = false, last = 0;

  // ---------- the map ----------
  const boats = {}; const river = $('#routes'), towns = $('#towns'), ships = $('#ships');
  Object.values(L.routes).forEach((r) => river.append(svg('path', { d: r.d, class: 'lane' }))); Object.values(L.routes).forEach((r) => river.append(svg('path', { d: r.d, class: 'way' })));
  L.towns.forEach(([n, x, y, side]) => { towns.append(svg('circle', { cx: x, cy: y, r: 6 }), svg('text', { x, y: y + (side === 'up' ? -26 : 42), 'text-anchor': 'middle' }, n)); });
  G.fleet.forEach((s, i) => {
    const line = svg('path', { d: s.d }), g = svg('g', { class: 'boat', role: 'button', tabindex: 0 }), turn = svg('g'); turn.append(svg('ellipse', { cx: 30, cy: 0, rx: 44, ry: 17, class: 'beam' }), svg('path', { d: 'M-19-6H9L21 0 9 6H-19z', fill: '#F7F4EA', stroke: s.stripe, 'stroke-width': 3 }), svg('path', { d: 'M-13-2.5H6v5H-13z', class: 'lamp' }));
    const tag = svg('text', { class: 'tag', y: -17, 'text-anchor': 'middle' }, s.name.replace('MV ', '')); g.append(svg('circle', { r: 30, class: 'touch' }), turn, tag); g.addEventListener('click', () => pick(s.id)); g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(s.id); } });
    ships.append(g); boats[s.id] = { g, turn, tag, line, len: line.getTotalLength(), i };
  });
  // Waiting launches lie next to each other at their ghat.
  const where = (s) => { const b = boats[s.id], p = Math.min(1, Math.max(0, (now - G.leaves(s)) / s.mins)), ease = p; const at = b.len * ease, a = b.line.getPointAtLength(at), z = b.line.getPointAtLength(Math.min(b.len, at + 2)), y = b.line.getPointAtLength(Math.max(0, at - 2)); return { p, x: a.x, y: a.y, r: Math.atan2(z.y - y.y, z.x - y.x) * 180 / Math.PI }; };
  const state = (s) => { const p = (now - G.leaves(s)) / s.mins, left = G.leaves(s) - now; if (p >= 1) return ['Arrived', 'done']; if (p >= 0) return ['On the river', 'go']; if (G.night.signal >= 3) return ['Held, signal ' + G.night.signal, 'held']; if (left <= 45) return [left < 1 ? 'Leaves now' : `Leaves in ${Math.ceil(left)} min`, 'soon']; return [left < 150 ? 'Boarding' : 'At the ghat', 'wait']; };
  function move() {
    // With signal 3 or more nobody leaves: the clock pushes the departures ahead of it.
    if (G.night.signal >= 3) G.fleet.forEach((s) => { if (!gone.has(s.id) && now >= G.leaves(s)) { G.night.late[s.id] = Math.ceil((now - s.leaves + 1) / 10) * 10; } });
    G.fleet.forEach((s) => { if (now >= G.leaves(s)) gone.add(s.id); else gone.delete(s.id); });
    let wait = 0; G.fleet.forEach((s) => { const b = boats[s.id], w = where(s), idle = w.p === 0 || w.p === 1, n = idle && w.p === 0 ? wait++ : 0, x = w.x + (w.p === 0 ? 8 + (n % 2) * 52 : 0), y = w.y + (w.p === 0 ? -66 - Math.floor(n / 2) * 30 : w.p === 1 ? (b.i % 2 ? 16 : 0) : 0); b.g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`); b.turn.setAttribute('transform', `rotate(${w.p === 0 ? 0 : w.r.toFixed(1)})`); b.g.classList.toggle('idle', w.p === 0); b.g.classList.toggle('there', w.p === 1); b.g.classList.toggle('on', s.id === picked); b.at = [x, y - 17, w.p > 0 && w.p < 1]; });
    // Two names never lie on top of each other: the picked launch keeps its name, then the towns, then the rest.
    const taken = [boats[picked].at, ...L.towns.map(([, x, y, side]) => [x, y + (side === 'up' ? -26 : 42)])]; G.fleet.forEach((s) => { const b = boats[s.id]; if (s.id === picked) { b.g.classList.remove('mute'); return; } const clash = taken.some(([x, y]) => Math.abs(x - b.at[0]) < 104 && Math.abs(y - b.at[1]) < 24); b.g.classList.toggle('mute', clash); if (b.at[2] && !clash) taken.push(b.at); });
    map.style.setProperty('--dark', Math.min(1, Math.max(0, (now - 1040) / 170)) * (now > 1740 ? Math.max(0, 1 - (now - 1740) / 90) : 1));
    $('#clock').textContent = clock(now); pull.value = now; pull.setAttribute('aria-valuetext', clock(now)); board();
  }
  const gone = new Set();

  // ---------- the board ----------
  const rows = {}; G.fleet.slice().sort((a, b) => a.leaves - b.leaves).forEach((s) => {
    const b = el('button', 'row'), t = el('span', 't'), n = el('span', 'n'), f = el('span', 'f'), st = el('span', 'st'); b.type = 'button'; n.append(el('b', '', s.to), el('small', '', s.name)); b.style.setProperty('--s', s.stripe); b.append(t, n, f, st); b.addEventListener('click', () => pick(s.id)); const li = el('li'); li.append(b); $('#board').append(li); rows[s.id] = { b, t, f, st };
  });
  function board() { G.fleet.forEach((s) => { const r = rows[s.id], [text, cls] = state(s), late = G.night.late[s.id] || 0, c = G.count(s.id), set = (n, v) => { if (n.textContent !== v) n.textContent = v; }; set(r.t, clock(G.leaves(s))); r.t.classList.toggle('late', late > 0); set(r.f, `${c.all - c.cabins} free`); set(r.st, text); r.st.className = 'st ' + cls; if (s.id === picked) r.b.setAttribute('aria-current', 'true'); else r.b.removeAttribute('aria-current'); const label = `${s.name} to ${s.to}, ${text}`; if (boats[s.id].g.getAttribute('aria-label') !== label) boats[s.id].g.setAttribute('aria-label', label); }); }

  // ---------- the launch below ----------
  function pick(id) { picked = id; draw(); move(); }
  function draw() {
    const s = G.ship(picked), c = G.count(picked); $('#s-name').textContent = s.name; $('#s-to').textContent = `Dhaka to ${s.to}, ${Math.floor(s.mins / 60)} h${s.mins % 60 ? ` ${s.mins % 60} min` : ''}`;
    $('#s-cab').textContent = `${c.cabins} of ${c.all}`; $('#s-deck').textContent = `${c.deck} of ${c.places}`; $('#s-fares').textContent = money(c.fares); $('#s-open').textContent = money(c.open); $('#s-link').href = 'launch.html?m=' + picked;
    window.SHIP($('#ship'), s, { pick: (no) => { location.href = `launch.html?m=${picked}&cabin=${no}`; } });
    $('#s-late').textContent = (G.night.late[picked] || 0) ? `${G.night.late[picked]} minutes late` : 'On time';
  }
  const late = (by) => { const s = G.ship(picked); if (now >= G.leaves(s)) { G.say(`${s.name} has left already.`); return; } const old = G.night.late[picked] || 0; G.night.late[picked] = Math.max(0, old + by); G.save(); draw(); move(); G.say(`${s.name} now leaves at ${clock(G.leaves(s))}.`, () => { G.night.late[s.id] = old; G.save(); draw(); move(); }); };
  $('#later').addEventListener('click', () => late(30)); $('#sooner').addEventListener('click', () => late(-30));
  $('#signal').value = G.night.signal; const tell = () => { $('#sig-say').textContent = G.night.signal >= 3 ? 'Nobody leaves until the signal is down.' : G.night.signal ? 'Careful, but the launches may leave.' : 'Calm water. Everybody may leave.'; document.body.classList.toggle('storm', G.night.signal >= 3); };
  $('#signal').addEventListener('change', (e) => { G.night.signal = +e.target.value; G.save(); tell(); move(); draw(); }); tell();

  // ---------- the clock ----------
  function tick(t) { if (!playing) return; if (last) now += Math.min(60, t - last) / 1000 * 4; last = t; if (now >= 1800) { now = 1800; play(false); } move(); if (playing) requestAnimationFrame(tick); }
  function play(on) { playing = on; last = 0; run.setAttribute('aria-pressed', String(on)); run.classList.toggle('on', on); run.setAttribute('aria-label', on ? 'Stop the clock' : 'Let the clock run'); if (on) { if (now >= 1800) { now = 1000; gone.clear(); } requestAnimationFrame(tick); } }
  run.addEventListener('click', () => play(!playing)); pull.addEventListener('input', () => { now = +pull.value; move(); }); pull.addEventListener('pointerdown', () => play(false));
  document.addEventListener('visibilitychange', () => { last = 0; });
  draw(); move(); if (!G.calm) play(true);
})();
