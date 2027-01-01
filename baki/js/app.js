/* The book itself: keeps the lines in this browser, adds them up, and is used by every page. */
window.BOOK = (function () {
  'use strict';
  const S = window.SHOP, KEY = 'baki-book';
  const $ = (q, el) => (el || document).querySelector(q), $$ = (q, el) => [...(el || document).querySelectorAll(q)];
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const day = (s, n) => { const [y, m, d] = s.split('-').map(Number); return iso(new Date(y, m - 1, d + (n || 0), 12)); };
  const date = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d, 12); };
  const today = iso(new Date());
  const ago = (s) => Math.round((date(today) - date(s)) / 864e5);

  // ---------- made-up lines for the last 45 days ----------
  function begin() {
    let seed = 20270; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }, pick = (a) => a[Math.floor(rnd() * a.length)];
    const lines = [], stock = {}; let id = 1;
    S.items.forEach(([k, , , , n]) => { stock[k] = n; });
    for (let back = 45; back >= 0; back--) {
      const d = day(today, -back), now = new Date(), until = back ? 20 * 60 : Math.max(8 * 60 + 40, Math.min(20 * 60, now.getHours() * 60 + now.getMinutes())), wd = date(d).getDay(), busy = wd === 5 ? 1.45 : wd === 4 ? 1.2 : 1, n = back ? Math.round((9 + rnd() * 6) * busy) : Math.max(4, Math.min(10, Math.round((until - 480) / 50))), at = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(Math.floor(m % 60)).padStart(2, '0')}`;
      for (let i = 0; i < n; i++) {
        const [k, name, price] = pick(S.items), qty = price < 60 ? 1 + Math.floor(rnd() * 4) : rnd() < .25 ? 2 : 1, when = 480 + (i + rnd() * .9) * (until - 480) / n, onDue = rnd() < .16;
        lines.push({ id: id++, d, t: at(when), k: 'in', item: k, what: (qty > 1 ? qty + ' × ' : '') + name, qty, amt: price * qty, who: onDue ? pick(S.people)[0] : '', due: onDue });
      }
      if (back % 3 === 1) { const [what, amt] = pick(S.suppliers); lines.push({ id: id++, d, t: '10:15', k: 'out', what, amt: Math.round(amt * (.55 + rnd() * .35) / 10) * 10 }); }
      for (const c of S.costs) if (c[0] === 'Electricity' ? date(d).getDate() === 9 : rnd() < .22 || (!back && c[0] === 'Tea and snacks')) lines.push({ id: id++, d, t: at(480 + (until - 480) * (.25 + rnd() * .7)), k: 'out', what: c[0], amt: c[1] });
      // Now and then somebody pays back a part.
      if (rnd() < .5 && back) { const p = pick(S.people)[0], owes = lines.reduce((a, l) => a + (l.who === p ? (l.due ? l.amt : l.pay ? -l.amt : 0) : 0), 0); if (owes > 100) lines.push({ id: id++, d, t: '18:40', k: 'in', pay: true, what: 'Paid back', who: p, amt: rnd() < .5 ? owes : Math.ceil(owes / 200) * 100 }); }
    }
    return { v: 1, made: today, own: false, next: id, lines, stock, shop: {}, people: [], count: {} };
  }

  let B = null;
  try { B = JSON.parse(localStorage.getItem(KEY)); } catch (e) { /* private mode */ }
  // Nothing written yet? Then the demo days always end today.
  if (!B || B.v !== 1 || (!B.own && B.made !== today)) B = begin();
  const save = () => { B.own = true; try { localStorage.setItem(KEY, JSON.stringify(B)); } catch (e) { say('This browser does not keep the book. It is lost when you close the page.'); } };
  const shop = (k) => (B.shop[k] != null && B.shop[k] !== '' ? B.shop[k] : S[k]);

  // ---------- numbers ----------
  const bn = (t) => (shop('bangla') ? String(t).replace(/\d/g, (x) => '০১২৩৪৫৬৭৮৯'[x]) : String(t));
  const num = (n) => bn(Math.round(n).toLocaleString(shop('cur') === '৳' || shop('cur') === '₹' ? 'en-IN' : 'en-US'));
  const money = (n) => (n < 0 ? '−' : '') + shop('cur') + num(Math.abs(n));
  const nice = (s, o) => date(s).toLocaleDateString(shop('bangla') ? 'bn-BD' : 'en-GB', o || { weekday: 'long', day: 'numeric', month: 'long' });
  const clock = (t) => { const [h, m] = t.split(':').map(Number); return bn(`${h % 12 || 12}:${String(m).padStart(2, '0')}`) + (h < 12 ? ' am' : ' pm'); };

  // ---------- adding up ----------
  const of = (d) => B.lines.filter((l) => l.d === d).sort((a, b) => (a.t < b.t ? -1 : a.t > b.t ? 1 : a.id - b.id));
  const sum = (list, f) => list.reduce((a, l) => a + (f(l) ? l.amt : 0), 0);
  const cashIn = (l) => l.k === 'in' && !l.due, out = (l) => l.k === 'out';
  const people = () => {
    const all = {};
    [...S.people, ...B.people].forEach(([name, phone]) => { all[name] = { name, phone, owes: 0, lines: [], last: '' }; });
    B.lines.forEach((l) => { if (!l.who || !(l.due || l.pay)) return; const p = all[l.who] || (all[l.who] = { name: l.who, phone: '', owes: 0, lines: [], last: '' }); p.owes += l.due ? l.amt : -l.amt; p.lines.push(l); });
    return Object.values(all).map((p) => {
      p.lines.sort((a, b) => (a.d + a.t < b.d + b.t ? -1 : 1));
      // How old is the oldest line that is not paid yet?
      let paid = p.lines.reduce((a, l) => a + (l.pay ? l.amt : 0), 0); p.since = '';
      for (const l of p.lines) if (l.due) { paid -= l.amt; if (paid < 0) { p.since = l.d; break; } }
      return p;
    });
  };
  const items = () => S.items.map(([id, name, price, cost, , min, unit]) => ({ id, name, price, cost, min, unit, left: B.stock[id] ?? 0 }));
  const add = (line) => { const now = new Date(), l = { id: B.next++, d: today, t: `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`, ...line }; B.lines.push(l); if (l.item) B.stock[l.item] = Math.max(0, (B.stock[l.item] ?? 0) - (l.qty || 1)); save(); return l; };
  const drop = (id) => { const i = B.lines.findIndex((l) => l.id === id); if (i < 0) return null; const [l] = B.lines.splice(i, 1); if (l.item) B.stock[l.item] += l.qty || 1; save(); return l; };
  const back = (l) => { B.lines.push(l); if (l.item) B.stock[l.item] = Math.max(0, B.stock[l.item] - (l.qty || 1)); save(); };

  // ---------- a short word at the bottom, with a way back ----------
  let note, timer;
  function say(text, undo) {
    if (!note) { note = el('div', 'slip'); note.setAttribute('role', 'status'); document.body.append(note); }
    note.replaceChildren(el('span', '', text));
    if (undo) { const b = el('button', '', 'Undo'); b.type = 'button'; b.addEventListener('click', () => { undo(); note.classList.remove('on'); }); note.append(b); }
    note.classList.add('on'); clearTimeout(timer); timer = setTimeout(() => note.classList.remove('on'), undo ? 7000 : 3500);
  }

  // ---------- the label on the cover ----------
  const label = () => { $$('[data-shop]').forEach((n) => { n.textContent = shop(n.dataset.shop); }); const due = people().filter((p) => p.owes > 0).length, low = items().filter((i) => i.left <= i.min).length; $$('[data-n="due"]').forEach((n) => { n.textContent = bn(due); }); $$('[data-n="low"]').forEach((n) => { n.textContent = bn(low); n.hidden = !low; }); };
  document.addEventListener('DOMContentLoaded', label);
  const csv = (rows, name) => { const a = el('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + rows.map((r) => r.map((c) => { const t = String(c ?? ''); return `"${(/^[=+\-@]/.test(t) && isNaN(t) ? "'" + t : t).replace(/"/g, '""')}"`; }).join(',')).join('\r\n')], { type: 'text/csv' })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1e4); };
  return { $, $$, el, calm, today, day, date, ago, iso, shop, num, bn, money, nice, clock, of, sum, cashIn, out, people, items, add, drop, back, say, label, csv, save, get data() { return B; }, reset() { try { localStorage.removeItem(KEY); } catch (e) { /* nothing kept */ } B = begin(); } };
})();
