/* The month: what came in and went out, what sells, and when the shop is full. */
(function () {
  'use strict';
  const K = window.BOOK, { $, $$, el, money } = K, NS = 'http://www.w3.org/2000/svg';
  let days = 30;
  const svg = (t, a, text) => { const n = document.createElementNS(NS, t); Object.entries(a || {}).forEach(([k, v]) => n.setAttribute(k, v)); if (text != null) n.textContent = text; return n; };
  const tip = el('div', 'tip'); tip.hidden = true; document.body.append(tip);
  const hint = (n, head, rows) => { const on = () => { tip.replaceChildren(el('p', '', head), ...rows.map(([v, t, c]) => { const p = el('p'), i = el('i'); if (c) { i.style.setProperty('--c', c); p.append(i); } p.append(el('b', '', v), t); return p; })); tip.hidden = false; const r = n.getBoundingClientRect(), w = tip.offsetWidth / 2; tip.style.left = Math.min(innerWidth - w - 8, Math.max(w + 8, r.left + r.width / 2)) + 'px'; tip.style.top = Math.max(tip.offsetHeight + 16, r.top + 10) + 'px'; }, off = () => { tip.hidden = true; }; n.addEventListener('pointerenter', on); n.addEventListener('focus', on); n.addEventListener('pointerleave', off); n.addEventListener('blur', off); };
  const round = (n) => { const p = 10 ** Math.floor(Math.log10(n || 1)); return [1, 2, 2.5, 5, 10].map((x) => x * p).find((x) => x >= n); };
  const short = (n) => K.bn(n >= 10000 ? n / 1000 + 'K' : n.toLocaleString('en-IN'));

  function columns(list) {
    const box = $('#cols'), W = Math.max(300, box.clientWidth), H = W < 500 ? 230 : 270, l = 52, b = 28, top = 10, max = round(Math.max(...list.map((x) => Math.max(x.a, x.b))) / 4) * 4, w = (W - l) / list.length, y = (v) => top + (H - b - top) * (1 - v / max), bar = Math.min(18, Math.max(2, (w - 4) / 2));
    const s = svg('svg', { viewBox: `0 0 ${W} ${H}`, role: 'group', 'aria-label': 'Cash in and cash out for each day' });
    for (let i = 0; i <= 4; i++) { const v = max * i / 4; s.append(svg('line', { x1: l, x2: W, y1: y(v), y2: y(v), stroke: i ? '#DCE4F1' : '#17264D' }), svg('text', { x: l - 8, y: y(v) + 5, 'text-anchor': 'end' }, short(v))); }
    const gap = Math.ceil(list.length / (W < 500 ? 4 : 8));
    list.forEach((d, i) => {
      const g = svg('g', { tabindex: 0, role: 'img', 'aria-label': `${K.nice(d.d)}: in ${money(d.a)}, out ${money(d.b)}` }), x = l + i * w, c = x + w / 2; g.append(svg('rect', { class: 'hit', x, y: top, width: w, height: H - b - top }));
      [[d.a, c - bar - 1, 'var(--in)'], [d.b, c + 1, 'var(--out)']].forEach(([v, bx, f]) => { const h = y(0) - y(v), r = Math.min(4, bar / 2, h); if (h > 0) g.append(svg('path', { d: `M${bx} ${y(0)}V${y(v) + r}q0 ${-r} ${r} ${-r}h${bar - 2 * r}q${r} 0 ${r} ${r}V${y(0)}z`, fill: f })); });
      if ((list.length - 1 - i) % gap === 0) g.append(svg('text', { x: Math.min(W - 20, c), y: H - 6, 'text-anchor': 'middle' }, K.nice(d.d, { day: 'numeric', month: 'short' })));
      hint(g, K.nice(d.d), [[money(d.a), 'in', 'var(--in)'], [money(d.b), 'out', 'var(--out)']]); s.append(g);
    });
    box.replaceChildren(s);
  }
  function draw() {
    const from = K.day(K.today, 1 - days), prev = K.day(from, -days), lines = K.data.lines.filter((l) => l.d >= from), list = Array.from({ length: days }, (_, i) => { const d = K.day(from, i), x = lines.filter((l) => l.d === d); return { d, a: K.sum(x, K.cashIn), b: K.sum(x, K.out) }; });
    const a = K.sum(lines, K.cashIn), b = K.sum(lines, K.out), due = K.sum(lines, (l) => l.due), old = K.data.lines.filter((l) => l.d >= prev && l.d < from), oldA = K.sum(old, K.cashIn), full = K.data.lines.some((l) => l.d <= prev);
    const cost = Object.fromEntries(K.items().map((i) => [i.id, i.cost])), sold = lines.filter((l) => l.item), made = sold.reduce((t, l) => t + l.amt - (cost[l.item] || 0) * (l.qty || 1), 0);
    $('#f-left').textContent = money(a - b); $('#f-in').textContent = money(a); $('#f-out').textContent = money(b); $('#f-due').textContent = money(due); $('#f-made').textContent = money(made);
    $('#f-cmp').textContent = full && oldA ? `${K.bn(Math.abs(Math.round((a / oldA - 1) * 100)))}% ${a >= oldA ? 'more' : 'less'} than the ${K.bn(days)} days before` : ''; 
    columns(list);
    $('#cols-t').replaceChildren(...[...list].reverse().map((d) => { const r = el('tr'); r.append(el('td', '', K.nice(d.d, { weekday: 'short', day: 'numeric', month: 'short' })), el('td', 'r-num', K.num(d.a)), el('td', 'r-num', K.num(d.b)), el('td', 'r-num', (d.a < d.b ? '−' : '') + K.num(Math.abs(d.a - d.b)))); return r; }));
    const by = {}; sold.forEach((l) => { by[l.item] = (by[l.item] || 0) + l.amt; }); const best = Object.entries(by).sort((x, y) => y[1] - x[1]).slice(0, 8), top = best[0] ? best[0][1] : 1;
    $('#best').replaceChildren(...best.map(([id, v]) => { const li = el('li'), s = el('span'), i = el('i'); i.style.setProperty('--w', `calc((100% - 74px) * ${v / top})`); s.append(i, el('b', 'num', money(v))); li.append(el('span', '', K.items().find((x) => x.id === id).name), s); return li; }));
    // Full and quiet hours: sales per weekday and two hours.
    const hours = [8, 10, 12, 14, 16, 18], grid = Array.from({ length: 7 }, () => hours.map(() => 0)), seen = Array(7).fill(0); list.forEach((d) => { seen[K.date(d.d).getDay()]++; }); lines.forEach((l) => { if (l.k !== 'in' || l.pay) return; const i = Math.min(5, Math.max(0, Math.floor((+l.t.slice(0, 2) - 8) / 2))); grid[K.date(l.d).getDay()][i]++; });
    const every = grid.flatMap((r, d) => r.map((v) => v / (seen[d] || 1))), most = Math.max(...every), least = Math.min(...every), body = [6, 0, 1, 2, 3, 4, 5].map((wd) => { const r = el('tr'), th = el('th', '', ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][wd]); th.scope = 'row'; r.append(th, ...grid[wd].map((v, i) => { const n = v / (seen[wd] || 1), c = el('td'); c.style.setProperty('--v', Math.round((n - least) / (most - least || 1) * 100)); c.append(el('span', 'sr', n.toFixed(1))); hint(c, `${['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][wd]}, ${hours[i] % 12 || 12} to ${(hours[i] + 2) % 12 || 12}`, [[K.bn(n.toFixed(1)), 'sales on average']]); return c; })); return r; });
    $('#heat').replaceChildren(...body);
  }
  $$('[data-days]').forEach((b) => b.addEventListener('click', () => { days = +b.dataset.days; $$('[data-days]').forEach((o) => o.setAttribute('aria-pressed', String(o === b))); draw(); }));
  let w = innerWidth, t; addEventListener('resize', () => { if (innerWidth === w) return; w = innerWidth; clearTimeout(t); t = setTimeout(draw, 120); });
  $('#save').addEventListener('click', () => K.csv([['Day', 'Time', 'In or out', 'What', 'Who', 'On credit', 'Amount'], ...K.data.lines.filter((l) => l.d >= K.day(K.today, 1 - days)).sort((a, b) => (a.d + a.t < b.d + b.t ? -1 : 1)).map((l) => [l.d, l.t, l.k, l.what, l.who, l.due ? 'yes' : '', l.amt])], `book-${K.today}.csv`));
  draw();
})();
