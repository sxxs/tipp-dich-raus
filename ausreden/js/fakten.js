// The sober side of the diary: how well every letter, word and pair of letters is hit, and what of that the interrogation should practise. No jokes in here.
import { profil } from './speicher.js';
import { daten, summe, tempo, zahl, gr, REIHEN, VERSATZ } from './rueckblick.js';
import { el } from './regie.js';
import { WOERTER } from './gericht.js';

const WENIG = 15; // a letter pressed less often than this gets no percentage
/* share hit at the first try. b counts a letter once it stands there, bf its first miss: so bf / b */
export const treffer = (b, bf) => b ? Math.max(0, 1 - bf / b) : null;
const prozent = x => Math.floor(x * 100); // rounded down: 100 only without a single miss
export function fakten(art, p = profil(), heute = new Date()) { // no DOM
  const T = p.tage ?? {}, d = art === 'Alles' ? { alle: Object.values(T), davor: [] } : daten(art, T, heute), s = summe(d.alle), a = summe(d.davor);
  const W = p.worte ?? {}, B = {}; for (const c of REIHEN.slice(1).join('') + 'ß') { const n = s.b[c] ?? 0, f = s.bf[c] ?? 0; B[c] = { n, f, q: n >= WENIG ? treffer(n, f) : null }; }
  return { s, a, B, tempo: tempo(s), tempoVor: a.z >= 150 ? tempo(a) : null, quote: treffer(s.z, s.f), quoteVor: a.z >= 150 ? treffer(a.z, a.f) : null,
    worte: Object.entries(s.w).sort((x, y) => y[1] - x[1]).slice(0, 8).map(([w, n]) => ({ w, n, zuletzt: W[w] ?? '' })), paare: Object.entries(s.v).filter(x => x[1] > 1).sort((x, y) => y[1] - x[1]).slice(0, 4).map(([x, n]) => ({ soll: x[0], ist: x[1], n })) };
}
/* What is hard at the moment, for the choice of sentences in the interrogation: words by their latest five tries (0 to 1), letters missed clearly more often than the others within the latest 14 days of play (0 to 1) */
export function schwach(p = profil()) {
  const T = p.tage ?? {}, s = summe(Object.keys(T).sort().slice(-14).map(k => T[k])), m = s.z ? s.f / s.z : 0, W = {}, B = {};
  for (const [w, r] of Object.entries(p.worte ?? {})) { const f = [...r].filter(x => x === '0').length; if (f) W[w] = f / r.length * (r.at(-1) === '0' ? 1 : .6); }
  for (const [w, n] of Object.entries(s.w)) if (n > 1 && !(w in (p.worte ?? {}))) W[w] = Math.min(1, n * .2); // saves from before 0.26 only know the typos
  for (const [c, f] of Object.entries(s.bf)) { const n = s.b[c] ?? 0; if (n >= WENIG && f > 1) { const x = (f / n - m) / (m + .02) / 2; if (x > 0) B[c] = Math.min(1, x); } }
  return { W, B };
}
/* how much a text practises of that: every hard word counts once, letters by how often they come */
export function trainiert(text, { W, B }) {
  const t = text.toLowerCase(), w = new Set(t.match(/[a-zäöüß]+/g) ?? []); return Math.min(2, [...w].reduce((x, q) => x + (W[q] ?? 0), 0)) + Math.min(1.2, [...t].reduce((x, c) => x + (B[c] ?? 0), 0) * .35);
}

/* ---------- the sheet ---------- */
const STUFEN = [[.98, 'q4', 'ab 98 %'], [.95, 'q3', 'ab 95 %'], [.9, 'q2', 'ab 90 %'], [0, 'q1', 'darunter']], stufe = q => q === null ? 'q0' : STUFEN.find(x => q >= x[0])[1];
const NAME = { Woche: 'Die letzten 7 Tage', Monat: 'Die letzten 4 Wochen', Alles: 'Alles seit dem ersten Tag' };
const t = (tag, cls, x) => { const e = el(tag, cls); e.textContent = x; return e; }, block = (titel, ...k) => { const b = el('section'); b.append(t('h2', '', titel), ...k); return b; };
export function blatt(art, D = fakten(art)) {
  const k = el('div', 'zettel fakten'), p = el('div', 'p'), kopf = el('header'); k.append(p); kopf.append(t('h1', '', 'Fakten'), t('p', '', NAME[art])); p.append(kopf);
  if (D.s.z < 100) { p.append(t('p', 'leer', art === 'Alles' ? 'Hier steht etwas, sobald du hundert Tasten getippt hast.' : 'In dieser Zeit hast du zu wenig getippt. Unter „Alles“ steht vielleicht mehr.')); return k; }
  const z = el('dl'), wert = (n, v, vor) => { const d = el('div'); d.append(t('dt', '', n), t('dd', '', v)); if (vor) d.append(t('small', '', 'davor ' + vor)); z.append(d); };
  wert('Auf Anhieb richtig', `${prozent(D.quote)} %`, D.quoteVor !== null && `${prozent(D.quoteVor)} %`); if (D.tempo) wert('Tasten pro Minute', zahl(D.tempo), D.tempoVor && zahl(D.tempoVor)); wert('Tasten gedrückt', zahl(D.s.z)); wert('Sätze getippt', zahl(D.s.s)); p.append(z);
  const tb = el('div', 'tb'); REIHEN.slice(1).forEach((r, i) => { const R = el('div'); R.style.setProperty('--x', VERSATZ[i + 1] - .5); for (const c of i === 0 ? r + 'ß' : r) { const x = D.B[c], q = el('div', 'tt ' + stufe(x.q)); q.append(t('b', '', gr(c)), t('span', '', x.q === null ? '' : prozent(x.q))); q.title = x.n ? `${gr(c)}: ${zahl(x.n)}-mal getippt, ${zahl(x.f)}-mal zuerst daneben` : `${gr(c)}: noch nie getippt`; if (c === 'ß') q.classList.add('sz'); /* sits above, between P and Ü */ R.append(q); } tb.append(R); });
  const leg = el('p', 'leg'); for (const [, c, n] of STUFEN) leg.append(el('i', c), t('span', '', n)); leg.append(el('i', 'q0'), t('span', '', 'noch zu selten')); const links = el('div'); links.append(block('Buchstaben: auf Anhieb getroffen, in Prozent', tb, leg)); if (D.paare.length) { const u = el('p', 'paare'); for (const x of D.paare) u.append(t('span', '', `${gr(x.ist)} statt ${gr(x.soll)}, ${x.n}-mal`)); links.append(block('Oft verwechselt', u)); }
  const L = el('ul'); for (const x of D.worte) { const li = el('li'), r = el('span', 'punkte'); [...x.zuletzt].forEach(c => r.append(el('i', c === '1' ? 'gut' : 'schlecht'))); if (x.zuletzt) { r.setAttribute('role', 'img'); r.setAttribute('aria-label', `zuletzt ${[...x.zuletzt].filter(c => c === '1').length} von ${x.zuletzt.length} richtig`); } li.append(t('b', '', x.w), t('span', '', `${x.n}-mal vertippt`), r); L.append(li); }
  const rechts = block('Schwierige Wörter', ...(D.worte.length ? [L, t('p', 'leg', 'Punkte: die letzten Versuche. Gefüllt heißt fehlerfrei.')] : [t('p', '', 'Keins. Du hast dich in keinem Wort vertippt.')])), m = el('div', 'zwei'), frei = WOERTER.filter(([w]) => profil().gericht?.[w]); if (frei.length) { const u = el('p', 'paare frei'); for (const [w] of frei) u.append(t('span', '', w)); links.append(block(`Vor Gericht freigesprochen: ${frei.length} von ${WOERTER.length}`, u)); } m.append(links, rechts); p.append(m); return k;
}
