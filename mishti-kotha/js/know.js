// What the child knows: every game writes here, and every game asks here what to bring back.
// Each thing has a step from 0 to 5. A right answer moves it up, a wrong one down, and the higher it stands the longer it rests.
import { store, shuffle } from './core.js?v=k5';
const REST = [0, 0, 1, 3, 7, 14];
export const day = (t = Date.now()) => Math.floor((t - new Date(t).getTimezoneOffset() * 60000) / 864e5);
let all = store.get('know', {});
const get = (id) => all[id] || null;
/** kind: w a picture word, c a colour, l a letter, n a number. */
export function note(kind, k, ok) {
  const id = kind + ':' + k, d = day(), [s = 0, last = 0, r = 0, w = 0] = get(id) || []; if (get(id) && ok && last === d && s >= 2) { all[id] = [s, d, r + 1, w]; } else all[id] = ok ? [Math.min(5, s + 1), d, r + 1, w] : [Math.max(0, Math.min(s, 3) - 1), d, r, w + 1]; store.set('know', all);
  const t = store.get('today', {}); if (t.d !== d) { t.d = d; t.got = []; t.shaky = []; t.n = 0; } t.n = (t.n || 0) + 1; const a = ok ? 'got' : 'shaky'; if (!t[a].includes(id)) t[a].push(id); store.set('today', t);
}
/** 0 new, 1 shaky, 2 on the way, 3 known */
export const level = (kind, k) => { const g = get(kind + ':' + k); return !g ? 0 : g[0] >= 4 ? 3 : g[0] >= 2 ? 2 : 1; };
const due = (kind, k) => { const g = get(kind + ':' + k); if (!g) return 2 + Math.random(); const over = day() - g[1] - REST[g[0]]; if (g[0] <= 1 && g[3]) return 5 + Math.random(); return over >= 0 && g[1] !== day() ? 3 + Math.min(1.5, over / 7) + Math.random() : g[0] <= 1 ? 2.5 + Math.random() : Math.random(); };
/** The n things from a list that are most worth asking now: shaky ones, then those that have rested long enough, then new ones. */
export const worth = (kind, list, n = 1, key = (x) => x.k) => list.map((x) => [due(kind, key(x)), x]).sort((a, b) => b[0] - a[0]).slice(0, n).map((x) => x[1]);
/** One of the few most worth asking, so that a game still has some surprise in it. */
export const one = (kind, list, not, key) => { const l = worth(kind, list, 5, key).filter((x) => x !== not); return shuffle(l)[0] || list[0]; };
export const count = (kind, lv) => Object.keys(all).filter((id) => id.startsWith(kind + ':') && level(kind, id.slice(2)) >= lv).length;
export const list = (lv) => Object.keys(all).filter((id) => level(id[0], id.slice(2)) === lv).map((id) => [id[0], id.slice(2), all[id]]);
export const today = () => { const t = store.get('today', {}); return t.d === day() ? t : { d: day(), got: [], shaky: [], n: 0 }; };
export const forget = () => { all = {}; };
