/* The floor: rooms, chairs, the door. People are called into a room by the button, by a tap or by dragging them. */
(function () {
  'use strict';
  const D = window.DESK, C = window.CLINIC, { $, $$, el, btn, clock } = D; let sideKey = '', chosen = 0, loud = false, running = true, beat = 0;
  const rooms = {}, chairs = [], side = $('#side');

  // ---------- rooms ----------
  const plan = (n) => `<svg viewBox="0 0 320 190" aria-hidden="true"><path class="tiles" d="M4 4h312v182H4z"/><text x="298" y="168" text-anchor="end">${n}</text><g class="bed"><rect x="206" y="18" width="96" height="46" rx="6"/><rect x="274" y="24" width="22" height="34" rx="6"/></g><rect class="table" x="26" y="42" width="112" height="34" rx="4"/><path class="paper" d="M44 50h18v20H44zM66 50h18v20H66z"/><circle cx="82" cy="27" r="13" fill="#1D1715"/><path d="M58 36c6-9 42-9 48 0v6H58z" fill="#fff" stroke="#0E1C3A" stroke-width="1.5"/><rect class="stool" x="64" y="92" width="36" height="34" rx="8"/><path class="swing" d="M182 186V120A66 66 0 0 0 116 186"/><path class="wall" d="M116 186H4V4H316V186H182"/><path class="leaf" d="M182 186V122"/></svg>`;
  D.doctors.forEach((d) => {
    const li = el('li', 'room'), box = el('div', 'plan'), sit = el('div', 'sitting'), sign = el('div', 'sign'), name = el('h2', '', d.name), now = el('p', 'now'), row = el('div', 'acts'), next = btn('Call next', 'blue', () => callNext(d)), done = btn('Done', '', () => { const v = D.inside(d.id), old = D.copy(); D.finish(v); draw(); D.say(`Room ${d.room} is free.`, () => back(old)); });
    box.innerHTML = plan(d.room); box.append(sit); sign.append(name, el('p', 'what', d.what), now); row.append(next, done); li.append(box, sign, row); li.dataset.room = d.id; $('#rooms').append(li); rooms[d.id] = { li, box, sit, now, next, done };
  });
  // After a step back every visit is a new object, so the side is drawn again.
  const back = (old) => { D.put(old); chosen = 0; sideKey = ''; draw(); };
  function callNext(d) { const v = D.line(d.id)[0]; if (v) call(v, d.id); }
  function call(v, room, carried) {
    const old = D.copy(), from = v.seat >= 0 && !carried ? chairs[v.seat].getBoundingClientRect() : null, d = D.doc(room), p = D.who(v); D.call(v, room); chosen = 0; draw(); walk(p, from, rooms[room].sit.getBoundingClientRect(), rooms[room].sit);
    const t = $('#ticket'); t.classList.remove('new'); void t.offsetWidth; t.classList.add('new'); sound(`Number ${v.no}. Room ${d.room}.`); D.say(`${v.no}, ${p.name}, to room ${d.room}.`, () => back(old));
  }
  // The person gets up and walks there.
  function walk(p, a, b, hide) {
    if (D.calm || !a || !b || document.hidden) return; const n = el('div', 'walker'); n.innerHTML = D.top(p); document.body.append(n); if (hide) hide.style.visibility = 'hidden';
    const x = (r) => r.left + r.width / 2 - 34, y = (r) => r.top + r.height / 2 - 27, far = Math.hypot(x(a) - x(b), y(a) - y(b)), up = `translate(${x(a)}px, ${(y(a) + y(b)) / 2}px)`, across = `translate(${x(b)}px, ${(y(a) + y(b)) / 2}px)`;
    n.animate([{ transform: `translate(${x(a)}px, ${y(a)}px)` }, { transform: up, offset: .3 }, { transform: across, offset: .7 }, { transform: `translate(${x(b)}px, ${y(b)}px)` }], { duration: Math.min(1100, 420 + far * .9), easing: 'ease-in-out', fill: 'both' }).finished.catch(() => {}).then(() => { n.remove(); if (hide) hide.style.visibility = ''; });
  }
  let audio; function sound(text) {
    if (!loud) return; try { audio = audio || new AudioContext(); [[880, 0], [659, .22]].forEach(([f, t]) => { const o = audio.createOscillator(), g = audio.createGain(); o.frequency.value = f; g.gain.setValueAtTime(.0001, audio.currentTime + t); g.gain.exponentialRampToValueAtTime(.25, audio.currentTime + t + .02); g.gain.exponentialRampToValueAtTime(.0001, audio.currentTime + t + .7); o.connect(g).connect(audio.destination); o.start(audio.currentTime + t); o.stop(audio.currentTime + t + .75); }); if (window.speechSynthesis) { const u = new SpeechSynthesisUtterance(text); u.lang = 'en'; u.rate = .9; setTimeout(() => speechSynthesis.speak(u), 750); } } catch (e) { /* no sound here */ }
  }

  // ---------- chairs ----------
  for (let i = 0; i < C.seats; i++) { const li = el('li', 'chair'); li.append(el('i')); $('#chairs').append(li); chairs.push(li); }
  function sit() {
    const here = D.line(), by = {}; here.forEach((v) => { if (v.seat >= 0) by[v.seat] = v; });
    chairs.forEach((li, i) => {
      const v = by[i], had = li.dataset.v || ''; if (!v) { if (had) { li.replaceChildren(el('i')); delete li.dataset.v; } return; }
      if (had !== String(v.id)) { const b = el('button', 'sitter'); b.type = 'button'; b.innerHTML = D.top(D.who(v)); b.append(el('b', 'no', v.no), el('span', 'wait')); b.addEventListener('click', () => { if (!moved) choose(v.id); }); b.addEventListener('pointerdown', (e) => lift(e, v.id, b)); li.replaceChildren(el('i'), b); li.dataset.v = v.id; }
      const b = $('button', li), w = D.waits(v), t = `${w} min`; if ($('.wait', b).textContent !== t) $('.wait', b).textContent = t; b.classList.toggle('long', w >= C.long); b.setAttribute('aria-pressed', String(v.id === chosen)); b.setAttribute('aria-label', `${v.no}, ${D.who(v).name}, for room ${D.doc(v.doc).room}, waits ${t}`);
    });
    const stand = here.filter((v) => v.seat < 0).length; $('#n-here').textContent = `${here.length} waiting${stand ? `, ${stand} of them standing` : ''}`;
  }
  // Mouse and pen can carry a person to a room.
  let moved = false; const find = (id) => D.s.visits.find((x) => x.id === id);
  function lift(e, id, b) {
    moved = false; if (e.pointerType === 'touch' || e.button) return; const x0 = e.clientX, y0 = e.clientY; let n = null, at = null;
    const move = (m) => { if (!n) { if (Math.hypot(m.clientX - x0, m.clientY - y0) < 8) return; moved = true; n = el('div', 'walker held'); n.innerHTML = D.top(D.who(find(id))); document.body.append(n); b.classList.add('lifted'); } n.style.transform = `translate(${m.clientX - 34}px, ${m.clientY - 27}px)`; const r = document.elementFromPoint(m.clientX, m.clientY), to = r && r.closest('.room'); if (to !== at) { if (at) at.classList.remove('over'); at = to; if (at) at.classList.add('over'); } };
    const end = (u) => { removeEventListener('pointermove', move); removeEventListener('pointerup', end); removeEventListener('pointercancel', end); b.classList.remove('lifted'); if (at) at.classList.remove('over'); if (n) { n.remove(); if (at && u.type === 'pointerup') call(find(id), at.dataset.room, true); setTimeout(() => { moved = false; }, 0); } };
    addEventListener('pointermove', move); addEventListener('pointerup', end); addEventListener('pointercancel', end);
  }

  // ---------- the side: who is due, a person, somebody new ----------
  function choose(id) { chosen = chosen === id ? 0 : id; draw(); if (chosen) { const h = $('#side h2'); h.tabIndex = -1; h.focus({ preventScroll: true }); } }
  const shut = () => { const c = chosen > 0 && $(`[data-v="${chosen}"] button`); chosen = 0; draw(); if (c) c.focus(); else $('#new').focus(); };
  function person(v) {
    const p = D.who(v), d = D.doc(v.doc), dl = el('dl', 'facts'), h = el('h2', '', p.name); [['Number', v.no], ['Came for', v.why], ['Booked', v.at ? clock(v.at) : 'Walked in'], ['Waits', `${D.waits(v)} min`], ['Phone', p.tel || 'None']].forEach(([a, b]) => { const x = el('div'); x.append(el('dt', '', a), el('dd', '', b)); dl.append(x); });
    const lab = el('label', 'line'), sel = el('select', 'field'); D.doctors.forEach((x) => { const o = el('option', '', `Room ${x.room}, ${x.name}`); o.value = x.id; sel.append(o); }); sel.value = v.doc; sel.addEventListener('change', () => { v.doc = sel.value; D.save(); draw(); D.say(`${p.name} now waits for room ${D.doc(v.doc).room}.`); }); lab.append(el('span', '', 'Waits for'), sel);
    const row = el('div', 'acts'); row.append(btn(`Call into room ${d.room}`, 'blue', () => call(v, v.doc)), btn('Went home', '', () => { const old = D.copy(); v.state = 'gone'; D.save(); chosen = 0; draw(); D.say(`${p.name} went home.`, () => back(old)); }), btn('Close', 'plain', shut)); return [h, dl, lab, row];
  }
  function fresh() {
    const f = el('form'), h = el('h2', '', 'Somebody new'), why = el('p', 'why'); f.noValidate = true; why.setAttribute('role', 'alert'); const field = (t, n, a) => { const l = el('label', 'line'), i = el('input', 'field'); i.name = n; i.autocomplete = 'off'; Object.entries(a || {}).forEach(([k, v]) => i.setAttribute(k, v)); l.append(el('span', '', t), i); return l; };
    const nm = field('Name', 'who', { maxlength: 40, list: 'known' }), tel = field('Phone', 'tel', { type: 'tel', maxlength: 20 }), what = field('Came for', 'why', { maxlength: 30 }), lab = el('label', 'line'), sel = el('select', 'field'); D.doctors.forEach((x) => { const o = el('option', '', `Room ${x.room}, ${x.name}, ${D.line(x.id).length} waiting`); o.value = x.id; sel.append(o); }); lab.append(el('span', '', 'To see'), sel);
    const row = el('div', 'acts'), go = el('button', 'btn blue', 'Give a number'); row.append(go, btn('Close', 'plain', shut)); f.append(h, nm, tel, what, lab, why, row);
    f.addEventListener('submit', (e) => { e.preventDefault(); const name = nm.lastChild.value.trim(); if (!name) { why.textContent = 'What is the name?'; nm.lastChild.setAttribute('aria-invalid', 'true'); nm.lastChild.focus(); return; } const old = D.copy(), v = D.book({ who: D.person(name, tel.lastChild.value.trim()).id, doc: sel.value, why: what.lastChild.value.trim() || 'Check-up' }); come(v, old); });
    return [f];
  }
  function come(v, old) { D.arrive(v); chosen = 0; draw(); const p = D.who(v); if (v.seat >= 0) { const c = chairs[v.seat], t = $('.sitter', c); walk(p, $('#door').getBoundingClientRect(), c.getBoundingClientRect(), t); } D.say(`${p.name} has number ${v.no}.`, () => back(old)); }
  function aside() {
    const v = chosen > 0 && D.s.visits.find((x) => x.id === chosen && x.state === 'here'); if (chosen > 0 && !v) chosen = 0; side.classList.toggle('open', chosen !== 0);
    const due = D.due(), key = v ? `p${v.id}${v.doc}${D.waits(v)}` : chosen < 0 ? 'new' : 'due' + due.map((x) => x.id).slice(0, 7) + due.length + due.filter((x) => x.at < D.s.now).length; if (key === sideKey) return;
    // Do not pull the list from under somebody's fingers.
    const act = document.activeElement, inSide = side.contains(act) && act.tagName === 'SELECT'; if (inSide && key[0] === 'p' && sideKey.slice(0, 2) === key.slice(0, 2)) { const dd = $$('dd', side)[3]; if (dd) dd.textContent = `${D.waits(v)} min`; if (sideKey.replace(/\d+$/, '') === key.replace(/\d+$/, '')) { sideKey = key; return; } }
    const held = side.contains(act) ? $$('button', side).indexOf(act) : -1, was = sideKey; sideKey = key;
    if (v) side.replaceChildren(...person(v)); else if (chosen < 0) side.replaceChildren(...fresh()); else {
      const ul = el('ul', 'due'); due.slice(0, 7).forEach((x) => { const li = el('li'), p = D.who(x), late = D.s.now - x.at, t = el('span', 'w'); t.append(el('b', '', p.name), el('small', late > 0 ? 'late' : '', `${clock(x.at)}, room ${D.doc(x.doc).room}${late > 0 ? `, ${Math.floor(late)} min late` : ''}`)); const b = btn('Is here', '', () => come(x, D.copy())); b.setAttribute('aria-label', `${p.name} is here`); li.append(t, b); ul.append(li); });
      side.replaceChildren(el('h2', '', 'Still to come'), ul, el('p', 'rest', due.length > 7 ? `And ${due.length - 7} more today` : due.length ? '' : 'Everybody booked for today has come.'));
    }
    if (held >= 0 && was[0] === key[0]) { const b = $$('button', side)[held]; if (b) b.focus(); }
  }
  $('#new').addEventListener('click', () => { chosen = -1; draw(); $('[name=who]').focus(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && chosen) shut(); });
  $('#known').append(...D.s.people.map((p) => { const o = el('option'); o.value = p.name; return o; }));

  // ---------- all of it ----------
  function draw() {
    D.doctors.forEach((d) => {
      const r = rooms[d.id], v = D.inside(d.id), n = D.line(d.id), key = v ? String(v.id) : ''; if (r.sit.dataset.v !== key) { r.sit.dataset.v = key; r.sit.innerHTML = v ? D.top(D.who(v)) : ''; }
      const text = v ? `${v.no}, ${D.who(v).name}\n${Math.max(0, Math.floor(D.s.now - v.called))} min in the room` : 'Free\n '; if (r.now.textContent !== text) r.now.textContent = text; r.li.classList.toggle('busy', !!v); r.done.disabled = !v; r.next.disabled = !n.length; r.next.textContent = n.length ? `Call ${n[0].no}` : 'Nobody waits'; r.next.setAttribute('aria-label', n.length ? `Call ${n[0].no}, ${D.who(n[0]).name}, into room ${d.room}` : `Nobody waits for room ${d.room}`); r.done.setAttribute('aria-label', `Room ${d.room}: done`);
    });
    const c = D.s.visits.find((x) => x.id === D.s.calling && x.state === 'in'); $('#t-no').textContent = c ? c.no : '–'; $('#t-room').textContent = c ? `Room ${D.doc(c.doc).room}` : 'Nobody called';
    sit(); aside(); $('#clock').textContent = D.half(D.s.now); const w = D.line().map(D.waits); $('#longest').textContent = w.length ? `Longest wait\n${Math.max(...w)} min` : 'Nobody waits';
  }
  $('#loud').addEventListener('click', (e) => { loud = !loud; e.currentTarget.setAttribute('aria-pressed', String(loud)); if (loud) sound('Calling out loud.'); });
  $('#run').addEventListener('click', (e) => { running = !running; e.currentTarget.classList.toggle('on', running); e.currentTarget.setAttribute('aria-label', running ? 'Stop the clock' : 'Let the clock run'); });
  setInterval(() => { if (!running || document.hidden || D.s.now >= 1020) return; if (++beat % 5 === 0) { D.s.now++; D.save(); draw(); } }, 1000);
  draw();
})();
