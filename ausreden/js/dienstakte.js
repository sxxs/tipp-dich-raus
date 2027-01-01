// The board on which a player looks after his save: the password sentence (tresor.js) and the file to take along. Every text says first what is safe and only then what is missing.
import * as R from './regie.js';
import { eingabe } from './tippen.js';
import { name, hatName, profil, profilVon, sichern, kannSpeichern } from './speicher.js';
import { brett, menue, ort } from './heim.js';
import { wuerfle, glatt, lies, kennt } from './losung.js';
import { alsStand, sauber, STAND } from './verschmelzen.js';
import { lage, faellig, geprueft, vergissDort, gibtEs, richteEin, schauNach, nimm, loesche, gleicheAb, beiWechsel, OHNE, Stoerung } from './tresor.js';

const T = document.querySelector('#tippen'), { el } = R, text = (tag, cls, t) => { const e = el(tag, cls); e.textContent = t; return e; };
const zeit = t => { const d = new Date(t), h = new Date(); return (d.toDateString() === h.toDateString() ? 'heute' : 'am ' + d.toLocaleDateString('de-DE', { day: 'numeric', month: 'long' })) + ' um ' + d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }); };
/* one sheet of paper: small red line, title, paragraphs. satz: the sentence, large */
function blatt(klein, titel, zeilen, satz) { const z = el('div', 'zettel karte'), p = el('div', 'p'); p.append(text('div', 'kopf', klein), text('h1', '', titel)); if (satz) p.append(text('div', 'losung', satz)); for (const x of zeilen) if (x) p.append(text('p', '', x)); z.append(p); return z; }
async function tafel(z, L, zurueck) { const P = L.map(() => el('div', 'platz')), u = el('div', 'unten'); u.append(...P); brett('dienstakte', z, u); const x = await menue(L, undefined, { platz: i => P[i], ...(zurueck && { zurueck }) }); R.tafel(); return x; }
const KOPF = 'MUSEUM FÜR FAST ALLES · DIENSTAKTE', warte = z => { brett('dienstakte', z); T.replaceChildren(); };

/* the short line for the home board: [text, whether something has to be done] */
export function zeile() {
  const l = lage(); return { gut: ['Im Museum gesichert'], offen: ['Wird gleich gesichert'], gestoert: ['Museum gerade nicht erreichbar. Hier ist alles da.'], ohne: ['Liegt nur in diesem Browser'], fehlt: ['Losungssatz fehlt. Hier ist alles da.', 1], geloescht: ['Im Museum gelöscht. Hier ist alles da.', 1], kaputt: ['Im Museum unlesbar. Hier ist alles da.', 1], neuer: ['Bitte die Seite neu laden', 1] }[l.art] ?? [''];
}
const LAGE = {
  ohne: () => ['Nur in diesem Browser', ['Dein Spielstand liegt bisher nur hier. Räumt jemand den Browser auf, ist er weg. Manche Browser tun das nach einer Weile sogar von selbst.']],
  gut: l => ['Alles gesichert', [`Dein Spielstand liegt hier und im Museum, zuletzt ${zeit(l.wann)}. Dort ist er verschlossen: Ohne deinen Losungssatz kann ihn niemand lesen, das Museum auch nicht.`]],
  offen: l => ['Wird gerade gesichert', ['Hier ist alles gespeichert.', l.wann && `Im Museum liegt der Stand, den du ${zeit(l.wann)} hattest. Der neue folgt gleich.`]],
  gestoert: l => ['Das Museum geht nicht ans Telefon', ['Hier ist alles gespeichert, du kannst normal weiterspielen. Das Spiel versucht es jede Minute noch einmal.', l.wann && `Im Museum liegt der Stand, den du ${zeit(l.wann)} hattest.`]],
  fehlt: l => ['Der Losungssatz fehlt', ['Hier ist alles da. Du hast aber einen Losungssatz, und dieser Browser kennt ihn nicht (mehr). Deshalb wird gerade nichts gesichert.', 'Tipp ihn ein, dann geht es weiter. Ist der Zettel weg, nimm einen neuen Satz: Was hier ist, bleibt.']],
  geloescht: () => ['Im Museum liegt nichts mehr', ['Hier ist alles da. Aber unter deinem Losungssatz wurde alles gelöscht. Vielleicht hast du auf einem anderen Gerät einen neuen Satz genommen?', 'Dann tipp den neuen ein. Sonst nimm hier einen neuen.']],
  kaputt: () => ['Diese Akte kann niemand lesen', ['Hier ist alles da. Was im Museum liegt, ist aber beschädigt, und das Spiel hat es nicht überschrieben.', 'Nimm einen neuen Satz, dann wird der Stand von hier gesichert.']],
  neuer: () => ['Du warst schon weiter', ['Im Museum liegt ein Stand aus einer neueren Fassung des Spiels. Damit nichts durcheinanderkommt, wird von hier aus nichts gesichert.', 'Lade die Seite neu. Hier ist alles gespeichert.']]
};

export async function dienstakte() {
  for (; ;) {
    if (!hatName()) return; const da = lage().art !== 'ohne' || await gibtEs(), l = lage(); if (!hatName()) return; const [titel, zeilen] = LAGE[l.art](l), weiss = ['fehlt', 'geloescht'].includes(l.art);
    const Z = [...zeilen]; if (l.art === 'ohne') Z.push(da ? 'Mit einem Losungssatz passt das Museum darauf auf. Ohne ihn kannst du den Spielstand als Datei mitnehmen.' : 'Du kannst den Spielstand als Datei mitnehmen und woanders wieder einlesen.'); if (!kannSpeichern()) Z.unshift('Dieser Browser merkt sich gerade nichts.');
    const L = [...(l.satz && !['geloescht', 'kaputt'].includes(l.art) ? ['Losungssatz'] : weiss ? ['Ich weiß ihn', 'Neuer Satz'] : l.art === 'kaputt' ? ['Neuer Satz'] : da ? ['Losungssatz'] : []), 'Mitnehmen', 'Einlesen', 'Zurück'];
    let raus; const halt = beiWechsel(() => { if (lage().art !== l.art) raus?.('neu'); }), P = L.map(() => el('div', 'platz')), u = el('div', 'unten'); u.append(...P); brett('dienstakte', blatt(KOPF, titel, Z), u); const x = await menue(L, undefined, { platz: i => P[i], anders: f => { raus = f; } }); halt(); R.tafel();
    if (x === 'Zurück') return; if (x === 'neu') continue;
    if (x === 'Losungssatz' && l.satz) await zeigen(); else if (x === 'Losungssatz' || x === 'Neuer Satz') await einrichten(); else if (x === 'Ich weiß ihn') await schonHier(name()); else if (x === 'Mitnehmen') await mitnehmen(); else if (x === 'Einlesen') await einlesen(name());
  }
}

/* ---------- the sentence ---------- */
async function einrichten() {
  let satz; for (; ;) {
    satz = wuerfle(); const x = await tafel(blatt('DEIN LOSUNGSSATZ', 'Den merkt man sich.', ['Dieser Satz schließt deine Akte auf, auf jedem Computer. Das Museum kennt ihn nicht und kann ihn dir nicht noch einmal sagen.', 'Verrat ihn nur jemandem, dem du auch dein Tagebuch leihen würdest.'], satz), ['Nehme ich', 'Anderer Satz', 'Zurück']); if (x === 'Zurück') return false; if (x === 'Nehme ich') break;
  }
  for (let falsch = ''; ;) {
    if (await tafel(blatt('DEIN LOSUNGSSATZ', falsch || 'Schreib ihn auf Papier.', ['Gleich verschwindet er, und du tippst ihn vom Zettel ab. Große und kleine Buchstaben, Punkte und kleine Tippfehler sind egal.'], satz), ['Aufgeschrieben', 'Zurück']) === 'Zurück') return false;
    const v = await frage('Und jetzt vom Zettel.', ['Tipp deinen Losungssatz.'], {}); if (v === null) continue; const g = lies(v).satz; if (g && glatt(g) === glatt(satz)) break; falsch = 'Das war er noch nicht ganz.';
  }
  for (; ;) {
    warte(blatt(KOPF, 'Wird verschlossen …', [])); try { if (!await richteEin(satz)) return false; break; } catch (e) { if (e.message === 'vergeben') { await tafel(blatt(KOPF, 'Dieser Satz klemmt', ['Ausgerechnet der lässt sich nicht verschließen. Nimm bitte einen anderen. Hier ist alles wie vorher.']), ['Weiter']); return einrichten(); } if (!(e instanceof Stoerung)) console.warn(e); if (await tafel(blatt(KOPF, 'Das Museum geht nicht ans Telefon', ['Ob der Satz schon gilt, weiß das Spiel deshalb nicht. Hier ist alles wie vorher, nichts ist verloren.']), ['Noch einmal', 'Später']) === 'Später') { vergissDort(satz); return false; } }
  }
  await tafel(blatt(KOPF, 'Verschlossen.', ['Ab jetzt sichert das Museum deinen Spielstand von selbst, solange dieser Browser den Satz kennt.', 'An einem anderen Computer drückst du auf „Ich war schon hier“ und tippst den Satz ein. Den Zettel hebst du gut auf.']), ['Zurück']); return true;
}
async function zeigen() {
  const l = lage(), x = await tafel(blatt('DEIN LOSUNGSSATZ', name(), [l.wann && `Zuletzt gesichert ${zeit(l.wann)}.`, 'Steht er auf einem Zettel? Wenn nicht: jetzt.', 'Wer ihn kennt, kommt an deinen Spielstand. Hat ihn jemand gesehen, der das nicht soll, nimm einen neuen.'], l.satz), ['Neuer Satz', 'Löschen', 'Zurück']);
  if (x === 'Neuer Satz') return einrichten(); if (x === 'Zurück') return;
  if (await tafel(blatt(KOPF, 'Im Museum löschen?', ['Dann liegt dein Spielstand nur noch in diesem Browser, und der Losungssatz gilt nicht mehr. Hier bleibt alles, wie es ist.']), ['Behalten', 'Löschen'], 'Behalten') === 'Behalten') return;
  try { await loesche(); } catch { await tafel(blatt(KOPF, 'Das hat nicht geklappt', ['Das Museum ist gerade nicht zu erreichen. Es ist noch nichts gelöscht.']), ['Zurück']); }
}
/* Once a week: does the player still have the sentence? One half is enough. Never in the way: Später and Esc lead on, and nothing is lost by a wrong answer */
let gefragt = false;
export async function kontrolle() {
  const h = !gefragt && faellig(); if (!h && h !== 0) return; gefragt = true; const { satz } = lage(), teil = h ? 'letzten' : 'ersten'; let titel = 'Kurze Kontrolle', zeilen = [`Wie lauten die ${teil} drei Wörter deines Losungssatzes?`, 'Der Zettel zählt auch.'];
  for (let mal = 1; ; mal++) {
    const v = await frage(titel, zeilen, { knopf: ['Weiß ich nicht', { weg: 1 }], zurueck: 'Später' }); if (v === null) return geprueft(false);
    if (!v.weg && kennt(satz, h, v)) { geprueft(true); await tafel(blatt(KOPF, 'Stimmt.', ['Die Verwaltung ist beeindruckt. Nächste Woche fragt sie wieder.']), ['Weiter']); return; }
    if (!v.weg && mal < 3) { titel = 'Das war er nicht ganz.'; continue; }
    const x = await tafel(blatt(KOPF, 'Kein Zettel? Kein Problem.', ['Noch kennt ihn dieser Browser. Aber wenn hier jemand aufräumt, kommst du ohne den Satz nicht mehr an deinen Spielstand.', 'Schreib ihn diesmal auf, oder nimm einen neuen, den du dir besser merken kannst.']), ['Zeig ihn mir', 'Neuer Satz', 'Später']);
    if (x === 'Zeig ihn mir') { await tafel(blatt('DEIN LOSUNGSSATZ', 'Schreib ihn auf Papier.', ['Morgen fragt die Verwaltung noch einmal.'], satz), ['Aufgeschrieben']); return geprueft(false); } if (x === 'Neuer Satz') { if (!await einrichten()) geprueft(false); return; } return geprueft(false);
  }
}
/* a line to type on; null for the way back. knopf: [word, what it returns] */
async function frage(titel, zeilen, { vorher, knopf, zurueck = 'Zurück' } = {}) {
  let ende; const u = el('div', 'unten'), b = (t, x) => { const k = text('button', 'karteichen', t); k.type = 'button'; k.onclick = () => { k.blur(); ende(x); }; u.append(k); }; if (knopf) b(...knopf); b(zurueck, null); brett('dienstakte', blatt(KOPF, titel, zeilen), u); u.classList.add('knoepfe2');
  const v = await eingabe(160, null, { cls: 'losungszeile', was: 'LOSUNG', vorher, einfuegen: true, zeichen: /[\p{L}0-9 .,!\-]/u, fuss: 'Fertig? Dann <b>Enter ⏎</b>', zurueck: null, anders: f => { ende = f; } }); T.replaceChildren(); R.tafel(); return v;
}
const WAS = ['wie viele es sind', 'was für welche es sind', 'wer es ist', 'was sie tun', 'wie sie es tun', 'was das letzte Wort ist'];
/* "I have been here before". n: the player whose sentence is missing. Returns whether somebody has been brought back */
export async function schonHier(n) {
  let vorher = '', titel = 'Willkommen zurück!', zeilen = ['Tipp deinen Losungssatz. Große und kleine Buchstaben, Punkte und kleine Tippfehler sind egal.']; if (!await gibtEs()) return einlesen(n, (OHNE ? 'Auf der Probebühne gibt es keine Losungssätze.' : 'Das Museum ist gerade nicht zu erreichen.') + ' Mit einer Datei geht es trotzdem.');
  for (; ;) {
    const v = await frage(titel, zeilen, { vorher, knopf: ['Ich habe eine Datei', { datei: 1 }] }); if (v === null) return false; if (v.datei) { if (await einlesen(n)) return true; continue; } vorher = v; warte(blatt(KOPF, 'Die Verwaltung sucht …', []));
    let f; try { f = await schauNach(v); } catch (e) { if (!(e instanceof Stoerung)) console.warn(e); titel = 'Das Museum geht nicht ans Telefon'; zeilen = [e.message === 'voll' ? 'Hier wurde zu oft hintereinander gesucht. Warte zehn Minuten, dann geht es wieder.' : 'Dein Satz ist richtig geschrieben. Es liegt an der Verbindung, nichts ist verloren. Versuch es gleich noch einmal.']; continue; }
    if (f.stand) { if (await platziere(f, n)) return true; titel = 'Willkommen zurück!'; continue; }
    if (f.satz) vorher = f.satz; titel = f.neuer ? 'Diese Akte ist neuer als das Spiel' : f.kaputt ? 'Diese Akte kann niemand lesen' : 'Unter diesem Satz liegt nichts';
    zeilen = f.neuer ? ['Lade die Seite neu und versuch es noch einmal. Es ist nichts verloren.'] : f.kaputt ? ['Der Satz stimmt, aber was im Museum liegt, ist beschädigt. Hat noch ein anderer Computer deinen Spielstand? Dann nimm ihn dort als Datei mit.'] : f.geloescht ? ['Hier lag einmal etwas, dann wurde es gelöscht. Vielleicht hast du inzwischen einen neuen Satz?']
      : f.nichts ? ['Alle Wörter gibt es. Vielleicht ist eins vertauscht, zum Beispiel Gänse statt Enten. Schau noch einmal auf den Zettel.', f.korrigiert.length && `Verbessert wurde: ${f.korrigiert.map(([a, b]) => `„${a}“ zu „${b}“`).join(', ')}. War das richtig?`] : ['Verloren ist nichts, hier stimmt nur ein Wort noch nicht.', f.stelle < 6 ? `Gesucht wird, ${WAS[f.stelle]}. „${f.wort || '…'}“ kennt das Museum dort nicht.` : `Nach dem letzten Wort steht noch „${f.wort}“.`]; if (!f.satz) titel = 'Fast.';
  }
}
/* finds the place for what has been brought: as the same player or beside him */
async function platziere(f, erwartet) {
  const n = f.stand.name; let als = n, zusammen = false; const hier = profilVon(n), selbst = hier && (hier.gesichert && hier.gesichert === f.stand.profil.gesichert || erwartet === n && !!f.satz);
  if (selbst) zusammen = true; else if (hier) { const x = await tafel(blatt(KOPF, `${n} gibt es hier schon`, ['Seid ihr dieselbe Person? Dann werden beide Spielstände zusammengelegt, und nichts geht verloren.']), ['Dieselbe', 'Jemand anders', 'Zurück']); if (x === 'Zurück') return false; if (x === 'Dieselbe') zusammen = true; else for (let i = 2; profilVon(als); i++) als = `${n.slice(0, 9)} ${i}`; }
  const ok = nimm(f, als, zusammen); if (!ok) { await tafel(blatt(KOPF, 'Das hat nicht geklappt', ['Dieser Browser lässt gerade nichts speichern. Im Museum und in der Datei ist alles noch da.']), ['Zurück']); return false; }
  await tafel(blatt(KOPF, `Da bist du ja, ${als}.`, [zusammen ? 'Beide Spielstände sind zusammengelegt.' : 'Dein Spielstand ist wieder da.', f.satz ? 'Dieser Browser kennt jetzt deinen Losungssatz und sichert von selbst. Sitzt hier sonst noch jemand, lösch deinen Namen nachher auf der Seite „Für Erwachsene“, und zwar nur hier. Im Museum bleibt dann alles.' : ''], ''), ['Weiter']); return true;
}

/* ---------- the file ---------- */
async function mitnehmen() {
  sichern(); const p = profilVon(name()); if (!p) return; const a = el('a'), u = URL.createObjectURL(new Blob([JSON.stringify(alsStand(name(), p))], { type: 'application/json' })), datei = `dienstakte-${glatt(name()) || 'spiel'}.json`; a.href = u; a.download = datei; a.click(); setTimeout(() => URL.revokeObjectURL(u), 60000);
  await tafel(blatt(KOPF, 'Eine Kopie zum Mitnehmen', [`Der Browser legt die Datei „${datei}“ bei den Downloads ab. Heb sie auf, zum Beispiel auf einem USB-Stick.`, 'Woanders holst du sie mit „Einlesen“ wieder herein. Die Datei ist nicht verschlossen: Wer sie hat, kann deinen Spielstand lesen. Dein Losungssatz steht nicht darin.']), ['Zurück']);
}
async function einlesen(n, vorweg) {
  for (let titel = 'Eine Dienstakte einlesen', zeilen = [vorweg, 'Such die Datei „dienstakte-….json“ aus. Was hier schon da ist, bleibt erhalten.']; ;) {
    let ende; const i = el('input'); i.type = 'file'; i.accept = '.json,application/json'; i.hidden = true; const u = el('div', 'unten knoepfe2'), k = text('button', 'karteichen haupt', 'Datei aussuchen'); k.type = 'button'; k.onclick = () => i.click(); u.append(i, k); const q = el('div', 'platz'); u.append(q); brett('dienstakte', blatt(KOPF, titel, zeilen), u); k.focus();
    i.onchange = () => { if (i.files[0]) ende(i.files[0]); }; const x = await menue(['Zurück'], undefined, { platz: () => q, anders: f => { ende = f; } }); R.tafel(); if (x === 'Zurück') return false;
    let roh = null; try { if (x.size < 5e6) roh = JSON.parse(await x.text()); } catch { } const s = sauber(roh); if (!s) { titel = 'Das ist keine Dienstakte'; zeilen = ['Mit dieser Datei kann die Verwaltung nichts anfangen. Hier ist nichts verändert. Hast du noch eine andere?']; continue; }
    if (s.format > STAND) { titel = 'Diese Akte ist neuer als das Spiel'; zeilen = ['Lade die Seite neu und versuch es noch einmal.']; continue; } if (await platziere({ stand: s }, n)) return true;
  }
}

/* after an episode: up to three times, then only the line on the home board says it */
export async function angebot() {
  if (!hatName() || lage().art !== 'ohne' || (profil().gefragt ?? 0) >= 3 || !await gibtEs()) return; profil().gefragt = (profil().gefragt ?? 0) + 1; sichern();
  if (await tafel(blatt(KOPF, 'Soll das Museum auf dich aufpassen?', ['Dein Spielstand liegt bisher nur in diesem Browser. Mit einem Losungssatz bleibt er dir auch, wenn hier jemand aufräumt, und du kannst an einem anderen Computer weiterspielen.', 'Das dauert eine Minute. Du brauchst einen Zettel.']), ['Losungssatz', 'Später']) === 'Losungssatz') await einrichten();
}
