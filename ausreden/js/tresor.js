// Keeps the save of a player on the server, encrypted with the password sentence (losung.js). What is here always comes first: whatever goes wrong there, the game goes on and nothing here is deleted.
// Kept apart from the progress, per name: { satz, v: version last seen on the server, basis: the state both sides had then, kette: which saves are contained in what is here, { browser: its number },
// ich: this browser, zahl: its latest number, unterwegs: [{ n, stand }] saves whose arrival has not been confirmed, wann, geprueft and teil for the weekly question, art: null | 'geloescht' | 'neuer' | 'kaputt' }
// The progress carries the same kette as its mark. If the two differ (storage was full, damaged, or one of them has gone), basis means nothing any more, and both sides are brought together without it.
import { profil, name, hatName, lesen, schreiben, sichern, beimSichern, uebernimm, profilVon, markeVon, setzMarke } from './speicher.js';
import { schluessel, packe, oeffne, lies } from './losung.js';
import { verschmelze, K, sauber, alsStand, STAND } from './verschmelzen.js';

const KEY = 'ausreden:losung', J = JSON.stringify, objekt = x => !!x && typeof x === 'object' && !Array.isArray(x);
let speicherlos = {}; // where the browser keeps nothing: at least until the page is closed
const alle = () => { let x = null; try { x = JSON.parse(lesen(KEY) ?? 'null'); } catch { } return { ...(objekt(x) ? x : {}), ...speicherlos }; };
export const eintrag = (n = name()) => { const e = alle()[n]; return objekt(e) && typeof e.satz === 'string' ? e : null; };
function merk(n, e) { const A = alle(); if (e) A[n] = e; else delete A[n]; speicherlos = schreiben(KEY, J(A)) ? {} : A; }
/* which names have been renamed or deleted: their sentence goes too */
export const vergiss = n => merk(n, null);

/* ---------- the server ---------- */
export class Stoerung extends Error { } // no connection, or the server has no time: later again
async function frag(x, eilig) {
  let r; try { r = await fetch('tresor', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: J(x), cache: 'no-store', keepalive: !!eilig, signal: eilig ? undefined : AbortSignal.timeout?.(20000) }); } catch { throw new Stoerung('netz'); }
  let d = null; try { d = await r.json(); } catch { } if (![200, 404, 409, 410].includes(r.status) || !d) throw new Stoerung(r.status === 429 ? 'voll' : 'server'); return { code: r.status, ...d };
}
/* the staging address has no store of its own, and it never asks the one of the live game */ export const OHNE = globalThis.location?.hostname?.replace(/\.$/, '') === 'staging.tippdichraus.de';
let da = OHNE ? false : null; /* is there a server that keeps saves? null: not known. Where the service is not installed the sentence is not offered */
export async function gibtEs() { if (da === null) try { const r = await fetch('tresor', { cache: 'no-store', signal: AbortSignal.timeout?.(8000) }); da = r.ok && (await r.json()).tresor === 1; } catch { return false; } return da; }
const Schl = {}; const schl = satz => Schl[satz] ??= schluessel(satz);

/* ---------- how things stand ---------- */
let laeuft = false, fehl = null; const hoerer = new Set(); /* calls f when the situation may have changed; returns how to stop that */ export const beiWechsel = f => { hoerer.add(f); return () => hoerer.delete(f); };
const melde = () => { for (const f of [...hoerer]) f(); };
/* lage: 'niemand' | 'ohne' (never had a sentence) | 'fehlt' (had one, it is gone from this browser) | 'gut' | 'offen' (something is not there yet) | 'gestoert' | 'geloescht' | 'neuer' | 'kaputt' */
export function lage(n = name()) {
  if (!hatName()) return { art: 'niemand' }; const e = eintrag(n); if (!e) return { art: profil().gesichert && !OHNE ? 'fehlt' : 'ohne', wann: profil().gesichert };
  return { art: e.art ?? (fehl ? 'gestoert' : K(profilVon(n)) === e.basis && K(markeVon(n)) === K(e.kette) ? 'gut' : 'offen'), wann: e.wann, satz: e.satz, grund: fehl };
}

/* ---------- keeping both sides the same ---------- */
let darf = () => true; export const nurWenn = f => { darf = f; }; // while an episode is being played nothing may change under it
/* one round: look what is there, bring both together, put it there. Returns the situation afterwards */
const kennung = () => [...crypto.getRandomValues(new Uint8Array(8))].map(x => x.toString(16).padStart(2, '0')).join(''), ketteVon = x => objekt(x?.kette) ? Object.fromEntries(Object.entries(x.kette).filter(([k, n]) => /^[0-9a-f]{16}$/.test(k) && Number.isSafeInteger(n) && n > 0).slice(0, 500)) : {};
const enthaelt = (a, b) => Object.keys(b).every(k => (a[k] ?? 0) >= b[k]), beide = (a, b) => { const r = { ...a }; for (const k in b) r[k] = Math.max(r[k] ?? 0, b[k]); return r; };
let wieder = false, zahl = 0; export const uebernahmen = () => zahl; // how often something from elsewhere has been taken over
/* only one tab at a time */
export const gleicheAb = (o = {}) => navigator.locks ? navigator.locks.request('ausreden:tresor', { ifAvailable: true }, l => { if (l) return runde(o); wieder = true; return lage(); }) : runde(o);
async function runde({ eilig = false, schauen = false }) {
  const n = name(), e = hatName() && eintrag(n); if (!e || e.art && !schauen) return lage(); if (laeuft) { wieder = true; return lage(); }
  laeuft = true; melde(); try {
    const { nr, key } = await schl(e.satz), ich = e.ich ?? kennung(); if (!profilVon(n)) return lage(); const passt = K(markeVon(n)) === K(e.kette);
    let v = e.v, zahl0 = e.zahl ?? 0, basis = passt && e.basis ? JSON.parse(e.basis) : null, kette = passt ? ketteVon(e) : {}, unterwegs = passt && Array.isArray(e.unterwegs) ? e.unterwegs : [], holen = schauen || !passt || !!unterwegs.length;
    const vermerk = (x = {}) => { const jetzt = eintrag(n); if (jetzt?.satz !== e.satz) return; if (K(markeVon(n)) !== K(kette)) setzMarke(n, kette); merk(n, { ...jetzt, ich, zahl: zahl0, v, basis: basis && K(basis), kette, unterwegs, art: null, ...x }); };
    const gut = () => { fehl = null; vermerk({ wann: Date.now() }); return lage(); }, halt = art => { const jetzt = eintrag(n); if (jetzt?.satz === e.satz) merk(n, { ...jetzt, art }); return lage(); };
    for (let i = 0; i < 6; i++) {
      let r = null; if (holen) { holen = false; r = await frag({ was: 'hol', nr, v }); if (r.code === 404) { v = 0; basis = r = null; unterwegs = []; } } // 404: the server has lost it. It gets everything again
      if (!r) {
        const neu = profilVon(n); if (!neu) return lage(); if (basis && v && K(neu) === K(basis)) return gut();
        const dann = { ...kette, [ich]: ++zahl0 }, stand = await packe(alsStand(n, neu, dann), key); unterwegs = [...unterwegs, { n: zahl0, stand: K(neu) }].slice(-3); vermerk(); r = await frag({ was: 'leg', nr, v, stand }, eilig && stand.length < 60000);
        if (r.code === 200) { v = r.v; basis = neu; kette = dann; unterwegs = []; return gut(); } if (r.code === 404) { v = 0; basis = null; unterwegs = []; continue; } if (r.code === 409 && !r.stand) { holen = true; continue; }
      }
      if (r.code === 410) return halt('geloescht'); if (r.v === v && basis) { unterwegs = []; continue; } // nothing new there
      let x; try { x = await oeffne(r.stand, key); } catch (f) { return halt(f.message === 'neuer' ? 'neuer' : 'kaputt'); } if (x?.format > STAND) return halt('neuer'); const dort = ketteVon(x); x = sauber(x); if (!x) return halt('kaputt');
      /* a save of this browser that had arrived after all: what it held must not be counted twice */
      const m = dort[ich] ?? 0, da = unterwegs.find(u => u.n === m); if (da) { basis = JSON.parse(da.stand); kette = { ...kette, [ich]: m }; } else if (m > (kette[ich] ?? 0)) basis = null; unterwegs = unterwegs.filter(u => u.n > m); zahl0 = Math.max(zahl0, m);
      if (basis && enthaelt(kette, dort)) { v = r.v; if (!enthaelt(dort, kette)) basis = null; vermerk(); continue; } // everything from there is here already. If the server knows less (an old copy has been put back), it gets everything again
      if (!darf()) { fehl = null; wieder = true; return lage(); } // both have changed, and somebody is playing here: afterwards
      if (basis && !enthaelt(dort, kette)) basis = null; const hier = profilVon(n); if (!hier) return lage(); kette = beide(kette, dort); uebernimm(n, verschmelze(hier, x.profil, basis, (hier.wann ?? 0) >= (x.profil.wann ?? 0)), false, kette); v = r.v; basis = ohneId(x.profil); zahl++; vermerk();
    } fehl = 'server'; return lage();
  } catch (f) { if (!(f instanceof Stoerung)) console.warn(f); fehl = f instanceof Stoerung ? f.message : 'server'; return lage(); } finally { laeuft = false; melde(); }
}
const ohneId = p => { const q = JSON.parse(J(p)); delete q.id; delete q.marke; return q; };

/* which half of the sentence is to be asked for (0 or 1), null as long as it is not time */
const WOCHE = 7 * 864e5; export function faellig() { const e = hatName() && eintrag(); return e && !e.art && Date.now() - (e.geprueft ?? 0) > WOCHE ? e.teil ? 1 : 0 : null; }
/* gut: known, asked again in a week, for the other half. Otherwise tomorrow */
export function geprueft(gut) { const n = name(), e = eintrag(n); if (e) merk(n, { ...e, geprueft: Date.now() - (gut ? 0 : WOCHE - 864e5), teil: gut ? e.teil ? 0 : 1 : e.teil ?? 0 }); }

/* Numbers whose parcels are to be deleted: sentences that have been replaced or given up. Kept until the server has confirmed it */
const WEG = 'ausreden:losung-weg', wegListe = () => { try { const x = JSON.parse(lesen(WEG) ?? '[]'); return Array.isArray(x) ? x.filter(y => typeof y === 'string') : []; } catch { return []; } };
async function raeumeAuf() { for (const nr of wegListe()) try { await frag({ was: 'weg', nr }); schreiben(WEG, J(wegListe().filter(x => x !== nr))); } catch { return; } }
export async function vergissDort(satz) { const { nr } = await schl(satz); schreiben(WEG, J([...new Set([...wegListe(), nr])].slice(-50))); await raeumeAuf(); }

/* a new sentence, after the player has shown that he has it. Nothing is noted before the server has it. If only the answer was lost, the second try finds the save of the first. Throws 'vergeben' if there is something else under it */
const versuche = {};
export async function richteEin(satz) {
  const n = name(), p = profil(); if (!hatName()) return false; const { nr, key } = await schl(satz), ich = versuche[satz] ??= kennung(), alt = eintrag(n), frisch = !p.gesichert; let neu, v, kette = { [ich]: 1 };
  try {
    if (frisch) p.gesichert = Date.now(); neu = profilVon(n); if (!neu) return false; let r = await frag({ was: 'leg', nr, v: 0, stand: await packe(alsStand(n, neu, kette), key) }); if (r.code === 410) throw Error('vergeben');
    if (r.code === 409) { r = await frag({ was: 'hol', nr }); let x = null; try { x = await oeffne(r.stand, key); } catch { } if (!x || !ketteVon(x)[ich] || !(x = sauber(x))) throw Error('vergeben'); neu = ohneId(x.profil); } else if (r.code !== 200) throw new Stoerung('server'); v = r.v;
  } catch (f) { if (frisch && !eintrag(n)) { delete p.gesichert; sichern(); } throw f; }
  merk(n, { satz, v, basis: K(neu), kette, ich, zahl: 1, unterwegs: [], wann: Date.now(), geprueft: Date.now(), teil: 0, art: null }); setzMarke(n, kette); fehl = null; if (alt && alt.satz !== satz && alt.art !== 'geloescht') vergissDort(alt.satz); melde(); gleicheAb(); return true;
}
/* what lies under a sentence: { satz, korrigiert, stand, v } | { stelle, wort } | { leer } | { nichts } | { geloescht } | { neuer } | { kaputt } */
export async function schauNach(text) {
  const l = lies(text); if (!l.satz) return l; const { nr, key } = await schl(l.satz), r = await frag({ was: 'hol', nr }); if (r.code === 404) return { ...l, nichts: true }; if (r.code === 410) return { ...l, geloescht: true };
  let x; try { x = await oeffne(r.stand, key); } catch (f) { return { ...l, [f.message === 'neuer' ? 'neuer' : 'kaputt']: true }; } if (x?.format > STAND) return { ...l, neuer: true }; x = sauber(x); return x ? { ...l, stand: x, v: r.v } : { ...l, kaputt: true };
}
/* takes over what schauNach has found, as player n. zusammen: he exists here and is the same person */
export function nimm(f, n, zusammen) {
  const hier = zusammen && profilVon(n), p = hier ? verschmelze(hier, f.stand.profil, null, (hier.wann ?? 0) >= (f.stand.profil.wann ?? 0)) : f.stand.profil, kette = f.satz ? ketteVon(f.stand) : undefined; if (f.satz) p.gesichert ??= Date.now(); if (!uebernimm(n, p, true, kette)) return false;
  if (f.satz) { merk(n, { satz: f.satz, v: f.v, basis: K(ohneId(f.stand.profil)), kette, ich: kennung(), zahl: 0, unterwegs: [], wann: f.stand.wann, geprueft: Date.now(), teil: 0, art: null }); fehl = null; gleicheAb(); } melde(); return true;
}
async function loescheDort(satz) { const { nr } = await schl(satz); await frag({ was: 'weg', nr }); }
/* deletes on the server; the player stays here */
export async function loesche(n = name()) { const e = eintrag(n); if (!e) return; await loescheDort(e.satz); merk(n, null); const p = profilVon(n); if (p) { delete p.gesichert; uebernimm(n, p, n === name()); } fehl = null; melde(); }

/* ---------- by itself: soon after something has changed, at once when the page is left ---------- */
let uhr = 0, zuletzt = 0; const ALLE = 45000;
export function beginne() {
  raeumeAuf();
  beimSichern(() => { if (!eintrag()) return; melde(); if (!uhr) uhr = setTimeout(() => { uhr = 0; zuletzt = Date.now(); gleicheAb(); }, Math.max(4000, zuletzt + ALLE - Date.now())); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { if (lage().art === 'offen') gleicheAb({ eilig: true }); } else if (Date.now() - zuletzt > 60000) { zuletzt = Date.now(); gleicheAb({ schauen: true }); } });
  if (eintrag()) gleicheAb({ schauen: true }); addEventListener('online', () => gleicheAb()); setInterval(() => { if (!document.hidden && (fehl || wieder) && !laeuft) { wieder = false; gleicheAb(); raeumeAuf(); } }, 60000);
}
/* on the boards: now is the time for what had to wait */
export const pauseImSpiel = () => { if (wieder) { wieder = false; gleicheAb(); } };
