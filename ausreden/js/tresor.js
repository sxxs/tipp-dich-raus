// Keeps the save of a player on the server, encrypted with the password sentence (losung.js). What is here always comes first: whatever goes wrong there, the game goes on and nothing here is deleted.
// Kept apart from the progress, per name: { satz, v: version last seen on the server, basis: the state both sides had then, kette: numbers of the saves in it, unterwegs: { id, stand } of a save whose arrival has not been confirmed, wann, art: null | 'geloescht' | 'neuer' | 'kaputt' }
import { profil, name, hatName, lesen, schreiben, beimSichern, uebernimm, profilVon, kannSpeichern } from './speicher.js';
import { schluessel, packe, oeffne, lies } from './losung.js';
import { verschmelze, sauber, alsStand, STAND } from './verschmelzen.js';

const KEY = 'ausreden:losung', J = JSON.stringify, K = x => J(x, (_, v) => objekt(v) ? Object.fromEntries(Object.keys(v).sort().map(k => [k, v[k]])) : v), /* the same content gives the same text, whatever its order */ objekt = x => !!x && typeof x === 'object' && !Array.isArray(x);
let speicherlos = {}; // where the browser keeps nothing: at least until the page is closed
const alle = () => { let x = null; try { x = JSON.parse(lesen(KEY) ?? 'null'); } catch { } return { ...speicherlos, ...(objekt(x) ? x : {}) }; };
export const eintrag = (n = name()) => { const e = alle()[n]; return objekt(e) && typeof e.satz === 'string' ? e : null; };
function merk(n, e) { const A = alle(); if (e) A[n] = e; else delete A[n]; speicherlos = kannSpeichern() ? {} : A; if (!schreiben(KEY, J(A))) speicherlos = A; }
/* which names have been renamed or deleted: their sentence goes too */
export const vergiss = n => merk(n, null);

/* ---------- the server ---------- */
export class Stoerung extends Error { } // no connection, or the server has no time: later again
async function frag(x, eilig) {
  let r; try { r = await fetch('tresor', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: J(x), cache: 'no-store', keepalive: !!eilig, signal: eilig ? undefined : AbortSignal.timeout?.(20000) }); } catch { throw new Stoerung('netz'); }
  let d = null; try { d = await r.json(); } catch { } if (![200, 404, 409, 410].includes(r.status) || !d) throw new Stoerung(r.status === 429 ? 'voll' : 'server'); return { code: r.status, ...d };
}
let da = null; /* is there a server that keeps saves? null: not known. Where the service is not installed the sentence is not offered */
export async function gibtEs() { if (da === null) try { const r = await fetch('tresor', { cache: 'no-store', signal: AbortSignal.timeout?.(8000) }); da = r.ok && (await r.json()).tresor === 1; } catch { return false; } return da; }
const Schl = {}; const schl = satz => Schl[satz] ??= schluessel(satz);

/* ---------- how things stand ---------- */
let laeuft = false, fehl = null; const hoerer = new Set(); /* calls f when the situation may have changed; returns how to stop that */ export const beiWechsel = f => { hoerer.add(f); return () => hoerer.delete(f); };
const melde = () => { for (const f of [...hoerer]) f(); };
/* lage: 'niemand' | 'ohne' (never had a sentence) | 'fehlt' (had one, it is gone from this browser) | 'gut' | 'offen' (something is not there yet) | 'gestoert' | 'geloescht' | 'neuer' | 'kaputt' */
export function lage(n = name()) {
  if (!hatName()) return { art: 'niemand' }; const e = eintrag(n); if (!e) return { art: profil().gesichert ? 'fehlt' : 'ohne', wann: profil().gesichert };
  return { art: e.art ?? (fehl ? 'gestoert' : K(profilVon(n)) === e.basis ? 'gut' : 'offen'), wann: e.wann, satz: e.satz, grund: fehl };
}

/* ---------- keeping both sides the same ---------- */
let darf = () => true; export const nurWenn = f => { darf = f; }; // while an episode is being played nothing may change under it
/* one round: look what is there, bring both together, put it there. Returns the situation afterwards */
const kennung = () => crypto.randomUUID?.() ?? [...crypto.getRandomValues(new Uint8Array(16))].join('-'), ketteVon = x => Array.isArray(x?.kette) ? x.kette.filter(k => typeof k === 'string').slice(0, 30) : [];
let wieder = false, zahl = 0; export const uebernahmen = () => zahl; // how often something from elsewhere has been taken over
/* only one tab at a time */
export const gleicheAb = (o = {}) => navigator.locks ? navigator.locks.request('ausreden:tresor', { ifAvailable: true }, l => { if (l) return runde(o); wieder = true; return lage(); }) : runde(o);
async function runde({ eilig = false, schauen = false }) {
  const n = name(), e = hatName() && eintrag(n); if (!e || e.art && !schauen) return lage(); if (laeuft) { wieder = true; return lage(); }
  laeuft = true; melde(); try {
    const { nr, key } = await schl(e.satz); let v = e.v, basis = e.basis ? JSON.parse(e.basis) : null, kette = ketteVon(e), unterwegs = e.unterwegs ?? null, neu = profilVon(n), holen = schauen || !!unterwegs; if (!neu) return lage();
    const vermerk = (x = {}) => { const jetzt = eintrag(n); if (jetzt?.satz === e.satz) merk(n, { ...jetzt, v, basis: basis && K(basis), kette, unterwegs, wann: e.wann, art: null, ...x }); };
    for (let i = 0; i < 5; i++) {
      let r = null; if (holen) { r = await frag({ was: 'hol', nr }); if (r.code === 404) { v = 0; r = unterwegs = null; } holen = false; } // 404: the server has lost it. It gets everything again
      if (!r) { neu = profilVon(n); if (!neu) return lage(); if (basis && K(neu) === K(basis) && v) { fehl = null; vermerk({ wann: Date.now() }); return lage(); } const id = kennung(), dann = [id, ...kette].slice(0, 30), stand = await packe(alsStand(n, neu, dann), key); unterwegs = { id, stand: K(neu) }; vermerk(); r = await frag({ was: 'leg', nr, v, stand }, eilig && stand.length < 60000); if (r.code === 200) { v = r.v; basis = neu; kette = dann; unterwegs = null; fehl = null; vermerk({ wann: Date.now() }); return lage(); } }
      if (r.code === 410) { vermerk({ art: 'geloescht' }); return lage(); }
      if (r.v === v && basis) { unterwegs = null; if (K(profilVon(n)) === K(basis)) { fehl = null; vermerk({ wann: Date.now() }); return lage(); } continue; } // nothing new there
      let x; try { x = await oeffne(r.stand, key); } catch (f) { vermerk({ art: f.message === 'neuer' ? 'neuer' : 'kaputt' }); return lage(); } if (x?.format > STAND) { vermerk({ art: 'neuer' }); return lage(); } x = sauber(x); if (!x) { vermerk({ art: 'kaputt' }); return lage(); }
      const dort = ketteVon(x); if (unterwegs) { const nur = dort[0] === unterwegs.id; if (dort.includes(unterwegs.id)) { basis = JSON.parse(unterwegs.stand); kette = [unterwegs.id, ...kette]; } if (nur) v = r.v; unterwegs = null; vermerk(); if (nur) continue; } // it had arrived after all: what it held must not be counted twice
      if (!darf()) { fehl = null; wieder = true; return lage(); } // both have changed, and somebody is playing here: afterwards
      const hier = profilVon(n); if (!hier) return lage(); if (!uebernimm(n, verschmelze(hier, x.profil, basis, (hier.wann ?? 0) >= (x.profil.wann ?? 0)))) { fehl = 'speicher'; return lage(); } v = r.v; basis = ohneId(x.profil); kette = dort; zahl++; vermerk();
    } fehl = 'server'; return lage();
  } catch (f) { if (!(f instanceof Stoerung)) console.warn(f); fehl = f instanceof Stoerung ? f.message : 'server'; return lage(); } finally { laeuft = false; melde(); }
}
const ohneId = p => { const q = JSON.parse(J(p)); delete q.id; return q; };

/* which half of the sentence is to be asked for (0 or 1), null as long as it is not time */
const WOCHE = 7 * 864e5; export function faellig() { const e = hatName() && eintrag(); return e && !e.art && Date.now() - (e.geprueft ?? 0) > WOCHE ? e.teil ? 1 : 0 : null; }
/* gut: known, asked again in a week, for the other half. Otherwise tomorrow */
export function geprueft(gut) { const n = name(), e = eintrag(n); if (e) merk(n, { ...e, geprueft: Date.now() - (gut ? 0 : WOCHE - 864e5), teil: gut ? e.teil ? 0 : 1 : e.teil ?? 0 }); }

/* a new sentence, after the player has shown that he has it. Nothing is noted before the server has it */
export async function richteEin(satz) {
  const n = name(), p = profil(); if (!hatName()) return false; const { nr, key } = await schl(satz); if (!p.gesichert) { p.gesichert = Date.now(); } const id = kennung(), neu = profilVon(n), r = await frag({ was: 'leg', nr, v: 0, stand: await packe(alsStand(n, neu, [id]), key) });
  if (r.code !== 200) { if (!eintrag(n)) delete p.gesichert; throw new Stoerung('server'); } const alt = eintrag(n); merk(n, { satz, v: r.v, basis: K(neu), kette: [id], wann: Date.now(), geprueft: Date.now(), teil: 0, art: null }); fehl = null; uebernimm(n, neu); if (alt && alt.satz !== satz && !alt.art) loescheDort(alt.satz).catch(() => { }); melde(); return true;
}
/* what lies under a sentence: { satz, korrigiert, stand, v } | { stelle, wort } | { leer } | { nichts } | { geloescht } | { neuer } | { kaputt } */
export async function schauNach(text) {
  const l = lies(text); if (!l.satz) return l; const { nr, key } = await schl(l.satz), r = await frag({ was: 'hol', nr }); if (r.code === 404) return { ...l, nichts: true }; if (r.code === 410) return { ...l, geloescht: true };
  let x; try { x = await oeffne(r.stand, key); } catch (f) { return { ...l, [f.message === 'neuer' ? 'neuer' : 'kaputt']: true }; } if (x?.format > STAND) return { ...l, neuer: true }; x = sauber(x); return x ? { ...l, stand: x, v: r.v } : { ...l, kaputt: true };
}
/* takes over what schauNach has found, as player n. zusammen: he exists here and is the same person */
export function nimm(f, n, zusammen) {
  const hier = zusammen && profilVon(n), p = hier ? verschmelze(hier, f.stand.profil, null, (hier.wann ?? 0) >= (f.stand.profil.wann ?? 0)) : f.stand.profil; if (f.satz) p.gesichert ??= Date.now(); if (!uebernimm(n, p, true)) return false;
  if (f.satz) { merk(n, { satz: f.satz, v: f.v, basis: K(ohneId(f.stand.profil)), kette: ketteVon(f.stand), wann: f.stand.wann, geprueft: Date.now(), teil: 0, art: null }); fehl = null; gleicheAb(); } melde(); return true;
}
async function loescheDort(satz) { const { nr } = await schl(satz); await frag({ was: 'weg', nr }); }
/* deletes on the server; the player stays here */
export async function loesche(n = name()) { const e = eintrag(n); if (!e) return; await loescheDort(e.satz); merk(n, null); const p = profilVon(n); if (p) { delete p.gesichert; uebernimm(n, p); } fehl = null; melde(); }

/* ---------- by itself: soon after something has changed, at once when the page is left ---------- */
let uhr = 0, zuletzt = 0; const ALLE = 45000;
export function beginne() {
  beimSichern(() => { if (!eintrag()) return; melde(); if (!uhr) uhr = setTimeout(() => { uhr = 0; zuletzt = Date.now(); gleicheAb(); }, Math.max(4000, zuletzt + ALLE - Date.now())); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { if (lage().art === 'offen') gleicheAb({ eilig: true }); } else if (Date.now() - zuletzt > 60000) { zuletzt = Date.now(); gleicheAb({ schauen: true }); } });
  if (eintrag()) gleicheAb({ schauen: true }); addEventListener('online', () => gleicheAb()); setInterval(() => { if (!document.hidden && (fehl || wieder) && !laeuft) { wieder = false; gleicheAb(); } }, 60000);
}
/* on the boards: now is the time for what had to wait */
export const pauseImSpiel = () => { if (wieder) { wieder = false; gleicheAb(); } };
