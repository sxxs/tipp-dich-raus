// Episode 17 „Einmal nichts, bitte“: the stage commands of the script. A street in the morning, and the courtyard behind the inn with a woman who never says no. What is not in here is done by regie13.js to regie11.js, `kern` is the way in.
// The courtyard, its light and its switches are in hof17.js, measures, shots and places in mass17.js, Frau Rast and the one movement with the plugs in rast17.js, cover, block, napkin and dough in dinge17.js, the guests in leute17.js, the guest book in flaechen.js. Here is only when and who.
// The one rule, and nobody says it: the socket has one hole. One plug out, the cable of the radio onto the nail, the other one in, always with the same movement (`umstecken`).
// Each command gets its arguments, zack (final state at once) and the commands of folge.js.
import * as T3 from 'three';
import * as B from './buehne.js';
import * as R from './regie.js';
import * as Fl from './flaechen.js';
import { card, put, gruppe } from './papier.js';
import { fx, ac, bus, pst, funkrauschen, funktGerade } from './ton.js';
import { spiele } from './musik.js';
import { LAUNE } from './figuren.js';
import { greift } from './figuren11.js';
import { klangfarbe } from './stimme.js';
import { tippe, tastenSeite } from './tippen.js';
import { HUHN } from './texte.js';
import { laufend } from './folge.js';
import { SCHUSS11, kern as K, ablenkung11 } from './regie11.js';
import { traegt } from './regie12.js';
import { befehle13, einstellung13, zustand13 } from './regie13.js';
import { TRAGEN } from './dinge12.js';
import { POSE13, opa13 } from './figuren13.js';
import { stuhl } from './wiese11.js';
import { PLATZ16 } from './fest16.js';
import { HOF17, SCHUSS17, NAH17, FERN17, PLATZ17, ZEIT17 } from './mass17.js';
import { licht17, hof17 } from './hof17.js';
import { umstecken, zoegert, TRAURIG } from './rast17.js';
import { haube17, block17, serviette17, teig17, TON17, ZEILEN17, hand17, dampf17 } from './dinge17.js';
import { leute17 } from './leute17.js';
import { bilder17, litze17 } from './bilder17.js';

const RA = 'RAST', ALLE = ['HELD', 'OPA', 'LEHNE', 'KURZ', RA], f = n => B.fig[n], r = () => B.st.ort(), hier = () => B.ortIst() === 'strasse', szene = () => laufend()?.szene, ruhe = s => K.ruhe(s), TAKT = 1 / 12;
const H = () => hof17(r()), HB = () => haube17(r()), BL = () => block17(r()), SV = () => serviette17(r()), TE = () => teig17(r()), L = () => leute17(r()), BI = () => bilder17(r()), ALLES = () => { H(); HB(); BL(); SV(); TE(); L(); BI(); } /* they add themselves to `teile` of the courtyard: tick, shot and clearing away come from there */;
const da = n => f(n).g.visible, zu = (a, b) => Math.sign(f(b).Z.x - f(a).Z.x) || 1, LANG = new Set(['lang', 'nichts', 'mehl']), FERN = new Set(FERN17);

/* ---------- shots and places ---------- */
/* the lock at the box of the traffic light, and the plug before it. Only here */
const XS = 620, SCHLOSS = [XS, 2.05, 3.0, XS, 2.05, -.7];
const SCHUESSE = { ...SCHUSS17, schloss17: SCHLOSS, huhn17: [6, 2, 5, 6, 2, 0] }; for (const n in SCHUESSE) SCHUESSE[n].name = n; Object.assign(SCHUSS11, SCHUESSE);
const BANK = { HELD: () => ({ x: PLATZ16.trittbrett.x + 1, z: 1.2 }), OPA: () => ({ x: PLATZ16.trittbrett.x - 1, z: 1.2 }) };
/* beside the plate, not behind it */ const KLEIN = { HELD: [1.5, 1.2], OPA: [3.05, .9] };
/* a picture that is not in PLATZ17, or a name that is not there: where the script has put him */
function platz17(s, n) { const Q = K.Q, P = ['hof17', 'mitte17', 'frau17', 'kind17', 'kuehl17', 'kasse17', 'zweie17'].includes(s) && ['einer', 'drei', 'stapel'].includes(Q.tisch17) ? { ...KLEIN, ...Q.tisch17 === 'stapel' && { HELD: [1.15, 1.2] } /* not behind the tower */, ...PLATZ17[s], lang: null } : PLATZ17[s] ?? {}, lang = P.lang && LANG.has(Q.tisch17) ? P.lang : {}, o = s === 'tuer17' && n === 'HELD' && szene() === 'dasselbe' ? [-3.78, .1] /* somebody reads what stands beside him */ : n in lang ? lang[n] : P[n]; if (Q.weg17?.has(n)) return null; if (Q.extra17?.[s]?.[n]) return Q.extra17[s][n]; if (o === undefined) return Q.platz[n] ?? null; return o && (Q.platz[n] || n === 'HELD') ? { x: o[0], z: o[1], ...o[2] !== undefined && { y: o[2] } } : null; }
for (const s in SCHUSS17) K.NUR[s] = Object.fromEntries(ALLE.map(n => [n, () => platz17(s, n)])); K.NUR.tritt17 = { ...BANK, KURZ: () => null }; K.NUR.schloss17 = {}; K.NUR.huhn17 = {}; for (const n of [...NAH17, 'schloss17', 'huhn17']) K.NAH.add(n); K.RUHE[RA] ??= {};

/* ---------- cleared away whenever the place changes ---------- */
let genutzt = false, kurzFunk = false;
function raeume17() {
  if (!genutzt) return; genutzt = false; leiste(); const A = r(), o = f('OPA'), ra = f(RA); reisst(false); if (funktGerade()) funkrauschen(false); A?.hof17?.zurueck(); if (A?.teile17) for (const m of Object.values(A.teile17)) m.visible = false; if (A?.huhn11) { A.huhn11.leer(); A.huhn11.kissen.visible = true; A.huhn11.g.visible = true; }
  ra.zurueck?.(); ra.g.visible = false; ra.g.position.y = 0; ra.fest = null; f('HELD').fest = null; delete f('HELD').sagMund; ra.haltung11 = null; klangfarbe('DRÜBEN', null); klangfarbe(RA, null); R.quelle(RA); Fl.buch17(null);
  traegt('OPA', o.handL, 'handy', false); traegt('OPA', o.handL, 'muetze17', false); traegt('OPA', o.body, 'serviette17', false); traegt('HELD', f('HELD').body, 'jacke17', false); traegt('LEHNE', f('LEHNE').handL, 'stuhl', false); traegt('HELD', f('HELD').handR, 'block17', false); if (kurzFunk) { kurzFunk = false; A?.funk?.zu(null, true); haltung('KURZ', null, true); } opa13(o).muetzeTief?.(false, true); o.muetzeAb(false, true); for (const n of ['OPA', 'LEHNE', 'KURZ', 'HELD']) f(n).g.position.y = 0;
}
B.raeumer.add(raeume17);

/* ---------- small things of their own ---------- */
TRAGEN.serviette17 = () => { const m = card(1.5, 1.2, k => { k.cut([[-.34, 1.08], [.34, 1.08], [.52, .3], [.02, .06], [-.5, .32]], '#fffdf2', { edge: .035 }); k.line([[-.3, .98], [-.4, .36]], '#cfe0bf', .03); k.line([[.3, .98], [.4, .34]], '#cfe0bf', .03); k.kurve([[-.34, 1.02], [-.62, 1.12], [-.58, .9]], '#fffdf2', { edge: .025 }); k.kurve([[.34, 1.02], [.62, 1.12], [.58, .9]], '#fffdf2', { edge: .025 }); }, { px: 160, cast: false }); const g = new T3.Group(); g.add(m); m.position.set(0, 1.0, .5); return g; };
/* the block in the hand of the child at the end: three words and much room */
TRAGEN.block17 = () => { const m = card(1.7, 2.0, k => { k.cut([[-.78, .05], [.78, .06], [.77, 1.92], [-.78, 1.91]], '#fffbe6', { edge: .035 }); k.flat(-.76, 1.76, 1.52, .12, '#3c9c5a'); for (let i = 0; i < 9; i++) k.dot(-.64 + i * .16, 1.82, .03, '#1d4a2c'); for (let i = 0; i < 7; i++) k.line([[-.68, 1.42 - i * .215], [.68, 1.42 - i * .215]], i > 3 ? '#7fb08f' : '#b9d2bd', .014); ZEILEN17.forEach((z, i) => hand17(k, z.join(' '), -.64, 1.47 - i * .215, i === 3 ? .27 : .215, { stil: 4, col: i === 3 ? '#1c6b38' : '#3a342c' })); /* its thumb */ k.ell(-.74, .42, .2, .13, '#dc9c70', { edge: .03 }); }, { px: 300, cast: false }); const g = new T3.Group(); g.add(m); m.scale.setScalar(.88); m.position.set(0, -.35, .12); return g; };
/* a washed cap, white dots on it, as the thirteen on the line */
const MUETZE17 = (k, x, y, s, c) => { const q = P => P.map(([a, b]) => [x + a * s, y + b * s]); k.kurve(q([[-.5, .05], [.5, .05], [.62, .34], [.34, .66], [-.3, .66], [-.62, .34]]), c, { edge: .04 }); for (const [a, b, d] of [[-.26, .24, .07], [.1, .46, .08], [.3, .22, .06], [-.06, .18, .05], [-.24, .5, .05]]) k.dot(x + a * s, y + b * s, d * s, '#fffef6'); k.kurve(q([[-.66, .02], [.3, -.02], [.34, .12], [-.56, .18]]), c, { edge: .035 }); };
TRAGEN.muetze17 = () => { const g = new T3.Group(), m = card(1.3, 1.0, k => MUETZE17(k, 0, .12, .78, '#e9b44a'), { px: 200, cast: false }); g.add(m); m.position.set(.34, -.3, .3); return g; };
const leineBild = () => { const g = gruppe(H().g, 5.05, 4.72, .0); put(g, card(3.4, 1.1, k => { k.line([[-1.7, .95], [-.8, .82], [0, .78], [.8, .82], [1.7, .95]], '#8a6a3c', .05); for (const [x, c] of [[-.72, '#c98f5a'], [.42, '#b9c98a']]) { MUETZE17(k, x, .1, .8, c); for (const d of [-.16, .2]) k.line([[x + d, .9], [x + d, .6]], '#b98a4e', .07); } }, { px: 150, cast: false })); return g; };
/* the much too large jacket of Opa, as on the evening before */
TRAGEN.jacke17 = () => TRAGEN.jacke16();
const teil = (name, baut) => { const A = r(), t = A.teile17 ??= {}; return t[name] ??= baut(A); };
/* the watch of Kurz, still hanging at the lamp since five */
/* what rises behind her shoes: three puffs, one after the other */
const staubBild = () => { const g = gruppe(H().g, 0, 0, .7), P = [0, 1, 2].map(i => { const m = put(g, card(1.3, 1.1, k => dampf17(k, 0, .12, .62, i % 2), { px: 130, cast: false }), 0, 0, i * .02); m.visible = false; return m; }); g.userData.zeig = (n, x) => P.forEach((m, i) => { const t = n - 2 - i * 4; if (t === 0) m.position.x = x - .55; m.visible = t >= 0 && t < 9; const e = .5 + Math.min(t, 6) * .11; m.scale.set(e, e * (t > 6 ? .7 : 1), 1); m.position.y = .05 + Math.max(0, t) * .03; }); return g; };
const uhrBild = A => { const g = gruppe(A.g, PLATZ16.uhr.x, PLATZ16.uhr.y, PLATZ16.uhr.z); put(g, card(.7, 1.3, k => { k.rect(-.1, .02, .2, 1.2, '#7a5a3c', { edge: .025 }); k.ell(0, .62, .27, .27, '#dfe2cf', { edge: .035, n: 24 }); k.dot(0, .62, .2, '#fffdf2'); for (let i = 0; i < 12; i++) k.dot(Math.sin(i * .5236) * .165, .62 + Math.cos(i * .5236) * .165, .012, '#3a3340'); k.line([[0, .62], [-.095, .565]], '#2a2230', .035); k.line([[0, .62], [0, .78]], '#2a2230', .025); }, { px: 240, cast: false })); return g; };
const schlossBild = A => { const g = gruppe(A.g, XS, 0, -.3); put(g, card(2.6, 2.6, k => { k.cut([[-1.25, .05], [1.25, .06], [1.24, 2.5], [-1.24, 2.5]], '#c9ccb2', { edge: .04 }); k.rect(-.95, .3, 1.9, 1.95, '#b4b99c', { edge: .03 }); k.line([[-.62, 1.3], [.62, 1.3]], '#6d7462', .16); k.line([[-.62, 1.32], [.62, 1.32]], '#8b937c', .05); k.g.lineCap = 'butt'; k.g.strokeStyle = '#4c5148'; k.g.lineWidth = .17; k.g.beginPath(); k.g.arc(0, 1.22, .3, 0, Math.PI); k.g.stroke(); k.g.strokeStyle = '#8f978b'; k.g.lineWidth = .1; k.g.beginPath(); k.g.arc(0, 1.22, .3, 0, Math.PI); k.g.stroke(); k.cut([[-.5, .5], [.5, .5], [.52, 1.24], [-.52, 1.24]], '#d9a93c', { edge: .045 }); k.ell(0, .94, .1, .1, '#3a2c18', { edge: 0 }); k.cut([[-.05, .92], [.05, .92], [.08, .66], [-.08, .66]], '#3a2c18', { edge: 0 }); }, { px: 200, cast: false }), 0, .75, -.3);
  const h = g.userData.hand = gruppe(g, 1.2, 1.0, .2); put(h, card(2.4, 1.6, k => { k.kurve([[1.15, .1], [.5, .3], [.34, .62], [.5, .98], [1.15, 1.0]], '#8d999f', { edge: .04 }); k.kurve([[.62, .38], [.2, .42], [.02, .62], [.1, .9], [.4, .98], [.66, .86]], '#a86f4c', { edge: .035 }); for (const y of [.58, .7, .82]) k.line([[.06, y], [.3, y + .02]], '#8a5638', .022); k.cut([[-.5, .48], [.12, .46], [.12, .9], [-.5, .88]], '#5d6b3c', { edge: .035 }); for (const y of [.58, .76]) k.rect(-.82, y - .03, .34, .07, '#d8dcc8', { edge: .02 }); k.line([[.3, .46], [.2, .1], [.36, .02]], '#5d6b3c', .07); }, { px: 200, cast: false }), 0, 0, 0); return g; };
/* what the child pays: one small coin beside the three plates */
const muenze = () => { teil('muenze', () => { const g = gruppe(H().g, 1.55, HOF17.platte - .12, HOF17.tisch.z + .05); put(g, card(.6, .4, k => { k.ell(.02, .1, .15, .075, '#8a5f2a', { edge: 0, n: 18 }); k.ell(0, .13, .15, .08, '#e0a83c', { edge: .026, n: 20 }); k.ell(-.01, .135, .085, .042, '#f6d477', { edge: 0, n: 16 }); }, { px: 260, cast: false })); return g; }).visible = true; };
/* chair fifty-three: where it stands in the courtyard, or in his arms. The hen sits on it, wherever it is */
const STUHL53 = [6.95, 2.2];
const stuhlBild = () => { const g = gruppe(H().g), m = TRAGEN.stuhl(stuhl); m.rotation.z = 0; m.position.set(0, 0, 0); m.scale.set(1.15, 1.15, 1); g.add(m); put(g, card(.62, .42, k => { k.rect(-.27, .05, .54, .31, '#fffaf0', { edge: .026 }); k.text('53', 0, .115, .25, '#17161c'); }, { px: 160, cast: false }), .02, .5, .14); return g; };
const henne = () => r().huhn11;
function huhnPlatz() {
  const Q = K.Q, w = Q.huhn17, h = henne(); if (!Q.hof17 || !h) return; if (!w) { h.g.visible = false; const s = r().teile17?.stuhl; if (s) s.visible = false; return; } const g = teil('stuhl', stuhlBild), l = f('LEHNE');
  g.visible = w === 'traegt' ? da('LEHNE') : !['funk17', 'haube17', 'tuer17', 'zaun17', 'dose17', 'tor17'].includes(Q.schuss); if (w === 'traegt') g.position.set(l.P.x + .05, l.g.position.y + .95, l.g.position.z + .62); else g.position.set(STUHL53[0], 0, STUHL53[1]);
  g.add(h.g); h.g.visible = h.kissen.visible = true; h.g.position.set(.02, .84, .1); h.g.scale.setScalar(.72); h.g.rotation.z = 0;
}

/* ---------- postures ---------- */
const beide = (n, l, q, o) => ({ ...greift(n, 'L', ...l), ...greift(n, 'R', ...q), ...o });
function haltung(n, o, zack) { const Q = K.Q; if (n === 'HELD') { Q.gesteHeld = o; K.haltungen(zack); if (!o && !zack) K.stell(f(n), K.RUHE.HELD, zack); return; } K.halte(n, o, zack); if (!o) K.stell(f(n), { ...K.gerade, y: f(n).Z.y, ...K.RUHE[n] }, zack); }
/* no grin: the child has understood something. After a typed line its mouth keeps smiling until somebody says otherwise */ const ERNST = { browA: .36, browY: .08, lid: .12, tilt: .05 }; function ernst(zack) { const h = f('HELD'); h.sagMund('zu'); K.stell(h, { ...ERNST, browA: .48, lookY: h.Z.lookY }, zack); }
/* the last picture: it alone knows the rest. Open eyes, brows up in the middle, a small straight mouth */ const ALLEIN = { browA: .36, browY: .05, lid: .08, tilt: .03, lookX: 0, lookY: 0, nod: 0 };
/* sorry for her: with half a lid the closed mouth turns down too, see `gemuet` in figuren11.js */ const TRUEB = { browA: .44, browY: .02, lid: .24, tilt: .06 };
/* the plates on the pile must not jump */ const zuhalten = () => ({ ...beide('OPA', [-.25, 1.75], [.25, 1.75]), lookX: -1, lookY: .1 });
const schaut = (n, x, y, zack) => { if (da(n)) K.stell(f(n), { lookX: Math.max(-1, Math.min(1, (x - f(n).Z.x) * .8)), lookY: y }, zack); };
const alleSchauen = (x, y, zack, ohne = []) => { for (const n of ['HELD', 'OPA', 'LEHNE', 'KURZ']) if (!ohne.includes(n)) schaut(n, x, y, zack); };
/* the hand behind the ear */
const HORCHT = { HELD: () => ({ ...greift('HELD', 'R', .98, 1.95), tilt: -.08, lookX: 1, lookY: .2 }), OPA: () => ({ ...greift('OPA', 'R', .78, 2.75), tilt: -.08, lookX: 1, lookY: .1 }) };
const horcht = (n, zack) => haltung(n, HORCHT[n](), zack);

/* ---------- Frau Rast. She never stops moving, that is done by rast17.js itself ---------- */
const TUER = { x: HOF17.tuer.x, z: -.75 }, STECKT = HOF17.steckt, SERVIERT = { x: -1.15, z: .95 };
/* she is there. Whoever was in the kitchen comes back into the picture */
function rast(x, z, zack) { const Q = K.Q; Q.weg17.delete(RA); Q.geht17 = false; Q.platz[RA] = { x, z: z ?? Q.platz[RA]?.z ?? 1 }; if (zack) K.ordne(); }
async function rastGeht(x, z, o = {}) { const Q = K.Q, a = f(RA), vor = Q.platz[RA] ?? { x, z }; Q.geht17 = false; const war = Q.weg17.has(RA) || !da(RA); if (war) { rast(o.von ?? TUER.x, TUER.z, true); } Q.platz[RA] = { x, z: z ?? vor.z }; const z0 = a.g.position.z, z1 = Q.platz[RA].z; if (o.zack) { K.ordne(); return true; } const p = a.geh(x, { rennt: o.rennt }); if (Math.abs(z1 - z0) > .05) { const weit = Math.max(1, Math.round(Math.abs(x - a.P.x) * 8)); (async () => { for (let i = 1; i <= Math.min(14, weit); i++) { if (K.Q !== Q) return; a.g.position.z = z0 + (z1 - z0) * i / Math.min(14, weit); if (!await ruhe(TAKT)) return; } })(); } await Promise.race([p, ruhe(o.hoechstens ?? 3)]); return K.Q === Q; }
/* into the door and away */
function rastWeg(zack) { const Q = K.Q; Q.weg17.add(RA); if (zack || !da(RA)) { K.ordne(); return; } const a = f(RA); Q.weg17.delete(RA); const p = rastGeht(TUER.x, TUER.z); Q.geht17 = true; return p.then(ok => { if (!ok || Q.zurueck17) return; Q.weg17.add(RA); K.ordne(); }); }

/* ---------- the one hole ---------- */
const GERAET = { waermer: () => TON17.summ(), schrank: () => TON17.brumm?.(), kasse: () => {}, ruehr: () => TON17.ruehr?.() };
function lampe(w, zack) { const Q = K.Q; Q.lampe17 = w; if (w === 'aus') Q.gross17 = false; H().lampe(w, zack); }
const punktlicht = () => { const Q = K.Q; r().nacht13?.blinkt(false); r().funk.lampe(!Q.hof17 && !!Q.lampe17 && Q.lampe17 !== 'aus'); };
/* afterwards she is beside the socket, or where this picture wants her */
function steht(zack) { const Q = K.Q; Q.extra17 = null; if (Q.schuss === 'dose17' || !da(RA)) return; Q.platz[RA] = { x: STECKT.x, z: Q.platz[RA]?.z ?? STECKT.z }; if (zack) return K.ordne(); const p = platz17(Q.schuss, RA); if (p) f(RA).geh(p.x, {}); }
async function steckt(was, zack, o = {}) {
  const Q = K.Q, vor = Q.dose17; Q.dose17 = was; Q.gezogen17 = false; if (was !== 'schrank') bebt(false); if (zack) { if (was !== 'funk') lampe('aus', true); H().kabel('gespannt', true); H().stecker(was, true); H().schlaufe(was === 'funk' ? 'dose' : 'nagel', true); umstecken(r(), was, { zack: true }); f(RA).rueck(false, true); if (!o.bleibt) steht(true); return true; }
  if (vor === was && !o.neu) { H().stecker(was, true); return true; } K.still(); const p = umstecken(r(), was, o); if (was !== 'funk') K.spaeter(o.langsam ? .7 : .35, () => { if (Q.dose17 === was) { lampe('aus', false); } }); const ok = await Promise.race([Promise.resolve(p).then(() => true), ruhe(o.langsam ? 10 : 8) /* only in case she is held up */.then(() => K.Q === Q)]); if (K.Q !== Q || !ok) return false; f(RA).rueck(false, false); GERAET[was]?.(); steht(false); return true;
}
/* the old refrigerator: the whole courtyard shakes as long as nobody says anything serious */
function bebt(an) { const Q = K.Q; Q.bebt17 = !!an; H().huepft?.(!!an); }

/* ---------- the plug in the middle of the sentence ---------- */
const SATZ = 'Bis morgen früh um fünf wird es grün, oder nie mehr!', BIS = /^Bis morgen früh um fünf wird es/, GRUEN = SATZ.indexOf('grün') + 4, ENDEN = [...SATZ.slice(0, GRUEN).matchAll(/\S+/g)].map(m => m.index + m[0].length);
/* not a fade: it is torn off on this frame. Afterwards the music bus is given back */
let gerissen = false; function reisst(an) { if (an) { spiele(null, true); if (ac) { const g = bus.musik.gain; g.cancelScheduledValues(ac.currentTime); g.setValueAtTime(0, ac.currentTime); gerissen = true; } } else if (gerissen) { gerissen = false; pst(false); } }
/* the child holds the radio, and it is dark */
const stumm = zack => haltung('HELD', { ...K.Q.gesteHeld, ...LAUNE.traurig, lookX: -.5, lookY: -.3 }, zack);
/* whoever looks at nothing but the line sees it there too: as long as the plug is in, the strip glows like the lamp, and on the last letter of „grün“ it goes grey */
const leiste = (c = null) => { const l = document.body.classList; l.remove('strom17', 'tot17'); if (c) l.add(c); };
function zieht(zack) {
  const Q = K.Q; if (Q.gezogen17) return; Q.miene17 = 'still'; Q.gezogen17 = true; leiste('tot17'); Q.dose17 = 'frei'; if (!zack) { reisst(true); funkrauschen(false); for (const b of document.querySelectorAll('#blasen .blase')) b.remove(); /* torn off, not faded */ } H().kabel('schlaff', zack); H().stecker('frei', zack); lampe('aus', true); if (zack) { f(RA).stift('Dutt', true); return; } TON17.plopp?.();
  /* within a third of a second: the pencil into the bun, her back to the child. Then loop and kettle, while the rest is typed into the silence */
  Q.kessel17 = (async () => { if (!await ruhe(.12)) return; f(RA).stift('Dutt', false); if (!await ruhe(.18)) return; f(RA).rueck(true, false); Q.platz[RA] = { x: STECKT.x, z: STECKT.z }; Q.dose17 = 'kessel'; await umstecken(r(), 'kessel', {}); if (K.Q === Q) { H().schlaufe('nagel', true); H().stecker('kessel', true); } })(); K.spaeter(.5, () => reisst(false));
}

/* ---------- commands by figure ---------- */
const RAST = {
  /* only she moves in the whole courtyard: the web is wiped away, she turns round and is glad */
  async wischt(z) { if (z) { rast(-1.3, .95, true); BI().wischt(true); B.schuss(einstellung17('mitte17', true), true); return H().netz(false, true); } K.still(); const a = f(RA); if (!await ruhe(.3)) return; /* from close by, or nobody sees for how long this table has been laid */ B.schuss(einstellung17('netz17', true), true); if (!await ruhe(.8)) return; await BI().wischt(false); if (!hier()) return; H().netz(false, true); if (!await ruhe(.15)) return; a.tu('steht', false); B.schuss(einstellung17('mitte17', true), true); rast(-1.3, .95, true); a.setz({ ...LAUNE.froh, lookX: 1, lookY: -.1 }); await ruhe(.3); },
  async schreibt(z) { const a = f(RA); a.traegt(null, z); a.stift(K.Q.gezogen17 ? 'Dutt' : 'Hand', z); a.tu('schreibt', z); if (z) return; K.still(); K.stell(a, { lookX: 0, lookY: -.6 }, false); fx.kritzel?.(); if (!await ruhe(.3)) return; fx.kritzel?.(); await ruhe(.25); a.setz({ lookX: 1, lookY: 0 }); },
  /* put down with a small ring, a rest, and then a cloud: nothing, warm */
  async haube(z) { const a = f(RA); K.Q.haube17 = true; a.stift('Tasche', true); HB().stell?.(HOF17.gedeck, true); a.tu('hebt', z); if (z) return HB().heb?.(true, true); K.still(); const h = f('HELD'); /* it stands there and shines. Both of them look at it */ HB().stell?.(HOF17.gedeck, false); a.setz({ ...LAUNE.froh, lookX: 1, lookY: -.5 }); h.setz({ ...LAUNE.neutral, lookX: -1, lookY: -.5, lean: -.05 }); if (!await ruhe(1.0)) return; HB().heb?.(true, false); if (!await ruhe(.5)) return; /* the eyes go up with the cloud */ h.setz({ ...LAUNE.stutzt, lookX: -.6, lookY: 1, lean: 0 }); a.setz({ lookX: .6, lookY: 1 }); if (!await ruhe(.9)) return; /* and down again, to what is left */ h.setz({ lookX: -1, lookY: -.9 }); a.setz({ ...LAUNE.froh, lookX: 1, lookY: 0 }); await ruhe(.3); },
  /* the only time in this episode that she runs. The same ring, the same hand, and nothing rises */
  async rennt(z) { const a = f(RA); HB().weg?.(true); rast(SERVIERT.x, SERVIERT.z, z); if (z) { K.Q.haube17 = true; B.schuss(einstellung17('haube17', true), true); HB().stell?.(HOF17.gedeck, true); HB().heb?.(false, true); a.traegt(null, true); return a.tu('hebt', true); } K.still(); const Q = K.Q; a.traegt('haube', true); Q.extra17 = null; /* she has never done this before. The picture runs with her, from the door to the table, and the dust stays behind */
    const fahrt = x => Object.assign([x + .75, 2.5, 7.9, x + .75, 2.2, .2], { name: 'lauf17' }), x0 = TUER.x - .2; rast(x0, .55, true); B.schuss(einstellung17('lauf17', true), true); a.geh(x0, { zack: true }); K.hin(RA, { x: x0, z: .55 }); B.schuss(fahrt(x0), true); a.setz({ ...LAUNE.schreck, lookX: 1, lookY: 0 }); a.geh(SERVIERT.x + .35, { rennt: true, v: 2.5 }); const S3 = teil('staub17', staubBild); S3.visible = true; for (let i = 0; i < 17; i++) { S3.userData.zeig(i, a.P.x); B.schuss(fahrt(a.P.x), true); if (!await ruhe(TAKT)) { S3.visible = false; return; } } S3.visible = false; if (!hier()) return; /* the same picture as the first time, the same hand. Only the cloud is missing */ const h = f('HELD'); a.traegt(null, true); B.schuss(einstellung17('haube17', true), true); a.geh(SERVIERT.x, { zack: true }); /* whoever still runs would run on in the next picture */ rast(SERVIERT.x, SERVIERT.z, true); K.Q.haube17 = true; HB().stell?.(HOF17.gedeck, false); a.tu('hebt', true); h.sagMund('zu'); h.setz({ ...ERNST, lookX: -1, lookY: -.5 }); a.setz({ ...LAUNE.froh, lookX: 1, lookY: -.5 }); if (!await ruhe(.45)) return; HB().heb?.(false, false); if (!await ruhe(.35)) return; h.setz({ lookX: -.6, lookY: 1 }); a.setz({ lookX: .6, lookY: 1 }); if (!await ruhe(.75)) return; /* nothing rises. Then a finger on the plate */ h.setz({ ...ERNST, lookX: -1, lookY: -.8 }); h.sagMund('klein'); K.stell(a, { ...TRAURIG, lookX: 1, lookY: -.9 }, false); for (const q of [.5, .2, 0, .03, 0]) { a.streicht([HOF17.gedeck - .42 - q * .6, HOF17.platte + .1 + q, 2.05]); if (!await ruhe(TAKT)) return; } fx.tapp?.(-.2); await ruhe(.35); },
  kueche(z) { f(RA).traegt(null, z); return z ? rastWeg(true) : void rastWeg(false); },
  /* she is there before them: in the open gate, the ladle outwards. Opa beside her, his hand behind his ear, the child in front */
  async winkt(z) { const Q = K.Q, a = f(RA); a.rueck(false, true); a.stift('Dutt', true); a.traegt('kelle', true); rast(4.75, -.7, true); Q.extra17 = { tor17: { RAST: { x: 4.75, z: -.7 }, OPA: { x: 2.75, z: -.3 }, HELD: { x: 1.05, z: 1.3 } } }; Q.tor17 = true; H().tor(true, true); K.ordne(); a.tu('winkt', true); K.stell(a, { ...LAUNE.froh, lookX: 1, lookY: .1 }, z); if (!z) { K.still(); fx.klack?.(.3); } },
  /* the plug is before the socket, and there it stays */
  async nimmt(z) { const Q = K.Q; Q.nimmt17 = true; Q.dose17 = 'frei'; Q.extra17 = { tafel17: { RAST: { x: STECKT.x, z: .85 } } }; if (z) { K.ordne(); H().stecker('frei', true); H().schlaufe('dose', true); umstecken(r(), 'funk', { bis: 'nagel', zack: true }); K.stell(f('HELD'), LAUNE.froh, true); return; } K.still(); f('HELD').setz(LAUNE.froh); umstecken(r(), 'funk', { bis: 'nagel', schnell: true }).then(() => { if (K.Q === Q && Q.nimmt17) f(RA).geh(STECKT.x, {}); }); await ruhe(.45); /* she speaks while she pulls */ },
  async block(z) { const Q = K.Q; Q.block17 = 'fern'; BL().fern?.(true); BL().wort?.(8, true); f(RA).tu('liest', true); if (!z) { K.still(); fx.papier?.(.5); await ruhe(.5); } },
  /* the tub under her arm, she stands in the door and reads. Not a blink, for the only time */
  async wanne(z) { const Q = K.Q, a = f(RA); Q.zurueck17 = true; rast(TUER.x + .35, -.2, true); a.rueck(false, true); a.traegt('wanne', true); a.tu('liest', true); a.starr(true); Q.starr17 = true; L().stell('sitzen', true); if (z) return; K.still(); /* along the line, once. Then she has understood */ K.stell(a, { ...LAUNE.neutral, lid: .1, lookX: -1, lookY: -.9 }, true); if (!await ruhe(.25)) return; for (let i = 1; i <= 7; i++) { a.setz({ lookX: -1 + i * .26, lookY: -.9 }); if (!await ruhe(TAKT)) return; } a.setz({ lid: -.05, browA: .3, browY: .28, lookX: 0, lookY: -.55, nod: .02 }); await ruhe(1.0); },
  /* lamp, child, plug into the pocket, and then a wooden spoon and a short arm */
  async hand(z) {
    const Q = K.Q, a = f(RA), bei = { x: HOF17.wanne[0] - .05, z: .85 }, riese = zz => { a.rueck(false, true); TE().steht(true); TE().vonHand(true); a.traegt('loeffel', true); a.tu('ruehrt', zz); }; Q.ruehrt17 = true; if (z) { a.starr(false); haltung('OPA', null, true); rast(bei.x, bei.z, true); B.schuss(einstellung17('ruehr17', true), true); return riese(true); }
    K.still(); haltung('OPA', null, true); /* the plug in her hand, the large lamp, the child. And the plug goes into the pocket */ TE().steht(false); a.rueck(false, true); a.starr(false); rast(-1.85, .95, true); B.schuss(einstellung17('frau17', true), true); a.tu('steht', true); a.traegt('stecker:ruehr', true); K.stell(a, { ...LAUNE.neutral, lookX: 1, lookY: -.5 }, true); if (!await ruhe(.45)) return; a.setz({ lookX: .9, lookY: .5, browY: .06 }); if (!await ruhe(.45)) return; a.traegt(null, false); a.impuls({ sq: -.05 }); a.setz(LAUNE.froh); fx.stoff?.(-.2); if (!await ruhe(.3)) return;
    /* a short arm, a tub that is not, and three attempts */ B.schuss(einstellung17('ruehr17', true), true); rast(bei.x, bei.z, true); klangfarbe(RA, { v: 1.5 }); /* this recording is a quiet one */ riese(true); a.setz({ ...LAUNE.neutral, lookX: 1, lookY: -.8 }); a.impuls({ lean: .1, sq: -.06 }); TE().stockt(); await ruhe(.3); /* she goes on pulling while she speaks */
  }
};

/* Opa with the telephone: one finger in the other ear, he hears nothing else */
const TELEFON = () => ({ ...POSE13.OPA.telefon, ...greift('OPA', 'R', .52, 2.72), lookX: .5, lookY: -.1 });
const OPA = {
  /* a line over the head of the child, and a word beside it */
  misst(z) { const Q = K.Q, o = f('OPA'), h = f('HELD'); Q.strich17 = 2; if (z) return H().strich(2, true); K.still(); /* he draws while he speaks */ Q.misst17 = true; (async () => { h.setz({ ...LAUNE.neutral, lookX: 0, lookY: .7, y: 0 }); K.halte('OPA', { ...K.reicht('OPA', 'armL', HOF17.strich.x + .2, HOF17.strich.y, HOF17.strich.z), lookX: -1, lookY: .2 }, false); if (!await ruhe(.45) || !Q.misst17) return; H().strich(1, false); fx.kratz?.(-.3); h.impuls({ sq: .05 }); if (!await ruhe(.45) || !Q.misst17) return; H().strich(2, false); for (let i = 0; i < 3; i++) { fx.kritzel?.(); o.impuls({ armL: .1 }); if (!await ruhe(.16) || !Q.misst17) return; } if (!Q.misst17) return; Q.misst17 = false; haltung('OPA', null, false); h.setz({ lookX: 1, lookY: .5 }); })(); return ruhe(.35); },
  muetzen(z) { K.Q.leine17 = 13; H().leine(13, z); }, async abnehmen(z) { K.Q.leine17 = 12; const o = f('OPA'), h = { ...greift('OPA', 'R', .5, 1.6), ...greift('OPA', 'L', -.4, 1.6), lookX: -1, lookY: -.3 }; if (z) { haltung('OPA', h, true); traegt('OPA', o.handL, 'muetze17', true); return H().leine(12, true); } K.halte('OPA', { ...K.reicht('OPA', 'armR', 5.4, 4.7, .1), lookX: 1, lookY: .7 }, false); if (!await ruhe(.5)) return; H().leine(12, false); fx.stoff?.(.4); traegt('OPA', o.handL, 'muetze17', true); haltung('OPA', h, false); },
  telefon17(z) { K.Q.telefon17 = true; traegt('OPA', f('OPA').handL, 'handy'); K.halte('OPA', TELEFON(), z); },
  tor(z) { const Q = K.Q; Q.tor17 = true; H().tor(true, z); haltung('OPA', HORCHT.OPA(), z); },
  serviette(z) { traegt('OPA', f('OPA').body, 'serviette17'); K.Q.serviette17 = true; if (!z) { fx.stoff?.(); f('OPA').impuls({ sq: .05 }); } }
};
function auflegen(zack) { const Q = K.Q; if (!Q.telefon17) return; Q.telefon17 = false; traegt('OPA', f('OPA').handL, 'handy', false); haltung('OPA', null, zack); }

const LEUTE = {
  /* one after the other. Before each of them Opa takes off his cap, and each time the child listens another one greets. It goes on while they speak; `lehne huhn53` waits for the end */
  async herein(z) {
    const Q = K.Q, o = f('OPA'), h = f('HELD'); Q.leute17 = 'herein'; Q.herein17 = null; haltung('OPA', null, z); /* listening is over, now he greets */ if (z) { L().herein(true); return; } K.still();
    let n = 0; Q.herein17 = Promise.resolve(L().herein(false, () => { if (K.Q !== Q || Q.leute17 !== 'herein' || Q.huhn17) return; n++; if (da('OPA')) { K.halte('OPA', null, false); o.muetzeAb(true, false); o.setz({ ...LAUNE.froh, nod: -.12, lookX: -.6, lookY: -.2 }); K.spaeter(.38, () => { o.muetzeAb(false, false); o.setz({ nod: 0 }); }); } if (n % 3 === 1 && da('HELD')) { horcht('HELD', false); K.spaeter(.5, () => { haltung('HELD', null, Q.schuss !== 'tor17'); if (Q.schuss === 'tor17') h.setz({ lookX: 1, lookY: .4 }); }); } })); await ruhe(.45);
  },
  sitzen17(z) { const Q = K.Q; Q.leute17 = 'sitzen'; H().tor(false, true); Q.tor17 = false; f('OPA').muetzeAb(false, true); haltung('OPA', null, true); return L().stell('sitzen', z); },
  async schauen17(z) { const Q = K.Q; Q.leute17 = 'schauen'; L().kaut?.(false); L().stell('schauen', z); for (const n of ['OPA', 'KURZ', 'LEHNE']) K.stell(f(n), { ...LAUNE.stutzt, lookX: 0, lookY: -1, nod: -.1 }, z); },
  anstehen(z) { K.Q.leute17 = 'anstehen'; L().stell('anstehen', z); }, jubeln17(z) { K.Q.leute17 = 'jubeln'; L().stell('jubeln', z); }
};

const LEHNE = {
  /* the last one: a chair, and on it a hen that has other things to do */
  async huhn53(z) {
    const Q = K.Q, l = f('LEHNE'), steht = () => { Q.huhn17 = 'steht'; haltung('LEHNE', null, true); huhnPlatz(); }; if (szene() !== 'dasselbe') return steht(); if (z) { Q.huhn17 = 'traegt'; Q.weg17.delete('LEHNE'); H().tor(false, true); Q.tor17 = false; haltung('OPA', null, true); K.ordne(); K.halte('LEHNE', beide('LEHNE', [-.5, 1.5], [.5, 1.5]), true); return huhnPlatz(); }
    K.still(); await Promise.race([Q.herein17 ?? ruhe(0), ruhe(6)]); if (K.Q !== Q) return; Q.huhn17 = 'traegt'; Q.weg17.delete('LEHNE'); Q.extra17 = { tor17: { LEHNE: { x: 3.7, z: -1.0, y: -.5 } } /* his head belongs into the picture, his shoes are behind the table */ }; K.halte('LEHNE', beide('LEHNE', [-.5, 1.5], [.5, 1.5]), true); K.ordne(); K.hin('LEHNE', { x: 3.7, z: -1.0, y: -.5 }); huhnPlatz(); fx.gack?.(); f('OPA').muetzeAb(true, false); for (const n of ['OPA', 'HELD']) f(n).setz({ ...LAUNE.stutzt, lookX: n === 'OPA' ? -1 : 1, lookY: .6 }); for (let i = 1; i <= 8; i++) { l.sofort({ x: 3.7 - i * .05, y: -.5 + Math.abs(Math.sin(i * 1.5)) * .06 }); l.g.position.z = -1.0 + i * .2; if (!await ruhe(TAKT)) return; } f('OPA').muetzeAb(false, false); H().tor(false, false); Q.tor17 = false; haltung('OPA', null, false); fx.klack?.(.3); await ruhe(.6);
  },
  /* the door is too low for him, as every door. And then, a good deal further down, a line */
  async strich(z) { const Q = K.Q, l = f('LEHNE'); Q.huhn17 = 'steht'; f('OPA').muetzeAb(false, true); haltung('OPA', null, true) /* his cap may still be on its way: the arm comes down with the cut */; haltung('LEHNE', null, true); huhnPlatz(); if (z) return; K.still(); l.setz({ lookX: 1, lookY: 0 }); if (!await ruhe(.3)) return; fx.tock?.(-.2); B.beben(.6); l.setz({ ...LAUNE.schreck, lid: 2, tilt: .12 }); l.impuls({ sq: -.1, nod: .12 }); K.halte('LEHNE', greift('LEHNE', 'R', .2, 4.3), false); if (!await ruhe(.55)) return; l.setz({ ...LAUNE.stutzt, lid: .1, tilt: 0 }); if (!await ruhe(.3)) return; haltung('LEHNE', null, false); l.setz({ lookX: 1, lookY: -1, nod: -.14, lean: -.05 }); await ruhe(.45); }
};

const KURZ = {
  async kasten(z) { const Q = K.Q; K.legFunkHin(true); if (z) { B.schuss(einstellung17('schloss17', true), true); r().teile17.schloss.userData.hand.position.x = 1.58; return; } K.still(); const k = f('KURZ'), g = teil('schloss', schlossBild), h = g.userData.hand; kurzFunk = true; r().funk.zu(k.handR, true); K.halte('KURZ', greift('KURZ', 'R', .78, 2.0), true); k.setz({ lookX: 1, lookY: .1, tilt: -.1 }); k.impuls({ tilt: .2, armR: .2 }); fx.rassel?.(.45); if (!await ruhe(.3)) return; B.schuss(einstellung17('schloss17', true), true); h.position.x = 2.5; for (let i = 1; i <= 4; i++) { h.position.x = 2.5 - i * .28; if (!await ruhe(TAKT)) return; } /* against the edge of the brass, never into the keyhole */ fx.klonk?.(1, .1); for (const x of [1.62, 1.55, 1.58]) { h.position.x = x; if (!await ruhe(TAKT)) return; } },
  /* her finger goes along the lines. What she says follows it */
  async blaettert17(z) { const Q = K.Q; Q.seite17 = 0; Fl.buch17(0, 0, 0); if (z) return; K.still(); fx.papier?.(.4); await ruhe(.1); }
};
/* a page of the guest book, with her finger at line i */
function seite(n, i, zack) { const Q = K.Q; Q.seite17 = n; Q.zeile17 = i; if (!zack) fx.papier?.(.4); Fl.buch17(n, i, 0); }

/* ---------- where voices come from ---------- */
const MEINE = new Set(['kauen17', 'paar17', 'starr17', 'hupe17', 'glut17', 'ruehr17', 'zeile17', 'kurz17', 'runde17', 'kind17', 'lauf17']);
const stimmen = alt => {
  alt?.(); const Q = K.Q, s = Q.schuss, quelle = (n, x, y, o) => R.quelle(n, () => K.am(innerWidth * x, innerHeight * y), { r: innerHeight * .01, nah: true, ...o });
  if (!da(RA)) { if (['hof17', 'funk17', 'tuer17'].includes(s)) R.quelle(RA, () => K.punkt(HOF17.tuer.x + .3, 2.6, -1), { x: HOF17.tuer.x, r: innerHeight * .03, nah: true }); else quelle(RA, .03, .24); }
  /* who speaks beside the picture */ if (MEINE.has(s)) for (const [n, x] of [[RA, .04], ['KURZ', .04], ['OPA', .96], ['LEHNE', .96], ['HELD', .96]]) if (!da(n)) quelle(n, s === 'kind17' && x > .5 ? .8 : x, .26);
  if (s === 'schloss17') { quelle('KURZ', .86, .2); return; } if (s === 'kind17' && Q.tisch17 === 'stapel') quelle('OPA', .05, .2); /* the tower stands at the right */ if (s === 'buch17') quelle('HELD', .5, .66);
  if (FERN.has(s)) { quelle(RA, .04, .26); quelle('OPA', .97, .24); } if (s === 'block17') quelle(RA, .97, .22); if (s === 'dose17') { quelle(RA, .03, .24); quelle('OPA', .97, .24); } if (s === 'zaun17' && !da('KURZ')) quelle('KURZ', .04, .3); if (s === 'tritt17') quelle('KURZ', .97, .24); if (s === 'schloss17') quelle('KURZ', .97, .3); if (Number.isInteger(Q.seite17)) quelle('KURZ', .97, .66) /* where her hand comes from, on the empty half of the page */;
};
/* what the line is about: no strip may lie on it */
const schutz = () => { const Q = K.Q, S = [], [dx, dy, dz] = HOF17.dose; if (!Q.hof17) return S; if (['dose17', 'funk17'].includes(Q.schuss)) S.push([dx - .4, dx + .9, dy - .4, dy + .9, dz, 60]); if (Q.schuss === 'funk17' && szene() === 'halb') S.push([-.3, .8, .9, 2.3, 2.15, 60]); if (Q.schuss === 'haube17') { S.push([HOF17.gedeck - 1, HOF17.gedeck + 1, .9, 2.4, 1.8, 50]); if (Q.haube17) S.push([-.9, .75, 2.1, 3.25, 2.0, 30]); /* hand, knob and arm */ }
  if (Q.schuss === 'kind17' && Q.tisch17 === 'stapel') S.push([HOF17.turm - .5, HOF17.turm + .5, 1, 2.85, HOF17.tisch.z, 60]); if (Q.schuss === 'buch17') S.push([SCHUSS17.buch17[0] + .1, SCHUSS17.buch17[0] + 2.9, .75, 1.5, 0, 60], [SCHUSS17.buch17[0] - 2.9, SCHUSS17.buch17[0] + 2.9, 1.5, 3.9, 0, 14]); if (Q.schuss === 'starr17') S.push([SCHUSS17.starr17[0] - 2, SCHUSS17.starr17[0] + 2, 1, 2.6, 2.1, 60]); if (Q.tisch17 === 'nichts' && ['tafel17', 'paar17', 'kauen17'].includes(Q.schuss)) S.push([HOF17.tisch.lang0, HOF17.tisch.lang1, .85, 1.45, HOF17.tisch.z, 34]); /* the plates: there is nothing on them, and that has to be seen */ if (['frau17', 'ruehr17', 'still17', 'starr17', 'kind17', 'haube17', 'paar17', 'mitte17'].includes(Q.schuss)) for (const n of ALLE) if (da(n)) { const y = f(n).g.position.y + f(n).headY; S.push([f(n).Z.x - .7, f(n).Z.x + .7, y - .05, y + 1.2, f(n).g.position.z, 30]); }
  if (['hof17', 'zaun17', 'runde17', 'kurz17'].includes(Q.schuss)) S.push([HOF17.ampel[0] - .5, HOF17.ampel[0] + .5, HOF17.ampel[1] - .6, HOF17.ampel[1] + .6, HOF17.ampel[2], Q.schuss === 'zaun17' ? 60 : 20]); if (Q.schuss === 'zaun17') S.push([.65, 2.2, 1.8, 3.7, 3.6, 60], [-1.3, .65, 1.9, 3.5, 3.5, 60]); /* the block and the face */ if (Q.schuss === 'block17') S.push([SCHUSS17.block17[0] - 1.6, SCHUSS17.block17[0] + 1.6, .6, 4, 0, 30]); if (LANG.has(Q.tisch17) && ['hof17', 'tafel17'].includes(Q.schuss)) S.push([HOF17.tisch.lang0, HOF17.tisch.lang1, 1.9, 3.6, 1, 8]); return S; };

const tageslicht = x => { const A = r(), l = A.licht && JSON.parse(JSON.stringify(A.lichter[A.jetzt])); if (!l) return; for (const q of ['warm', 'kalt']) if (l[q]) l[q][2] += x; Object.assign(A.licht, l); };
export const schnitt17 = () => !!K.Q?.schnitt17;
export const liest17 = () => hier() && K.Q?.ort17 && K.Q.seite17 !== 'schreibt';
export function einstellung17(name, zack) {
  /* a bubble that comes along into the next picture is measured there again, and from the left edge: where it stood it may have been squeezed */ for (const b of document.querySelectorAll('#blasen .blase:not(.weg)')) { b.style.left = '0'; queueMicrotask(() => R.setzBlase()); }
  if (!hier()) return name; const Q = K.Q, vor = Q.schuss;
  if (name === 'papier17') { if (szene() !== 'gaestebuch') name = 'block17'; else { if (Q.schuss !== 'tafel17') { const S = einstellung17('tafel17', true); Fl.zeig(null, true); B.schuss(S, true); } Q.seite17 = 0; Fl.buch17(0, 0, 0); stimmen(); return 'gaestebuch'; } }
  if (!Number.isInteger(Q.seite17) || name !== 'gaestebuch') Q.seite17 = null;
  if (kurzFunk && name !== 'schloss17') { kurzFunk = false; r().funk.zu(null, true); haltung('KURZ', null, true); K.stell(f('HELD'), { ...TRUEB, lookX: 1 }, true); } if (zack || name.endsWith('17')) for (const q of document.querySelectorAll('#tippen .streifen.fertig')) q.remove(); /* a line that has been typed does not come along into the next picture */
  if (name === 'gaestebuch') { Q.seite17 = 'schreibt'; Fl.buch17(null); return name; }
  Q.extra17 = null; if (Q.haube17 && name !== 'haube17') { Q.haube17 = false; HB().weg(true); f(RA).traegt(null, true); f(RA).tu('steht', true); f(RA).streicht(null); } const E = einstellung13(name, zack); if (!SCHUSS11[name]) return E; Q.schnitt17 = Q.hof17 || FERN.has(name) || FERN.has(vor); K.L().weg(); Q.form = null; r().fern.koepfe(false); BL().fern?.(name === 'block17'); H().zeig(Q.hof17 || FERN.has(name)); H().sicht(name); if (Q.hof17 || FERN.has(name)) licht17(name); else tageslicht(name === 'schloss17' ? XS : 0);
  if (r().teile17?.schloss) r().teile17.schloss.visible = name === 'schloss17'; else if (name === 'schloss17') teil('schloss', schlossBild).visible = true; funkPlatz(name); { const m = litze17(r()), s = name === 'tritt17' ? -1 : 1; m.visible = !Q.hof17; m.scale.x = s; m.position.x = .13 * s; } punktlicht(); huhnPlatz(); if (!['still17', 'kuehl17'].includes(name) && f(RA).zustand()?.tu === 'streicht') { f(RA).tu('steht', true); f(RA).streicht(null); } if (Q.hof17) H().dampf(name !== 'tuer17' || szene() !== 'dasselbe'); K.ordne(); traegt('HELD', f('HELD').handR, 'block17', name === 'zaun17'); if (name === 'zaun17') teil('leine', leineBild).visible = true; else if (r().teile17?.leine) r().teile17.leine.visible = false; if (name === 'zaun17') { haltung('HELD', { ...greift('HELD', 'R', 1.42, 1.7), ...ALLEIN }, true); K.stell(f('HELD'), ALLEIN, true); } else if (vor === 'zaun17') haltung('HELD', null, true); halteMiene(true); if (name === 'kauen17' && !zack) { L().schneidet(); fx.klack?.(.3); K.spaeter(.5, () => fx.klack?.(.25)); K.spaeter(1.45, () => { if (Q.schuss === 'kauen17') { K.halte('OPA', { ...greift('OPA', 'R', .12, 2.5), lid: .3 }, false); fx.stoff?.(.2); } }); } else if (vor === 'kauen17') haltung('OPA', null, true); return E;
}
/* the radio lies on the table, or the child has it in both hands */
function funkPlatz(name) {
  const Q = K.Q, A = r(); if (!Q.hof17) { A.funk.imBild(!FERN.has(name) && !['schloss17', 'haus17', 'spalt17'].includes(name)); if (name === 'tritt17') { const g = teil('bank', () => gruppe(A.g)); g.visible = true; g.position.set(PLATZ16.trittbrett.x, PLATZ16.trittbrett.y + .78, 1.75); A.funk.zu(g, true); A.funk.kabel(false); } else if (!Q.funkHand) { A.funk.zu(null, true); A.funk.kabel(name === 'ampel11'); } return; }
  const hand = name === 'funk17' && szene() === 'halb'; A.funk.imBild(!['haube17', 'tuer17', 'zaun17', 'tor17', 'huhn17'].includes(name) && !FERN.has(name)); A.funk.kabel(false); const g = teil('funk', () => gruppe(H().g)); g.visible = true; g.rotation.z = hand ? -.16 : .04; g.position.set(...hand ? [.2, 1.0, 2.15] : name === 'dose17' ? HOF17.funknah : LANG.has(Q.tisch17) ? name === 'frau17' ? [szene() === 'gaestebuch' ? -.4 : .35, HOF17.funklang[1], HOF17.funklang[2]] /* beside her, not before her nose */ : HOF17.funklang : HOF17.funk); A.funk.zu(g, true);
  if (hand) { Q.mund17 = true; haltung('HELD', { ...K.reicht('HELD', 'armL', .12, 1.45, 2.1), ...K.reicht('HELD', 'armR', .44, 1.25, 2.15), lookX: -.35, lookY: 0 }, true); } else if (Q.mund17) { Q.mund17 = false; haltung('HELD', null, true); }
}

/* ---------- every frame ---------- */
/* what a figure is saying, from its first letter on. [who, the line, what happens at the beginning] */
const BEI = [
  ['OPA', /^Gleich morgen früh/, () => { f('OPA').impuls({ nod: -.05 }); }], ['OPA', /^Und ein Haus/, () => { f('OPA').impuls({ nod: -.05 }); }],
  [RA, /^Sind Sie noch da/, () => { const Q = K.Q; Q.zurueck17 = true; Q.extra17 = { tuer17: { RAST: { x: TUER.x - .75, z: -.7 } } }; rast(TUER.x, TUER.z, true); K.stell(f(RA), { ...LAUNE.schreck, lookX: 1 }, true); }], [RA, /^Und der Tee/, z => { HB().weg?.(z); f(RA).tu('steht', z); f(RA).traegt('teller', z); if (K.Q.schuss === 'frau17') return; if (z) rast(-2.2, .6, true); else rastGeht(-2.2, .6); }], [RA, /^Später ist schön/, () => f(RA).setz(LAUNE.froh)],
  [RA, /^Dann darf der Teig/, z => { f(RA).tu('steht', z); TE().tuch(z); }], [RA, /^Danke! Ich brauche|^Das hört man/, z => { f(RA).setz(LAUNE.froh); }],
  [RA, /^Ohne Stecker/, z => { H().kuehl('auf', z); f(RA).streicht([-4.95, 2.02, -.45]); f(RA).tu('streicht', z); }], [RA, /^So viel\?/, z => { BI().heraus(z); }], [RA, /^Wie kalt|^Zusammen oder/, z => H().kueche(szene() === 'kalt' ? 'schrank' : 'kasse', z)], [RA, /^Ich komme ja schon/, () => { const Q = K.Q; Q.zurueck17 = true; f(RA).traegt('kessel', true); }], [RA, /^Das ging aber schnell|^Ach\. Das ging/, () => {}], [RA, /^Also für alle/, z => { f(RA).stift('Hand', z); f(RA).tu('schreibt', z); }], [RA, /^Vierzehn Leute/, z => f(RA).tu('steht', z)],
  ['KURZ', /^„Heute niemand\.“/, z => { if (!z) laeuft(0, 2); }], ['KURZ', /^Ja, hier/, z => { seite(1, 1, z); if (!z) laeuft(1, 1); }], ['KURZ', /^„Vierzehn Autos/, z => { seite(2, 1, z); if (!z) laeuft(1, 1); }], ['OPA', /^Hörst du\?/, z => { schaut('OPA', 9, .1, false); H().lampe?.('waechst', z); K.Q.lampe17 = 'waechst'; /* and while he speaks, one sees what grows meanwhile */ if (!z) { const Q = K.Q; K.spaeter(.85, () => { if (Q.schuss !== 'hupe17') return; f(RA).starr(false); B.schuss(einstellung17('dose17', true), true); fx.funk?.(); Q.zoegert17 = zoegert(r(), false); }); } }], ['OPA', /^Wenn ja, hupen/, z => horcht('OPA', z)], ['OPA', /^Natürlich\. Das Brot/, () => { K.Q.miene17 = 'fragt'; }], ['OPA', /^Nach oben/, () => f('OPA').setz({ lookX: -1, lookY: -.3 })]
];
/* the finger runs along line i, n lines one below the other */
async function laeuft(i, n) { const Q = K.Q; for (let j = 0; j < n; j++) { if (j) Fl.buch17(Q.seite17, i + j, 0); for (let p = 0; p <= 8; p++) { if (K.Q !== Q || Q.seite17 === 'schreibt' || !Fl.offen()) return; Fl.buch17(Q.seite17, i + j, p / 8 * .62); if (!await ruhe(n > 1 ? .1 : .14)) return; } } }
const gesagt = () => [...document.querySelectorAll('#blasen .blase .p')].map(p => p.textContent);
const beginnt = () => { const Q = K.Q, t = ALLE.some(n => f(n).redet) && gesagt(); if (t) for (const b of BEI) if (f(b[0]).redet && !Q.bei17.has(b) && t.some(x => b[1].test(x))) { Q.bei17.add(b); b[2](false); } };
/* going on behind a spoken line: what happened at its first letter is made up for */
export function gesagt17(wer, t, zack = true) { const Q = K.Q; if (Q?.ort17) for (const b of BEI) if (b[0] === wer && b[1].test(t) && !Q.bei17.has(b)) { Q.bei17.add(b); b[2](zack); } }
/* the child has understood something and nobody else has. Neither typing nor the praise for a line may make it smile: what it feels is held on to (`fest`), step by step */
const MIENE = { allein: [ALLEIN, 'klein'], fragt: [{ browA: .2, browY: .15, lid: .1, tilt: .08 }, 'klein'], sorge: [{ browA: .42, browY: .07, lid: .1, tilt: .05 }, 'klein'], bange: [{ browA: .44, browY: .27, lid: -.05, tilt: .03 }, 'zu'], still: [{ browA: .44, browY: .05, lid: .12, tilt: .05 }, 'klein'] };
const miene17 = () => { const Q = K.Q; return szene() === 'sechs' ? Q.schuss === 'zaun17' || Q.schuss === 'kind17' && Q.block17 === 'fern' ? 'allein' : Q.miene17 : szene() === 'halb' && Q.gezogen17 ? 'still' : Q.miene17; };
function halteMiene(sofort) { const Q = K.Q, h = f('HELD'), m = MIENE[miene17()]; if (!m) { if (Q.hielt17) { Q.hielt17 = false; delete h.sagMund; h.fest = Q.gesteHeld ? { ...Q.gesteHeld } : null; } return; } if (!Q.hielt17) { Q.hielt17 = true; /* typing and performing ask for a friendly mouth with every letter */ h.sagMund = k => Object.getPrototypeOf(h).sagMund.call(h, ['froh', 'laechel', 'grins', 'zu', 'klein'].includes(k) ? MIENE[miene17()]?.[1] ?? k : k); } h.fest = { ...h.fest, ...m[0] }; if (sofort) h.sofort({}); else h.setz({}); if (['froh', 'laechel', 'grins', 'zu', 'klein'].includes(h.mund) && h.mund !== m[1]) h.sagMund(h.mund); }
function tick(n, alt) {
  const Q = K.Q; alt?.(n); if (!hier() || !Q.ort17) return; H().tick(n); if (Q.huhn17 === 'traegt') huhnPlatz(); beginnt(); halteMiene(); if (!Q.lampe17 || Q.lampe17 === 'aus') r().funk.lampe(false);
  if (Q.kaut17) for (const [w, d] of [['OPA', 0], ['KURZ', 5]]) if ((n + d) % 10 === 0 && da(w)) f(w).impuls({ sq: -.05, nod: -.04 });
  if (Q.bebt17 && n % 2 === 0) B.beben(.22); if (Q.bebt17 && n % 18 === 0) TON17.brumm?.(); if ((Q.uhr17 || !Q.hof17) && n % 12 === 0) fx.ticken(n % 24 === 0, .4, .3);
/* the hiss lives exactly as long as the plug is in */ const rauscht = Q.dose17 === 'funk' && !Q.gezogen17 && Q.schuss === 'funk17' && ['waechst', 'gross'].includes(Q.lampe17); if (rauscht !== funktGerade()) funkrauschen(rauscht);
}

export const befehle17 = {
  ...befehle13,
  ort(a, zack, regie) {
    befehle13.ort(['strasse', a[1]], zack, regie); genutzt = true; const Q = K.Q, alt = { tick: Q.tick, stimmen: Q.stimmen, schutz: Q.schutz }, hof = a[0] === 'hof', A = r(); K.L(); ALLES(); H().zurueck(); A.voegel('weg', true); A.funk.lampe(false); A.kasten.gesperrt(true, true); if (!hof) teil('uhr', uhrBild).visible = true;
    Object.assign(Q, { ort17: true, hof17: hof, figuren: ALLE, abgestellt: true, weg17: new Set(szene() === 'dasselbe' ? ['LEHNE'] : []), bei17: new Set(), tisch17: null, dose17: 'frei', lampe17: 'aus', huhn17: null, leute17: 'weg', leine17: 0, strich17: 0, tor17: false, block17: null, seite17: null, bebt17: false, einstellung: einstellung17, tick: i => tick(i, alt.tick), stimmen: () => stimmen(alt.stimmen), schutz: () => [...hof ? [] : alt.schutz?.() ?? [], ...schutz()], mitLeuten: () => false });
    H().zeit(ZEIT17[szene()] ?? 'klar'); H().zeig(hof); if (hof) { const s = szene(); L().stell('weg', true); H().strich(s === 'gasthof' ? 0 : 2, true); Q.strich17 = s === 'gasthof' ? 0 : 2; H().leine(Q.leine17 = s === 'gasthof' ? 6 : ['kalt', 'zahlen'].includes(s) ? 12 : 13, true); if (s === 'kalt') H().kuehl('steht', true); if (['kalt', 'zahlen'].includes(s)) H().kueche(s === 'kalt' ? 'schrank' : 'kasse', true); if (['gaestebuch', 'sechs'].includes(s)) H().buch(s === 'sechs' ? 3 : 1); if (s === 'sechs') { TE().tuch(true); TE().hebt(true); } H().dampf(true); f(RA).rueck(false, true); f(RA).traegt(null, true); f(RA).starr(false); f(RA).tu('steht', true); f(RA).stift(['dasselbe', 'gaestebuch', 'sechs'].includes(s) ? 'Dutt' : 'Tasche', true); }
    traegt('HELD', f('HELD').body, 'jacke17', ['funkstille', 'gasthof', 'kalt', 'zahlen'].includes(szene())); traegt('OPA', f('OPA').handL, 'handy', false); traegt('OPA', f('OPA').handL, 'muetze17', false); traegt('OPA', f('OPA').body, 'serviette17', false); opa13(f('OPA')).muetzeTief?.(false, true); huhnPlatz();
  },
  auf(a, zack, regie) { const n = a[0], g = befehle13.auf(a, zack, regie), Q = K.Q; if (n === RA) { const z = a.find(q => q.startsWith('z=')); Q.platz[RA] = { x: +a[1], z: z ? +z.slice(2) : 1 }; K.ordne(); } if (n === 'KURZ') f('KURZ').faehrt(false); if (n === 'OPA' && szene() === 'funkstille') { K.halte('OPA', { ...K.pose('OPA', 'setzen'), lid: 2, nod: -.12, lookX: 0, lookY: -.4 }, true); opa13(f('OPA')).muetzeTief?.(true, true); Q.schlaeft17 = true; } huhnPlatz(); return g; },
  stimme(a, zack, regie) { return befehle13.stimme(a, zack, regie); },
  tisch(a, zack) { const Q = K.Q; Q.tisch17 = a[0]; H().tisch(a[0], zack); H().netz(a[0] === 'einer', true); K.ordne(); funkPlatz(Q.schuss); if (!zack && a[0] === 'nichts') { K.still(); for (let i = 0; i < 3; i++) K.spaeter(i * .12, () => TON17.haube?.()); L().kaut?.(true); Q.kaut17 = true; return ruhe(.5); } if (a[0] === 'nichts' && szene() === 'dasselbe') { L().kaut?.(true); Q.kaut17 = true; } },
  async dose(a, zack) { if (a[0] !== 'funk') { if (zack) leiste(); else K.spaeter(.9, () => leiste()); /* not while the cut line is still fading away */ }
    const Q = K.Q, w = a[0]; zack = zack || a.includes('sofort');
    if (w === 'kessel') klangfarbe(RA, { v: 1.5 }); // this recording is a quiet one. Taken back in getippt17
    if (w === 'kessel' && !zack && Q.kessel17) { K.still(); await Promise.race([Q.kessel17, ruhe(2)]); if (K.Q !== Q) return; GERAET.kessel?.(); const ra = f(RA); if (!await ruhe(.25)) return; ra.rueck(false, false); ra.tu('steht', false); ra.setz({ ...LAUNE.froh, lookX: 1, lookY: 0 }); ra.impuls({ y: .1, sq: .06 }); BL().seite?.(false, false); Q.block17 = null; stumm(false); return ruhe(.35); }
    if (w === 'kessel' && zack) { BL().seite?.(false, true); Q.block17 = null; f(RA).rueck(false, true); f(RA).tu('steht', true); if (Q.mund17) stumm(true); }
    if (zack) { /* all of it at once: what follows in the script must find it done */
      Q.nimmt17 = false; if (w === 'ruehr') f(RA).traegt(null, true); steckt(w, true, { bleibt: a.includes('sofort') });
      if (w === 'ruehr' && szene() === 'gaestebuch') { rast(HOF17.wanne[0] - .05, .85, true); f(RA).tu('ruehrt', true); } if (w === 'schrank') { bebt(true); haltung('OPA', zuhalten(), true); } if (w === 'kasse') H().kasse('zettel', true);
      if (w === 'frei' && szene() === 'zahlen') { B.schuss(einstellung17('haube17', true), true); Q.faltet17 = true; rast(-1.05, .95, true); SV().falt?.(2, true); Q.miene17 = 'still'; halteMiene(true); } return;
    }
    if (w === 'funk' && Q.nimmt17 && !zack) { Q.nimmt17 = false; Q.dose17 = 'frei'; await steckt('funk', false, { ab: 'nagel', schnell: true }); return; } Q.nimmt17 = false;
    if (w === 'frei' && szene() === 'zahlen') return serviette();
    if (w === 'ruehr') f(RA).traegt(null, true); await steckt(w, zack, {}); if (K.Q !== Q) return; if (w === 'ruehr' && szene() === 'gaestebuch') { f(RA).tu('ruehrt', true); rast(HOF17.wanne[0] - .05, .85, true); K.ordne(); await ruhe(.25); }
    if (w === 'kasse' && Q.schuss === 'dose17') B.schuss(einstellung17('kasse17', true), true);
    if (w === 'schrank') { bebt(true); f('OPA').setz(LAUNE.schreck); haltung('OPA', zuhalten(), false); await ruhe(.5); } if (w === 'kasse') { H().kasse('zettel', false); for (let i = 0; i < 4; i++) K.spaeter(i * .17, () => B.beben(.35)); f(RA).impuls({ lean: .1 }); f(RA).setz({ ...LAUNE.stutzt, lookX: -1 }); await ruhe(1.5); }
  },
  lampe(a, zack) { const w = a[0]; if (!K.Q.hof17) { K.Q.lampe17 = w; return punktlicht(); } lampe(w, zack); if (w === 'waechst' && szene() === 'gaestebuch' && !zack) { /* from close by, on purpose: now one could talk */ K.still(); f(RA).starr(false); if (K.Q.zoegert17) return K.Q.zoegert17; B.schuss(einstellung17('dose17', true), true); fx.funk?.(); return zoegert(r(), false); } if (w === 'glimmt' && !zack) { schaut('HELD', HOF17.dose[0], .2, false); return ruhe(.3); } },
  rast: (a, zack) => RAST[a[0]](zack),
  opa: (a, zack) => (OPA[a[0]] ?? (() => befehle13.opa(a, zack)))(zack),
  leute: (a, zack) => LEUTE[a[0]](zack || a.includes('sofort')),
  lehne: (a, zack) => LEHNE[a[0]](zack),
  kurz: (a, zack) => KURZ[a[0]](zack),
  async teig(a, zack) { const Q = K.Q, w = a[0]; Q.teig17 = w; if (w === 'fliegt') { Q.tisch17 = 'mehl'; if (zack) { B.schuss(einstellung17('tafel17', true), true); TE().fliegt(true); H().tisch('mehl', true); L().mehl?.(true, true); return; } K.still(); /* first the cause: the smallest mixer there is, in the largest tub */ B.schuss(einstellung17('ruehr17', true), true); f(RA).tu('ruehrt', true); f(RA).setz(LAUNE.schreck); TON17.ruehr?.(); TE().sprudelt(false); if (!await ruhe(.7)) return; B.schuss(einstellung17('tafel17', true), true); for (const n of ['HELD', 'OPA', 'KURZ', 'LEHNE']) f(n).setz({ ...LAUNE.stutzt, lookX: -1, lookY: .2 }); const p = TE().fliegt(false); await ruhe(.45); H().tisch('mehl', false); L().mehl?.(true, false); for (const n of ['OPA', 'KURZ', 'LEHNE', 'HELD']) f(n).setz({ ...LAUNE.schreck, lid: 2 }); await ruhe(.5); for (const n of ['OPA', 'KURZ', 'LEHNE', 'HELD']) f(n).setz({ ...LAUNE.froh, lid: 0 }); return; } TE().tuch(true); if (zack) { TE().hebt(true); return; } K.still(); alleSchauen(HOF17.wanne[0], -.2, false); if (!await ruhe(.3)) return; TE().hebt(false); fx.pfumpf?.(.3); await ruhe(.5); },
  /* far away, on the other side of the light. Everybody has heard it: the heads turn, and Opa puts a hand behind his ear */
  async hupen(a, zack) { const Q = K.Q, einer = a[0] === 'einmal'; if (zack) { f(RA).starr(false); if (einer && szene() === 'gaestebuch') { horcht('OPA', true); L().stell('horchen', true); } return; } K.still(); TON17.hupen?.(!einer); H().hupt?.(!einer, false); if (!await ruhe(.18)) return; f(RA).starr(false); if (['hof17', 'tafel17', 'hupe17'].includes(Q.schuss) && szene() === 'gaestebuch') { L().stell('horchen', false); horcht('OPA', false); alleSchauen(HOF17.ampel[0] + 3, .5, false, ['OPA']); f('HELD').setz({ ...LAUNE.froh, lookX: 1, lookY: .5 }); } await ruhe(Q.schuss === 'hupe17' ? .25 : einer ? .7 : .6); },
  /* before the child decides: the lamp, her short arm, the line in the book, one after the other */
  async blick(a, zack) { if (zack) { B.schuss(einstellung17('paar17', true), true); return; } const h = f('HELD'); K.still(); H().lampe?.('gross', true); /* her arm has been the picture all through her sentence */ for (const s of ['glut17', 'zeile17']) { B.schuss(einstellung17(s, true), true); if (s === 'glut17') fx.funk?.(); if (s === 'zeile17') fx.papier?.(.2); if (!await ruhe(.65)) return; } B.schuss(einstellung17('paar17', true), true); ernst(true); h.sofort({ lookX: -1, lookY: 0 }); },
  funk(a, zack, regie) { befehle13.funk(a, zack, regie); punktlicht(); },
  ton(a, zack, regie) { if (zack) return; if (a[0] === 'brumm') return TON17.brumm?.(); if (a[0] === 'kasse') return TON17.kasse?.(); return regie.ton(a); }
};
/* the cash register is unplugged, the cable already in her hand. Then she sees the table: a napkin, folded once, and once more */
async function serviette() { const Q = K.Q; await steckt('frei', false); if (K.Q !== Q) return;  /* whole, half, quarter, one picture each. Then the two of them over what is left of it */ Q.faltet17 = true; BI().tuch(0); B.schuss(einstellung17('tuch17', true), true); for (const n of [0, 1, 2]) { BI().tuch(n); if (n) fx.faltet17(); if (!await ruhe(n ? 1.05 : .8)) return; }
  B.schuss(einstellung17('haube17', true), true); Q.faltet17 = true; rast(-1.05, .95, true); SV().falt(2, true); spiele(null); Q.miene17 = 'still'; const h = f('HELD'); h.sofort({ lookX: -1, lookY: .5 }); halteMiene(true); const ra = f(RA); ra.body.scale.x = 1; ra.setz({ ...TRAURIG, lookX: 1, lookY: -.9 }); /* the child looks to the socket, to the cloth, to her */ K.spaeter(.5, () => h.setz({ lookX: -.8, lookY: -1 })); K.spaeter(1.3, () => h.setz({ lookX: -1, lookY: .1 })); await ruhe(.4); }

/* ---------- typed lines ---------- */
export function getippt17(t, zack) {
  const Q = K.Q, h = f('HELD'); if (!Q.ort17) return; const zu1 = n => { if (da(n) && da('HELD')) K.stell(h, { lookX: zu('HELD', n), lookY: .3 }, zack); };
  if (/^(Nichts, danke|Nein, nur|Dann warm|Es schmeckt|Könnten|Später|Egal|Und wie lange|So lange|Zusammen|Hier, bitte|Behalten|Na gut|Dann nehme|Fragen Sie|Könnte|Danke, lassen|Wir nehmen|Die sind|Lassen Sie|Wohin|Und was kam)/.test(t)) zu1(RA); else if (/^(Opa|Um sechs|Nichts\. Aber|Ich möchte)/.test(t)) zu1('OPA'); else if (/^(Steht da|Und an dem)/.test(t)) zu1('KURZ');
  klangfarbe(RA, null); if (/^Um sechs/.test(t)) Q.miene17 = 'sorge'; if (/^Von allein/.test(t)) Q.miene17 = 'bange';
  if (/^Es schmeckt/.test(t)) K.stell(h, { ...ERNST, lookX: -1, lookY: 0 }, zack);
  if (/^Und auf der anderen/.test(t)) K.stell(h, { ...TRUEB, lookX: -1, lookY: .2 }, zack);
  if (/^(Dann nehme|Na gut)/.test(t)) K.stell(h, { ...TRUEB, lookX: -1, lookY: .1 }, zack);
  if (/^Nichts\. Aber/.test(t) && !zack) h.setz(LAUNE.froh);
  if (BIS.test(t)) { /* „Bis“: an order, perhaps. She comes out of the kitchen with the kettle under her arm and writes along */ leiste(zack ? null : 'strom17'); const a = f(RA); Q.zurueck17 = true; Q.block17 = 'seite'; rast(zack ? STECKT.x : TUER.x, TUER.z, true); a.traegt('kessel', true); a.stift('Hand', true); a.tu('schreibt', true); K.stell(h, { lookX: -1, lookY: .1 }, zack); BL().seite?.(true, zack); BL().wort?.(0, true); }
}
export function tippt17(t, n) {
  const Q = K.Q; if (!hier() || !Q.ort17) return; if (Q.zuck17) { Q.zuck17 = false; }
  if (BIS.test(t)) { const a = f(RA); if (!Q.gezogen17) { TON17.knister?.(); const p = Math.min(1, n / GRUEN), x = TUER.x + (STECKT.x - TUER.x) * p; Q.platz[RA] = { x, z: TUER.z + (STECKT.z - TUER.z) * p }; a.geh(x, {}); a.g.position.z = Q.platz[RA].z; const w = ENDEN.filter(e => n >= e).length; if (w !== Q.wort17) { Q.wort17 = w; BL().wort?.(w, false); } } if (n >= GRUEN) zieht(false); }
  else if (Q.schuss === 'funk17' && Q.dose17 === 'funk') TON17.knister?.();
  else if (/^Wir nehmen alle/.test(t) && t[n - 1] === ',') { /* she writes on, and the whole table agrees, each time */ L().nickt(); fx.kritzel?.(); f(RA).impuls({ nod: -.06 }); for (const w of ['OPA', 'KURZ', 'LEHNE']) if (da(w)) f(w).impuls({ nod: -.12 }); }
}
/* a slip of the finger: one cap on the line hops. The next letter that fits, and it hangs again */
export function patzer17() { const Q = K.Q; if (!hier() || !Q.ort17 || !Q.hof17) return; Q.zuck17 = true; H().patzer?.(); }
export async function nachZeile17(t, zack) {
  const Q = K.Q; if (!Q.ort17) return; const o = f('OPA'), h = f('HELD');
  if (/^Opa, es ist schon/.test(t)) { Q.schlaeft17 = false; opa13(o).muetzeTief?.(false, zack); K.halte('OPA', { ...K.pose('OPA', 'setzen'), lid: .3, lookX: 1, lookY: .4, nod: 0 }, zack); if (!zack) { K.still(); o.setz({ lid: 2 }); if (await ruhe(.3)) { o.setz({ lid: .5 }); await ruhe(.35); } haltung('OPA', null, true); } else haltung('OPA', null, true); }
  if (/^Nein, nehmen Sie|^So eilig ist/.test(t)) B.schuss(einstellung17('ruehr17', true), true); /* she answers, and beside her the large lamp */
  if (/^Nein, nur für/.test(t) && !zack) h.setz(LAUNE.neutral);
  if (/^So lange kann ich/.test(t)) { /* it only hums now. She strokes the door once, slowly */ bebt(false); haltung('OPA', null, zack); ernst(zack); if (!zack) { K.still(); const a = f(RA), Q0 = Q; spiele(null); B.schuss(einstellung17('still17', true), true); a.setz({ ...TRAURIG, lookX: -1, lookY: .5 }); H().kuehl('laeuft', true); H().huepft(false); /* her hand on its side, as on an old horse: then it stands still */ const lage = y => a.streicht([-4.6, y, -.42]); lage(2.75); a.tu('streicht', true); if (!await ruhe(.35)) return; H().kuehl('streicht', true); /* the flat hand, once, slowly from top to bottom, and her eyes go with it */ fx.stoff?.(-.5); for (let i = 1; i <= 14; i++) { if (K.Q !== Q0) return; const p = i / 14, e = p * p * (3 - 2 * p); lage(2.75 - 1.05 * e); a.setz({ lookY: .5 - 1.1 * e }); if (!await ruhe(TAKT)) return; } } else { B.schuss(einstellung17('still17', true), true); H().kuehl('streicht', true); f(RA).streicht([-4.6, 1.7, -.42]); f(RA).tu('streicht', true); K.stell(f(RA), { ...TRAURIG, lookX: -1, lookY: -.6 }, true); } }
  if (/^Na gut, vielleicht/.test(t)) { /* unfolded again before one has looked */ SV().falt?.(null, true); if (!zack) { BI().tuch(0); B.schuss(einstellung17('tuch17', true), true); fx.stoff?.(1); f(RA).setz(LAUNE.froh); f(RA).impuls({ y: .12, sq: .08 }); K.still(); await ruhe(.45); } Q.miene17 = null; SV().falt?.(null, true); B.schuss(einstellung17('mitte17', true), true); }
  if (/^Fragen Sie lieber/.test(t)) { f(RA).stift('Hand', zack); if (!zack) { K.still(); K.stell(f(RA), LAUNE.schreck, false); await ruhe(.6); } }
  if (BIS.test(t) && zack) { zieht(true); rast(STECKT.x, STECKT.z, true); BL().wort?.(8, true); }
  if (/^Heute jemand/.test(t)) H().buch(2);
  if (/^Hat Drüben das/.test(t)) auflegen(zack);
  if (/^Oder nie mehr/.test(t)) { Q.uhr17 = true; H().hupt(false, true); K.stell(f('HELD'), ALLEIN, zack); }
  if (/^Hier, bitte/.test(t)) { /* one coin. And for nothing one gets that back */ muenze(); B.schuss(einstellung17('muenze17', true), true); if (zack) BI().zahlt(true); else { K.still(); await BI().zahlt(false); } }
  if (/^Die sind doch alle/.test(t)) { /* every fork stops in the same picture */ Q.kaut17 = false; L().kaut?.(false); if (!zack) { K.still(); await ruhe(.45); } }
  if (/^(Nein, nehmen Sie|So eilig ist)/.test(t)) { Q.schenkt17 = true; if (!zack) h.setz(LAUNE.froh); }
  if (/^Und was kam danach/.test(t) && !zack) K.still();
}
/* ---------- the paper keyboard: on no face and on nothing a line is about ---------- */
/* in the sentence of the episode there is none: the letter itself grows, see style.css */
const tasten17 = t => {
  if (document.body.classList.contains('strom17') || document.body.classList.contains('tot17')) return 'keine17'; t.dataset.seite = 'frei17'; const W = innerWidth, Hh = innerHeight, w = t.offsetWidth, h = t.offsetHeight, st = document.querySelector('#tippen .streifen')?.getBoundingClientRect(), unten = Math.min(Hh * .77, (st?.top ?? Hh) - 8) - h, zone = [];
  for (const [a, c, u, o, z, s = 1.5] of r().schutz ?? []) { const [x0, v] = B.punkt(a, u, z), [x1, y] = B.punkt(c, o, z); zone.push([x0, x1, y, v, Math.min(60, s)]); } for (const n of ALLE) if (da(n)) { const [x, y] = B.schirm(n, f(n).headY + .6), m = Math.abs(B.punkt(1, 2, f(n).g.position.z)[0] - B.punkt(0, 2, f(n).g.position.z)[0]); zone.push([x - m * .72, x + m * .72, y - m * .95, y + m * .6, 60]); } for (const q of document.querySelectorAll('#blasen .blase:not(.weg)')) { const k = q.getBoundingClientRect(); zone.push([k.left, k.right, k.top, k.bottom, 40]); }
  const last = (x, y) => zone.reduce((n, [a, c, o, u, g]) => n + Math.max(0, Math.min(c, x + w) - Math.max(a, x)) * Math.max(0, Math.min(u, y + h) - Math.max(o, y)) / (w * h) * g, 0) + (unten - y) / Hh * 3; let best = [1e9, 0, 0]; for (let j = 0; j <= 5; j++) for (let i = 0; i <= 12; i++) { const x = W * .035 + (W * .93 - w) * i / 12, y = unten - (unten - Hh * .05) * j / 5, n = last(x, y); if (n < best[0]) best = [n, x, y]; }
  t.style.setProperty('--tx', best[1] + 'px'); t.style.setProperty('--ty', best[2] + 'px'); return 'frei17';
};
const tastenVor = tastenSeite(t => hier() && K.Q?.ort17 && K.Q.hof17 && !Fl.offen() ? tasten17(t) : tastenVor(t));

/* ---------- stamps, the hen, the state ---------- */
export const seite17 = () => hier() && K.Q?.ort17 ? frei17 : false;
/* a place for a stamp: near the strip, on no face, no bubble and nothing `schutz` names */
export function frei17(s, streif, wo) {
  const W = innerWidth, Hh = innerHeight, w = s.offsetWidth * 1.08, h = s.offsetHeight * 1.12, st = (streif ?? document.querySelector('#tippen .streifen'))?.getBoundingClientRect() ?? { left: W * .3, right: W * .7, top: Hh * .84, bottom: Hh * .92 }, zone = [];
  for (const [a, c, u, o, z, g = 6] of r().schutz ?? []) { const [x0, y1] = B.punkt(a, u, z), [x1, y0] = B.punkt(c, o, z); zone.push([x0, x1, y0, y1, Math.min(g, 60)]); }
  for (const b of document.querySelectorAll('#blasen .blase:not(.weg), #griffe > *')) if (b !== s) { const q = b.getBoundingClientRect(); zone.push([q.left, q.right, q.top, q.bottom, 50]); } zone.push([st.left, st.right, st.top, st.bottom, 300]);
  const mitte = wo ? (wo.left + wo.right) / 2 : st.right, last = (x, y) => zone.reduce((n, [a, c, o, u, g]) => n + Math.max(0, Math.min(c, x + w) - Math.max(a, x)) * Math.max(0, Math.min(u, y + h) - Math.max(o, y)) / (w * h) * g, 0) + Math.hypot(x + w / 2 - mitte, (y + h / 2 - st.top) * 1.3) / W * 9; let best = [1e9, 0, 0];
  for (let i = 0; i <= 16; i++) { const x = W * .045 + (W * .91 - w) * i / 16; for (const y of [st.top - h * 1.02, st.top - h * 1.7, (st.top + st.bottom - h) / 2, Hh * .5, Hh * .3, Hh * .1]) { if (y + h > Hh) continue; const n = last(x, y); if (n < best[0]) best = [n, x, y]; } } return [best[1], best[2]];
}
/* nothing interrupts the sentence of the episode, a picture from close by, or a moment that is only looked at */
export const ohneHuhn17 = () => hier() && !!K.Q?.ort17 && (['funk17', 'haube17', 'dose17', 'tuer17', 'tritt17', 'block17', 'kueche17', 'haus17', 'spalt17', 'zaun17', 'schloss17'].includes(K.Q.schuss) || !!Fl.offen() || !!K.Q.bebt17 || !!K.Q.schenkt17 || K.Q.ruehrt17 && !K.Q.schenkt17);
/* the last word is no joke */
export const ernst17 = () => hier() && szene() === 'sechs' && K.Q.schuss === 'zaun17';

/* Whoever does not type for a while: the hen. Before Lehne has carried it in it sits outside in the cab of the van, and the picture jumps there */
const mal = { lauf: null, n: 0 };
export async function ablenkung17() {
  const q = K.Q, vor = q.schuss, hof = q.hof17, h = q.huhn17 && henne(), extra = q.extra17, zurueck = () => { B.schuss(einstellung17(vor, true), true); q.extra17 = extra; K.ordne(); }; if (!q.huhn17) { try { await ablenkung11({ leise: true, schnitt: () => { if (hof) H().zeig(false); q.hof17 = false; } }); } finally { if (K.Q === q) { q.hof17 = hof; if (hof) H().zeig(true); zurueck(); } } return; }
  R.stille(true); await ruhe(.2); if (K.Q !== q) return; q.ente = true; h.g.updateWorldMatrix(true, false); const p = new T3.Vector3().setFromMatrixPosition(h.g.matrixWorld), S = Object.assign([p.x, p.y + .75, p.z + 4.6, p.x, p.y + .5, p.z], { name: 'huhn17' }); SCHUSS11.huhn17 = S; einstellung17('huhn17', true); B.schuss(S, true); h.funk(true, true); fx.funk?.(); R.quelle('OPA', () => K.am(innerWidth * .03, innerHeight * .2), { r: innerHeight * .01, nah: true });
  await R.sag('OPA', 'prueft', HUHN.frage); B.st.sus = .75; await tippe(HUHN.tippt, { verdacht: 0, milde: true, start: 'Schnell, sag etwas!', fuss: 'Schnell, sag etwas!' }); R.stille(true); h.nickt(); const oft = mal.lauf === laufend() ? ++mal.n : (mal.lauf = laufend(), mal.n = 1); if (oft === 1) await ruhe(.6); await R.sag('OPA', 'glaubt', HUHN.antwort, { weiter: oft === 1 }); R.stille(true); B.st.sus = 0;
  if (K.Q !== q) return; h.funk(false, true); zurueck(); q.ente = false;
}
/* the state in short, for the test that resumes at every line */
export const zustand17 = () => { const Q = K.Q, A = r(); if (!A?.hof17 || !Q?.ort17) return zustand13(); return zustand13().replace(/"funk":[^,}]*/, '') + JSON.stringify({ q: ['ort17', 'hof17', 'tisch17', 'dose17', 'lampe17', 'block17', 'leine17', 'leute17', 'tor17', 'strich17', 'teig17', 'huhn17', 'serviette17', 'telefon17', 'bebt17', 'ruehrt17', 'seite17', 'funkHand'].map(k => Q[k] || 0), weg: [...new Set([...Q.weg17 ?? [], ...Q.geht17 ? [RA] : []])].sort(), teile: ['hof17', 'haube17', 'block17', 'serviette17', 'teig17', 'leute17'].map(n => A[n]?.zustand?.() ?? 0), rast: da(RA) && f(RA).zustand?.() || 0 }); };
/* the same test looks in the middle of a movement: everything at its end */
export function ruhig17() { const Q = K.Q; if (!Q?.ort17) return; /* both go on while somebody speaks */ if (Q.misst17) { Q.misst17 = false; H().strich(2, true); haltung('OPA', null, true); f('HELD').setz({ lookX: 1, lookY: .5 }); } if (Q.nimmt17) umstecken(r(), 'funk', { bis: 'nagel', zack: true }); for (const n of ALLE) if (da(n)) f(n).sofort({}); f(RA).ruhig?.(); const p = da(RA) && platz17(Q.schuss, RA); if (p) f(RA).g.position.z = p.z; if (TE().zustand().art === 'fliegt') TE().fliegt(true); }
