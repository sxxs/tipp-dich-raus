// The boards in front of the curtain: home, programme (Spielplan), page of an episode, names. One large strip, at most three small ones with one line each.
import * as R from './regie.js';
import { waehle, tippe, eingabe, hinweis } from './tippen.js';
import { profil, name, namen, hatName, waehleProfil, gastModus, sichern, abgleich, beiAenderung } from './speicher.js';
import { stand, weiterBei } from './folge.js';
import { neue } from './sammlung.js';
import { FOLGEN, aktVon, aktName } from './folgen.js';
import { TITEL, SPRUCH } from './titel.js';
import { nichts } from './einblick.js';

const T = document.querySelector('#tippen'), { el } = R;
/* Which board is up: heim, plan, folge, namen, tafel, ausweis, erst, klopfen, handy, or spiel for the play itself. The style sheet and the pause go by it */
export const ort = o => { document.body.dataset.ort = o; }, imSpiel = () => document.body.dataset.ort === 'spiel';

/* Menu items are typed (or clicked), like everything else. bei: patzer(n) while typing, buchstabe(share, n, text), fertig(result of tippe, null after a click; whether it was a real click and not Enter), ungezaehlt, gewaehlt(k): the first letter is there, anders(f) and platz(k) as in waehle,
   zurueck: result for Esc (by itself the strip that leads back, if there is one). While a word is being typed, Esc and Backspace lead back to the choice */
export const HEIM = ['Zurück', 'Später', 'Hauptmenü'];
export async function menue(liste, fuss = profil().menueKlar ? '' : 'Lostippen oder anklicken', bei = {}) {
  const zurueck = bei.zurueck ?? HEIM.find(x => liste.includes(x)), ende = x => { T.classList.remove('menue'); T.replaceChildren(); hinweis(''); if (hatName() && !profil().menueKlar) { profil().menueKlar = true; sichern(); } return x; };
  for (; ;) {
    T.classList.add('menue'); T.classList.toggle('viele', liste.length > 4); const w = await waehle(liste.map(text => ({ text })), { cls: 'menue', klick: true, fuss, anders: bei.anders, platz: bei.platz, zurueck }); if (w.k < 0) return ende(w.x); bei.gewaehlt?.(w.k);
    const text = liste[w.k]; let e = null; if (w.t0) e = await tippe(text, { ab: 1, t0: w.t0, streifen: w.streifen, milde: true, menue: true, beiPatzer: bei.patzer, beiBuchstabe: bei.buchstabe, ungezaehlt: bei.ungezaehlt });
    if (e?.grund === 'zurueck') { bei.buchstabe?.(0, 0, text); continue; } w.streifen.remove(); bei.fertig?.(e?.klick ? null : e, w.maus || !!e?.maus); return ende(text);
  }
}

/* ---------- parts of a board ---------- */
let V = ''; export const einrichten = version => { V = version; };
const text = (tag, cls, t) => { const e = el(tag, cls); e.textContent = t; return e; };
export function brett(o, ...teile) { ort(o); const h = el('div', 'heim ' + (o === 'heim' ? 'start' : o)); h.append(...teile); R.tafel(h); return h; }
/* A picture that does not arrive is asked for again, five times within about half a minute. Meanwhile, and if it never comes, the empty frame says so instead of standing there green. It is drawn on a canvas and not hung up as an <img>: in Safari the frame sometimes stayed empty although the picture had probably arrived (seen by a player, not reproduced here; not reproduced here). The canvas alone did not cure it: with the picture in the cache about every second reload still showed a bare frame, without the line, so the picture had arrived and was not painted. Therefore willReadFrequently (no layer of its own on the graphics card), a look whether paint has really landed, and no filter or clip-path around it (plakat) */
const LEER = 'Das Bild wird noch aufgehängt.';
export function foto(datei, cls = 'still') {
  const f = el('div', cls), i = el('img'), wo = `bilder/${datei}.webp?v=${V}`; let n = 0; i.fetchPriority = 'high'; const sagt = setTimeout(() => { f.dataset.leer = LEER; }, 1500);
  i.onload = async () => {
    const c = el('canvas'), g = c.getContext('2d', { willReadFrequently: true }); c.width = i.naturalWidth; c.height = i.naturalHeight; await Promise.race([i.decode?.().catch(() => {}), new Promise(r => setTimeout(r, 1000))]);
    for (let k = 0; k < 8; k++) { g.drawImage(i, 0, 0); if (g.getImageData(c.width >> 1, c.height >> 1, 1, 1).data[3]) break; await new Promise(r => setTimeout(r, 60 << k)); }
    clearTimeout(sagt); delete f.dataset.leer; f.replaceChildren(c);
  };
  i.onerror = () => { f.dataset.leer = LEER; if (++n < 6) setTimeout(() => { i.src = `${wo}&${n + 1}`; }, 600 * 2 ** (n - 1)); }; i.src = wo; return f;
}
export const zettel = (t, cls = '') => { const z = el('div', 'zettel note ' + cls), p = el('div', 'p'); p.append(...[t].flat().map(x => text('span', '', x))); z.append(p); return z; };
const platz = (cls = '') => el('div', 'platz ' + cls);
/* the paper poster: a still, a small red line, a title, one or two lines, the large strip */
function plakat(bild, klein, titel, zeilen, knopf) {
  const z = el('div', 'zettel aushang'), p = el('div', 'p'), t = el('div', 'text'), gross = platz('gross' + (knopf.length > 8 ? ' lang' : '')); t.append(text('small', '', klein), text('h1', '', titel)); for (const x of zeilen) if (x) t.append(text('p', '', x)); t.append(gross); p.append(foto(bild), t); const blatt = el('i', 'blatt'); blatt.append(el('b')); z.append(blatt, p); /* the sheet with its cut edge and shadow lies behind, the photo is not inside it */ return { z, gross };
}
const zuletzt = (S, l) => { const t = l && S?.length ? stand(S, l).hier : ''; return t ? `Zuletzt: ${t}` : ''; };
const fertig = (f, p = profil()) => p[f.nr > 1 ? 'fertig' + f.nr : 'fertig'];
/* the open question from the end of the episode before */
const frage = f => FOLGEN.find(x => x.nr === f.nr - 1)?.frage ?? SPRUCH;

/* ---------- home ---------- */
let gehangen = false; // the letters swing in once per page load
/* returns { f, ab } to play an episode, or { w: 'Verhör' | 'Ausstellung' | 'Spielplan' | 'Namen wechseln' }, w: null if the player has been deleted in another tab */
export async function heim(szenen, akte) { // akte: { zeile, beiWechsel, uebernahmen }, the state of the save (dienstakte.js, tresor.js)
  const p = profil(), W = weiterBei(p), hier = W?.lauf, n = text('div', 'name-in', `${name()} in:`), titel = R.schriftzug(TITEL.toUpperCase(), { gag: true }), best = p.best ?? 0; titel.classList.toggle('haengt', gehangen); gehangen = true;
  const L = [], P = [], tueren = el('div', 'tueren'), wechseln = platz('blass wechseln'), sicher = el('div', 'sicher blass'), sagt = el('p'), tuer = (w, zeile, cls) => { const d = el('div', 'tuer'), q = platz(); d.append(q, text('p', cls, zeile)); tueren.append(d); L.push(w); P.push(q); }; let A;
  if (W) { A = plakat('folge-' + W.f.nr, `FOLGE ${W.f.nr}${hier || !p.fertig ? '' : ' · NEU'}`, W.f.titel, [hier ? zuletzt(szenen[W.f.nr], hier) : frage(W.f)], 'Weiter'); L.push('Weiter'); }
  else { A = plakat('verhoer', `FOLGE ${FOLGEN.at(-1).nr + 1} WIRD NOCH GEPROBT`, 'Bis dahin wirst du verhört.', [best ? `Rekord: ${best} ${best === 1 ? 'Ausrede' : 'Ausreden'}` : 'Noch kein Rekord.'], 'Verhör'); L.push('Verhör'); }
  P.push(A.gross);
  if (W && !p.fertig) { if (hier) tuer('Von vorn', 'Noch einmal ganz still stehen'); }
  else { tuer('Spielplan', 'Alle Folgen, alle Szenen'); if (W) tuer('Verhör', 'Lügen, bis es auffliegt.' + (best ? ` Rekord: ${best}` : '')); if (neue().length) tuer('Ausstellung', 'Neu: etwas unter einem Tuch', 'neu'); else tuer('Ausstellung', 'Alles über dich. Leider.'); }
  L.push('Namen wechseln'); P.push(wechseln); if (p.fertig || akte.zeile()[1]) { const q = platz(); sicher.append(q, sagt); L.push('Dienstakte'); P.push(q); } brett('heim', titel, n, wechseln, sicher, A.z, tueren, ...(p.fertig ? [nichts()] : [])); /* whoever has finished an episode finds the crooked sign at the edge again */
  const zeig = () => { const [t, tun] = akte.zeile(); sagt.textContent = t; sagt.className = tun ? 'neu' : ''; }, stand0 = akte.uebernahmen(); zeig();
  let raus; const halt = beiAenderung(() => { abgleich(); if (!hatName()) raus?.(null); }), halt2 = akte.beiWechsel(() => { zeig(); if (akte.uebernahmen() !== stand0 && !T.querySelector('.streifen:not(.wahl)')) raus?.('frisch'); }), w = await menue(L, undefined, { platz: k => P[k], anders: f => { raus = f; } }); halt(); halt2(); R.tafel(); return w === 'Weiter' ? { f: W.f, ab: hier ? { ...hier, weiter: true } : null } : w === 'Von vorn' ? { f: W.f, ab: null } : { w };
}

/* ---------- programme and page of an episode: { f, ab }, or null for the way back ---------- */
export async function spielplan(szenen) {
  let akt = 0;
  for (; ;) {
    const p = profil(), W = weiterBei(p), r = el('div', 'raster'), rolle = el('div', 'rolle'), kopf = el('div', 'umschalter'), P = [], unten = platz(), akte = [...new Set(FOLGEN.map(aktVon))], hier = akt ||= aktVon(W?.f ?? FOLGEN[0]), L = FOLGEN.filter(f => aktVon(f) === hier), andere = akte.filter(a => a !== hier); let da0;
    for (const f of L) {
      const da = W?.lauf && W.f === f, k = el('div', 'folge' + (da ? ' da' : '')), q = platz(), s = da ? 'HIER BIST DU' : fertig(f, p) ? 'GESEHEN' : ''; if (da) da0 = k; k.append(foto('folge-' + f.nr), text('span', 'nr', f.nr)); if (s) k.append(text('i', '', s)); k.append(text('h3', '', f.titel), q); r.append(k); P.push(q);
    }
    /* the switch between the acts: the one on show is a sheet of paper, the other one a strip. 1 and 2 are its keys */
    const reiter = akte.map(a => { if (a === hier) return text('div', 'reiter', aktName(a)); const q = platz('reiter'); P.push(q); return q; }); kopf.append(reiter[0], zettel('Was wird heute gegeben?'), ...reiter.slice(1)); rolle.append(r); brett('plan', kopf, rolle, unten);
    /* in a small window the posters scroll, the switch and the way back stay. A shadow says where there is more */
    const mehr = () => { rolle.classList.toggle('drueber', rolle.scrollTop > 4); rolle.classList.toggle('drunter', rolle.scrollTop + rolle.clientHeight < rolle.scrollHeight - 4); };
    rolle.addEventListener('scroll', mehr); addEventListener('resize', mehr); da0?.scrollIntoView({ block: 'center' }); mehr();
    const x = await menue([...L.map(f => f.wort), ...andere.map(aktName), 'Zurück'], undefined, { platz: k => P[k] ?? unten, gewaehlt: k => { if (k < L.length) P[k].parentNode.scrollIntoView({ block: 'center' }); } }); removeEventListener('resize', mehr); R.tafel(); if (x === 'Zurück') return null;
    const n = andere.find(a => aktName(a) === x); if (n) { akt = n; continue; }
    const y = await seite(szenen, L.find(f => f.wort === x)); if (y) return y;
  }
}
async function seite(szenen, f) {
  const p = profil(), hier = p.lauf[f.nr], gesehen = i => p.gesehen.includes(i), da = Object.keys(f.kurz).filter(gesehen), gross = hier ? 'Hier weiter' : 'Von vorn';
  const zu = hier || fertig(f, p) ? f.wege.filter(([i]) => f.kurz[i] && !gesehen(i)).length : 0; // optional scenes only: the others come by themselves
  const A = plakat('folge-' + f.nr, 'FOLGE ' + f.nr, f.titel, [hier ? zuletzt(szenen[f.nr], hier) : fertig(f, p) ? '' : frage(f), zu ? zu === 1 ? 'Eine Tür ist noch zu.' : `${zu} Türen sind noch zu.` : ''], gross), oben = el('div', 'reihe1'), unten = el('div', 'reihe1 blass');
  const L = [gross], P = [A.gross], dazu = (r, t) => { const q = platz(); r.append(q); L.push(t); P.push(q); }; for (const i of da) dazu(oben, f.kurz[i]); if (hier) dazu(unten, 'Von vorn'); dazu(unten, 'Zurück');
  brett('seite', A.z, oben, unten); const x = await menue(L, undefined, { platz: k => P[k] }); R.tafel(); if (x === 'Zurück') return null;
  return { f, ab: x === 'Hier weiter' ? { ...hier, weiter: true } : x === 'Von vorn' ? null : { szene: da.find(i => f.kurz[i] === x) } };
}

/* ---------- names ---------- */
/* returns 'neu' for a new player, who starts with episode 1, 'schon' for somebody who has played elsewhere, otherwise nothing */
export async function namensseite() {
  for (; ;) {
    abgleich(); if (!namen().length) return; let ende; const N = namen(), da = hatName(), r = el('div', 'reihe1' + (N.length > 12 ? ' klein' : '')), knopf = (t, x, cls) => { const b = el('button', 'zettel karteichen ' + cls), q = text('div', 'p', t); b.type = 'button'; b.append(q); b.onclick = () => { b.blur(); ende(x); }; return b; };
    N.slice(0, 24).forEach(n => r.append(knopf(n, { n }, ''))); const h = brett('namen', zettel('Wer steht heute auf der Bühne?'), r); const unten = el('div', 'unten'); h.append(unten); unten.append(knopf('Ich war schon hier', { schon: 1 }, 'zurueck')); if (da) unten.append(knopf('Zurück', { zurueck: 1 }, 'zurueck'));
    const halt = beiAenderung(() => { abgleich(); if (namen().join('\n') !== N.join('\n') || hatName() !== da) ende({ neu: 1 }); }); // somebody has come or gone in another tab
    const e = await eingabe(11, null, { fuss: 'Tipp deinen Namen und drück <b>Enter ⏎</b>. Neu hier? Auch gut.', anders: f => { ende = f; }, zurueck: da ? { zurueck: 1 } : undefined }); halt(); T.replaceChildren(); R.tafel(); if (e.neu) continue;
    if (e.zurueck) return; if (e.schon) return 'schon'; const n = (e.n ?? e).toUpperCase(), alt = N.find(x => x.toUpperCase() === n); if (alt) { if (alt !== name()) waehleProfil(alt); return; }
    ort('tafel'); R.tafel(R.unterzeile('Personalabteilung', `${n} steht auf keiner Liste.`, true)); const w = await menue(['Neu hier', 'Vertippt'], undefined, { zurueck: 'Vertippt' }); R.tafel(); if (w === 'Neu hier') { gastModus(); waehleProfil(n); return 'neu'; }
  }
}
