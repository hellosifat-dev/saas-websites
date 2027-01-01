/* Keeps tonight's tickets in this browser and answers questions about them. Used by every page. */
window.GHAT = (function () {
  'use strict';
  const L = window.LINE, KEY = 'ghat-night', $ = (q, el) => (el || document).querySelector(q), $$ = (q, el) => [...(el || document).querySelectorAll(q)];
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  // A night ends at nine in the morning, not at midnight.
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, d0 = new Date(Date.now() - 9 * 36e5), today = `${d0.getFullYear()}-${d0.getMonth() + 1}-${d0.getDate()}`;
  const fleet = L.fleet.map(([id, name, route, leaves, mins, stripe, full, fuel]) => ({ id, name, route, to: L.routes[route].to, d: L.routes[route].d, leaves, mins, stripe, full, fuel }));
  // Every cabin of a launch: A1 to A22, B1 to B21, C1 to C14.
  const cabins = []; { const n = {}; L.decks.forEach(([deck, kind, many]) => { for (let i = 0; i < many; i++) { n[deck] = (n[deck] || 0) + 1; cabins.push({ no: deck + n[deck], deck, kind, price: L.kinds[kind][1] }); } }); }

  function begin() {
    let seed = 4711; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }, tickets = []; let id = 2401;
    const who = () => L.people[Math.floor(rnd() * L.people.length)], tel = () => '01000 ' + String(Math.floor(rnd() * 1e6)).padStart(6, '0').replace(/(...)/, '$1 ');
    fleet.forEach((s) => {
      cabins.forEach((c) => { if (rnd() < s.full) tickets.push({ id: id++, s: s.id, c: c.no, n: 1, who: who(), tel: tel(), amt: c.price, paid: rnd() < .8, on: rnd() < .5 }); });
      let left = Math.round(L.places * s.full * .8); while (left > 0) { const n = Math.min(left, 1 + Math.floor(rnd() * 9)); tickets.push({ id: id++, s: s.id, c: '', n, who: who(), tel: tel(), amt: n * L.kinds.deck[1], paid: true, on: rnd() < .5 }); left -= n; }
    });
    // The last 28 nights, as sums.
    const nights = Array.from({ length: 28 }, (_, i) => { const d = new Date(d0.getFullYear(), d0.getMonth(), d0.getDate() - 28 + i, 12), wd = d.getDay(), up = wd === 4 ? 1.25 : wd === 5 ? 1.12 : wd === 0 ? .82 : 1; return { d: d.toISOString().slice(0, 10), s: fleet.map((s) => { const f = Math.min(1, s.full * up * (.82 + rnd() * .3)), cab = cabins.reduce((a, c, j) => a + (((j * 37 + i * 11) % 57) / 57 < f ? c.price : 0), 0), deck = Math.round(L.places * .8 * f); return { id: s.id, full: f, fares: cab + deck * L.kinds.deck[1], fuel: Math.round(s.fuel * 105 * (.94 + rnd() * .12)) }; }) }; });
    return { v: 1, day: today, own: false, next: id, tickets, nights, late: {}, signal: 0 };
  }
  let N = null; try { N = JSON.parse(localStorage.getItem(KEY)); } catch (e) { /* private mode */ }
  if (!N || N.v !== 1 || N.day !== today) N = begin();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(N)); } catch (e) { /* it lasts until the page is closed */ } };

  const money = (n) => (n < 0 ? '−' : '') + L.cur + Math.abs(Math.round(n)).toLocaleString('en-IN');
  const clock = (m) => { m = ((Math.round(m) % 1440) + 1440) % 1440; const h = Math.floor(m / 60); return `${h % 12 || 12}:${String(m % 60).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`; };
  const ship = (id) => fleet.find((s) => s.id === id);
  const of = (id) => N.tickets.filter((t) => t.s === id);
  const leaves = (s) => s.leaves + (N.late[s.id] || 0);
  const count = (id) => { const t = of(id), c = t.filter((x) => x.c); return { cabins: c.length, all: cabins.length, deck: t.reduce((a, x) => a + (x.c ? 0 : x.n), 0), places: L.places, fares: t.reduce((a, x) => a + x.amt, 0), open: t.filter((x) => !x.paid).reduce((a, x) => a + x.amt, 0), on: t.filter((x) => x.on).length, tickets: t.length }; };
  const add = (t) => { const x = { id: N.next++, n: 1, paid: true, on: false, tel: '', ...t }; N.tickets.push(x); save(); return x; };
  const drop = (id) => { const i = N.tickets.findIndex((t) => t.id === id); if (i < 0) return null; const [t] = N.tickets.splice(i, 1); save(); return t; };
  const back = (t) => { N.tickets.push(t); save(); };

  let note, timer;
  function say(text, undo) {
    if (!note) { note = el('div', 'say'); note.setAttribute('role', 'status'); document.body.append(note); }
    note.replaceChildren(el('span', '', text)); if (undo) { const b = el('button', '', 'Undo'); b.type = 'button'; b.addEventListener('click', () => { undo(); note.classList.remove('on'); }); note.append(b); }
    note.classList.add('on'); clearTimeout(timer); timer = setTimeout(() => note.classList.remove('on'), undo ? 7000 : 3500);
  }
  return { $, $$, el, calm, fleet, cabins, money, clock, ship, of, leaves, count, add, drop, back, say, save, get night() { return N; }, reset() { N = begin(); save(); } };
})();
