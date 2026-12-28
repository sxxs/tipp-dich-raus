// Episode 15 „Ja. Ende.“: the stage commands of the script. The street of episode 11 on the morning after the rain; what is not in here is done by regie14.js to regie11.js, `kern` is the way in.
// Sets and shots are in gasse15.js, the block of wet people in leute15.js, postures, ribbons, pockets and close-ups in dinge15.js. Here is only when and who.
// The bridegroom repeats what the child says. Everything about it hangs on his own voice (`echoTick`), not on the script: with the last key the child makes a gesture, he makes the same one a beat later to the wrong person, the woman writes while he speaks,
// what the sentence causes begins while he is still speaking, and TOCK falls on his last word. The command in the script behind it only says what the stage looks like from then on, and waits if it is not finished.
// Each command gets its arguments, zack (final state at once) and the commands of folge.js.
import * as Fl from './flaechen.js';
import * as B from './buehne.js';
import * as R from './regie.js';
import { fx, pst } from './ton.js';
import { LAUNE } from './figuren.js';
import { greift } from './figuren11.js';
import { klangfarbe, klang } from './stimme.js';
import { tippe, tastenSeite } from './tippen.js';
import { HUHN } from './texte.js';
import { laufend } from './folge.js';
import { SCHUSS11, tastenSeite11, kern as K } from './regie11.js';
import { traegt } from './regie12.js';
import { befehle14, einstellung14, zustand14 } from './regie14.js';
import { TRAGEN } from './dinge12.js';
import { POSE13 } from './figuren13.js';
import { X15, XH, SCHUSS15, NUR15, NAH15, VORN15, schutz15, licht15, gasse15 } from './gasse15.js';
import { leute15 } from './leute15.js';
import { hand15, ring15, tropft15, tropfTick15, ich15, lachend15, tief15, haende15 } from './haende15.js';
import { POSE15, GESTE15, schleifen15, taschen15, mutter15, lampe15, fern15, striche15, TRAGEN15 } from './dinge15.js';

const BR = 'BRÄUTIGAM', f = n => B.fig[n], r = () => B.st.ort(), hier = () => B.ortIst() === 'strasse', szene = () => laufend()?.szene, ruhe = s => K.ruhe(s);
const GA = () => gasse15(r()), LE = () => leute15(r()), MU = () => mutter15(r()), LA = () => lampe15(r()), FE = () => fern15(r()), TEILE = () => [GA(), LE(), MU(), LA(), FE()];
Object.assign(TRAGEN, TRAGEN15); for (const n in SCHUSS15) SCHUSS15[n].name = n; Object.assign(SCHUSS11, SCHUSS15); Object.assign(K.NUR, NUR15(() => K.Q));
/* Lehne is taller than the picture at the table: only when he brings somebody he is in it. When he is moved, his head looks over the people at the end of the aisle */
const NAHZ = 4.24;
{ const nah = K.NUR.reihen15.LEHNE, seins = K.NUR.tisch15[BR]; K.NUR.reihen15.LEHNE = () => K.Q.geruehrt15 && K.Q.platz?.LEHNE ? { x: X15 + 2.75, y: 0, z: -6 } : nah(); K.NUR.huegel15 = { OPA: () => K.Q.platz?.OPA ? { x: XH - 4.0, y: -.7, z: 3.1 } : null, HELD: () => K.Q.platz?.HELD ? { x: XH - 2.65, y: -.3, z: 3.3 } : null }; K.NUR.tisch15 = { ...K.NUR.tisch15, 'BRÄUTIGAM': () => K.Q.ente && (K.Q.weg15 || ['gurt', 'heraus', 'draengt', 'rennt', 'rutscht'].includes(K.Q.block15)) ? null : seins(), LEHNE: () => K.Q.lehne15 && K.Q.platz?.LEHNE ? K.Q.platz.LEHNE : null }; /* he stands beside the board and reads along: near the lens, but behind the board and in front of the veil */ K.NUR.vorrat15 = Object.fromEntries(['HELD', 'OPA', 'LEHNE', BR].map(n => [n, () => !K.Q.platz?.[n] ? null : n === BR && K.Q.liest15 ? { x: 2.05 + .78 * NAHZ * .268 * Math.min(1.75, innerWidth / innerHeight), y: 0, z: 13.4 - NAHZ } : K.Q.platz[n]])); }
/* the nearer picture of the meadow: Kurz is not in it, and Lehne only once they run past his chairs */
{ const platz = n => () => K.Q.platz?.[n] ?? null; K.NUR.wiese15 = { HELD: platz('HELD'), OPA: platz('OPA'), 'BRÄUTIGAM': () => K.Q.block15 === 'heraus' && K.Q.platz?.[BR] ? { x: -4.4, y: 0, z: 1.95 } /* as in WIESE, leute15.js */ : platz(BR)(), LEHNE: () => LEHNE_DA.has(K.Q.block15) ? platz('LEHNE')() : null }; K.NUR.zaun15 = { HELD: () => K.Q.platz?.HELD ? { x: 2.5, z: 1 } : null, 'BRÄUTIGAM': () => K.Q.platz?.['BRÄUTIGAM'] ? { x: .95, z: 1 } : null }; K.NUR.stempel15 = Object.fromEntries([['BRÄUTIGAM', 1.5, 1.2], ['HELD', 2.9, 1.1], ['KURZ', 4.35, 1.2]].map(([n, x, z]) => [n, () => K.Q.platz?.[n] ? { x, z } : null])); }
const LEHNE_DA = new Set(['rennt', 'rutscht', 'wringt']);
for (const n of NAH15) K.NAH.add(n);
/* upright again. Not `y`: on the hill the floor is lower */
const GERADE = { lean: 0, sq: 0, nod: 0, tilt: 0 };
const mitMuetze = zack => { const o = f('OPA'); o.muetzeAb(true, zack); if (zack) { const h = o.inHand?.('muetze') ?? 'R'; o.sofort(greift('OPA', h, h === 'L' ? -.6 : .62, 1.62)); } };
const pose = (n, wie, sonst) => POSE15[n]?.[wie] ?? sonst ?? {};

/* undone whenever the place is cleared */
let genutzt = false;
function raeume15() {
  if (!genutzt) return; genutzt = false; toent(f(BR), false); const A = r(), b = f(BR); Fl.vorgedruckt(false); pst(false); haende15(b); haende15(f('HELD')); klangfarbe('OPA', null); schleifen15(b, false, true); taschen15(b, 0, true); klangfarbe(BR, null); b.quer = b.tritt = false; b.g.rotation.z = 0; b.sitzt(false, true); f('OPA').muetzeAb(false, true); f('LEHNE').starr = f('LEHNE').staunt = false; f('LEHNE').atem = 1; f('LEHNE').g.traverse(m => { if (m.userData.ro15 !== undefined) m.renderOrder = m.userData.ro15; });
  A?.striche15?.zeig(null); for (const n of ['gasse15', 'leute15', 'mutter15', 'lampe15', 'fern15']) A?.[n]?.zurueck?.();
}
B.raeumer.add(raeume15);

/* ---------- the shots ---------- */
/* sets of their own, far away from the street: never a pan, always a cut */
const FERN = new Set(['reihen15', 'wort15', 'gilt15', 'guss15', 'mutter15', 'lampe15', 'huegel15', 'draht15', 'auto15']);
export const schnitt15 = () => !!K.Q?.schnitt15;
export function einstellung15(name, zack) {
  if (!hier()) return name; const Q = K.Q, vor = Q.schuss; neben(name === 'tafel' && Q.ort15, zack); if (!VORN15.has(name)) Q.hinten15 = false; const E = einstellung14(name, zack); Q.schnitt15 = FERN.has(name) !== FERN.has(vor) || FERN.has(name) && name !== vor; Q.lehne15 = !!Q.getragen15; if (!SCHUSS11[name]) return E;
  K.L().weg(); Q.form = null; r().fern.koepfe(false); /* nobody sits in the cars: they are all on the meadow */ licht15(name, Q.formular15 === 4); if (name === 'echo15' && szene() === 'gasse' && !zack) { /* he is nearly gone, and is pulled back while he is being asked to stay */ K.hin('OPA', { x: 3.1, z: -.7 }); K.geht('OPA', 2.55, .8, 1.5); f('OPA').setz({ ...LAUNE.froh, lookX: 1 }); } if (name === 'reihen15' && szene() === 'versprechen' && Q.formular15 === 4 && !Q.elf15) { Q.elf15 = true; if (!zack) GA().weiss(); } if (szene() === 'ja' && VORN15.has(name)) Q.auf15 ? aufrecht(true) : jawort(); if (name === 'nah15') innig(); if (name === 'auto15') { GA().auto(true); if (Q.geste15) { Q.geste15 = Q.gesteHeld = null; K.haltungen(true); } } for (const o of TEILE()) o.sicht(name); r().funk.imBild(!['mutter15', 'lampe15', 'draht15', 'huegel15', 'guss15', 'auto15'].includes(name)); r().funk.kabel(!['reihen15', 'wort15', 'gilt15', 'lampe15'].includes(name)); folgeMitte(); haelt(true); if (AMTISCH.has(vor) && !AMTISCH.has(name) && !Q.haltung15 && ['tisch', 'held'].includes(Q.funk15)) f(BR).sofort(K.pick(POSE13[BR].ruhe, 'R')); return E;
}

/* ---------- the radio: on the table, in the hand of the bridegroom, of the child, between both mouths, or held out to Kurz ---------- */
/* at the table the flowers hang down, so that they are in front of nobody */
const AMTISCH = new Set(['tisch15', 'ab15', 'echo15', 'stempel15']);
/* the last picture before the word: he stands before all of them, the radio at his mouth, and does not dare yet. As soon as he speaks he looks to the front and stands upright */
function jawort() { const Q = K.Q, b = f(BR); Q.haltung15 = null; b.blume(0, true); f('KURZ').sofort({ ...LAUNE.neutral, lookX: -1, lookY: 0 }); b.sofort({ ...GERADE, lid: .1, browA: 0, browY: .06, lookX: 0, lookY: -.5 }); Q.fest13 = true; }
const aufrecht = zack => { const Q = K.Q; Q.auf15 = true; K.stell(f(BR), { ...GERADE, sq: .05, lid: .05, browA: 0, browY: .14, lookX: 0, lookY: .1 }, zack); };
/* „Opa, bleib bitte neben mir.“ has been read out to everybody. The child looks at its shoes, and Opa at the child */
function innig() { const Q = K.Q; Q.fest13 = true; f('HELD').sofort({ ...K.RUHE.HELD, lookX: -.2, lookY: -1, nod: -.13, lid: .5, browY: -.02, browA: .32 }); f('OPA').sofort({ ...LAUNE.froh, lookX: .8, lookY: -.7, tilt: -.06 }); f(BR).sofort({ ...LAUNE.stutzt, lookX: 1, lookY: 0 }); }
/* beside his mouth, not in front of it */
const NAHM = { ...greift(BR, 'L', -.72, 1.72) }, /* the flowers hang down while two heads are bent over one radio */ TIEF = { ...greift(BR, 'L', -.5, .95), ...greift(BR, 'R', .42, 1.0) }, BEIDE = { ...greift(BR, 'L', -.17, 1.72), ...greift(BR, 'R', .3, 1.2) /* the flowers end below his chin */ };
/* beside the child they hang in front of his own chest */
const unten = () => vorn() ? greift(BR, 'R', .04, .94) : K.pick(TIEF, 'R');
function haelt(zack) {
  const Q = K.Q, w = Q.funk15, b = f(BR); if (!Q.ort15) return; if (Q.getragen15) return traegtIhn(); b.haltung11 = null; /* whatever moved him in between: these arms again */
  if (w === 'held') K.halte(BR, AMTISCH.has(Q.schuss) ? { ...K.pick(TIEF, 'R'), ...Q.haltung15 } : Q.haltung15 ?? null, zack); else if (w === 'braeutigam' || w === 'kurz') { const zuKurz = VORN15.has(Q.schuss) && w === 'kurz'; K.halte(BR, { ...zuKurz ? pose(BR, 'haeltHin', { ...greift(BR, 'L', .5, 1.9), ...K.pick(POSE13[BR].ruhe, 'R') }) : { ...NAHM, ...K.pick(TIEF, 'R') }, ...Q.haltung15 }, zack); }
  else if (w === 'mitte') { K.halte(BR, VORN15.has(Q.schuss) ? Q.haltung15 ?? null : { ...TIEF, ...Q.haltung15 }, zack); const h = f('HELD'); if (!Q.geste15 && !VORN15.has(Q.schuss)) { const x = (h.Z.x + b.Z.x) / 2, s = x < h.Z.x ? 'armL' : 'armR'; Q.gesteHeld = { ...K.reicht('HELD', s, x, 2.3), lookX: Math.sign(b.Z.x - h.Z.x), lookY: .2 }; K.haltungen(zack); } } else K.halte(BR, AMTISCH.has(Q.schuss) || vorn() ? { ...unten(), ...Q.haltung15 } : Q.haltung15 ?? null, zack);
}
function funk(w, zack) {
  const Q = K.Q, F = r().funk, h = f('HELD'), b = f(BR), vor = Q.funk15; Q.funk15 = w; Q.funkHand = false; if (w !== 'held' && w !== 'tisch' && vor === 'held') Q.haltung15 = null; /* he has stopped searching */ if (['held', 'mitte'].includes(vor) && w !== vor) { Q.gesteHeld = null; K.haltungen(zack); K.stell(f('HELD'), { ...K.RUHE.HELD }, zack); }
  if (w === 'held') K.nimmFunk(zack); else if (w === 'mitte') F.zu(h.Z.x > b.Z.x ? h.handL : h.handR, true); else if (w === 'tisch') F.zu(null, true); else F.zu(b.handL, true);
  if (!zack && w !== 'held' && vor !== w) fx.klack(.1); haelt(zack); stimmen();
}
/* where the voice of the radio comes from when it is not to be seen as such */
const stimmen = alt => { alt?.(); const Q = K.Q, s = Q.schuss, quelle = (n, x, y) => R.quelle(n, () => K.am(innerWidth * x, innerHeight * y), { r: innerHeight * .01, nah: true });
  if (s === 'huegel15' || s === 'draht15') { if (Q.fern15) R.quelle(BR, () => K.punkt(...FE().kopf?.() ?? [6.5, 4.6, -3]), { r: innerHeight * .02, nah: true }); }
  if (s === 'lampe15' || s === 'mutter15') { for (const n of ['KURZ', BR, 'HELD', 'OPA']) quelle(n, .04, .3); if (Q.funkStimme) quelle('DRÜBEN', .57, .36); } if (s === 'schild11' || s === 'schild15') quelle('KURZ', .04, .3); if (Fl.offen()) quelle('DRÜBEN', .5, .32) /* above the slate, like his: what is written stays free */; };

/* ---------- he repeats ---------- */
const LINKS = -8; // into the lorry
/* first words of the typed line: the gesture, whom he means it for (a figure or an x), what it causes while he speaks. stumm: TOCK waits for the script */
const ECHO = [
  [/^Keine Angst, sprechen/, 'ruhig', 'OPA', () => freut('OPA')], [/^Nicht Opa, sondern/, 'zeigt', 'OPA', () => f('OPA').setz({ ...LAUNE.stutzt, lookX: Math.sign(f(BR).Z.x - f('OPA').Z.x) })], [/^Halt, das gilt/, 'halt', 'KURZ', null, 'stumm'], [/^Das müssen Sie nicht/, 'mahnt', 'KURZ', () => f('KURZ').setz({ ...LAUNE.stutzt, lookX: -1 }), 'stumm'],
  [/^Kommt alle raus/, 'winkt', LINKS, () => block('heraus')], [/^Wer friert/, 'winkt', LINKS, () => block('draengt')], [/^Und jetzt bitte alle/, 'wringt', LINKS, () => block('wringt')], [/^Opa, bleib bitte/, 'bittet', 'OPA', () => { f('OPA').setz({ ...LAUNE.froh, lookX: -1, lookY: 0 }); K.spaeter(.55, () => f('OPA').setz({ lookX: 1 })); f(BR).impuls({ lean: .16 }); }],
  [/^Sagen Sie ihr bitte/, 'fluestert', 'KURZ', () => zischt()], [/^Etwas lauter/, 'bruellt', 'KURZ', () => bruellt()], [/^Sie sollen nicht brüllen/, 'halt', 'KURZ', null], [/^Das sollen Sie sagen/, 'zeigt', 'OPA', () => freut('OPA')], [/^Danke, Opa/, 'zeigt', 'LEHNE', () => { f('LEHNE').setz({ ...LAUNE.stutzt, lookX: -1, lookY: -.5 }); K.spaeter(.5, () => f('LEHNE').setz({ ...LAUNE.neutral, lookX: -.4, lookY: -1 })); }],
  [/^Lesen Sie einfach/, 'zeigt', 3.2, null], /* all of them giggle once more */ [/^Das war doch gar nicht/, 'halt', 'KURZ', () => LE().lacht()], /* and she lifts the sheet out of his reach */ [/^Bitte nicht weiter/, 'halt', 'KURZ', () => { K.halte('KURZ', { ...greift('KURZ', 'L', -.5, 2.75, 1), ...greift('KURZ', 'R', .55, 1.0), lookX: -.5, lookY: .9, lean: -.06 }, false); fx.papier(.6); }], [/^Das war eigentlich/, 'bittet', 'OPA', null],
  [/^Willst du ihn heiraten/, 'zeigt', 'HELD', null], [/^Nicht ihn, sondern/, 'zeigt', 'HELD', () => f('KURZ').setz({ ...LAUNE.stutzt, lookX: -1 })], [/^Grüßen Sie/, 'winkt', 20, null]
];
/* nobody may smile while Drüben says „Ich? Dich?“: the horror starts at the second word, not after the sentence. The command in the script only waits */
function dich(zack) { const Q = K.Q; if (Q.dich15) return Q.dich15; Q.dich15 = zack ? Promise.resolve() : HELD.entsetzt(false); return Q.dich15; }
/* The first four sentences are four different gestures. The child makes them large, with the arm on the side away from him, and holds them; he is its mirror: the free hand, the flowers stay below. hand: an open palm or a pointing finger */
const VOR = {
  ruhig: { hand: 'flach', held: { ...greift('HELD', 'R', 1.24, .92, 1), lean: .06, tilt: .06 }, echo: { ...greift(BR, 'L', -1.12, 1.3, 1), lean: -.05, tilt: -.08, nod: -.05 } },
  zeigt: { hand: 'finger', held: { ...greift('HELD', 'R', 1.34, 1.72, 1), lean: -.06, lookX: 1 }, echo: { ...greift(BR, 'L', .5, 1.72, 1), lean: -.16, tilt: -.06 } },
  halt: { hand: 'flach', held: { ...greift('HELD', 'R', .82, 1.5, -1), lean: .1, browY: .2 }, echo: { ...greift(BR, 'L', -.8, 1.78, -1), lean: .05, tilt: .06, browY: .26, lid: 0 } },
  mahnt: { hand: 'finger', held: { ...greift('HELD', 'R', .8, 1.66, -1), tilt: -.1 }, echo: { ...greift(BR, 'L', -.7, 2.3, -1), nod: -.06, tilt: .1 } }
}, vorn = () => szene() === 'vorsagen';
/* what a gesture looks like: {held, echo(x)}. The two of the scene at the ear are only in here */
const EIGENE = {
  /* he whispers behind his flowers, so that nobody hears it */ fluestert: { held: { ...greift('HELD', 'R', .5, 1.95), y: .16, lean: -.12, lookX: 1, lookY: .7 }, echo: () => ({ ...greift(BR, 'R', .12, 1.36), tilt: .1, lean: .06, lookX: -.7, lookY: -.3 }) },
  bruellt: { held: { ...greift('HELD', 'R', .85, 2.0), lookX: 1, lookY: .6 }, echo: () => ({ ...greift(BR, 'R', .95, 2.9), sq: .12, lean: -.1, tilt: -.16, nod: .1, lookX: -.4, lookY: .9 }) }
};
/* the child stands between him and the one he means: his arm goes over its head, with flowers or radio and all. d: -1 to the left, 1 to the right */
const ueber = (d, x, y, o = {}) => ({ ...greift(BR, d < 0 ? 'L' : 'R', d * x, y, 1), ...greift(BR, d < 0 ? 'R' : 'L', d * -.5, 1.05), lean: d * -.13, tilt: d * -.08, lookX: d, lookY: .15, fern: true, ...o }), nach = x => x < f(BR).Z.x ? -1 : 1;
const UEBER = { ruhig: x => ueber(nach(x), .92, 2.75, greift(BR, nach(x) < 0 ? 'R' : 'L', nach(x) * -.94, 1.6, 1)), zeigt: x => szene() === 'vorrat' ? { ...greift(BR, 'R', 1.02, 1.05), lean: -.16, tilt: -.1, lookX: 1, lookY: .1 } /* Opa stands close beside him: past his apron, not in front of his face */ : ueber(nach(x), nach(x) < 0 ? .98 : .34, nach(x) < 0 ? 3.0 : 3.2), halt: x => ueber(nach(x), .8, 3.05), bittet: x => ueber(nach(x), .95, 1.8) };
const geste = n => EIGENE[n] ?? GESTE15[n];
const zielX = w => typeof w === 'number' ? w : f(w).Z.x, freut = n => { f(n).setz({ ...LAUNE.froh, lookX: Math.sign(f(BR).Z.x - f(n).Z.x) || 1, lookY: 0 }); f(n).impuls({ nod: .05 }); };
/* the child: with the last key */
function gesteHeld(name) { const Q = K.Q, V = vorn() && VOR[name], G = (V || geste(name))?.held; if (!G || !f('HELD').g.visible) return; Q.geste15 = name; const o = { lookX: Math.sign(f(BR).Z.x - f('HELD').Z.x) || -1, lookY: .4, ...G }, frei = Q.funk15 === 'held' ? 'R' : Q.funk15 === 'mitte' ? f('HELD').Z.x > f(BR).Z.x ? 'L' : 'R' : null; Q.gesteHeld = frei ? { ...Q.gesteHeld ?? K.pick(K.pose('HELD', 'funk'), 'R'), ...ohne(o, frei) } : o; K.haltungen(false); hand15(f('HELD'), 'R', V?.hand); f('HELD').impuls({ sq: .04 }); }
/* the test that resumes at every line looks at everybody at rest: both gestures of a repeated sentence are over half a second later anyway */
export function ruhig15() { const Q = K.Q; if (!hier() || !Q.ort15) return; mimtAus(); leiser(); Q.sucht15?.(); if (Q.ohren15) ohren(null, true); Q.abgang15?.(); if (Q.echo?.an && !f(BR).redet && stempelt()) LE().frau('sitzt', true); /* he has spoken, the next step would put her stamp down */ if (Q.geste15 && !['entsetzt', 'horcht'].includes(Q.geste15) || Q.gesteEcho15 && Q.haltung15 === Q.gesteEcho15) gesteAus(true); }
const ohne = (o, s) => Object.fromEntries(Object.entries(o).filter(([k]) => k !== 'arm' + s && k !== 'fore' + s));
/* the bridegroom, a beat later: the same, to whoever stands there */
function gesteEcho(name, wen) { const Q = K.Q, b = f(BR), x = zielX(wen), links = x < b.Z.x, V = vorn() && VOR[name]; if (V && b.g.visible) { Q.haltung15 = Q.gesteEcho15 = { ...unten(), lookX: Math.sign(x - b.Z.x) || 1, lookY: 0, ...V.echo }; haelt(false); hand15(b, 'L', V.hand); b.impuls({ sq: .04 }); return; } const G = (Math.abs(x - b.Z.x) > 1.7 && MIMT.has(szene()) && UEBER[name] || geste(name)?.echo)?.(x); if (!G || !b.g.visible || Q.mitte15) return; Q.mimt15 = false; Q.haltung15 = { lookX: Math.sign(zielX(wen) - b.Z.x) || 1, lookY: 0, ...Q.funk15 === 'braeutigam' && links && G.fern ? ohne(G, 'R') /* he points with the radio in his hand */ : Q.funk15 === 'braeutigam' || Q.funk15 === 'kurz' ? ohne(G, 'L') : Q.funk15 === 'mitte' ? ohne(G, 'R') : G }; Q.gesteEcho15 = Q.haltung15; haelt(false); b.impuls({ sq: .04 }); }
/* both arms down again */
function gesteAus(zack) { const Q = K.Q; if (Q.ohren15 || Q.zwei15) return; hand15(f('HELD')); hand15(f(BR)); r().striche15?.zeig(null); if (Q.geste15) { Q.geste15 = null; Q.gesteHeld = null; K.haltungen(zack); if (Q.funk15 !== 'held') K.stell(f('HELD'), { ...GERADE, y: K.platz('HELD')?.y ?? 0, ...K.RUHE.HELD }, zack); } if (Q.haltung15 && Q.block15 !== 'rutscht' /* he sits and holds the flowers low */) { Q.haltung15 = null; K.halte(BR, null, zack); K.stell(f(BR), { ...GERADE, ...POSE13[BR].ruhe }, zack); } haelt(zack); }
/* his voice moves it all. e: { name, wen, tut, stumm, an, t0 } */
function echoTick() {
  const Q = K.Q, b = f(BR), e = Q.echo; if (b.redet && e && !e.an) { e.an = true; const lang = Math.max(1, e.t.length * .055), jetzt = g => () => { if (K.Q.echo === e) g(); }; if (Q.geste15 !== e.name) gesteHeld(e.name); K.spaeter(.2, jetzt(() => gesteEcho(e.name, e.wen))); K.spaeter(.2 + lang * .35, jetzt(() => tut(e))); if (stempelt()) LE().frau('schreibt', false); }
  if (!b.redet && Q.redete15) { if (Q.leise15) { Q.leise15 = false; klangfarbe(BR, null); pst(false); } if (e?.an) { tut(e); if (stempelt()) { if (e.stumm) LE().frau('sitzt', false); else tock(false); } Q.echo = null; K.spaeter(.5, () => { if (!K.Q.echo) gesteAus(false); }); } } Q.redete15 = b.redet;
}
const tut = e => { if (e.tat) return; e.tat = true; e.tut?.(); }, stempelt = () => ['vorsagen', 'gasse'].includes(szene());
function tock(zack) { const Q = K.Q; if (zack) return LE().frau('sitzt', true); Q.tock15 = true; return LE().frau('tock', false); }
function zischt() { const g = f(BR); g.impuls({ nod: .04 }); striche15(r()).zeig('zisch'); }
/* he fills his lungs and lets go: the cap of Opa lifts, everybody shuts one eye */
function bruellt() { B.beben(.6); ohren('er'); striche15(r()).zeig('sturm'); f('OPA').impuls({ sq: -.08 }); const M = f('OPA').muetze, y = M?.position.y; if (M) K.lauf(8, (p, i) => { M.position.y = y + [.2, .42, .5, .44, .34, .2, .08, 0][i - 1]; }).then(() => { M.position.y = y; }); }

/* everybody covers his ears, until Drüben has roared back. an: 'er' while he roars, 'drueben' while the answer comes | null. A movement, never a state somebody resumes in */
const OHREN = { HELD: { ...greift('HELD', 'L', -.7, 1.95, 1), ...greift('HELD', 'R', .7, 1.95, 1), sq: -.07, lean: .05 }, OPA: { ...greift('OPA', 'L', -.6, 3.15, 1), ...greift('OPA', 'R', .6, 3.15, 1), sq: -.05 }, LEHNE: { ...greift('LEHNE', 'L', -.84, 2.25), ...greift('LEHNE', 'R', .68, 4.5), tilt: .16, lean: .05 }, KURZ: { ...greift('KURZ', 'L', -.62, 2.2, 1), ...greift('KURZ', 'R', .62, 2.2, 1), sq: -.05 } };
/* Drüben shouts one sentence, and afterwards sounds exactly as before */
function lauter() { K.Q.laut15 ??= { vor: klang('DRÜBEN'), da: false }; klangfarbe('DRÜBEN', { v: 1.5 }); }
function leiser() { const l = K.Q.laut15; if (!l) return; K.Q.laut15 = null; klangfarbe('DRÜBEN', null); if (l.vor) klangfarbe('DRÜBEN', l.vor); }
const lautTick = () => { const l = K.Q.laut15; if (!l) return; if (f('DRÜBEN').redet) l.da = true; else if (l.da) { leiser(); pst(false); } };
function ohren(an, zack) {
  const Q = K.Q; if ((Q.ohren15 ?? null) === an) return; const vor = Q.ohren15; Q.ohren15 = an; LE().ohren(!!an); if (!an) { striche15(r()).zeig(null); K.halte('LEHNE', null, true); befehle14.lehne(['stuhl53'], true); leiser(); pst(false); for (const n of ['OPA', 'KURZ']) { K.halte(n, null, zack); K.stell(f(n), { ...GERADE, ...LAUNE.stutzt, ...K.RUHE[n] }, zack); } Q.geste15 = Q.geste15 ?? 'ohren'; Q.haltung15 = Q.haltung15 ?? {}; f('HELD').sagMund('zu'); gesteAus(zack); return; }
  if (!vor) { for (const n of ['OPA', 'LEHNE', 'KURZ']) if (f(n).g.visible) { K.halte(n, OHREN[n], false); f(n).setz({ ...LAUNE.schreck, lid: .75 }); } Q.geste15 = 'ohren'; Q.gesteHeld = { ...OHREN.HELD, lid: .75, browA: .3 }; K.haltungen(false); f('HELD').sagMund(f('HELD').m.zaehne ? 'zaehne' : 'o'); }
}
/* ---------- the block of wet people. The chairs follow it, and the bridegroom is where his head is ---------- */
const STUEHLE = { gasse: 'reihen', heben: 'hoch', kippen: 'gekippt' }, MITTENDRIN = new Set(['draengt', 'rennt', 'rutscht', 'wringt']);
function folgeMitte() { const Q = K.Q; Q.mitte15 = MITTENDRIN.has(Q.block15); if (!Q.mitte15) return; const m = LE().mitte(), b = f(BR); if (!m) return; Q.platz[BR] = { x: m.x, y: m.y ?? 0, z: m.z }; if (!K.platz(BR)) return; b.sofort({ x: m.x, y: m.y ?? 0 }); b.g.position.set(m.x, m.y ?? 0, m.z); }
/* may be asked for twice: by his voice and by the script. The second one only waits */
function block(w, zack) {
  const Q = K.Q, neu = Q.block15 !== w || zack; if (!neu) return Q.lauf15; const vor = Q.block15; Q.block15 = w; GA().stuehle(STUEHLE[w] ?? (Q.stuehle15 = Q.stuehle15 ?? 'reihen'), zack); Q.stuehle15 = STUEHLE[w] ?? Q.stuehle15; GA().dampf(w === 'gasse'); if (MITTENDRIN.has(vor) && !MITTENDRIN.has(w)) { Q.haltung15 = null; f(BR).sitzt(false, true); } if (w !== 'gurt' && w !== 'heraus') Q.echoZu = false;
  if (zack || w === 'rutscht') f(BR).sitzt(w === 'rutscht', zack); if (w !== 'rutscht') { lachend15(f(BR), false); tief15(f(BR), 0); } if (w === 'wringt') f(BR).sitzt(false, true); const p = LE().block(w, zack); folgeMitte(); if (MITTENDRIN.has(w)) { if (Q.haltung15) K.halte(BR, null, zack), K.stell(f(BR), { ...GERADE, ...POSE13[BR].ruhe }, zack); Q.haltung15 = null; K.halte(BR, Q.funk15 === 'braeutigam' ? NAHM : null, zack); } K.ordne(); if (zack) return; const q = Q; Q.lauf15 = Promise.resolve(p).then(() => { if (K.Q === q) folgeMitte(); }); return Q.lauf15;
}
const flanken = (w, zack) => { K.Q.flanken15 = w; return LE().flanken(w, zack); };
const LEUTE = {
  gurt: z => block('gurt', z),
  /* Lehne plants himself in front of his chairs */
  heraus(z) { K.halte('LEHNE', { ...K.Q.stuhl53 ? greift('LEHNE', 'L', -.84, 2.25) : {}, ...greift('LEHNE', 'R', 1.0, 3.0), lookX: -1, lookY: -.2 }, z); const p = block('heraus', z); if (!z) return Promise.race([p, ruhe(1.4)]); },
  /* that picture is the joke: the child alone in the sun, everybody else in the shade */
  async draengt(z) { const p = block('draengt', z); if (z) return; await p; await ruhe(.6); },
  async rennt(z) { /* Lehne comes after them: they run past his chairs */ K.Q.platz.LEHNE = { x: -5.1, z: -.2 }; const p = block('rennt', z); if (z) return; if (K.Q.schuss === 'wiese15') { K.hin('LEHNE', { x: -9.5, z: -.2 }); K.geht('LEHNE', -5.1, -.2, 1.5); } fx.trappel?.(); f('HELD').setz({ ...LAUNE.schreck, lookX: -1 }); await p; },
  /* a splash, a third of a second of fright, and then they laugh, he first */
  async rutscht(z) { const p = block('rutscht', z), lacht = zz => { const b = f(BR); b.sagMund('froh'); K.Q.haltung15 = greift(BR, 'R', -.02, .95); haelt(zz); tief15(b, .74); K.stell(b, { ...LAUNE.froh, lid: 2, tilt: .1, lookX: 0, lookY: 0 }, zz); lachend15(b, true); }; if (z) return lacht(true); fx.pfumpf?.(-.1); f(BR).sagMund('oh'); K.spaeter(.45, () => { if (K.Q.block15 === 'rutscht') lacht(false); }); await p; await ruhe(.3); },
  /* twice round like a towel, lifted off the ground */
  async wringt(z) { const w = block('wringt', z); if (z) return; const b = f(BR); (async () => { for (let i = 0; i < 2; i++) { b.setz({ sq: .16, tilt: i ? .12 : -.12 }); if (await b.dreht(false) === false) break; } b.setz({ sq: 0, tilt: 0 }); })(); await w; f(BR).dreht(true); },
  gasse(z) { K.halte('LEHNE', null, true); befehle14.lehne(['stuhl53'], true); flanken('schaut', z); return block('gasse', z); },
  /* they stop a hand above the puddles, and Lehne, close to us, cannot believe it */
  async hocke(z) { const l = f('LEHNE'), p = flanken('hocke', z); K.ordne(); l.g.traverse(m => { m.userData.ro15 ??= m.renderOrder; m.renderOrder = m.userData.ro15 + 400; }); l.starr = l.staunt = true; K.stell(l, { lid: -.1, browY: .3, browA: .1, lookX: 1, lookY: -.55 }, true); if (z) return; l.sagMund('o'); await p; }, kichert: z => { flanken('kichert', z); }, /* it happens on her last word. The command holds the picture until somebody speaks */ weich: z => { flanken('weich', z); if (!z) { f(BR).setz({ ...LAUNE.froh, lean: 0, sq: 0, lid: .05 }); return ruhe(.6); } },
  aermel: z => flanken('aermel', z),
  huete(z) { const p = flanken('huete', z); mitMuetze(z); if (!z) { fx.applaus?.(); for (const n of ['OPA', 'HELD', BR]) f(n).setz(LAUNE.froh); } return p && !z ? Promise.race([p, ruhe(.7)]) : undefined; },
  heben(z) { klangfarbe('OPA', null); const p = block('heben', z); K.Q.starr15 = true; K.stell(f('LEHNE'), { ...LAUNE.schreck, lookX: 1, lookY: .5 }, z); if (!z) return Promise.race([p, ruhe(.6)]); },
  kippen(z) { const p = block('kippen', z); if (z) return; p?.catch?.(() => { }); } // it goes on while he runs through it
};

/* ---------- the bridegroom ---------- */
const BRAEUT = {
  async rennt(z) { const Q = K.Q, ziel = { x: szene() === 'vorsagen' ? 1.5 : -1.2, z: 1.2 }, b = f(BR); if (z) { Q.platz[BR] = ziel; return K.hin(BR, ziel); } K.still(); fx.klack(-.8); for (const n of ['HELD', 'OPA', 'KURZ']) f(n).setz({ lookX: -1, lookY: 0 }); const [l] = K.rand(1.2); K.hin(BR, { x: l - .6, z: 1.2 }); b.g.visible = true; b.setz(POSE13[BR].fackel); Q.trippelt = true; K.spaeter(.4, () => b.setz(unten())) /* the flowers are down before he stands beside a face */; const da = await K.geht(BR, ziel.x, ziel.z, 1.25); Q.trippelt = false; if (!da) return; b.setz({ ...GERADE, ...POSE13[BR].ruhe, ...unten() }); b.impuls({ lean: -.24, sq: -.05 }); await ruhe(.15); },
  /* four pockets, and a small gush out of every one */
  async sucht(z) { K.Q.fest13 = true; if (z) { taschen15(f(BR), 4, true); K.Q.haltung15 = pose(BR, 'sucht', { ...greift(BR, 'L', -.62, 1.05), ...greift(BR, 'R', .62, 1.05), lookY: -.8, lookX: 0 }); return haelt(true); } K.still(); /* one pocket is waited for. The others come out while the child is typing already */ const q = K.Q, rest = async von => { for (let i = von; i <= (von === 1 ? 1 : 4); i++) { if (q.sucht15 !== fertig) return; const s = i % 2 ? 'L' : 'R', y = i < 3 ? 1.2 : 1.65; K.Q.haltung15 = { ...greift(BR, s, s === 'L' ? -.52 : .52, y), lookX: s === 'L' ? -.5 : .5, lookY: -.9 }; haelt(false); if (!await ruhe(.1)) return; taschen15(f(BR), i, false); fx.plopp?.(); if (!await ruhe(.24)) return; } }, fertig = () => { if (q.sucht15 !== fertig) return; q.sucht15 = null; if (K.Q === q) BRAEUT.sucht(true); }; q.sucht15 = fertig; await rest(1); if (K.Q === q) rest(2).then(fertig); },
  /* the only sentence he does not repeat. Mouth open, a look at the radio, mouth shut, and he shakes his head */
  async stumm(z) { K.Q.stumm15 = true; if (z) return; const b = f(BR); K.still(); K.Q.echo = null; b.setz({ lookX: .3, lookY: .3, browY: .16, browA: .1 }); b.sagMund('a'); if (!await ruhe(.45)) return; b.setz({ lookX: 1, lookY: -.7 }); if (!await ruhe(.45)) return; b.sagMund('zu'); b.setz({ browY: 0, browA: .2 }); if (!await ruhe(.3)) return; for (const x of [-.16, .16, -.14, .14, 0]) { b.setz({ tilt: x, lookX: x * 4 }); if (!await ruhe(.12)) return; } },
  /* exactly as the child has shaken itself, one beat later */
  async entsetzt(z) { const Q = K.Q; if (z || !Q.vau15) Q.haltung15 = pose(BR, 'entsetzt', { ...greift(BR, 'L', -.95, 3.0), ...greift(BR, 'R', .95, 3.0), lean: .2, lookX: 1, lookY: .3 }); haelt(z); Q.graus = [...Q.graus ?? [], BR]; graus(BR); if (z) return; const vor = Q.vau15; if (vor) { await vor; return ruhe(.5); } /* on the first word of Drüben already: the command only holds it */ fx.flupp?.(-.2); if (!await ruhe(.2)) return; await schuettelt(BR); },
  /* he takes it out of the hand of the child, with both hands and slowly */
  async geraet(z) { const Q = K.Q, b = f(BR), da = zz => { Q.funk15 = 'braeutigam'; Q.gesteHeld = null; K.haltungen(zz); r().funk.zu(b.handL, true); /* now it is serious, also for Kurz: she only looks at the radio */ K.stell(f('KURZ'), { ...LAUNE.neutral, lookX: -1, lookY: 0 }, zz); Q.haltung15 = pose(BR, 'geraet', { ...BEIDE, lookX: 0, lookY: -.6, nod: -.08 }); K.halte(BR, Q.haltung15, zz); LA().haende(BR); stimmen(); }; if (z) return da(true); K.still(); const p = K.wo(r().funk.g); /* with the free hand: the flowers stay below, in front of nobody's face */ K.halte(BR, { ...K.pick(TIEF, 'R'), ...K.reicht(BR, 'armL', p.x, p.y), lookX: 1, lookY: -.4 }, false); if (!await ruhe(.45)) return; da(false); await ruhe(.45); },
  haengt(z) { const Q = K.Q; Q.haltung15 = { ...POSE13[BR].sinkt }; f(BR).blume(3, z); if (Q.funk15 === 'braeutigam') { K.halte(BR, { ...Q.haltung15, ...K.pick(NAHM, 'L') }, z); } else haelt(z); if (!z) return ruhe(.3); },
  /* as much air as the whole sentence needs, and then he may not use it */
  async luft(z) { if (z) return; const b = f(BR), k = f('KURZ'); K.still(); b.setz({ sq: .14, lean: .06, nod: .08, browY: .2, lookX: 0, lookY: .4 }); b.sagMund('a'); if (!await ruhe(.4)) return; k.setz({ ...LAUNE.streng, ...greift('KURZ', 'L', -.95, 1.9), lookX: -1, lookY: 0 }); k.impuls({ nod: -.06 }); if (!await ruhe(.35)) return; b.sagMund('zu'); b.setz({ sq: -.08, lean: 0, nod: -.1, browY: 0, lookX: .8, lookY: -.4 }); fx.wusch?.(0); if (!await ruhe(.25)) return; k.setz({ ...LAUNE.neutral, ...K.RUHE.KURZ }); b.setz({ sq: 0, nod: 0 }); },
  schleifen(z) { const Q = K.Q; Q.schleifen15 = true; Q.haltung15 = null; schleifen15(f(BR), true, z); if (!z) { fx.flupp?.(-.4); f(BR).impuls({ sq: .1 }); f(BR).setz({ ...LAUNE.froh, lookX: 1, lookY: 0 }); return ruhe(.7); } },
  /* through thirteen arches of water, with the sun behind them */
  async laeuft(z) { const Q = K.Q, b = f(BR), g = GA(), weg = () => { Q.laeuft15 = b.tritt = false; Q.weg15 = true; Q.guss15 = null; delete Q.platz[BR]; b.g.visible = false; }; if (z) { g.guss(1); g.bogen(true); weg(); return K.ordne(); } K.still(); Q.laeuft15 = b.tritt = true; Q.haltung15 = null; /* he laughs all the way, eyes shut, and in the air his arms are wide open */ const lauf = { ...POSE13[BR].rennt, lookX: 0, lookY: 0, lean: 0, lid: 2, browY: .24 }, flug = { ...greift(BR, 'L', -1.4, 2.5, 1), ...greift(BR, 'R', 1.4, 2.5, 1), lookX: 0, lookY: .5, lean: 0, lid: 2, browY: .24 }; let luft = null; b.sofort({ ...LAUNE.froh, lean: 0, lid: 2 }); lachend15(b, true); const N = 38; /* the rainbow comes with the jump, while he hangs in the middle of the picture */ if (!await K.lauf(N, (p, i) => { const w = g.guss(p); Q.guss15 = { x: w.x, y: w.y, z: w.z }; Q.platz[BR] ??= {}; b.sagMund(i % 6 < 4 ? 'a' : 'e'); b.sofort({ x: w.x, y: w.y }); b.g.position.set(w.x, w.y, w.z); if (luft !== !!w.sprung) { luft = !!w.sprung; b.tritt = !luft; K.halte(BR, luft ? flug : lauf, i < 2); if (luft) { g.bogen(true); fx.pling?.(); } } if (i % 4 === 0) fx.platsch?.((i % 8 ? .5 : -.5), .8); })) return; b.sagMund('zu'); weg(); g.bogen(true); await K.lauf(4, p => g.faellt(1 - p)); },
  fern(z, n) { klangfarbe('OPA', +n === 2 ? { v: 1.4 } : null); /* he calls it up the hill */ K.Q.fern15 = +n; delete K.Q.platz[BR]; const p = FE().stufe(+n, z); stimmen(); if (!z && +n === 3) return Promise.race([Promise.resolve(p), ruhe(.7)]); /* he goes out of sight while Opa is already speaking */ }
};
const schuettelt = async n => { const a = f(n); for (const x of [.16, -.16, .15, -.14, .1, -.06, 0]) { a.impuls({ tilt: x, lean: x * .4 }); if (!await ruhe(1 / 12)) return; } };

/* Opa stands between two people who scream and do not move: he only looks from one to the other */
async function pendelt() { const Q = K.Q, o = f('OPA'); if (!await ruhe(.9)) return; for (let i = 0; Q.graus && i < 14; i++) { o.setz({ ...LAUNE.stutzt, lookX: i % 2 ? 1 : -1, lookY: -.3, tilt: i % 2 ? -.05 : .05 }); if (!await ruhe(.95) || K.Q !== Q) return; } o.setz({ tilt: 0 }); }

/* ---------- the child in the scene of the wrong proposal ---------- */
const HELD = {
  /* as if it would bite: at the end of the arm, up and away. Disgust at marrying, not at anybody */
  async entsetzt(z) { const Q = K.Q, h = f('HELD'), s = h.Z.x > f(BR).Z.x ? 'L' : 'R', d = s === 'L' ? -1 : 1; Q.geste15 = 'entsetzt'; Q.gesteHeld = pose('HELD', 'entsetzt', { ...greift('HELD', s, d * .75, 2.95), ...greift('HELD', s === 'L' ? 'R' : 'L', -d * .8, 1.7), lean: d * -.24, lookX: d, lookY: 1 }); K.haltungen(z); Q.graus = ['HELD']; graus('HELD'); Q.ohneNote15 = true; /* nobody smiles any more */ f(BR).sagMund('zu'); K.stell(f(BR), { ...LAUNE.neutral, lid: .02, browY: .22, browA: .12 }, z); Q.nah15 ??= Q.platz.HELD; const weit = { x: Q.nah15.x + .85, z: Q.nah15.z }; if (z) { Q.platz.HELD = weit; return K.hin('HELD', weit); } /* a whole step back, the radio stays at the end of the arm */ K.geht('HELD', weit.x, weit.z, .3); for (const n of ['OPA', 'KURZ']) f(n).setz({ ...LAUNE.schreck, lookX: Math.sign(weit.x - f(n).Z.x) }); pendelt(); fx.flupp?.(.2); if (!await ruhe(.2)) return; await schuettelt('HELD'); },
  /* for once both do the same in the same moment: they breathe out, and the child comes back */
  async puh(z) { const Q = K.Q; Q.ohneNote15 = true; let zurueck = null; Q.graus = null; if (Q.nah15) { const p = Q.nah15; Q.nah15 = null; if (z) { Q.platz.HELD = p; K.hin('HELD', p); } else zurueck = p; } for (const n of ['HELD', BR]) f(n).sagMund('zu'); Q.geste15 = Q.gesteHeld = null; Q.haltung15 = null; K.haltungen(z); K.halte(BR, null, z); K.stell(f(BR), { ...GERADE, ...POSE13[BR].ruhe, lookX: 1, lookY: -.5 }, z); K.stell(f('HELD'), { ...GERADE, ...K.RUHE.HELD }, z); for (const n of ['OPA', 'LEHNE']) K.stell(f(n), { ...LAUNE.neutral }, z); haelt(z); Q.fest13 = true; if (z) { for (const n of ['HELD', BR]) f(n).sofort({ lid: .1, browA: 0, browY: 0 }); return; } for (const n of ['HELD', BR]) { f(n).sagMund('o'); f(n).setz({ sq: -.1, lid: .8, browY: 0, browA: 0 }); } fx.wusch?.(0); if (!await ruhe(.55)) return; if (zurueck) { await K.geht('HELD', zurueck.x, zurueck.z, .35); if (K.Q !== Q) return; } for (const n of ['HELD', BR]) { f(n).sagMund('zu'); f(n).setz({ sq: 0, lid: .1 }); } haelt(false); /* only now: the reach is measured on the upright body */ }
};

/* ---------- Lehne carries the last one there is ---------- */
/* stiff and level, the radio still at his mouth */
function traegtIhn() { const l = f('LEHNE'), b = f(BR), x = l.g.position.x - 1.55, y = l.g.position.y + 2.05, z = l.g.position.z + .3; b.g.rotation.z = -Math.PI / 2; b.quer = true; b.sofort({ x, y }); b.g.position.set(x, y, z); K.Q.platz[BR] = { x, y, z }; K.halte(BR, { ...pose(BR, 'funk', NAHM), ...K.pick(POSE13[BR].ruhe, 'R'), lean: 0, tilt: 0, nod: 0, lookX: 0, lookY: .3 }, true); }
const TRAG = { ...greift('LEHNE', 'L', -.84, 2.25), ...greift('LEHNE', 'R', .55, 2.05) };
const LEHNE = {
  reihen: z => { K.Q.stuehle15 = 'reihen'; return GA().stuehle('reihen', z); },
  async hebt(z) { const Q = K.Q, l = f('LEHNE'), nimmt = zz => { Q.getragen15 = true; Q.echo = Q.haltung15 = null; f(BR).tritt = false; K.halte('LEHNE', pose('LEHNE', 'traegt', TRAG), zz); K.ordne(); traegtIhn(); }; if (z) { Q.platz.LEHNE = { x: (Q.platz[BR]?.x ?? .05) - .95, z: .7 }; K.hin('LEHNE', Q.platz.LEHNE); return nimmt(true); } K.still(); l.setz({ nod: -.14, lookX: 1, lookY: -.4 }); if (!await ruhe(.35)) return; l.setz({ nod: 0 }); if (!await K.geht('LEHNE', f(BR).Z.x - .95, .7, .5)) return; K.halte('LEHNE', { ...TRAG, ...K.reicht('LEHNE', 'armR', f(BR).Z.x - .1, 1.7), lean: -.1 }, false); if (!await ruhe(.3)) return; nimmt(false); fx.wusch?.(-.1); f(BR).setz({ ...LAUNE.stutzt }); l.impuls({ sq: -.06 }); for (const n of ['HELD', 'OPA']) f(n).setz({ ...LAUNE.stutzt, lookX: -1, lookY: .2 }); await ruhe(1.0); /* and the closing curtain */ },
  /* he feels one of the seats, and then looks at his hand: dry */
  async fuehlt(z) { const Q = K.Q, l = f('LEHNE'), ort = { x: -5.75, z: .75 }, stuhl = greift('LEHNE', 'L', -.84, 2.25), fertig = zz => { K.halte('LEHNE', { ...stuhl, ...greift('LEHNE', 'R', .72, 3.5, 1), lookX: .8, lookY: -.5, nod: 0, lean: 0, sq: 0 }, zz); }; if (z) { Q.platz.LEHNE = ort; K.hin('LEHNE', ort); return fertig(true); } K.hin('LEHNE', { x: -6.6, z: .75 }); K.halte('LEHNE', { ...stuhl, lookX: 1, lookY: -.8 }, true); if (!await K.geht('LEHNE', ort.x, ort.z, .4)) return; const o = { lean: -.2, nod: -.2, sq: -.06, lookX: .7, lookY: -1 }; K.halte('LEHNE', { ...stuhl, ...o, ...K.reicht('LEHNE', 'armR', -4.72, .95, undefined, o) }, false); if (!await ruhe(.75)) return; f('LEHNE').setz({ sq: 0 }); fertig(false); await ruhe(.45); },
  /* the final state is known behind the curtain, the way there is shown while it opens (see `vorhang`) */
  stellt(z) { const Q = K.Q; Q.stellt15 = !!z; if (!z) return stelltAb(); }
};
async function stelltAb() {
  const Q = K.Q, l = f('LEHNE'), b = f(BR), seins = { x: -.1, z: 1.2 }, da = K.NUR.tisch15[BR]?.() ?? seins, ziel = { x: da.x, z: da.z } /* where this picture shows him */, heim = { x: -1.5, z: .8 }; Q.stellt15 = false; Q.lehne15 = true; Q.platz.LEHNE = { x: ziel.x - 1.4, z: 1.15 }; B.schuss(einstellung15('ab15', true), true); Q.lehne15 = true; /* further away: Lehne whole, and he is stood up in front of everybody */ K.ordne(); K.hin('LEHNE', Q.platz.LEHNE); K.halte('LEHNE', pose('LEHNE', 'traegt', TRAG), true); Q.getragen15 = true; traegtIhn(); if (!await ruhe(.85)) return;
  const x0 = b.g.position.x, y0 = b.g.position.y; Q.getragen15 = false; /* from here on he is moved by nobody but this */ if (!await K.lauf(9, q => { /* about his feet, from flat over slanting to nearly upright; the feet come down first */ const p = q * q * (3 - 2 * q), u = Math.min(1, p * 1.5); b.g.rotation.z = -Math.PI / 2 * (1 - p) - .16 * p; b.sofort({ x: x0 + (ziel.x - x0) * u, y: y0 * (1 - u) + .3 * (1 - u) }); b.g.position.set(b.P.x, b.P.y, ziel.z + .5); })) return; fx.tock?.(-.1); b.quer = false; Q.platz[BR] = seins; K.hin(BR, ziel); haelt(true); if (!await ruhe(.3)) return;
  K.halte('LEHNE', { ...TRAG, ...K.reicht('LEHNE', 'armR', ziel.x - .3, 3.1) }, false); if (!await ruhe(.25)) return; b.g.rotation.z = 0; fx.klack(-.1); b.impuls({ sq: .1 }); if (!await ruhe(.45)) return; K.halte('LEHNE', null, true); befehle14.lehne(['stuhl53'], true); Q.platz.LEHNE = heim; B.schuss(einstellung15('tisch15', true), true); K.ordne(); /* the cut takes him away: near, he would have no head */
}

/* the horror stays in both faces, whatever is typed or said, until they breathe out: eyes wide open, and the child shows its teeth */
function graus(n) { const a = f(n); if (!a.g.visible) return; a.setz({ lid: -.1, browA: .34, browY: .3 }); if (!a.redet && ['zu', 'grins'].includes(a.mund)) a.sagMund(n === 'HELD' && a.m.zaehne ? 'zaehne' : 'o'); }

/* Lehne, behind everybody else, wipes his eyes with his sleeve */
function geruehrt(zack) { const Q = K.Q; Q.geruehrt15 = true; K.ordne(); K.halte('LEHNE', { ...greift('LEHNE', 'R', .12, 3.95), lookX: -.6, lookY: -.6, nod: -.08, lean: 0 }, true); if (zack) return; (async () => { for (let i = 0; i < 6; i++) { if (!await ruhe(.24) || K.Q !== Q) return; f('LEHNE').impuls({ armR: i % 2 ? .1 : -.1, nod: .02 }); } })(); }

/* the lorry throws the only shadow of the morning, and he stands in it as well: that is why nobody gets warm */
const SCHATTEN = '#a9bad4';
function toent(a, an) { if (!!a.toent15 === !!an) return; a.toent15 = !!an; a.g.traverse(m => { if (!m.material?.color) return; m.userData.hell15 ??= m.material.color.getHex(); if (an) m.material.color.set(SCHATTEN); else m.material.color.setHex(m.userData.hell15); }); }
function schattig() { const Q = K.Q, b = f(BR); toent(b, ['gasse15', 'wiese15'].includes(Q.schuss) && ['heraus', 'draengt', 'rennt'].includes(Q.block15) && b.g.position.x < (Q.schuss === 'wiese15' ? -4 : -4.7)); }

/* Beside the board: his head at its right edge, his hand runs along the line he reads. The board makes room */
function neben(an, zack) { const Q = K.Q; if (!!Q.liest15 === !!an) return; Q.liest15 = !!an; Fl.versetzt(an ? [-.36, .76] : null); Fl.zeigt15(null); const b = f(BR); tropft15(b, false); ich15(b, false); if (an) { K.ordne(); b.setz({ ...LAUNE.froh, lookX: -1, lookY: 0 }); } }
/* what he reads he looks at: the largest thing first. On the board the small print lights up when he comes to it */
function liest() { const Q = K.Q, b = f(BR); if (szene() !== 'vorrat') return; if (Q.schuss === 'zaun15') b.setz({ lookX: 1, lookY: .45, tilt: -.08, browY: .16 }); if (!Q.liest15) return; const n = Q.tafel15?.length ?? 0, t = b.redet ? gesagt(BR) : '', klein = /Nur solange/.test(t); /* the line, the small one below, or himself */ Fl.kleingedruckt(klein); b.setz({ lookX: -1, lookY: klein ? -.7 : .3 - n * .2, tilt: n === 3 ? .1 : -.05 }); if (b.redet) Fl.zeigt15(n === 3 ? null : klein ? 9 : /^„Heute:?.?$/.test(t) || t.length < 3 && n === 1 ? 0 : n, t.length); else Fl.zeigt15(null); if (n === 1 && /nass/.test(t)) tropft15(b, true); if (n > 1) tropft15(b, false); if (n === 3 && /einer/.test(t)) { ich15(b, true); b.setz({ ...LAUNE.froh, tilt: .14, lookX: -1, lookY: -.7 }); } }
/* what can be read in the bubble of somebody who is speaking */
const gesagt = n => f(n).redet ? [...document.querySelectorAll('#blasen .blase:not(.weg) .p span')].reduce((s, q) => q.className ? s : s + q.textContent, '') : '';
/* What happens on a certain word, not after the sentence. Whatever lasts is also said by the command behind the sentence: here it only begins earlier. [who, what is in the bubble, what happens] */
const BEI = {
  gasse: [['LEHNE', /^So nass kommt mir keiner an m/, () => { LE().kette('schuld'); const b = f(BR); b.sagMund('zu'); lachend15(b, false); b.setz({ ...LAUNE.traurig, lookX: -1, lookY: .9, tilt: 0 }); }], ['OPA', /^Dann stelle ich mich mal g/, () => nachHinten(false)], ['OPA', /^Gern\. Ich habe ja z/, () => zweiSeiten(false)]],
  versprechen: [['KURZ', /^„Wer friert.*Sonne/, () => flanken('weich', false)], ['DRÜBEN', /^Sie sagt: Wund.*: We/, () => flanken('aermel', false)]],
  ja: [['DRÜBEN', /^Ich\? D/, () => dich(false)], ['DRÜBEN', /^Den /, () => { K.Q.vau15 = BRAEUT.entsetzt(false); }], ['DRÜBEN', /Puh/, () => puh()], ['DRÜBEN', /^Ja/, () => { if (K.Q.schuss === 'lampe15') { LA().strahlt(); fx.pling?.(); } }], ['DRÜBEN', /^Verstanden.*Ja/, () => freundlich()], ['KURZ', /^G/, () => freundlich()]],
  schleifen: [['KURZ', /^Ich überhole n/, () => { f('KURZ').setz({ ...LAUNE.glaubt, lid: .3, browA: 0, browY: .07, tilt: .07 }); }]]
};
const beiWort = () => { const Q = K.Q; for (const [n, wort, tu] of BEI[szene()] ?? []) if (f(n).redet && !Q.bei15.has(wort) && wort.test(gesagt(n))) { Q.bei15.add(wort); tu(); } };
const puh = () => K.Q.puh15 ??= HELD.puh(false);
/* Kurz, as friendly as she gets: straight eyebrows, open eyes, and the smallest smile there is */
const freundlich = zack => K.stell(f('KURZ'), { ...LAUNE.neutral, lid: .24, browA: .05, browY: .1, tilt: .05, lookX: -1, lookY: 0 }, zack);
/* two steps, politely */
function nachHinten(zack) { const Q = K.Q; if (Q.hinten15 && !zack) return Q.geht15; const alt = Q.platz.OPA; Q.hinten15 = true; if (zack || !VORN15.has(Q.schuss)) return K.ordne(); const z = K.NUR.reihen15.OPA(); return Q.geht15 = K.geht('OPA', z.x, z.z, 1.1).then(() => { if (K.Q === Q && Q.hinten15 && VORN15.has(Q.schuss)) Q.platz.OPA = alt; }); }
/* one arm for each of them */
function zweiSeiten(zack) { const Q = K.Q; if (Q.zwei15 && !zack) return; Q.zwei15 = true; const o = f('OPA'), h = f('HELD'), b = f(BR); K.halte('OPA', { ...greift('OPA', 'L', -.82, 1.72), ...greift('OPA', 'R', .82, 1.72), lookX: 1, lookY: -.5, tilt: -.05 }, zack); Q.gesteHeld = { ...greift('HELD', 'L', -.82, 1.4, 1), lookX: -1, lookY: .7 }; K.haltungen(zack); Q.geste15 = null; Q.haltung15 = Q.gesteEcho15 = { ...greift(BR, 'R', .6, 1.4), lookX: 1, lookY: .2 }; haelt(zack); K.stell(b, LAUNE.glaubt, zack); b.sagMund('zu'); if (!zack) { o.impuls({ sq: .05 }); h.impuls({ sq: .04 }); b.impuls({ sq: .04 }); } }
function loslassen(zack) { const Q = K.Q; if (!Q.zwei15) return; Q.zwei15 = false; K.halte('OPA', null, zack); K.stell(f('OPA'), { ...GERADE, ...K.RUHE.OPA }, zack); Q.gesteHeld = Q.haltung15 = null; K.haltungen(zack); K.stell(f(BR), { ...GERADE, ...POSE13[BR].ruhe }, zack); haelt(zack); }
/* what he reads he looks at:

/* ---------- every frame ---------- */
function tick(n, alt) {
  alt?.(n); const Q = K.Q; if (!hier() || !Q.ort15) return; for (const o of TEILE()) o.tick?.(n); liest(); beiWort(); lautTick(); tropfTick15(f(BR), n); if (f(BR).lacht15) lachend15(f(BR)); if (Q.mitte15) folgeMitte(); if (Q.graus) for (const w of Q.graus) graus(w); if (Q.ohren15) { if (f('DRÜBEN').redet) Q.ohren15 = 'drueben'; else if (Q.ohren15 === 'drueben') ohren(null, false); } schattig(); striche15(r()).tick(n); if (Q.getragen15) { const w = f('LEHNE').g.position, b = f(BR); if (Math.abs(b.g.position.x - w.x + 1.55) > .01) traegtIhn(); } echoTick();
  const b = f(BR), h = f('HELD'); if (b.g.visible && !b.redet && !Q.haltung15 && !Q.fest13 && !Q.getragen15 && !Q.mitte15 && !Q.schleifen15 && h.g.visible) b.setz({ lookX: Math.max(-1, Math.min(1, h.Z.x - b.Z.x)), lookY: -.45 }); // to the mouth of the child, always
  if (VORN15.has(Q.schuss) && szene() === 'ja' && b.redet && !Q.auf15) aufrecht(false); if (Q.auf15) b.setz({ lid: .05, lookX: 0, lookY: .1 }); if (Q.laeuft15 && n % 2 === 0) b.impuls({ lean: n % 4 ? -.05 : .05 });
}
const schutz = () => { const Q = K.Q, L = [...schutz15(Q) ?? []]; /* the slate is held up in front of everything: what is written on it stays readable */ if (szene() === 'vorrat' && Fl.offen()) L.push([-2.6, 6.5, .5, 4, 0, 300]); if (Q.ohren15) { const x = f(BR).Z.x; L.push([x - .3, x + 1.9, .9, 3, 1.1, 90]); } if (!FERN.has(Q.schuss) && !Q.getragen15) for (const n of [BR, 'HELD', 'OPA']) { const a = f(n), p = a.g.position; if (a.g.visible) L.push(Q.graus?.includes(n) ? n === 'HELD' ? [p.x - .5, p.x + 1.3, .7, 3, p.z, 90] : [p.x - 1.1, p.x + 1.1, 1.3, 3.4, p.z, 90] : [p.x - .55, p.x + .55, p.y + (n === 'HELD' ? 1.4 : 1.8), p.y + (n === 'OPA' ? 4 : 3.3), p.z, 40]); } if (Q.getragen15) { const p = f(BR).g.position; L.push([p.x - .1, p.x + 4, p.y - .6, p.y + .8, p.z, 30]); } return L; };

const TEXT15 = ['Ein Bräutigam, leicht nass.', 'Morgen wieder trocken.', 'Nur noch einer.'];
export const befehle15 = {
  ...befehle14,
  ort(a, zack, regie) {
    befehle14.ort(['strasse', 'nachher'], zack, regie); genutzt = true; const Q = K.Q, alt = { tick: Q.tick, stimmen: Q.stimmen, schutz: Q.schutz }; for (const o of TEILE()) o.zurueck?.(); K.halte(BR, null, true); schleifen15(f(BR), false, true); taschen15(f(BR), 0, true); r().voegel('weg', true); r().voegelLeer?.(true);
    Object.assign(Q, { ort15: true, huhnWeg: true, block15: null, flanken15: 'schaut', formular15: 0, lampe15: 3, funk15: 'tisch', stuehle15: null, fern15: 0, theke: false, horchen: false, einstellung: einstellung15, tick: i => tick(i, alt.tick), stimmen: () => stimmen(alt.stimmen), schutz: () => [...alt.schutz?.() ?? [], ...schutz()] }); if (r().huhn11) r().huhn11.g.visible = false; GA().kasten(true); { const v = szene() === 'vorrat'; Fl.vorgedruckt(v); GA().zaun(v); Q.zaun15 = v; Q.tafel15 = v ? [] : null; Q.bei15 = new Set(); /* what has been written there stays there */ GA().tafel(Q.tafel15 ?? (['versprechen', 'ja', 'schleifen'].includes(szene()) && laufend()?.merk?.includes?.('tafel') ? TEXT15 : null)); } haende15(f(BR)); haende15(f('HELD')); ring15(f(BR), szene() === 'schleifen'); /* the open side of the lorry, and the shade it throws */
  },
  auf(a, zack, regie) { const g = befehle14.auf(a, zack, regie); if (a[0] === BR) { K.Q.weg15 = false; K.Q.haltung15 = null; f(BR).haltung11 = null; haelt(true); } return g; },
  rueck(a, zack, regie) { const Q = K.Q; loslassen(zack); if (a[0] === BR && Q.mitte15) return; const g = befehle14.rueck(a, zack, regie); if (a[0] === BR || a[0] === 'HELD') haelt(zack); return g; }, // inside the block he goes where it goes
  async vorhang(a, zack, regie) { const p = regie.vorhang([a[0]]); if (a[0] === 'auf' && K.Q.stellt15) { const q = stelltAb(); await p; return q; } /* first he is put down like a chair, then somebody speaks */ if (a[1] === 'los' && !zack) return ruhe(.2); return p; },
  stimme(a, zack, regie) { const g = befehle14.stimme(a, zack, regie); if (a[0] === 'DRÜBEN') klangfarbe('DRÜBEN', { hoch: 620, tief: 3400 }); stimmen(); return g; },
  funk: (a, zack) => funk(a[0] ?? (K.Q.formular15 === 4 && szene() === 'versprechen' ? 'kurz' : 'braeutigam'), zack),
  leute: (a, zack) => LEUTE[a[0]](zack),
  braeutigam: (a, zack) => (BRAEUT[a[0]] ?? (() => befehle14.braeutigam(a, zack)))(zack, a[1]),
  lehne: (a, zack) => (LEHNE[a[0]] ?? (() => befehle14.lehne(a, zack)))(zack),
  held: (a, zack) => a[0] === 'entsetzt' ? zack ? (dich(true), HELD.entsetzt(true)) : dich(false) : zack || a[0] !== 'puh' ? HELD[a[0]](zack) : puh().then(() => ruhe(.6)),
  /* the stamp. When his voice has done it already there is nothing left to do */
  async frau(a, zack) { const Q = K.Q; if (szene() === 'ja') { geruehrt(zack); aufrecht(zack); freundlich(zack); } if (zack) { if (szene() === 'ja') mitMuetze(true); return tock(true); } if (Q.tock15) { Q.tock15 = false; return; } if (szene() === 'vorsagen') { K.still(); if (!await ruhe(.3)) return; } tock(false); Q.tock15 = false; if (szene() === 'ja') { mitMuetze(false); return; } await ruhe(szene() === 'vorsagen' ? .4 : .1); },
  /* the bell in the radio: everybody stops and listens to it */
  ton(a, zack, regie) { if (zack) return; if (a[0] === 'glocke') { K.still(); const x = K.wo(r().funk.g).x; for (const n of ['OPA', 'KURZ', 'HELD', BR]) if (f(n).g.visible) { f(n).setz({ ...LAUNE.stutzt, lookX: Math.max(-1, Math.min(1, x - f(n).Z.x)), lookY: .1 }); f(n).impuls({ sq: .05 }); } } return regie.ton(a); },
  formular(a, zack) { const n = a[0] === 'rolle' ? 'rolle' : +a[0]; K.Q.formular15 = n; if (n === 'rolle') LE().frau('rolle', zack); GA().formular(n, zack); },
  /* Kurz reads: her finger goes down one line, the line gets dark, its stamp beats once. Only then she speaks */
  async kurz(a, zack, regie) { if (a[0] !== 'liest') return befehle14.kurz(a, zack, regie); const i = +a[1], k = f('KURZ'); /* what his voice was still about to do happens now, not in the middle of her line */ if (K.Q.echo) K.Q.echo.tat = true; if (i === 2) flanken('stutzt', zack); GA().zeile(i); traegt('KURZ', k.handL, 'blatt'); K.halte('KURZ', { ...pose('KURZ', 'liest', { ...greift('KURZ', 'L', -.3, 1.5) }), ...greift('KURZ', 'R', .1, 1.95 - i * .1), lookX: -.2, lookY: -.7 }, zack); if (zack) return; K.still(); await ruhe(.3); },
  lampe(a, zack) { if (a[0] === 'zuckt') { if (zack) return; lauter(); if (K.Q.ohren15) pst(true); LA().zuckt(); r().nacht13?.blinkt?.(true); /* he holds the roaring thing away from himself, and Kurz puts her hand over the small lamp */ if (K.Q.ohren15) { const b = f(BR), k = f('KURZ'), x = b.Z.x + .62; striche15(r()).zeig('drueben'); K.Q.haltung15 = { ...greift(BR, 'L', .62, 1.75), ...greift(BR, 'R', .85, 2.6), lean: .14, tilt: .1, lookX: 1, lookY: -.2 }; haelt(false); K.halte('KURZ', { ...K.reicht('KURZ', 'armL', x + .12, 2.0), ...K.pick(OHREN.KURZ, 'R'), lean: .2, lookX: -1, lookY: .1 }, false); } f('KURZ').setz({ ...LAUNE.schreck, lookX: -1 }); return ruhe(.3).then(() => { r().nacht13?.blinkt?.(!!f('DRÜBEN').redet); }); } K.Q.lampe15 = +a[0]; LA().stufe(+a[0], zack); },
  /* the screw alone, three jerks, and the nut alone in the sun */
  async mutter(a, zack) { const m = MU(), da = () => traegt('KURZ', f('KURZ').handR, 'mutter'); if (zack) { m.stufe(2, true); return da(); } K.still(); m.stufe(0, true); if (!await ruhe(1)) return; await Promise.race([Promise.resolve(m.stufe(1, false)), ruhe(1.2)]); m.stufe(2, false); da(); await ruhe(.6); },
  leise() { K.Q.leise15 = true; klangfarbe(BR, { v: .45 }); },
  opa: (a, zack) => { if (a[0] === 'hinten') return nachHinten(zack); if (a[0] === 'zwischen') return zweiSeiten(zack); if (a[0] === 'muetze') { mitMuetze(zack); if (!zack) { f('OPA').setz({ ...LAUNE.froh, nod: -.12, lookX: 1, lookY: -.4 }); if (K.Q.schuss === 'nah15') { gesteAus(false); f('HELD').setz({ ...LAUNE.froh, lookX: -1, lookY: .9, nod: .04 }); } return ruhe(.6); } return; } return befehle14.opa(a, zack); },
  koepfe(a, zack, regie) {
    const Q = K.Q; if (a[0] !== BR) { for (const n of ['OPA', 'KURZ', 'LEHNE', BR]) if (f(n).g.visible) K.stell(f(n), { ...LAUNE.stutzt, lookX: Math.sign(f('HELD').Z.x - f(n).Z.x), lookY: -.4 }, zack); K.stell(f('HELD'), { ...LAUNE.stutzt, lookX: 0, lookY: 0 }, zack); Q.fest13 = true; return; }
    const p = flanken('aermel', zack); for (const n of ['OPA', 'KURZ', 'HELD']) K.stell(f(n), { lookX: Math.sign(f(BR).Z.x - f(n).Z.x) || 1, lookY: .2 }, zack); Q.haltung15 = pose(BR, 'knoepft', { ...greift(BR, 'L', -.14, 1.5), ...greift(BR, 'R', .14, 1.65), lean: .06, lookX: 0, lookY: 0 }); if (zack) return haelt(true); return (async () => { if (!await ruhe(.15)) return; f(BR).setz(LAUNE.schreck); haelt(false); fx.klack(.1); await Promise.all([p, ruhe(.7)]); })();
  },
  /* it turns its back on him, and he bends round it twice to see the mouth */
  umdreh(a, zack, regie) { loslassen(zack); befehle14.umdreh(a, zack, regie); const Q = K.Q; Q.fest13 = true; if (zack) return; (async () => { const b = f(BR); if (!await ruhe(.25)) return; for (const s of [-1, 1, -1, 1]) { if (Q.haltung15) return; b.setz({ lean: s * -.26, tilt: s * -.1, lookX: 1, lookY: -.3 }); if (!await ruhe(.7)) return; } b.setz({ lean: 0, tilt: 0, lookY: -.6 }); })(); }
};

/* ---------- typed lines ---------- */
const LANG = Object.assign([...SCHUSS15.reihen15], { name: 'lang15' }); LANG[4] -= .85;
export function getippt15(t, zack) {
  const Q = K.Q, h = f('HELD'); mimtAus(); if (/^Er ist jetzt kein/.test(t)) klangfarbe('OPA', { v: 1.19 }); if (Q.ohren15) ohren(null, zack); if (Fl.offen()) stimmen(); if (Q.echo && !zack) Q.echo = null; if (Q.leise15) { Q.leise15 = false; klangfarbe(BR, null); pst(false); } if (Q.geste15 && Q.geste15 !== 'entsetzt') gesteAus(zack);
  const zu = n => K.stell(h, { lookX: Math.sign(f(n).Z.x - h.Z.x) || 1, lookY: n === 'KURZ' ? .1 : .5 }, zack); if (/^(Er hat|Nein, die|Bitte nicht|Das war doch|Er will ja|Er ist jetzt|Dann flüstere|Ich schreibe)/.test(t)) zu('KURZ'); else if (h.g.visible && f(BR).g.visible && !Q.gesteHeld) zu(BR);
  if (/^Hörst du das/.test(t)) { Q.geste15 = 'horcht'; Q.gesteHeld = pose('HELD', 'horcht', { ...greift('HELD', 'R', .72, 2.1), tilt: -.1, lookX: 1, lookY: .7 }); K.haltungen(zack); }
  if (/^Das war eigentlich/.test(t)) K.stell(h, { lookX: 0, lookY: -1, nod: -.1 }, zack);
  /* the lines of the form light up one after the other while the child types (tippt15): the camera bends down to it, so that the strip does not lie on them */
  if (/^Keine Angst, wer friert/.test(t)) { B.schuss(LANG, true); K.stell(f('KURZ'), LAUNE.neutral, zack); }
}
/* the long sentence: with every part of it one more line of the carpet, and the faces grow softer */
const TEIL = [['Keine Angst,', 1], ['wer friert,', 2], ['wenn einer', 3], ['hält ihn', 3], ['und jetzt', 4]];
/* he hangs on the lips of the child: while it types he leans over and his mouth already goes along, without a sound */
function mimt(t, n) { const Q = K.Q, b = f(BR); if (!MIMT.has(szene()) || !b.g.visible || b.redet || Q.mitte15 || Q.getragen15 || !ECHO.some(q => q[0].test(t))) return; Q.mimt15 = true; const d = Math.sign(f('HELD').Z.x - b.Z.x) || 1; b.setz({ lookX: d, lookY: -.7, lean: d * -.09, nod: -.06, browY: .1 }); if (n % 2 === 0) b.sagMund(/[a-zäöüß]/i.test(t[n - 1] ?? '') ? B.mundFuer(t[n - 1]) : 'zu'); }
const MIMT = new Set(['vorsagen', 'gasse', 'ohr', 'vorrat']), mimtAus = () => { const Q = K.Q, b = f(BR); if (!Q.mimt15) return; Q.mimt15 = false; if (!b.redet) b.sagMund('zu'); b.setz({ lean: 0, nod: 0 }); };
export function tippt15(t, n) { mimt(t, n); if (!hier() || !/^Keine Angst, wer friert/.test(t)) return; for (const [w, i] of TEIL) if (n === t.indexOf(w) + w.length) GA().zeile(i); if (n === t.indexOf('Sonne,') + 6) flanken('weich', false); }
export async function nachZeile15(t, zack) {
  const Q = K.Q, e = ECHO.find(q => q[0].test(t)); if (/^Keine Angst, wer friert/.test(t)) { flanken('weich', zack); if (zack) GA().zeile(4, true); return; }
  if (e) { Q.echo = { t, name: e[1], wen: e[2], tut: e[3], stumm: !!e[4] }; if (/^Etwas lauter/.test(t) && !zack) { klangfarbe(BR, { v: 1.5 }); Q.leise15 = true; /* taken back like the whisper */ pst(true); } Q.tock15 = false; if (!zack) gesteHeld(e[1]); return; }
  if (/^Wenn einer/.test(t) && !zack) { gesteHeld('faengt'); K.spaeter(1.1, () => { if (K.Q.geste15 === 'faengt') gesteAus(false); }); }
  if (Q.tafel15 && /^(Ein Bräutigam|Morgen wieder|Nur noch einer)/.test(t)) { GA().tafel(Q.tafel15 = [...Q.tafel15.filter(q => q !== t), t]); Fl.vorgedruckt(true, Q.tafel15); }
  if (/^Dann binden Sie/.test(t)) { funk('tisch', zack); if (zack) return; K.still(); const b = f(BR); K.halte(BR, null, true); b.setz({ ...POSE13[BR].rennt, lean: .26, lookX: -1 }); b.tritt = true; fx.trappel?.(); await K.geht(BR, -13, 2.0, 1.1); b.tritt = false; b.g.visible = false; }
  if (/^Lesen Sie einfach|^Nein, er soll ablesen/.test(t) && !zack) klopft();
}
/* the child does not touch him: it knocks on the board with the chalk, and he looks where it knocks */
let klopfNr = 0;
async function klopft() { /* the board hangs too high for it: it has to jump */ const h = f('HELD'), nr = ++klopfNr; for (let i = 0; i < 3; i++) { K.Q.geste15 = 'klopft'; K.Q.gesteHeld = { ...greift('HELD', 'R', .95, 1.9, 1), ...greift('HELD', 'L', -.8, .7), lean: -.12, lookX: 1, lookY: 1 }; K.haltungen(false); h.impuls({ y: .95, sq: .12 }); if (!await ruhe(.1) || nr !== klopfNr || K.Q.geste15 !== 'klopft') return; fx.klack(.4); if (!await ruhe(.3) || nr !== klopfNr || K.Q.geste15 !== 'klopft') return; } gesteAus(false); h.setz({ lookX: -1 }); }
export const seite15 = () => hier() && ({ reihen15: 'mitte', vorrat15: Fl.offen() ? undefined : 'himmel', lampe15: 'oben' }[K.Q.schuss] ?? false);
/* no marks for a line while two people are horrified, nor for anything that is solemn after it */
export const ohneNote15 = () => hier() && szene() === 'ja' && !!K.Q.ohneNote15;
/* while the child leans away from the radio its keyboard stays on the other side */
tastenSeite(t => hier() && K.Q?.graus && !Fl.offen() ? 'links' : tastenSeite11(t));
/* nothing interrupts while it is solemn, nor while he makes up his mind */
export const ohneHuhn15 = () => hier() && (szene() === 'ja' || szene() === 'versprechen' && K.Q.formular15 === 4 || ['mutter15', 'huegel15', 'draht15', 'auto15'].includes(K.Q.schuss));

/* The hen has gone after the dinosaur. Today it is the stamp that has to be waited for: she breathes on it, slowly, and TOCK. The words are those Opa always says when somebody else is talking */
export const STEMPEL = 'Moment, die Dame stempelt noch!'; const mal = { lauf: null, n: 0 };
export async function ablenkung15() {
  const q = K.Q, vor = q.schuss; R.stille(true); await ruhe(.2); if (K.Q !== q) return; q.ente = true; B.schuss(einstellung15('tisch15', true), true); LE().frau('schreibt', false); await R.sag('OPA', 'prueft', HUHN.frage); B.st.sus = .75;
  await tippe(STEMPEL, { verdacht: 0, milde: true, start: 'Schnell, sag etwas!', fuss: 'Schnell, sag etwas!' }); R.stille(true); const oft = mal.lauf === laufend() ? ++mal.n : (mal.lauf = laufend(), mal.n = 1); await ruhe(oft === 1 ? .35 : .1); LE().frau('tock', false); if (oft === 1) await ruhe(.5); await R.sag('OPA', 'glaubt', HUHN.antwort, { weiter: oft === 1 }); R.stille(true); B.st.sus = 0;
  if (K.Q !== q) return; LE().frau('sitzt', true); B.schuss(einstellung15(vor, true), true); q.ente = false;
}
/* the state in short, for the test that resumes at every line */
export const zustand15 = () => { const Q = K.Q, A = r(), da = hier(); return zustand14() + JSON.stringify({ q: ['block15', 'flanken15', 'formular15', 'lampe15', 'funk15', 'stuehle15', 'schleifen15', 'fern15', 'getragen15', 'weg15'].map(k => Q[k] || 0), teile: da && ['gasse15', 'leute15', 'mutter15', 'lampe15', 'fern15'].map(n => A[n]?.zustand?.() ?? 0) }); };
