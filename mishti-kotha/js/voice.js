// The recorded voices: which one is chosen, and playing its clips one whole sentence at a time.
import { VOICES } from './voices.js?v=k7';
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('mishti-' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('mishti-' + k, JSON.stringify(v)); } catch { /* private window */ } } };

/** Take a line apart into the sentences that are recorded. Nothing is ever cut or joined inside a sentence. */
export const sentences = (t) => String(t || '').replace(/<[^>]+>/g, '').split(/[।!?]+/).map((s) => s.normalize('NFC').replace(/[^\u0980-\u09ff\w]+/g, ' ').trim()).filter(Boolean);
/** A short, steady file name for a sentence. */
export const key = (s) => { let h = 2166136261; for (const c of s) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };

export { VOICES };
export const chosen = () => VOICES.find((v) => v.id === store.get('voice', '')) || VOICES[0] || null;
export function choose(id) { store.set('voice', id); stop(); load(); }

const books = new Map(), blobs = new Map(); let cur = null, player = null, turn = 0;
/** The list of clips a voice has: { name: [seconds, how open the mouth is twelve times a second, 0 to 9] }. */
export function load(v = chosen()) { if (!v) return Promise.resolve(null); if (!books.has(v.id)) books.set(v.id, fetch(`voice/${v.id}/index.json?v=${v.v}`).then((r) => (r.ok ? r.json() : null)).catch(() => null).then((b) => { if (!b) books.delete(v.id); return b; })); return books.get(v.id); }
function clip(v, k) { const u = `voice/${v.id}/${k}.mp3?v=${v.v}`; if (!blobs.has(u)) { blobs.set(u, fetch(u).then((r) => { if (!r.ok) throw 0; return r.blob(); }).then((b) => URL.createObjectURL(b)).catch(() => { blobs.delete(u); return null; })); if (blobs.size > 90) { const [old, p] = blobs.entries().next().value; blobs.delete(old); setTimeout(() => p.then((x) => x && URL.revokeObjectURL(x)), 20000); } } return blobs.get(u); }
/** Fetch what a page is about to say, so that it starts at once. */
export async function warm(texts) { const v = chosen(); if (!v || navigator.connection?.saveData) return; const b = await load(v); if (b) for (const s of new Set(texts.flatMap(sentences))) { const k = key(s); if (b[k]) await clip(v, k); } }

// One player for everything: a phone lets a page make sound only through a player that a finger has started once.
const el = () => { if (!player) { player = new Audio(); player.preload = 'auto'; player.preservesPitch = true; player.webkitPreservesPitch = true; } return player; };
const HUSH = 'data:audio/wav;base64,UklGRjQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YRAAAACAgICAgICAgICAgICAgICA';
if (VOICES.length) addEventListener('pointerdown', () => { const a = el(); if (!cur && a.paused) { a.src = HUSH; a.play().catch(() => {}); } }, { once: true, capture: true });

/** How open the mouth is right now, 0 to 1, or null when no clip is playing. */
export const mouth = () => { if (!cur || !player || player.paused) return null; const e = cur.env, t = player.currentTime * 12, i = Math.floor(t), a = +(e[i] ?? 0), b = +(e[i + 1] ?? 0); return (a + (b - a) * (t - i)) / 9; };
export function stop() { turn++; if (cur) { cur = null; player.pause(); } }
/** Play a line. Resolves true when heard to the end, false when stopped, null when this voice cannot say all of it. */
export async function play(text, speed = 1, v = chosen()) {
  const list = sentences(text); if (!v || !list.length) return null; stop(); const me = turn, b = await load(v); if (!b) return null; const ks = list.map(key); const no = list.filter((_, i) => !b[ks[i]]); if (no.length) { dispatchEvent(new CustomEvent('noclip', { detail: no })); return null; }
  ks.forEach((k) => clip(v, k)); const a = el();
  for (const [i, k] of ks.entries()) {
    const src = await clip(v, k); if (me !== turn) return false; if (!src) return i ? false : null;
    const ok = await new Promise((done) => { const over = (r) => { a.onended = a.onerror = a.onpause = null; clearTimeout(t); done(r); }, t = setTimeout(() => over(true), (b[k][0] / speed) * 1000 + 2500); a.src = src; a.playbackRate = a.defaultPlaybackRate = speed; cur = { env: b[k][1] }; a.onended = () => over(true); a.onerror = () => over(false); a.onpause = () => { if (me !== turn) over(false); }; a.play().catch(() => over(false)); });
    if (me !== turn) return false; if (!ok) { cur = null; return false; } if (i < ks.length - 1) await new Promise((r) => setTimeout(r, 140)); if (me !== turn) return false;
  }
  cur = null; return true;
}
/** Keep every clip of a voice on this device, for playing without internet. step(done, all) */
export async function keep(v, step) { const b = await load(v); if (!b) return false; const ks = Object.keys(b); let n = 0, bad = 0; const next = async () => { while (ks.length) { const k = ks.pop(); try { const r = await fetch(`voice/${v.id}/${k}.mp3?v=${v.v}`); if (!r.ok) throw 0; await r.arrayBuffer(); } catch { bad++; } step?.(++n, n + ks.length); } }; await Promise.all([next(), next(), next(), next()]); if (!bad) store.set('kept', `${v.id}-${v.v}`); return !bad; }
export const isKept = (v) => store.get('kept', '') === `${v.id}-${v.v}`;
