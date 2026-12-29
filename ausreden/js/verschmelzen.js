// Two states of the same player become one, and nothing that somebody has achieved gets lost. No DOM, no storage.
// mein: here, fremd: from the server or a file, alt: what both had in common last time, null if that is not known.
const J = JSON.stringify, objekt = x => !!x && typeof x === 'object' && !Array.isArray(x), kopie = x => x === undefined ? undefined : JSON.parse(J(x));
const LISTEN = ['gesehen', 'wahl', 'behauptet', 'gemeldet', 'gelernt']; // only ever grow
const ZAEHLT = k => k === 'zeichen' || k === 'affen' || /^fertig\d*$/.test(k); // counters: what was added on both sides is added up
const GRENZEN = { recht: 60 };
/* the same content gives the same text, whatever the order of its entries */
export const K = x => J(x, (_, v) => objekt(v) ? Object.fromEntries(Object.keys(v).sort().map(k => [k, v[k]])) : v);
/* what both sides have added to a counter. Never less than either side: a counter that has become smaller comes from an old copy */
const summe = (m, f, a) => { m = +m || 0; f = +f || 0; return a === undefined ? Math.max(m, f) : Math.max(m, f, m + f - (+a || 0)); };
/* numbers of one day, also inside (letters, words) */
function tagSumme(m, f, a) { const r = {}; for (const k of new Set([...Object.keys(m), ...Object.keys(f)])) r[k] = objekt(m[k]) || objekt(f[k]) ? tagSumme(objekt(m[k]) ? m[k] : {}, objekt(f[k]) ? f[k] : {}, a && (objekt(a[k]) ? a[k] : {})) : summe(m[k], f[k], a && (a[k] ?? 0)); return r; }
export function verschmelze(mein, fremd, alt = null, meinNeuer = true) {
  const r = {};
  for (const k of new Set([...Object.keys(fremd), ...Object.keys(mein)])) {
    const m = mein[k], f = fremd[k], a = alt?.[k], nimm = x => { if (x !== undefined) r[k] = kopie(x); };
    /* what only ever grows comes first: here nothing is taken away, whatever the other side says */
    if (LISTEN.includes(k) && Array.isArray(m) && Array.isArray(f)) { r[k] = [...new Set([...f, ...m])]; continue; }
    if (k === 'best') { r[k] = Math.max(m ?? 0, f ?? 0); continue; } if (ZAEHLT(k)) { r[k] = summe(m, f, alt ? a ?? 0 : undefined); continue; }
    if (k === 'tage' && objekt(m) && objekt(f)) { r[k] = {}; for (const t of new Set([...Object.keys(f), ...Object.keys(m)])) { const x = m[t], y = f[t]; r[k][t] = kopie(!x || !y ? x ?? y : !alt ? x.z >= y.z ? x : y : tagSumme(x, y, objekt(a?.[t]) ? a[t] : {})); } continue; } // without a common past the fuller record of a day counts, never both
    const jm = K(m), jf = K(f), ja = K(a); if (jm === jf) { nimm(m); continue; } if (alt && jm === ja) { nimm(f); continue; } if (alt && jf === ja) { nimm(m); continue; } // changed on one side only, also taken away there
    const neuer = meinNeuer ? m ?? f : f ?? m;
    if (Array.isArray(m) && Array.isArray(f) && k === 'recht') { const da = new Map(); for (const x of [...f, ...m]) { const q = J({ ...x, da: 0 }); da.set(q, { ...x, da: Math.max(x.da ?? 0, da.get(q)?.da ?? 0) }); } r[k] = [...da.values()].sort((x, y) => String(x.tag).localeCompare(String(y.tag))).slice(-GRENZEN.recht); }
    else if (k === 'lauf' && objekt(m) && objekt(f)) { // bookmarks: an episode that has been left on one side does not lose its place on the other
      r[k] = {}; for (const n of new Set([...Object.keys(f), ...Object.keys(m)])) { const x = m[n], y = f[n], z = a?.[n], w = K(x) === K(z) && alt ? y : K(y) === K(z) && alt ? x : meinNeuer ? x ?? y : y ?? x; if (w) r[k][n] = kopie(w); }
    } else if (objekt(m) && objekt(f)) { // everything else that consists of entries: each by itself
      r[k] = {}; for (const n of new Set([...Object.keys(f), ...Object.keys(m)])) { const x = m[n], y = f[n], z = a?.[n]; const w = alt && K(x) === K(z) ? y : alt && K(y) === K(z) ? x : typeof x === 'number' && typeof y === 'number' ? Math.max(x, y) : meinNeuer ? x ?? y : y ?? x; if (w !== undefined) r[k][n] = kopie(w); }
    } else nimm(neuer);
  } return r;
}
/* A state from outside (file, server) is only taken over as plain data: no markup in any text, no odd keys, a sensible name. null if it is none */
export const NAME = /^[\p{L}\p{M}0-9 \-]{1,14}$/u;
export function sauber(x) {
  try { const s = JSON.parse(J(x), (k, v) => { if (typeof v === 'string') return v.replace(/</g, '‹'); if (objekt(v)) for (const n of Object.keys(v)) if (/</.test(n) || n === '__proto__') delete v[n]; return v; }); return objekt(s) && s.art === 'tippdichraus' && typeof s.name === 'string' && NAME.test(s.name) && objekt(s.profil) ? s : null; } catch { return null; }
}
export const STAND = 1; // format of what is put into a file or a parcel. A higher one comes from a later version of the game and is left alone
export const alsStand = (name, profil, kette = {}) => ({ art: 'tippdichraus', format: STAND, name, wann: Date.now(), kette, profil }); // kette: { browser: number of its latest save that is contained in this one }
