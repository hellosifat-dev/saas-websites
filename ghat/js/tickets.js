/* All tickets of tonight: find, sort, take money, tick off at the gangway, save. */
(function () {
  'use strict';
  const G = window.GHAT, L = window.LINE, { $, $$, el, money } = G; let by = 'id', down = true, page = 0; const PER = 25, pick = { s: $('#f-ship'), w: $('#f-what'), q: $('#f-q') };
  G.fleet.forEach((s) => { const o = el('option', '', s.name); o.value = s.id; pick.s.append(o); });
  const list = () => { const q = pick.q.value.trim().toLowerCase(), w = pick.w.value, key = { id: (t) => t.id, who: (t) => t.who.toLowerCase(), s: (t) => G.ship(t.s).name, c: (t) => (t.c ? t.c[0] + t.c.slice(1).padStart(2, '0') : 'z'), amt: (t) => t.amt }[by]; return G.night.tickets.filter((t) => (!pick.s.value || t.s === pick.s.value) && (!w || (w === 'open' ? !t.paid : w === 'off' ? !t.on : w === 'deck' ? !t.c : !!t.c)) && (!q || `${t.id} ${t.who} ${t.tel} ${t.tel.replace(/\s/g, '')} ${t.c}`.toLowerCase().includes(q))).sort((a, b) => (key(a) < key(b) ? -1 : key(a) > key(b) ? 1 : a.id - b.id) * (down ? -1 : 1)); };
  function draw() {
    const all = list(), pages = Math.max(1, Math.ceil(all.length / PER)); page = Math.min(page, pages - 1);
    $('#n').textContent = `${all.length} ${all.length === 1 ? 'ticket' : 'tickets'}, ${money(all.reduce((a, t) => a + t.amt, 0))}`;
    $('#rows').replaceChildren(...all.slice(page * PER, page * PER + PER).map((t) => {
      const r = el('tr'), s = G.ship(t.s), td = (cls, ...k) => { const c = el('td', cls); c.append(...k); r.append(c); return c; }, flag = (k, yes, no) => { const b = el('button', 'flag' + (t[k] ? ' yes' : ''), t[k] ? yes : no); b.type = 'button'; b.setAttribute('aria-pressed', String(t[k])); b.setAttribute('aria-label', `${t.who}: ${yes.toLowerCase()}`); b.dataset.k = t.id + k; b.addEventListener('click', () => { t[k] = !t[k]; G.save(); draw(); const n = $(`[data-k="${t.id + k}"]`); if (n) n.focus(); }); return b; };
      const name = el('b', '', t.who), ship = el('a'); ship.append(el('b', '', s.name), el('small', '', s.to)); ship.href = `launch.html?m=${t.s}${t.c ? '&cabin=' + t.c : ''}`; td('num id', String(t.id)); td('who', name, el('small', '', t.tel)); td('ship', ship); td('place', t.c || `${t.n} on deck`); td('num amt', money(t.amt)); td('f1', flag('paid', 'Paid', 'Not paid')); td('f2', flag('on', 'On board', 'Not here'));
      return r;
    }));
    $('#none').hidden = all.length > 0; $('#table').hidden = !all.length; $('#pages').hidden = pages < 2; $('#where').textContent = `${page + 1} of ${pages}`; $('#back').disabled = !page; $('#more').disabled = page >= pages - 1;
    $$('[data-by]').forEach((b) => b.closest('th').setAttribute('aria-sort', b.dataset.by === by ? (down ? 'descending' : 'ascending') : 'none'));
  }
  Object.values(pick).forEach((f) => f.addEventListener('input', () => { page = 0; draw(); }));
  $$('[data-by]').forEach((b) => b.addEventListener('click', () => { if (by === b.dataset.by) down = !down; else { by = b.dataset.by; down = by === 'amt'; } page = 0; draw(); }));
  const step = (n) => { page += n; draw(); $('#table').scrollIntoView({ block: 'start', behavior: G.calm ? 'auto' : 'smooth' }); }; $('#back').addEventListener('click', () => step(-1)); $('#more').addEventListener('click', () => step(1));
  $('#clear').addEventListener('click', () => { pick.s.value = pick.w.value = pick.q.value = ''; page = 0; draw(); pick.q.focus(); });
  $('#save').addEventListener('click', () => { const safe = (c) => { const t = String(c); return `"${(/^[=+\-@]/.test(t) && isNaN(t) ? "'" + t : t).replace(/"/g, '""')}"`; }, rows = [['Ticket', 'Name', 'Phone', 'Launch', 'To', 'Cabin', 'People', 'Price', 'Paid', 'On board'], ...list().map((t) => [t.id, t.who, t.tel, G.ship(t.s).name, G.ship(t.s).to, t.c || 'Deck', t.n, t.amt, t.paid ? 'yes' : 'no', t.on ? 'yes' : 'no'])], a = el('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + rows.map((r) => r.map(safe).join(',')).join('\r\n')], { type: 'text/csv' })); a.download = 'tickets.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1e4); });
  draw();
})();
