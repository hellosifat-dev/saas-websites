/* The shelf: how much is left of everything, and the list for the market. */
(function () {
  'use strict';
  const K = window.BOOK, { $, el, money } = K, tint = ['#D9A441', '#C8553D', '#3F7CAC', '#6B9A52', '#8A5A83', '#D87C4A', '#4B6C8C', '#B08A3C'];
  // One drawing for every kind of packing, 24 wide and 64 high. --c is its colour.
  const draw1 = { bottle: '<path d="M8 3h8v9c5 4 6 8 6 14v35a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V26c0-6 1-10 6-14z" fill="var(--c)"/><path d="M7 0h10v7H7z" fill="#17264D"/><path d="M2 32h20v18H2z" fill="#fff" opacity=".82"/><path d="M6 38h12M6 43h8" stroke="var(--c)" stroke-width="2.4"/>',
    bag: '<path d="M4 20c3-3 5-6 5-10l-3-5h12l-3 5c0 4 2 7 5 10 3 4 3 10 3 20 0 14 0 24-3 24H4c-3 0-3-10-3-24 0-10 0-16 3-20z" fill="var(--c)"/><path d="M8 11h8" stroke="#17264D" stroke-width="2.6"/><path d="M5 30h14v16H5z" fill="#fff" opacity=".82"/><path d="M8 38h8" stroke="var(--c)" stroke-width="3"/>',
    pack: '<path d="M1 12l2-3 2 3 2-3 2 3 3-3 3 3 2-3 2 3 2-3 2 3v49a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3z" fill="var(--c)"/><circle cx="12" cy="34" r="8.5" fill="#fff" opacity=".85"/><path d="M4 53h16" stroke="#fff" stroke-width="2.6" opacity=".7"/>',
    low: '<path d="M1 34a4 4 0 0 1 4-4h14a4 4 0 0 1 4 4v26a4 4 0 0 1-4 4H5a4 4 0 0 1-4-4z" fill="var(--c)"/><path d="M1 42h22v11H1z" fill="#fff" opacity=".8"/>',
    egg: '<path d="M1 46h22v15a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3z" fill="var(--c)"/><ellipse cx="7" cy="42" rx="5" ry="7" fill="#F7E3CF"/><ellipse cx="17" cy="42" rx="5" ry="7" fill="#FBEFE2"/><path d="M1 46h22v5H1z" fill="var(--c)"/>',
    tube: '<path d="M4 8h16l-2 47H6z" fill="var(--c)"/><path d="M7 55h10v9H7z" fill="#17264D"/><path d="M5 22h14l-1 17H6z" fill="#fff" opacity=".82"/>' }, shape = { bottle: 'bottle', bag: 'bag', kg: 'bag', pack: 'pack', dozen: 'egg', bar: 'low', packet: 'low', tube: 'tube' };
  const thing = (unit) => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 64'); s.innerHTML = draw1[shape[unit]] || draw1.pack; return s; };
  let only = 'all';
  function draw() {
    const all = K.items(), low = all.filter((i) => i.left <= i.min), q = $('#q').value.trim().toLowerCase(), show = (only === 'low' ? low : all).filter((i) => i.name.toLowerCase().includes(q));
    $('#low-n').textContent = K.bn(low.length); $('#worth').textContent = money(all.reduce((a, i) => a + i.left * i.cost, 0));
    $('#racks').replaceChildren(...show.map((i) => {
      const n = all.findIndex((x) => x.id === i.id), li = el('li', 'goods' + (i.left <= i.min ? ' low' : '')), stand = el('div', 'stand'), max = Math.max(i.min * 2.4, i.left), info = el('div', 'info'), left = el('p', 'left', K.bn(i.left));
      stand.setAttribute('aria-hidden', 'true'); stand.style.setProperty('--c', tint[n % tint.length]); 
      // One thing on the shelf stands for one in the shop, up to nine.
      const k = Math.min(9, max), each = max / k, now = Math.ceil(i.left / each); stand.style.setProperty('--min', `calc(6px + (100% - 12px) * ${Math.min(.94, i.min / max)})`);
      for (let j = 0; j < k; j++) { const s = thing(i.unit); if (j >= now) s.style.visibility = 'hidden'; stand.append(s); } if (!i.left) stand.replaceChildren(el('p', '', 'Empty')); stand.append(el('em'));
      left.append(el('small', '', i.unit)); const t = el('div'); t.append(el('h2', '', i.name), el('p', 'price', `${money(i.price)}, costs ${money(i.cost)}`));
      const got = el('div', 'got'), b = el('button', 'btn', `Add ${K.bn(i.min)}`), one = el('button', 'btn', '−1'); b.type = one.type = 'button'; b.setAttribute('aria-label', `${i.min} more ${i.unit} of ${i.name} came in`); one.setAttribute('aria-label', `One ${i.unit} of ${i.name} less`); one.disabled = !i.left;
      const set = (to, text) => { const old = K.data.stock[i.id]; K.data.stock[i.id] = to; K.save(); draw(); K.label(); K.say(text, () => { K.data.stock[i.id] = old; K.save(); draw(); K.label(); }); const same = [...document.querySelectorAll('.got button')].find((x) => x.getAttribute('aria-label') === (to > old ? b : one).getAttribute('aria-label')); if (same) same.focus({ preventScroll: true }); };
      b.addEventListener('click', () => set(i.left + i.min, `${i.name}: ${K.bn(i.left + i.min)} now.`)); one.addEventListener('click', () => set(i.left - 1, `${i.name}: ${K.bn(i.left - 1)} left.`));
      got.append(b, one); info.append(t, left, got); li.append(stand, info); return li;
    }));
    $('#none').hidden = show.length > 0;
    const rows = low.map((i) => ({ i, n: Math.max(i.min, i.min * 2 - i.left) }));
    $('#buy').replaceChildren(...rows.map(({ i, n }) => { const li = el('li'); li.append(el('span', '', `${K.bn(n)} × ${i.name}`), el('b', 'num', money(n * i.cost))); return li; }));
    $('#buy-sum').textContent = rows.length ? `About ${money(rows.reduce((a, r) => a + r.n * r.i.cost, 0))}` : 'Nothing to buy. The shelves are full enough.'; $('#print').hidden = !rows.length;
  }
  $('#q').addEventListener('input', draw); $('#print').addEventListener('click', () => print());
  document.querySelectorAll('[data-only]').forEach((b) => b.addEventListener('click', () => { only = b.dataset.only; document.querySelectorAll('[data-only]').forEach((o) => o.setAttribute('aria-pressed', String(o === b))); draw(); }));
  draw();
})();
