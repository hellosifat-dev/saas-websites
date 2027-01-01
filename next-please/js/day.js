/* The day, one column for each doctor: pick a free time to book it, pick a name to move or cancel it. */
(function () {
  'use strict';
  const D = window.DESK, { $, $$, el, btn, clock } = D, box = $('#day'), side = $('#side'); let doc = D.doctors[0].id, pick = null, moving = 0;
  D.doctors.forEach((d) => { const b = el('button', '', `Room ${d.room}`); b.type = 'button'; b.dataset.d = d.id; b.setAttribute('aria-label', d.name); b.addEventListener('click', () => { doc = d.id; draw(); }); $('#tabs').append(b); });
  const at = (d, t) => D.s.visits.filter((v) => v.doc === d && v.at === t && v.state !== 'gone');
  const word = { due: 'Booked', here: 'In the waiting room', in: 'With the doctor', done: 'Seen' };
  const shut = (focus) => { const p = pick; pick = null; moving = 0; draw(); if (focus && p) { const b = $(`[data-k="${p.d}${p.t}"]`); if (b) b.focus(); } };
  function draw() {
    $$('#tabs button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.d === doc)));
    box.replaceChildren(...D.doctors.map((d) => {
      const col = el('section', 'col' + (d.id === doc ? ' shown' : '')), h = el('h2', '', d.name), n = D.s.visits.filter((v) => v.doc === d.id && v.at && v.state !== 'gone').length, ol = el('ol'); h.id = 'd-' + d.id; col.setAttribute('aria-labelledby', h.id); col.append(h, el('p', '', `Room ${d.room}, ${n} of ${D.slots.length} booked`), ol);
      D.slots.forEach((t, i) => {
        if (i && t - D.slots[i - 1] > window.CLINIC.slot) ol.append(el('li', 'lunch', 'Lunch'));
        const v = at(d.id, t)[0], li = el('li'), b = el('button', 'slot ' + (v ? v.state : t < D.s.now ? 'past' : 'free')); b.type = 'button'; b.dataset.k = d.id + t; b.append(el('span', 't', clock(t)), el('span', 'n', v ? D.who(v).name : moving ? 'Move here' : t < D.s.now ? '' : 'Free')); if (D.s.now >= t && D.s.now < t + 15) li.className = 'now';
        b.disabled = !v && t < D.s.now; if (pick && pick.d === d.id && pick.t === t) b.setAttribute('aria-pressed', 'true'); b.setAttribute('aria-label', `${clock(t)}, ${v ? `${D.who(v).name}, ${word[v.state].toLowerCase()}` : t < D.s.now ? 'past' : 'free'}`);
        b.addEventListener('click', () => { if (moving && !v) { const m = D.s.visits.find((x) => x.id === moving), old = D.copy(), p = D.who(m); m.at = t; m.doc = d.id; D.save(); shut(); D.say(`${p.name} now comes at ${clock(t)}, room ${d.room}.`, () => { D.put(old); shut(); }); return; } pick = { d: d.id, t }; moving = 0; draw(); const f = $('#side h2'); f.tabIndex = -1; f.focus({ preventScroll: true }); }); li.append(b); ol.append(li);
      }); return col;
    })); aside();
  }
  function aside() {
    side.classList.toggle('open', !!pick); document.body.classList.toggle('moving', !!moving); if (!pick) { const left = D.doctors.map((d) => [d, D.slots.filter((t) => t >= D.s.now && !at(d.id, t).length)]), ul = el('ul', 'due'); left.forEach(([d, f]) => { const li = el('li'), w = el('span', 'w'), b = btn(f.length ? `Book ${clock(f[0])}` : 'Full', '', () => { pick = { d: d.id, t: f[0] }; doc = d.id; draw(); $('[name=who]').focus(); }); b.disabled = !f.length; w.append(el('b', '', d.name), el('small', '', `${f.length} free today`)); li.append(w, b); ul.append(li); }); side.replaceChildren(el('h2', '', 'Next free time'), ul); return; }
    const d = D.doc(pick.d), v = at(pick.d, pick.t)[0];
    if (v) {
      const p = D.who(v), dl = el('dl', 'facts'), row = el('div', 'acts'); [['Time', `${clock(v.at)}, room ${d.room}`], ['Came for', v.why], ['Now', word[v.state]], ['Phone', p.tel || 'None']].forEach(([a, b]) => { const x = el('div'); x.append(el('dt', '', a), el('dd', '', b)); dl.append(x); });
      if (v.state === 'due') row.append(btn(moving ? 'Pick a free time' : 'Move', 'blue', () => { moving = moving ? 0 : v.id; draw(); if (moving) D.say('Now pick a free time.'); }), btn('Cancel the visit', '', () => { const old = D.copy(); v.state = 'gone'; D.save(); shut(); D.say(`${p.name} is not coming.`, () => { D.put(old); shut(); }); })); row.append(btn('Close', 'plain', () => shut(true))); side.replaceChildren(el('h2', '', p.name), dl, row); return;
    }
    const f = el('form'), why = el('p', 'why'), field = (t, n, a) => { const l = el('label', 'line'), i = el('input', 'field'); i.name = n; i.autocomplete = 'off'; Object.entries(a).forEach(([k, x]) => i.setAttribute(k, x)); l.append(el('span', '', t), i); return l; }, nm = field('Name', 'who', { maxlength: 40, list: 'known' }), tel = field('Phone', 'tel', { type: 'tel', maxlength: 20 }), what = field('Comes for', 'why', { maxlength: 30 }), row = el('div', 'acts'); f.noValidate = true; why.setAttribute('role', 'alert');
    row.append(el('button', 'btn blue', `Book ${clock(pick.t)}`), btn('Close', 'plain', () => shut(true))); f.append(el('h2', '', `${clock(pick.t)}, ${d.name}`), nm, tel, what, why, row);
    f.addEventListener('submit', (e) => { e.preventDefault(); const name = nm.lastChild.value.trim(); if (!name) { why.textContent = 'Who is coming?'; nm.lastChild.setAttribute('aria-invalid', 'true'); nm.lastChild.focus(); return; } const old = D.copy(), t = pick.t; D.book({ who: D.person(name, tel.lastChild.value.trim()).id, doc: d.id, at: t, why: what.lastChild.value.trim() || 'Check-up' }); shut(); D.say(`${name} comes at ${clock(t)}.`, () => { D.put(old); shut(); }); }); side.replaceChildren(f);
  }
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && pick) shut(true); });
  $('#known').append(...D.s.people.map((p) => { const o = el('option'); o.value = p.name; return o; })); draw(); const n = $('.now'); if (n && innerHeight < n.getBoundingClientRect().top) n.scrollIntoView({ block: 'center' });
})();
