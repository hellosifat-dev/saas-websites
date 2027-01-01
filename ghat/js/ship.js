/* A launch from the side. A lit window is a sold cabin. SHIP(box, launch, {pick, chosen}) draws it. */
window.SHIP = function (box, s, o) {
  'use strict';
  const G = window.GHAT, { el } = G, sold = Object.fromEntries(G.of(s.id).filter((t) => t.c).map((t) => [t.c, t])), c = G.count(s.id), opt = o || {};
  const W = 1300, rows = { C: [140, 54], B: [92, 106], A: [84, 158] }, wide = (k) => (k.kind === 'family' ? 92 : 46);
  const at = {}; G.cabins.forEach((k) => { const x = at[k.deck] == null ? rows[k.deck][0] + 12 : at[k.deck]; k.x = x; k.y = rows[k.deck][1]; at[k.deck] = x + wide(k); });
  const shine = G.cabins.filter((k) => sold[k.no]).map((k) => `<rect x="${k.x + wide(k) / 2 - 9 + (k.y % 7)}" y="${334 + (158 - k.y) * .42}" width="${k.kind === 'family' ? 46 : 17}" height="${30 + (k.x * 13) % 22}" rx="6"/>`).join('');
  // Heads on the open deck: one for ten people.
  const heads = Array.from({ length: Math.min(50, Math.round(c.deck / 10)) }, (_, i) => { const x = 96 + ((i * 397) % 1030), y = 238 + (i * 7) % 5; return `<path d="M${x - 6} 262v-11c0-6 12-6 12 0v11z"/><circle cx="${x}" cy="${y}" r="4.5"/>`; }).join('');
  const svg = `<svg viewBox="0 0 ${W} 420" aria-hidden="true">
  <defs><linearGradient id="w-${s.id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#F7F4EA"/><stop offset="1" stop-color="#CFD6CF"/></linearGradient><filter id="b-${s.id}" x="-5%" width="110%" y="-20%" height="140%"><feGaussianBlur stdDeviation="3 5"/></filter></defs>
  <g class="shine" filter="url(#b-${s.id})">${shine}<rect x="90" y="330" width="1050" height="12" opacity=".5"/></g>
  <path d="M236 56V20h74v36z" fill="${s.stripe}"/><path d="M230 12h86v10h-86z" fill="#1B2D33"/><path d="M262 12V2h8v10zM286 12V5h8v7z" fill="#1B2D33"/>
  <path d="M900 56V22c0-5 4-8 9-8h82c14 0 20 9 26 24l8 18z" fill="url(#w-${s.id})"/><path d="M916 24h62v20h-62zM984 24h8c6 3 10 11 14 20h-22z" fill="#173C46"/><path d="M948 14V-6M936 2h24" stroke="#F7F4EA" stroke-width="3"/><circle cx="948" cy="-8" r="5" fill="#FFF3C4"/>
  <path d="M132 56H1034l8 52H122z" fill="url(#w-${s.id})"/><path d="M84 108H1092l10 52H78z" fill="url(#w-${s.id})"/><path d="M74 160H1136l10 52H70z" fill="url(#w-${s.id})"/>
  <path d="M122 104h920v5H122zM78 156h1024v5H78zM70 208h1076v6H70z" fill="${s.stripe}"/>
  <path d="M66 214H1150v48H66z" fill="#F2C879"/><path d="M66 214H1150v48H66z" fill="#7A4A1C" opacity=".35"/><g fill="#1D2B2E">${heads}</g>
  <path d="M66 244H1160M66 253H1160" stroke="#F7F4EA" stroke-width="2.5"/><path d="${Array.from({ length: 23 }, (_, i) => `M${80 + i * 47} 214v48`).join('')}" stroke="#F7F4EA" stroke-width="4"/>
  <path d="M34 262H1170c40-2 84-9 116-22-14 42-40 80-82 92H84c-30-8-46-34-50-70z" fill="url(#w-${s.id})"/><path d="M39 282H1254l-9 14H45z" fill="${s.stripe}"/><path d="M56 314H1226c-7 8-14 14-24 18H84c-12-4-21-10-28-18z" fill="#8E2B23"/>
  <text x="1000" y="277" text-anchor="middle" class="hull">${s.name.replace(/[<&]/g, '')}</text><circle cx="1196" cy="270" r="5" fill="#173C46"/></svg>`;
  const body = el('div', 'ship'), group = el('div', 'cabins'); body.innerHTML = svg; group.setAttribute('role', 'group'); group.setAttribute('aria-label', `Cabins of ${s.name}. Arrow keys move, Enter opens.`);
  G.cabins.forEach((k) => {
    const t = sold[k.no], b = el('button', 'cab' + (t ? ' lit' : '') + (t && !t.paid ? ' owes' : '') + (k.kind === 'family' ? ' fam' : '') + (opt.chosen === k.no ? ' chosen' : ''));
    b.type = 'button'; b.dataset.no = k.no; b.style.left = k.x + 'px'; b.style.top = k.y + 'px'; b.tabIndex = (opt.chosen || 'A1') === k.no ? 0 : -1; b.setAttribute('aria-label', `${k.no}, ${window.LINE.kinds[k.kind][0].toLowerCase()}, ${t ? 'sold to ' + t.who + (t.paid ? '' : ', not paid') : 'free'}`); if (opt.chosen === k.no) b.setAttribute('aria-pressed', 'true');
    b.title = k.no + (t ? ': ' + t.who : ': free'); b.append(el('i')); b.addEventListener('click', () => opt.pick && opt.pick(k.no)); group.append(b);
  });
  group.addEventListener('keydown', (e) => {
    const b = e.target.closest('.cab'); if (!b || !/^Arrow/.test(e.key)) return; e.preventDefault(); const k = G.cabins.find((x) => x.no === b.dataset.no); let to;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { const row = G.cabins.filter((x) => x.deck === k.deck); to = row[row.indexOf(k) + (e.key === 'ArrowRight' ? 1 : -1)]; } else { const deck = 'ABC'['ABC'.indexOf(k.deck) + (e.key === 'ArrowUp' ? 1 : -1)]; to = G.cabins.filter((x) => x.deck === deck).sort((a, z) => Math.abs(a.x - k.x) - Math.abs(z.x - k.x))[0]; }
    if (!to) return; const n = group.querySelector(`[data-no="${to.no}"]`); b.tabIndex = -1; n.tabIndex = 0; n.focus();
  });
  body.append(group); box.replaceChildren(body); return body;
};
