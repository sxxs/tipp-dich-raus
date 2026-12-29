// Test menu (?test): jump to any episode, scene, beginning or end of an act. The play goes on from there as usual, nothing is saved.
import * as R from './regie.js';
import { ort } from './heim.js';
import { FOLGEN, aktVon, aktName } from './folgen.js';

let offen = FOLGEN[0], allein = false; const { el } = R, t = (tag, cls, x) => { const e = el(tag, cls); e.textContent = x; return e; };
/* returns { f, ab } | { fall } | { was: 'fakten' | 'klopfen' }, and allein: whether the machine types */
export const testmenue = szenen => new Promise(r => {
  ort('test'); const k = el('div', 'zettel test'), p = el('div', 'p'), raus = x => { R.tafel(); r({ ...x, allein }); }; k.append(p);
  const knopf = (x, f, cls = '') => { const b = t('button', cls, x); b.type = 'button'; b.onclick = () => { b.blur(); f(); }; return b; }, reihe = (titel, ...L) => { const d = el('div', 'gruppe'), m = el('div', 'knoepfe'); m.append(...L); d.append(t('h2', '', titel), m); return d; };
  const zu = (f, i) => raus({ f, ab: i ? { szene: szenen[f.nr].at(i).id, zeile: 0 } : null }), akte = [...new Set(FOLGEN.map(aktVon))], oben = el('div', 'oben'), unten = el('div', 'unten');
  oben.append(...akte.map(a => { const L = FOLGEN.filter(f => aktVon(f) === a); return reihe(aktName(a), knopf('Anfang', () => zu(L[0])), knopf(L.length < 10 ? 'Ende (bisher)' : 'Ende', () => zu(L.at(-1), -1))); }), reihe('Verhör', knopf('Fall 1', () => raus({ fall: 1 })), knopf('Fall 3 (Akte zu)', () => raus({ fall: 3 })), knopf('Wort vor Gericht', () => raus({ fall: 'wort' }))), reihe('Sonst', knopf('Erster Besuch', () => raus({ was: 'klopfen' })), knopf('Fakten (Beispiel)', () => raus({ was: 'fakten' }))));
  const liste = el('div', 'folgen'), sz = el('div', 'szenen'), zeig = () => {
    liste.replaceChildren(...FOLGEN.map(f => { const b = knopf('', () => { offen = f; zeig(); liste.children[FOLGEN.indexOf(f)].focus(); }); b.append(t('b', '', f.nr), t('span', '', f.titel)); b.setAttribute('aria-pressed', f === offen); return b; }));
    const S = szenen[offen.nr], m = el('div', 'liste'); m.append(...S.map((s, i) => { const b = knopf('', () => zu(offen, i)); b.append(t('b', '', i + 1), t('span', '', s.titel || s.id)); return b; })); const h = el('div', 'knoepfe'); h.append(knopf('Von vorn', () => zu(offen), 'haupt'), knopf('Letzte Szene', () => zu(offen, -1))); sz.replaceChildren(t('h2', '', `Folge ${offen.nr}: ${offen.titel}`), h, t('p', '', 'Oder ab einer Szene:'), m);
  }; zeig();
  const l = el('label'), c = el('input'); c.type = 'checkbox'; c.checked = allein; c.onchange = () => { allein = c.checked; }; l.append(c, ' Tippt von allein'); const kopf = el('header'); kopf.append(t('h1', '', 'Testmenü'), t('p', '', 'Hier wird nichts gespeichert. Zurück geht es über Pause.'), l); unten.append(liste, sz); p.append(kopf, oben, unten); R.tafel(k);
});
/* four weeks of a made-up player, to look at the facts with */
export function beispiel(heute = new Date()) {
  const tage = {}, w = 'enisratdhulcgmobwfkzvpüäößjyxq'; for (let i = 0; i < 28; i += 2) {
    const d = new Date(heute.getFullYear(), heute.getMonth(), heute.getDate() - i), b = {}, bf = {}; [...w].forEach((c, k) => { b[c] = Math.max(0, Math.round(75 / (1 + k * .32)) - (k > 25 ? 7 : 0)); const f = Math.round(b[c] * ({ z: .2, v: .14, p: .11, ü: .16, m: .08, b: .07 }[c] ?? .02)); if (f) bf[c] = f; }); const z = Math.round(Object.values(b).reduce((x, y) => x + y) * 1.2);
    tage[`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`] = { z, f: Object.values(bf).reduce((x, y) => x + y) + 3, n: z - 30, ms: (z - 30) * (300 + i * 3), s: 14, e: 0, g: 2, b, bf, v: { zt: 2, vb: 1, mn: 1, üp: 1 }, w: { vielleicht: 2, natürlich: 1, wirklich: 1, überhaupt: 1, zwischen: 1, eigentlich: 1 } };
  } return { tage, gericht: { vielleicht: 1, eigentlich: 1, trotzdem: 2 }, worte: { vielleicht: '00101', natürlich: '01111', wirklich: '0110', überhaupt: '001', zwischen: '01011', eigentlich: '11111' } };
}
