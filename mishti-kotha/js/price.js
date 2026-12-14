// Your teacher jumps on the box you choose. The family tool counts heads.
import { $, $$, seg, blip } from './core.js';
import { stage, me, start } from './teacher.js';
import { PLANS, CAST } from './data.js';
const slot = (k) => $(`.slot[data-k="${k}"]`), packs = $$('.pack'), P = Object.fromEntries(PLANS.map((p) => [p[0], p])); let year = 0, many = 1, on = 'half';
start('.slot[data-k="half"]');
const take = (k, hop = true) => { on = k; packs.forEach((p) => { const y = p.classList.contains(k); p.classList.toggle('on', y); $('.hit', p).setAttribute('aria-pressed', y); }); if (me) { me.home = slot(k); if (hop && !me.bed) me.go(slot(k)); } }; take(innerWidth < 860 ? 'handi' : 'half', false); if (me) { me.slot = me.home; me.snap(); }
$$('.pack > .hit').forEach((b) => b.addEventListener('click', () => { if (on === b.dataset.k) me?.w.poke(); take(b.dataset.k); }));
seg($('#per'), (v) => { year = +v; packs.forEach((p) => { const d = PLANS.find((x) => p.classList.contains(x[0])); $('.eur b', p).textContent = d[2] ? `€${year ? d[3] : d[2]}` : 'Free'; $('.eur small', p).textContent = d[2] ? (year ? `a month, €${d[3] * 12} once a year` : 'a month') : 'for good'; }); line(); blip([440, 560], 0.06); });
/* heads */
const heads = $$('#heads .slot'), extra = [CAST[0], CAST[1], CAST[3], { kind: 'laddu', eyes: 'one', hat: 'gamcha', mood: 'cheeky' }, CAST[2]]; let crew = [];
const line = () => { const i = year ? 3 : 2, h = P.half[i], k = P.kilo[i], sep = h * many; $('#sc-line').textContent = many === 1 ? `One person. Half a kilo is right, €${h} a month.` : sep <= k ? `${many} people. Two half kilos come to €${sep}, one kilo to €${k}.` : `${many} people. One kilo: €${(k / many).toFixed(2)} each a month instead of €${h}.`; };
const set = (v) => { const was = many; many = Math.min(5, Math.max(1, v)); $('#many').textContent = many; $('#less').disabled = many === 1; $('#plus').disabled = many === 5; crew.forEach((a, i) => { a.gone = i >= many; }); if (many > was && crew[many - 1]) { const a = crew[many - 1]; a.w.pokeSq(-1.2); a.w.feel('happy', 'wave', 1.6); } crew.slice(0, many).forEach((a) => a.w.pokeSq(0.5)); line(); if (was !== many) { blip([300 + many * 70, 420 + many * 70], 0.06); take(many > 1 ? 'kilo' : 'half'); } };
if (stage.ok) new IntersectionObserver((e, o) => { if (!e[0].isIntersecting) return; o.disconnect(); crew = extra.map((c, i) => { const a = stage.add(c, heads[i]); a.gone = i >= many; return a; }); }, { rootMargin: '500px' }).observe($('#heads'));
$('#less').addEventListener('click', () => set(many - 1)); $('#plus').addEventListener('click', () => set(many + 1)); set(1);
