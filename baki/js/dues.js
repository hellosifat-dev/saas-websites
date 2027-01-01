/* Who owes money: everybody's own page, paying back, and a reminder to send. */
(function () {
  'use strict';
  const K = window.BOOK, { $, el, money } = K, list = $('#names'), box = $('#person');
  let who = decodeURIComponent(location.hash.slice(1)), by = 'most', hit = false;
  const all = () => { const q = $('#q').value.trim().toLowerCase(); return K.people().filter((p) => (p.owes > 0 || p.name === who || q) && p.name.toLowerCase().includes(q)).sort((a, b) => (by === 'most' ? b.owes - a.owes : (a.since || '9') < (b.since || '9') ? -1 : 1)); };
  const waits = (p) => { if (p.owes <= 0) return ['Paid', false]; const n = K.ago(p.since || K.today); return [n === 0 ? 'Since today' : `For ${K.bn(n)} ${n === 1 ? 'day' : 'days'}`, n > 30]; };
  function names() {
    const ps = all(); $('#sum').textContent = money(K.people().reduce((a, p) => a + Math.max(0, p.owes), 0));
    list.replaceChildren(...ps.map((p) => { const li = el('li'), b = el('button'), [w, old] = waits(p), t = el('span'); b.type = 'button'; if (p.name === who) b.setAttribute('aria-current', 'true'); t.append(el('b', '', p.name), document.createElement('br'), el('small', old ? 'old' : '', w)); b.append(t, el('span', 'num', money(p.owes))); b.addEventListener('click', () => { who = p.name; hit = false; history.replaceState(null, '', '#' + encodeURIComponent(who)); draw(); if (!matchMedia('(min-width: 1000px)').matches) box.scrollIntoView({ behavior: K.calm ? 'auto' : 'smooth' }); box.focus({ preventScroll: true }); }); li.append(b); return li; }));
    $('#nobody').hidden = ps.length > 0;
  }
  function person() {
    const p = K.people().find((x) => x.name === who); if (!p) return;
    const top = el('div', 'top'), h = el('h2', '', p.name); top.append(h); if (p.phone) { const a = el('a', '', K.bn(p.phone)); a.href = 'tel:' + p.phone.replace(/\s/g, ''); top.append(a); }
    const kids = [top, el('p', 'owes', money(p.owes))];
    if (p.owes > 0) {
      const f = el('form', 'does'), i = el('input', 'field num'), pay = el('button', 'btn ink', 'Paid back'), why = el('p', 'why'), lab = el('label', 'sr', 'How much was paid back'); i.id = 'back'; lab.htmlFor = 'back'; i.inputMode = 'numeric'; i.value = p.owes; i.autocomplete = 'off'; why.setAttribute('role', 'alert');
      const ask = el('button', 'btn', 'Copy a reminder'); ask.type = 'button';
      ask.addEventListener('click', () => { const text = `Assalamu alaikum ${p.name}, this is ${K.shop('owner')} from ${K.shop('name')}. ${money(p.owes)} is open in the book since ${K.nice(p.since, { day: 'numeric', month: 'long' })}. Please stop by when you can. Thank you.`; const ok = () => K.say('Reminder copied. Paste it into a message.'); if (navigator.clipboard) navigator.clipboard.writeText(text).then(ok, () => K.say(text)); else K.say(text); });
      f.append(lab, i, pay, ask, why); f.noValidate = true;
      f.addEventListener('submit', (e) => { e.preventDefault(); const a = Math.round(+i.value.replace(/[^\d.]/g, '')); if (!(a > 0) || a > p.owes) { why.textContent = a > p.owes ? `That is more than ${money(p.owes)}.` : 'Write how much was paid back.'; i.classList.add('bad'); i.setAttribute('aria-invalid', 'true'); i.focus(); return; } const l = K.add({ k: 'in', pay: true, what: 'Paid back', who: p.name, amt: a }); hit = a === p.owes; draw(); K.label(); box.focus({ preventScroll: true }); K.say(`${money(a)} from ${p.name} is in today’s book.`, () => { K.drop(l.id); hit = false; draw(); K.label(); }); });
      kids.push(f);
    } else {
      const last = [...p.lines].reverse().find((l) => l.pay), s = el('p', 'stamp' + (hit ? ' hit' : ''), 'PAID'); if (last) s.append(el('small', '', K.nice(last.d, { day: 'numeric', month: 'short', year: 'numeric' }))); if (p.lines.length) kids.push(s); kids.push(el('p', '', p.lines.length ? 'Nothing open.' : 'Has not taken anything on credit yet.'));
    }
    if (p.lines.length) {
      const t = el('table'), head = el('tr'), body = el('tbody'), th = el('thead'); let run = 0;
      ['Day', 'What', 'Taken', 'Paid', 'Open'].forEach((x, i) => { const c = el('th', i > 1 ? 'r-num' : '', x); c.scope = 'col'; head.append(c); }); th.append(head);
      const rows = p.lines.map((l) => { run += l.due ? l.amt : -l.amt; const r = el('tr'); r.append(el('td', '', K.nice(l.d, { day: 'numeric', month: 'short' })), el('td', '', K.bn(l.what)), el('td', 'r-num', l.due ? K.num(l.amt) : ''), el('td', 'r-num', l.pay ? K.num(l.amt) : ''), el('td', 'r-num', K.num(run))); return r; });
      body.append(...rows.reverse().slice(0, 14)); t.append(th, body); kids.push(t);
      if (rows.length > 14) kids.push(el('p', 'head-note', `The last 14 of ${K.bn(rows.length)} lines.`));
    }
    box.replaceChildren(...kids);
  }
  function draw() { if (!K.people().some((p) => p.name === who)) who = (all()[0] || K.people()[0]).name; names(); person(); }
  $('#q').addEventListener('input', names);
  document.querySelectorAll('[data-by]').forEach((b) => b.addEventListener('click', () => { by = b.dataset.by; document.querySelectorAll('[data-by]').forEach((o) => o.setAttribute('aria-pressed', String(o === b))); names(); }));
  const nf = $('#new'); $('#add').addEventListener('click', () => { nf.hidden = !nf.hidden; $('#add').setAttribute('aria-expanded', String(!nf.hidden)); if (!nf.hidden) $('#n-name').focus(); });
  nf.addEventListener('submit', (e) => { e.preventDefault(); const n = $('#n-name').value.trim(), w = $('#n-why'); if (!n || K.people().some((p) => p.name.toLowerCase() === n.toLowerCase())) { w.textContent = n ? 'That name is in the book already.' : 'Write a name.'; $('#n-name').focus(); return; } w.textContent = ''; K.data.people.push([n, $('#n-tel').value.trim()]); K.save(); nf.reset(); nf.hidden = true; $('#add').setAttribute('aria-expanded', 'false'); who = n; draw(); K.say(`${n} has a page now.`); });
  addEventListener('hashchange', () => { who = decodeURIComponent(location.hash.slice(1)); draw(); });
  draw();
})();
