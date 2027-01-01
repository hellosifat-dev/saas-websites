/* The day book: two open pages. The next empty line is where you write. */
(function () {
  'use strict';
  const K = window.BOOK, { $, $$, el, money } = K, spread = $('#spread');
  let d = K.today, side = 'in', fresh = 0;
  const first = K.data.lines.reduce((a, l) => (l.d < a ? l.d : a), K.today);
  const named = new Map(window.SHOP.items.map((i) => [i[1].toLowerCase(), i]));

  const line = (l) => {
    const li = el('li', (l.due ? 'due ' : '') + (l.id === fresh ? 'new' : '')), t = el('time', 'num', K.clock(l.t).replace(/ [ap]m/, '')), p = el('p'), x = el('button', '', '×');
    t.dateTime = l.t; p.append(el('span', '', K.bn(l.what)));
    if (l.who) { const s = el('small'); if (l.due) s.append(el('span', 'tag', 'On credit'), ' ' + l.who); else s.textContent = l.who; p.append(s); }
    x.type = 'button'; x.setAttribute('aria-label', `Cross out ${l.what}, ${money(l.amt)}`);
    x.addEventListener('click', () => { K.drop(l.id); draw(); K.label(); K.say(`Crossed out: ${l.what}`, () => { K.back(l); draw(); K.label(); }); });
    li.append(t, p, el('b', '', money(l.amt)), x); return li;
  };
  const total = (text, n) => { const p = el('p', 'total'); p.append(el('span', '', text), el('b', '', money(n))); return p; };

  function page(kind) {
    const list = K.of(d).filter((l) => l.k === kind), sec = $(`#p-${kind}`), ol = $('.lines', sec), feet = $('.feet', sec);
    ol.replaceChildren(...(list.length ? list.map(line) : [el('li', 'none', kind === 'in' ? 'Nothing sold yet.' : 'Nothing paid out.')]));
    $('h2 small', sec).textContent = list.length ? K.bn(list.length) + (list.length === 1 ? ' line' : ' lines') : '';
    feet.replaceChildren(total(kind === 'in' ? 'Cash in' : 'Cash out', K.sum(list, kind === 'in' ? K.cashIn : K.out)));
    const due = K.sum(list, (l) => l.due); if (due) feet.append(total('Sold on credit', due));
    $('.write', sec).hidden = d !== K.today;
  }
  function draw() {
    $('#date').textContent = K.nice(d); const n = K.ago(d);
    $('#when').textContent = n === 0 ? 'Today' : n === 1 ? 'Yesterday' : K.bn(n) + ' days ago';
    $('#now').hidden = n === 0; $('#next').disabled = n === 0; $('#prev').disabled = d <= first;
    page('in'); page('out'); drawer();
    spread.dataset.side = side; $$('.sides button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.side === side)));
  }

  // ---------- turning a page ----------
  const copy = (n) => { const c = n.cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.inert = true; $$('[id]', c).forEach((x) => x.removeAttribute('id')); c.removeAttribute('id'); return c; };
  function turn(to) {
    if (to === d || to > K.today || to < first) return;
    const fwd = to > d, wide = matchMedia('(min-width: 1000px)').matches;
    $$('.flip').forEach((f) => f.remove()); fresh = 0;
    if (K.calm || document.hidden) { d = to; draw(); return; }
    if (!wide) { d = to; draw(); spread.style.setProperty('--from', fwd ? '60px' : '-60px'); spread.classList.remove('slide'); void spread.offsetWidth; spread.classList.add('slide'); return; }
    const L = $('#p-in'), R = $('#p-out'), oldL = copy(L), oldR = copy(R), h = spread.offsetHeight;
    d = to; draw();
    const leaf = el('div', 'flip ' + (fwd ? 'next' : 'prev')), stay = el('div', 'flip-stay');
    // The old page under the leaf stays until the leaf lies on it.
    stay.style.cssText = `position:absolute;z-index:2;top:0;width:50%;height:${Math.max(h, spread.offsetHeight)}px;overflow:hidden;background:var(--page);${fwd ? 'left:0' : 'right:0'}`;
    stay.append(fwd ? oldL : oldR); leaf.append(fwd ? oldR : oldL, copy(fwd ? L : R)); leaf.style.height = stay.style.height;
    spread.append(stay, leaf); let gone = false; const end = () => { if (gone) return; gone = true; leaf.remove(); stay.remove(); };
    leaf.addEventListener('animationend', end); setTimeout(end, 1100);
  }
  $('#prev').addEventListener('click', () => turn(K.day(d, -1))); $('#next').addEventListener('click', () => turn(K.day(d, 1)));
  $('#now').addEventListener('click', () => { turn(K.today); $('#prev').focus(); });
  document.addEventListener('keydown', (e) => { if (e.target.closest('input, select, textarea') || e.ctrlKey || e.metaKey || e.altKey) return; if (e.key === 'ArrowLeft') turn(K.day(d, -1)); if (e.key === 'ArrowRight') turn(K.day(d, 1)); });
  let x0 = null; spread.addEventListener('pointerdown', (e) => { x0 = e.pointerType === 'touch' && !e.target.closest('input, button') ? [e.clientX, e.clientY] : null; }); spread.addEventListener('pointercancel', () => { x0 = null; });
  spread.addEventListener('pointerup', (e) => { if (!x0) return; const dx = e.clientX - x0[0]; if (Math.abs(dx) > 70 && Math.abs(e.clientY - x0[1]) < 50) turn(K.day(d, dx > 0 ? -1 : 1)); x0 = null; });
  $$('.sides button').forEach((b) => b.addEventListener('click', () => { side = b.dataset.side; draw(); }));

  // ---------- writing a sale ----------
  const sale = $('#sale'), what = $('#what'), amt = $('#amt'), qty = $('#qty'), who = $('#who'), whoBox = $('#who-box'), why = $('#sale-why');
  let onDue = false, typed = false;
  $('#goods').append(...window.SHOP.items.map(([, n, p]) => { const o = el('option'); o.value = n; o.label = K.shop('cur') + p; return o; }));
  const folk = () => $('#folk').replaceChildren(...K.people().map((p) => { const o = el('option'); o.value = p.name; return o; }));
  const many = () => Math.max(1, +qty.textContent || 1);
  const price = () => { const i = named.get(what.value.trim().toLowerCase()); if (i && !typed) amt.value = i[2] * many(); };
  const wrong = (box, f, text) => { box.textContent = text; $$('.bad').forEach((n) => n.classList.remove('bad')); if (f) { f.classList.add('bad'); f.setAttribute('aria-invalid', 'true'); f.focus(); } };
  const right = (form, box) => { box.textContent = ''; $$('.bad', form).forEach((n) => { n.classList.remove('bad'); n.removeAttribute('aria-invalid'); }); };
  what.addEventListener('input', price); amt.addEventListener('input', () => { typed = amt.value !== ''; });
  $$('[data-step]').forEach((b) => b.addEventListener('click', () => { qty.textContent = Math.min(99, Math.max(1, many() + +b.dataset.step)); price(); }));
  $$('.pay button').forEach((b) => b.addEventListener('click', () => { onDue = b.dataset.pay === 'due'; $$('.pay button').forEach((o) => o.setAttribute('aria-pressed', String(o === b))); whoBox.hidden = !onDue; if (onDue) who.focus(); }));
  const sumOf = (v) => { const n = Number(String(v).replace(/[০-৯]/g, (c) => '০১২৩৪৫৬৭৮৯'.indexOf(c)).replace(/[^\d.]/g, '')); return n > 0 && n < 1e7 ? Math.round(n) : 0; };
  sale.addEventListener('submit', (e) => {
    e.preventDefault(); right(sale, why); const name = what.value.trim(), a = sumOf(amt.value), i = named.get(name.toLowerCase()), n = many();
    if (!name) return wrong(why, what, 'Write what was sold.');
    if (!a) return wrong(why, amt, 'Write the amount.');
    if (onDue && !who.value.trim()) return wrong(why, who, 'Write who takes it on credit.');
    const l = K.add({ k: 'in', what: (n > 1 ? n + ' × ' : '') + name, qty: n, amt: a, item: i ? i[0] : '', due: onDue, who: onDue ? who.value.trim() : '' });
    fresh = l.id; sale.reset(); typed = false; qty.textContent = '1'; draw(); folk(); K.label(); what.focus();
    const left = i && K.data.stock[i[0]]; K.say(i && left <= i[5] ? `Written. Only ${left} ${i[6]} of ${i[1]} left.` : 'Written in the book.', () => { K.drop(l.id); draw(); K.label(); });
  });
  const cost = $('#cost');
  $('#costs').append(...window.SHOP.costs.map(([n]) => { const o = el('option'); o.value = n; return o; }));
  cost.addEventListener('submit', (e) => {
    e.preventDefault(); const w = $('#for'), a = $('#paid'), box = $('#cost-why'); right(cost, box);
    if (!w.value.trim()) return wrong(box, w, 'Write what it was for.');
    if (!sumOf(a.value)) return wrong(box, a, 'Write the amount.');
    const l = K.add({ k: 'out', what: w.value.trim(), amt: sumOf(a.value) }); fresh = l.id; cost.reset(); draw(); w.focus(); K.say('Written in the book.', () => { K.drop(l.id); draw(); });
  });

  // ---------- counting the drawer ----------
  const kinds = [[1000, '#C9A7D9'], [500, '#9CCFC0'], [200, '#F0C98B'], [100, '#9DB8E6'], [50, '#E3B6A6'], [20, '#B9D88F'], [10, '#F2B8CD']];
  const notes = $('#notes'), held = K.data.count.d === K.today ? K.data.count.n : {};
  kinds.forEach(([v, c]) => {
    const box = el('div', 'note'), bill = el('div', 'bill'), step = el('div', 'step'), out = el('output', 'num', '0'); bill.style.setProperty('--c', c); bill.setAttribute('aria-hidden', 'true');
    const show = () => { const n = held[v] || 0, k = Math.min(n, 5); out.textContent = K.bn(n); box.classList.toggle('empty', !n); bill.style.setProperty('--n', Math.max(0, k - 1)); bill.replaceChildren(...Array.from({ length: Math.max(1, k) }, (_, i) => { const s = el('i'); s.style.setProperty('--i', i); return s; }), el('b', '', K.bn(v))); };
    const go = (by, sign) => { const b = el('button', '', sign); b.type = 'button'; b.setAttribute('aria-label', `${by > 0 ? 'One more' : 'One less'} ${v} note`); b.addEventListener('click', () => { held[v] = Math.min(999, Math.max(0, (held[v] || 0) + by)); K.data.count = { d: K.today, n: held }; K.save(); show(); verdict(); }); return b; };
    step.append(go(-1, '−'), out, go(1, '+')); box.append(bill, step); notes.append(box); show();
  });
  let should = 0;
  function verdict() {
    const have = kinds.reduce((a, [v]) => a + v * (held[v] || 0), 0), v = $('#verdict'), diff = have - should;
    if (!have) { v.textContent = 'Count the notes and see if the drawer agrees with the book.'; return; }
    v.replaceChildren('You counted ', el('b', '', money(have)), '. ', diff === 0 ? 'The drawer agrees with the book.' : Math.abs(diff) < 10 ? 'Only coins are missing.' : el('b', '', `${money(Math.abs(diff))} too ${diff > 0 ? 'much' : 'little'}.`));
  }
  function drawer() {
    const list = K.of(d), a = K.sum(list, K.cashIn), b = K.sum(list, K.out); should = +K.shop('opening') + a - b;
    $('#opening').textContent = money(K.shop('opening')); $('#d-in').textContent = money(a); $('#d-out').textContent = money(b); $('#should').textContent = money(should);
    $('#count').hidden = d !== K.today; $('#eq').textContent = d === K.today ? 'In the drawer now' : 'In the drawer that evening'; verdict();
  }
  folk(); draw();
})();
