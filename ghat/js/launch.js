/* One launch: pick a dark window to sell the cabin, a lit one to see who sleeps there. */
(function () {
  'use strict';
  const G = window.GHAT, L = window.LINE, { $, $$, el, money, clock } = G, q = new URLSearchParams(location.search);
  let id = G.ship(q.get('m')) ? q.get('m') : 'panshi', no = G.cabins.some((c) => c.no === q.get('cabin')) ? q.get('cabin') : '';
  const side = $('#side'), pickers = $('#which');
  const find = () => G.of(id).find((t) => t.c === no);
  const keep = () => history.replaceState(null, '', `?m=${id}${no ? '&cabin=' + no : ''}`);
  G.fleet.forEach((s) => { const o = el('option', '', `${s.name}, ${s.to}`); o.value = s.id; pickers.append(o); });
  pickers.addEventListener('change', () => { id = pickers.value; no = ''; keep(); draw(); });
  const field = (lab, a) => { const l = el('label'), i = el('input', 'field'); Object.entries(a).forEach(([k, v]) => i.setAttribute(k, v)); l.append(el('span', '', lab), i); return l; };
  const button = (text, cls, fn) => { const b = el('button', 'btn ' + cls, text); b.type = 'button'; b.addEventListener('click', fn); return b; };
  function choose(n, focus) { no = n; keep(); draw(); if (focus) { const t = $('#side h2'); t.focus({ preventScroll: true }); if (!matchMedia('(min-width: 1000px)').matches) side.scrollIntoView({ behavior: G.calm ? 'auto' : 'smooth', block: 'nearest' }); } }
  function sell(kind, n, price, name, tel, paid) { const t = G.add({ s: id, c: kind === 'deck' ? '' : no, n, who: name, tel, amt: price, paid, on: false }); draw(); const c = $(`[data-no="${t.c}"]`); if (c) c.classList.add('fresh'); G.say(kind === 'deck' ? `${n} deck ${n === 1 ? 'place' : 'places'} for ${name}.` : `${t.c} is ${name}’s. Ticket ${t.id}.`, () => { G.drop(t.id); draw(); }); }
  function form(kind) {
    const s = G.ship(id), c = G.cabins.find((x) => x.no === no), deck = kind === 'deck', f = el('form', 'sell'), k = L.kinds[deck ? 'deck' : c.kind], why = el('p', 'why'), cnt = G.count(id), h = el('h2', '', deck ? 'Deck places' : `Cabin ${no}`); h.tabIndex = -1; f.noValidate = true; why.setAttribute('role', 'alert');
    const nm = field('Name', { name: 'who', maxlength: 40, autocomplete: 'off' }), tl = field('Phone', { name: 'tel', type: 'tel', maxlength: 20, autocomplete: 'off' }), many = field('How many', { name: 'n', inputmode: 'numeric', maxlength: 3, value: 1, autocomplete: 'off' });
    const pay = el('div', 'seg'); pay.setAttribute('role', 'group'); pay.setAttribute('aria-label', 'Payment'); let paid = true; ['Paid now', 'Pays on board'].forEach((t, i) => { const b = el('button', '', t); b.type = 'button'; b.setAttribute('aria-pressed', String(!i)); b.addEventListener('click', () => { paid = !i; [...pay.children].forEach((x) => x.setAttribute('aria-pressed', String(x === b))); }); pay.append(b); });
    const go = el('button', 'btn lamp', deck ? `Sell for ${money(k[1])}` : `Sell for ${money(c.price)}`), n = () => Math.floor(+many.lastChild.value || 0); if (deck) many.lastChild.addEventListener('input', () => { go.textContent = `Sell for ${money(Math.max(1, n()) * k[1])}`; });
    f.append(h, el('p', 'what', deck ? `${cnt.places - cnt.deck} of ${cnt.places} places are free` : `${k[0]}, free`), nm, tl); if (deck) f.append(many); f.append(pay, why, go); if (!deck) f.append(button('Deck places instead', 'plain', () => choose('', true)));
    f.addEventListener('submit', (e) => { e.preventDefault(); const name = nm.lastChild, bad = (i, t) => { why.textContent = t; i.setAttribute('aria-invalid', 'true'); i.focus(); }; [name, many.lastChild].forEach((i) => i.removeAttribute('aria-invalid')); if (!name.value.trim()) return bad(name, 'Whose ticket is it?'); if (deck && (n() < 1 || n() > cnt.places - cnt.deck)) return bad(many.lastChild, n() < 1 ? 'At least one place.' : `Only ${cnt.places - cnt.deck} places are free.`); sell(kind, deck ? n() : 1, deck ? n() * k[1] : c.price, name.value.trim(), tl.lastChild.value.trim(), paid); });
    return [f];
  }
  function guest(t) {
    const c = G.cabins.find((x) => x.no === no), h = el('h2', '', `Cabin ${no}`), dl = el('dl', 'who'); h.tabIndex = -1;
    [['Who', t.who], ['Phone', t.tel || 'None'], ['Cabin', L.kinds[c.kind][0]], ['Ticket', String(t.id)], ['Price', money(t.amt) + (t.paid ? ', paid' : ', not paid yet')], ['On board', t.on ? 'Yes' : 'Not yet']].forEach(([a, b]) => { const d = el('div'); d.append(el('dt', '', a), el('dd', '', b)); dl.append(d); });
    const set = (k, text) => () => { t[k] = !t[k]; G.save(); draw(); $('#side h2').focus(); G.say(text); }, row = el('div', 'acts');
    if (!t.paid) row.append(button('Took the money', 'lamp', set('paid', `${money(t.amt)} from ${t.who}.`))); row.append(button(t.on ? 'Not on board' : 'Is on board', t.paid && !t.on ? 'lamp' : '', set('on', t.on ? `${t.who} is not on board.` : `${t.who} is on board.`)));
    row.append(button('Cancel the ticket', 'plain', () => { G.drop(t.id); draw(); $('#side h2').focus(); G.say(`Cabin ${no} is free again.`, () => { G.back(t); draw(); }); }));
    return [h, el('p', 'what', 'Sold'), dl, row];
  }
  function draw() {
    const s = G.ship(id), c = G.count(id), t = no && find(); pickers.value = id; document.title = `${s.name} | Ghat`; $('#to').textContent = `To ${s.to}, leaves ${clock(G.leaves(s))}`;
    const box = $('#ship'), x = box.scrollLeft; window.SHIP(box, s, { pick: (n) => choose(n, true), chosen: no }); box.scrollLeft = x;
    [['#c-cab', `${c.cabins} of ${c.all}`], ['#c-deck', `${c.deck} of ${c.places}`], ['#c-on', `${c.on} of ${c.tickets}`], ['#c-fares', money(c.fares)], ['#c-open', money(c.open)]].forEach(([a, b]) => { $(a).textContent = b; });
    side.replaceChildren(...(t ? guest(t) : form(no ? 'cabin' : 'deck')));
    const k = {}; G.cabins.forEach((x2) => { const o = k[x2.kind] || (k[x2.kind] = [0, 0]); o[1]++; if (!G.of(id).some((y) => y.c === x2.no)) o[0]++; });
    $('#kinds').replaceChildren(...Object.entries(k).map(([a, [free, all]]) => { const li = el('li'), b = button(`Next free`, '', () => { const f = G.cabins.find((x2) => x2.kind === a && !G.of(id).some((y) => y.c === x2.no)); if (f) { choose(f.no, true); const w = $(`[data-no="${f.no}"]`); $('#ship').scrollLeft = w.offsetLeft - $('#ship').clientWidth / 2; } }); b.disabled = !free; b.setAttribute('aria-label', `Next free ${L.kinds[a][0].toLowerCase()}`); li.append(el('b', '', L.kinds[a][0]), el('span', '', `${money(L.kinds[a][1])}, ${free ? `${free} of ${all} free` : 'sold out'}`), b); return li; }));
  }
  draw(); if (no) { const w = $(`[data-no="${no}"]`); $('#ship').scrollLeft = w.offsetLeft - $('#ship').clientWidth / 2; }
})();
