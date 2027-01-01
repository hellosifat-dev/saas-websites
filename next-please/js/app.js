/* Keeps the day in this browser and answers questions about it. Used by every page. */
window.DESK = (function () {
  'use strict';
  const C = window.CLINIC, KEY = 'next-please', $ = (q, el) => (el || document).querySelector(q), $$ = (q, el) => [...(el || document).querySelectorAll(q)];
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const btn = (text, cls, fn) => { const b = el('button', 'btn ' + (cls || ''), text); b.type = 'button'; b.addEventListener('click', fn); return b; };
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, d0 = new Date(), today = `${d0.getFullYear()}-${d0.getMonth() + 1}-${d0.getDate()}`;
  const doctors = C.doctors.map(([id, name, what, mins], i) => ({ id, name, what, mins, room: i + 1 }));
  const slots = C.open.flatMap(([a, b]) => Array.from({ length: (b - a) / C.slot }, (_, i) => a + i * C.slot));

  function begin() {
    let seed = 90210; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }, pick = (a) => a[Math.floor(rnd() * a.length)];
    const now = 640, people = [], visits = []; let no = 1;
    for (let i = 0; i < 96; i++) people.push({ id: i + 1, name: `${C.first[i % C.first.length]} ${C.last[(i * 7 + Math.floor(i / 20)) % C.last.length]}`, tel: '01000 ' + String(100000 + Math.floor(rnd() * 899999)).replace(/(...)/, '$1 '), born: 1948 + Math.floor(rnd() * 58), look: Math.floor(rnd() * 1e4), came: 1 + Math.floor(rnd() * 9), last: 9 + Math.floor(rnd() * 300), note: '' });
    let p = 0; const add = (doc, at, came) => { const x = { id: visits.length + 1, who: people[(p * 37) % 96].id, doc: doc.id, why: pick(C.why[doc.id]), at, came: null, called: null, done: null, no: 0, seat: -1, state: 'due' }; if (doc.id === 'sen') people[(p * 37) % 96].born = d0.getFullYear() - 1 - Math.floor(rnd() * 11); p++; x.plan = came; visits.push(x); return x; };
    doctors.forEach((doc) => {
      slots.forEach((at) => { if (rnd() < (at < 760 ? .9 : .56) && p < 84) add(doc, at, at - 18 + rnd() * 20); });
      if (doc.id !== 'khan') add(doc, null, 585 + rnd() * 50);
      let free = 540; visits.filter((x) => x.doc === doc.id).sort((a, b) => (a.at || a.plan + 15) - (b.at || b.plan + 15)).forEach((x) => {
        if (x.plan > now) return; x.came = Math.round(x.plan); x.state = 'here'; const start = Math.max(free, x.came + 1, (x.at || 0) - 4); if (start > now) { free = 1e9; return; }
        x.called = Math.round(start); x.state = 'in'; const end = start + doc.mins * (.85 + rnd() * .7); if (end > now) { free = 1e9; return; } x.done = Math.round(end); x.state = 'done'; free = end + 1;
      });
    });
    visits.filter((x) => x.came != null).sort((a, b) => a.came - b.came).forEach((x) => { x.no = no++; }); visits.forEach((x) => { delete x.plan; });
    const seats = Array.from({ length: C.seats }, (_, i) => i).sort(() => rnd() - .5); visits.filter((x) => x.state === 'here').forEach((x, i) => { x.seat = i < seats.length ? seats[i] : -1; });
    const last = visits.filter((x) => x.state === 'in').sort((a, b) => b.called - a.called)[0];
    return { v: 1, day: today, now, next: no, people, visits, calling: last ? last.id : 0 };
  }
  let S = null; try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) { /* private mode */ }
  if (!S || S.v !== 1 || S.day !== today) S = begin();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* it lasts until the page is closed */ } };

  const clock = (m) => `${Math.floor(m / 60) % 12 || 12}:${String(Math.floor(m % 60)).padStart(2, '0')}`;
  const half = (m) => `${clock(m)} ${m < 720 ? 'am' : 'pm'}`;
  const who = (v) => S.people.find((p) => p.id === (v.who || v)), doc = (id) => doctors.find((d) => d.id === id);
  const waits = (v) => Math.max(0, Math.floor(v.called == null ? S.now - v.came : v.called - v.came));
  const line = (id) => S.visits.filter((v) => v.state === 'here' && (!id || v.doc === id)).sort((a, b) => (a.at || a.came + 15) - (b.at || b.came + 15) || a.id - b.id);
  const inside = (id) => S.visits.find((v) => v.state === 'in' && v.doc === id);
  const due = () => S.visits.filter((v) => v.state === 'due').sort((a, b) => a.at - b.at || a.id - b.id);

  function seat() { const taken = new Set(S.visits.filter((v) => v.state === 'here').map((v) => v.seat)), free = Array.from({ length: C.seats }, (_, i) => i).filter((i) => !taken.has(i)); return free.length ? free[(S.next * 7) % free.length] : -1; }
  const arrive = (v) => { Object.assign(v, { seat: seat(), state: 'here', came: S.now, no: v.no || S.next++ }); save(); };
  const finish = (v) => { v.state = 'done'; v.done = S.now; save(); };
  const call = (v, room) => { const old = inside(room || v.doc); if (old) finish(old); Object.assign(v, { doc: room || v.doc, state: 'in', called: S.now, seat: -1 }); S.calling = v.id; save(); };
  const book = (x) => { const v = { id: Math.max(0, ...S.visits.map((y) => y.id)) + 1, at: null, came: null, called: null, done: null, no: 0, seat: -1, state: 'due', why: 'Check-up', ...x }; S.visits.push(v); save(); return v; };
  const person = (name, tel) => { const old = S.people.find((p) => p.name.toLowerCase() === name.toLowerCase() && (!tel || p.tel.replace(/\D/g, '') === tel.replace(/\D/g, ''))); if (old) return old; const p = { id: Math.max(...S.people.map((x) => x.id)) + 1, name, tel: tel || '', born: 0, look: name.length * 977 % 1e4, came: 0, last: 0, note: '' }; S.people.push(p); save(); return p; };
  // One step back: the whole day is copied before a change.
  const copy = () => JSON.stringify(S), put = (s) => { const now = S.now; S = JSON.parse(s); S.now = now; save(); };

  // A person seen from above: shoulders, hair or a scarf.
  const CLOTH = ['#2F7D6B', '#B4472F', '#6C4BA6', '#C98A12', '#2C6EA8', '#A33A68', '#4C6B2F', '#7A5340'], HAIR = ['#1D1715', '#2B201B', '#3A2A22', '#77706B', '#1D1715'];
  function top(p) {
    const n = p.look, cloth = CLOTH[n % 8], scarf = n % 3 === 0, hair = scarf ? CLOTH[(n >> 3) % 8 === n % 8 ? (n + 3) % 8 : (n >> 3) % 8] : HAIR[(n >> 2) % 5], kid = p.born > d0.getFullYear() - 13, k = kid ? .76 : 1;
    return `<svg class="top-view" viewBox="-30 -24 60 48" aria-hidden="true"><g transform="scale(${k})"><ellipse cy="3" rx="26" ry="12.5" fill="${cloth}"/><path d="M-17 6c-3 8-2 12 2 13 4 0 5-5 5-11zM17 6c3 8 2 12-2 13-4 0-5-5-5-11z" fill="${cloth}"/><circle cx="-13" cy="18" r="3.6" fill="#B98562"/><circle cx="13" cy="18" r="3.6" fill="#B98562"/><ellipse cy="11" rx="3" ry="3.4" fill="#B98562"/><circle cy="1" r="${scarf ? 12.5 : 11}" fill="${hair}"/>${scarf ? `<path d="M-9 9c5 5 13 5 18 0l-3 9H-6z" fill="${hair}"/>` : '<path d="M-3-9c6 2 8 7 7 13" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="2"/>'}</g></svg>`;
  }

  let note, timer;
  function say(text, undo) {
    if (!note) { note = el('div', 'say'); note.setAttribute('role', 'status'); document.body.append(note); }
    note.replaceChildren(el('span', '', text)); if (undo) { const b = el('button', '', 'Undo'); b.type = 'button'; b.addEventListener('click', () => { undo(); note.classList.remove('on'); }); note.append(b); }
    note.classList.add('on'); clearTimeout(timer); timer = setTimeout(() => note.classList.remove('on'), undo ? 7000 : 3500);
  }
  return { $, $$, el, btn, calm, today, doctors, slots, clock, half, who, doc, waits, line, inside, due, arrive, finish, call, book, person, copy, put, top, say, save, get s() { return S; } };
})();
