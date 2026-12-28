// Episode 15 „Ja. Ende.“: the stage commands of the script. The street of episode 11 on the morning after the rain; what is not in here is done by regie14.js to regie11.js, `kern` is the way in.
// Sets and shots are in gasse15.js, the block of wet people in leute15.js, postures, ribbons, pockets and close-ups in dinge15.js. Here is only when and who.
// The bridegroom repeats what the child says. Everything about it hangs on his own voice (`echoTick`), not on the script: with the last key the child makes a gesture, he makes the same one a beat later to the wrong person, the woman writes while he speaks,
// what the sentence causes begins while he is still speaking, and TOCK falls on his last word. The command in the script behind it only says what the stage looks like from then on, and waits if it is not finished.
// Each command gets its arguments, zack (final state at once) and the commands of folge.js.
import * as Fl from './flaechen.js';
import * as B from './buehne.js';
import * as R from './regie.js';
import { fx } from './ton.js';
import { LAUNE } from './figuren.js';
import { greift } from './figuren11.js';
import { klangfarbe } from './stimme.js';
import { tippe } from './tippen.js';
import { HUHN } from './texte.js';
import { laufend } from './folge.js';
import { SCHUSS11, kern as K } from './regie11.js';
import { traegt } from './regie12.js';
import { befehle14, einstellung14, zustand14 } from './regie14.js';
import { TRAGEN } from './dinge12.js';
import { POSE13 } from './figuren13.js';
import { X15, XH, SCHUSS15, NUR15, NAH15, schutz15, licht15, gasse15 } from './gasse15.js';
import { leute15 } from './leute15.js';
import { POSE15, GESTE15, schleifen15, taschen15, mutter15, lampe15, fern15, TRAGEN15 } from './dinge15.js';

const BR = 'BRÄUTIGAM', f = n => B.fig[n], r = () => B.st.ort(), hier = () => B.ortIst() === 'strasse', szene = () => laufend()?.szene, ruhe = s => K.ruhe(s);
const GA = () => gasse15(r()), LE = () => leute15(r()), MU = () => mutter15(r()), LA = () => lampe15(r()), FE = () => fern15(r()), TEILE = () => [GA(), LE(), MU(), LA(), FE()];
Object.assign(TRAGEN, TRAGEN15); for (const n in SCHUSS15) SCHUSS15[n].name = n; Object.assign(SCHUSS11, SCHUSS15); Object.assign(K.NUR, NUR15(() => K.Q));
/* Lehne is taller than the picture at the table: only when he brings somebody he is in it. When he is moved, his head looks over the people at the end of the aisle */
{ const nah = K.NUR.reihen15.LEHNE; K.NUR.reihen15.LEHNE = () => K.Q.geruehrt15 && K.Q.platz?.LEHNE ? { x: X15 + 2.75, y: 0, z: -6 } : nah(); K.NUR.huegel15 = { OPA: () => K.Q.platz?.OPA ? { x: XH - 4.0, y: -1.15, z: 3.1 } : null, HELD: () => K.Q.platz?.HELD ? { x: XH - 2.65, y: -.8, z: 3.3 } : null }; K.NUR.tisch15 = { ...K.NUR.tisch15, LEHNE: () => K.Q.lehne15 && K.Q.platz?.LEHNE ? K.Q.platz.LEHNE : null }; }
for (const n of NAH15) K.NAH.add(n);
/* upright again. Not `y`: on the hill the floor is lower */
const GERADE = { lean: 0, sq: 0, nod: 0, tilt: 0 };
const mitMuetze = zack => { const o = f('OPA'); o.muetzeAb(true, zack); if (zack) { const h = o.inHand?.('muetze') ?? 'R'; o.sofort(greift('OPA', h, h === 'L' ? -.6 : .62, 1.62)); } };
const pose = (n, wie, sonst) => POSE15[n]?.[wie] ?? sonst ?? {};

/* undone whenever the place is cleared */
let genutzt = false;
function raeume15() {
  if (!genutzt) return; genutzt = false; const A = r(), b = f(BR); Fl.vorgedruckt(false); schleifen15(b, false, true); taschen15(b, 0, true); klangfarbe(BR, null); b.quer = b.tritt = false; b.g.rotation.z = 0; b.sitzt(false, true); f('OPA').muetzeAb(false, true); f('LEHNE').starr = false; f('LEHNE').atem = 1;
  for (const n of ['gasse15', 'leute15', 'mutter15', 'lampe15', 'fern15']) A?.[n]?.zurueck?.();
}
B.raeumer.add(raeume15);

/* ---------- the shots ---------- */
/* sets of their own, far away from the street: never a pan, always a cut */
const FERN = new Set(['reihen15', 'mutter15', 'lampe15', 'huegel15', 'draht15', 'auto15']);
export const schnitt15 = () => !!K.Q?.schnitt15;
export function einstellung15(name, zack) {
  if (!hier()) return name; const Q = K.Q, vor = Q.schuss, E = einstellung14(name, zack); Q.schnitt15 = FERN.has(name) !== FERN.has(vor) || FERN.has(name) && name !== vor; Q.lehne15 = !!Q.getragen15; if (!SCHUSS11[name]) return E;
  K.L().weg(); Q.form = null; r().fern.koepfe(false); /* nobody sits in the cars: they are all on the meadow */ licht15(name); if (name === 'auto15') { GA().auto(true); if (Q.geste15) { Q.geste15 = Q.gesteHeld = null; K.haltungen(true); } } for (const o of TEILE()) o.sicht(name); r().funk.imBild(!['mutter15', 'lampe15', 'draht15', 'huegel15', 'guss15', 'auto15'].includes(name)); r().funk.kabel(!['reihen15', 'lampe15'].includes(name)); folgeMitte(); haelt(true); if (vor === 'tisch15' && name !== vor && !Q.haltung15 && ['tisch', 'held'].includes(Q.funk15)) f(BR).sofort(K.pick(POSE13[BR].ruhe, 'R')); return E;
}

/* ---------- the radio: on the table, in the hand of the bridegroom, of the child, between both mouths, or held out to Kurz ---------- */
/* beside his mouth, not in front of it */
const NAHM = { ...greift(BR, 'L', -.72, 1.72) }, /* the flowers hang down while two heads are bent over one radio */ TIEF = { ...greift(BR, 'L', -.5, .95), ...greift(BR, 'R', .42, 1.0) }, BEIDE = { ...greift(BR, 'L', -.17, 1.72), ...greift(BR, 'R', .17, 1.72) };
function haelt(zack) {
  const Q = K.Q, w = Q.funk15, b = f(BR); if (!Q.ort15) return; if (Q.getragen15) return traegtIhn(); b.haltung11 = null; /* whatever moved him in between: these arms again */
  if (w === 'held') K.halte(BR, Q.schuss === 'tisch15' ? { ...K.pick(TIEF, 'R'), ...Q.haltung15 } : Q.haltung15 ?? null, zack); else if (w === 'braeutigam' || w === 'kurz') { const zuKurz = Q.schuss === 'reihen15' && w === 'kurz'; K.halte(BR, { ...zuKurz ? pose(BR, 'haeltHin', { ...greift(BR, 'L', .5, 1.9), ...K.pick(POSE13[BR].ruhe, 'R') }) : { ...NAHM, ...K.pick(TIEF, 'R') }, ...Q.haltung15 }, zack); }
  else if (w === 'mitte') { K.halte(BR, Q.schuss === 'reihen15' ? Q.haltung15 ?? null : { ...TIEF, ...Q.haltung15 }, zack); const h = f('HELD'); if (!Q.geste15 && Q.schuss !== 'reihen15') { const x = (h.Z.x + b.Z.x) / 2, s = x < h.Z.x ? 'armL' : 'armR'; Q.gesteHeld = { ...K.reicht('HELD', s, x, 2.3), lookX: Math.sign(b.Z.x - h.Z.x), lookY: .2 }; K.haltungen(zack); } } else K.halte(BR, Q.schuss === 'tisch15' ? { ...K.pick(TIEF, 'R'), ...Q.haltung15 } : Q.haltung15 ?? null, zack);
}
function funk(w, zack) {
  const Q = K.Q, F = r().funk, h = f('HELD'), b = f(BR), vor = Q.funk15; Q.funk15 = w; Q.funkHand = false; if (w !== 'held' && w !== 'tisch' && vor === 'held') Q.haltung15 = null; /* he has stopped searching */ if (['held', 'mitte'].includes(vor) && w !== vor) { Q.gesteHeld = null; K.haltungen(zack); K.stell(f('HELD'), { ...K.RUHE.HELD }, zack); }
  if (w === 'held') K.nimmFunk(zack); else if (w === 'mitte') F.zu(h.Z.x > b.Z.x ? h.handL : h.handR, true); else if (w === 'tisch') F.zu(null, true); else F.zu(b.handL, true);
  if (!zack && w !== 'held' && vor !== w) fx.klack(.1); haelt(zack); stimmen();
}
/* where the voice of the radio comes from when it is not to be seen as such */
const stimmen = alt => { alt?.(); const Q = K.Q, s = Q.schuss, quelle = (n, x, y) => R.quelle(n, () => K.am(innerWidth * x, innerHeight * y), { r: innerHeight * .01, nah: true });
  if (s === 'huegel15' || s === 'draht15') { if (Q.fern15) R.quelle(BR, () => K.punkt(...FE().kopf?.() ?? [6.5, 4.6, -3]), { r: innerHeight * .02, nah: true }); }
  if (s === 'lampe15' || s === 'mutter15') { for (const n of ['KURZ', BR, 'HELD', 'OPA']) quelle(n, .04, .3); if (Q.funkStimme) quelle('DRÜBEN', .5, .42); } if (s === 'schild11') quelle('KURZ', .04, .3); if (Fl.offen()) quelle('DRÜBEN', .5, .32) /* above the slate, like his: what is written stays free */; };

/* ---------- he repeats ---------- */
const LINKS = -8; // into the lorry
/* first words of the typed line: the gesture, whom he means it for (a figure or an x), what it causes while he speaks. stumm: TOCK waits for the script */
const ECHO = [
  [/^Keine Angst, sprechen/, 'ruhig', 'OPA', () => freut('OPA')], [/^Nicht Opa, sondern/, 'zeigt', 'OPA', () => f('OPA').setz({ ...LAUNE.stutzt, lookX: Math.sign(f(BR).Z.x - f('OPA').Z.x) })], [/^Halt, das gilt/, 'halt', 'KURZ', null, 'stumm'], [/^Das müssen Sie nicht/, 'zeigt', 'KURZ', () => f('KURZ').setz({ ...LAUNE.stutzt, lookX: -1 }), 'stumm'],
  [/^Kommt alle raus/, 'winkt', LINKS, () => block('heraus')], [/^Wer friert/, 'winkt', LINKS, () => block('draengt')], [/^Und jetzt bitte alle/, 'wringt', LINKS, () => block('wringt')], [/^Opa, bleib bitte/, 'bittet', 'OPA', () => { f('OPA').setz({ ...LAUNE.froh, lookX: -1, lookY: 0 }); K.spaeter(.55, () => f('OPA').setz({ lookX: 1 })); }],
  [/^Sagen Sie ihr bitte/, 'fluestert', 'KURZ', () => zischt()], [/^Etwas lauter/, 'bruellt', 'KURZ', () => bruellt()], [/^Sie sollen nicht brüllen/, 'halt', 'KURZ', null], [/^Das sollen Sie sagen/, 'zeigt', 'OPA', () => freut('OPA')], [/^Danke, Opa/, 'zeigt', 'LEHNE', () => { f('LEHNE').setz({ ...LAUNE.stutzt, lookX: -1, lookY: -.5 }); K.spaeter(.5, () => f('LEHNE').setz({ ...LAUNE.neutral, lookX: -.4, lookY: -1 })); }],
  [/^Lesen Sie einfach/, 'zeigt', 'KURZ', null], [/^Das war doch gar nicht/, 'halt', 'KURZ', null], [/^Bitte nicht weiter/, 'halt', 'KURZ', null], [/^Das war eigentlich/, 'bittet', 'OPA', null],
  [/^Willst du ihn heiraten/, 'zeigt', 'HELD', null], [/^Nicht ihn, sondern/, 'zeigt', 'HELD', () => f('KURZ').setz({ ...LAUNE.stutzt, lookX: -1 })], [/^Grüßen Sie/, 'winkt', 20, null]
];
/* nobody may smile while Drüben says „Ich? Dich?“: the horror starts at the second word, not after the sentence. The command in the script only waits */
function dich(zack) { const Q = K.Q; if (Q.dich15) return Q.dich15; Q.dich15 = zack ? Promise.resolve() : HELD.entsetzt(false); return Q.dich15; }
/* what a gesture looks like: {held, echo(x)}. The two of the scene at the ear are only in here */
const EIGENE = {
  fluestert: { held: { ...greift('HELD', 'R', .5, 1.95), y: .16, lean: -.12, lookX: 1, lookY: .7 }, echo: () => ({ ...greift(BR, 'R', .34, 2.62), tilt: .08, lookX: .4, lookY: -.5 }) },
  bruellt: { held: { ...greift('HELD', 'R', .85, 2.0), lookX: 1, lookY: .6 }, echo: () => ({ sq: .1, lean: .1, nod: .1, lookX: .5, lookY: .2 }) }
};
const geste = n => EIGENE[n] ?? GESTE15[n];
const zielX = w => typeof w === 'number' ? w : f(w).Z.x, freut = n => { f(n).setz({ ...LAUNE.froh, lookX: Math.sign(f(BR).Z.x - f(n).Z.x) || 1, lookY: 0 }); f(n).impuls({ nod: .05 }); };
/* the child: with the last key */
function gesteHeld(name) { const Q = K.Q, G = geste(name)?.held; if (!G || !f('HELD').g.visible) return; Q.geste15 = name; const o = { lookX: Math.sign(f(BR).Z.x - f('HELD').Z.x) || -1, lookY: .4, ...G }, frei = Q.funk15 === 'held' ? 'R' : Q.funk15 === 'mitte' ? f('HELD').Z.x > f(BR).Z.x ? 'L' : 'R' : null; Q.gesteHeld = frei ? { ...Q.gesteHeld ?? K.pick(K.pose('HELD', 'funk'), 'R'), ...ohne(o, frei) } : o; K.haltungen(false); f('HELD').impuls({ sq: .04 }); }
/* the test that resumes at every line looks at everybody at rest: both gestures of a repeated sentence are over half a second later anyway */
export function ruhig15() { const Q = K.Q; if (!hier() || !Q.ort15) return; Q.abgang15?.(); if (Q.echo?.an && !f(BR).redet && stempelt()) LE().frau('sitzt', true); /* he has spoken, the next step would put her stamp down */ if (Q.geste15 && !['entsetzt', 'horcht'].includes(Q.geste15) || Q.gesteEcho15 && Q.haltung15 === Q.gesteEcho15) gesteAus(true); }
const ohne = (o, s) => Object.fromEntries(Object.entries(o).filter(([k]) => k !== 'arm' + s && k !== 'fore' + s));
/* the bridegroom, a beat later: the same, to whoever stands there */
function gesteEcho(name, wen) { const Q = K.Q, b = f(BR), G = geste(name)?.echo?.(zielX(wen)); if (!G || !b.g.visible || Q.mitte15) return; Q.haltung15 = { lookX: Math.sign(zielX(wen) - b.Z.x) || 1, lookY: 0, ...Q.funk15 === 'braeutigam' || Q.funk15 === 'kurz' ? ohne(G, 'L') : Q.funk15 === 'mitte' ? ohne(G, 'R') : G }; Q.gesteEcho15 = Q.haltung15; haelt(false); b.impuls({ sq: .04 }); }
/* both arms down again */
function gesteAus(zack) { const Q = K.Q; if (Q.geste15) { Q.geste15 = null; Q.gesteHeld = null; K.haltungen(zack); if (Q.funk15 !== 'held') K.stell(f('HELD'), { ...GERADE, y: K.platz('HELD')?.y ?? 0, ...K.RUHE.HELD }, zack); } if (Q.haltung15) { Q.haltung15 = null; K.halte(BR, null, zack); K.stell(f(BR), { ...GERADE, ...POSE13[BR].ruhe }, zack); } haelt(zack); }
/* his voice moves it all. e: { name, wen, tut, stumm, an, t0 } */
function echoTick() {
  const Q = K.Q, b = f(BR), e = Q.echo; if (b.redet && e && !e.an) { e.an = true; const lang = Math.max(1, e.t.length * .055), jetzt = g => () => { if (K.Q.echo === e) g(); }; if (Q.geste15 !== e.name) gesteHeld(e.name); K.spaeter(.2, jetzt(() => gesteEcho(e.name, e.wen))); K.spaeter(.2 + lang * .35, jetzt(() => tut(e))); if (stempelt()) LE().frau('schreibt', false); }
  if (!b.redet && Q.redete15) { if (Q.leise15) { Q.leise15 = false; klangfarbe(BR, null); } if (e?.an) { tut(e); if (stempelt()) { if (e.stumm) LE().frau('sitzt', false); else tock(false); } Q.echo = null; K.spaeter(.5, () => { if (!K.Q.echo) gesteAus(false); }); } } Q.redete15 = b.redet;
}
const tut = e => { if (e.tat) return; e.tat = true; e.tut?.(); }, stempelt = () => ['vorsagen', 'gasse'].includes(szene());
function tock(zack) { const Q = K.Q; if (zack) return LE().frau('sitzt', true); Q.tock15 = true; return LE().frau('tock', false); }
function zischt() { const g = f(BR); g.impuls({ nod: .04 }); }
/* he fills his lungs and lets go: the cap of Opa lifts, everybody shuts one eye */
function bruellt() { B.beben(.6); for (const n of ['OPA', 'HELD', 'LEHNE', 'KURZ']) if (f(n).g.visible) f(n).setz({ ...LAUNE.schreck, lid: .8 }); f('OPA').impuls({ sq: -.08 }); const M = f('OPA').muetze, y = M?.position.y; if (M) K.lauf(8, (p, i) => { M.position.y = y + [.2, .42, .5, .44, .34, .2, .08, 0][i - 1]; }).then(() => { M.position.y = y; }); }

/* ---------- the block of wet people. The chairs follow it, and the bridegroom is where his head is ---------- */
const STUEHLE = { gasse: 'reihen', heben: 'hoch', kippen: 'gekippt' }, MITTENDRIN = new Set(['draengt', 'rennt', 'rutscht', 'wringt']);
function folgeMitte() { const Q = K.Q; Q.mitte15 = MITTENDRIN.has(Q.block15); if (!Q.mitte15) return; const m = LE().mitte(), b = f(BR); if (!m) return; Q.platz[BR] = { x: m.x, y: m.y ?? 0, z: m.z }; if (!K.platz(BR)) return; b.sofort({ x: m.x, y: m.y ?? 0 }); b.g.position.set(m.x, m.y ?? 0, m.z); }
/* may be asked for twice: by his voice and by the script. The second one only waits */
function block(w, zack) {
  const Q = K.Q, neu = Q.block15 !== w || zack; if (!neu) return Q.lauf15; const vor = Q.block15; Q.block15 = w; GA().stuehle(STUEHLE[w] ?? (Q.stuehle15 = Q.stuehle15 ?? 'reihen'), zack); Q.stuehle15 = STUEHLE[w] ?? Q.stuehle15; GA().dampf(w === 'gasse'); if (MITTENDRIN.has(vor) && !MITTENDRIN.has(w)) { Q.haltung15 = null; f(BR).sitzt(false, true); } if (w !== 'gurt' && w !== 'heraus') Q.echoZu = false;
  if (zack || w === 'rutscht') f(BR).sitzt(w === 'rutscht', zack); if (w === 'wringt') f(BR).sitzt(false, true); const p = LE().block(w, zack); folgeMitte(); if (MITTENDRIN.has(w)) { if (Q.haltung15) K.halte(BR, null, zack), K.stell(f(BR), { ...GERADE, ...POSE13[BR].ruhe }, zack); Q.haltung15 = null; K.halte(BR, Q.funk15 === 'braeutigam' ? NAHM : null, zack); } K.ordne(); if (zack) return; const q = Q; Q.lauf15 = Promise.resolve(p).then(() => { if (K.Q === q) folgeMitte(); }); return Q.lauf15;
}
const flanken = (w, zack) => { K.Q.flanken15 = w; return LE().flanken(w, zack); };
const LEUTE = {
  gurt: z => block('gurt', z),
  /* Lehne plants himself in front of his chairs */
  heraus(z) { K.halte('LEHNE', { ...K.Q.stuhl53 ? greift('LEHNE', 'L', -.84, 2.25) : {}, ...greift('LEHNE', 'R', 1.0, 3.0), lookX: -1, lookY: -.2 }, z); const p = block('heraus', z); if (!z) return Promise.race([p, ruhe(1.4)]); },
  /* that picture is the joke: the child alone in the sun, everybody else in the shade */
  async draengt(z) { const p = block('draengt', z); if (z) return; await p; await ruhe(.6); },
  async rennt(z) { const p = block('rennt', z); if (z) return; fx.trappel?.(); f('HELD').setz({ ...LAUNE.schreck, lookX: -1 }); await p; },
  async rutscht(z) { const p = block('rutscht', z); if (z) return; fx.pfumpf?.(-.1); await p; await ruhe(.3); },
  async wringt(z) { const w = block('wringt', z); if (z) return; await w; }, // his feet turn too, see `dreht` below
  gasse(z) { K.halte('LEHNE', null, true); befehle14.lehne(['stuhl53'], true); flanken('schaut', z); return block('gasse', z); },
  hocke: z => flanken('hocke', z), kichert: z => { flanken('kichert', z); }, weich: z => { flanken('weich', z); if (!z) f(BR).setz({ ...LAUNE.froh, lean: 0 }); },
  aermel: z => flanken('aermel', z),
  huete(z) { const p = flanken('huete', z); mitMuetze(z); if (!z) { fx.applaus?.(); for (const n of ['OPA', 'HELD', BR]) f(n).setz(LAUNE.froh); } return p && !z ? Promise.race([p, ruhe(.7)]) : undefined; },
  heben(z) { const p = block('heben', z); K.Q.starr15 = true; K.stell(f('LEHNE'), { ...LAUNE.schreck, lookX: 1, lookY: .5 }, z); if (!z) return Promise.race([p, ruhe(.6)]); },
  kippen(z) { const p = block('kippen', z); if (z) return; p?.catch?.(() => { }); } // it goes on while he runs through it
};

/* ---------- the bridegroom ---------- */
const BRAEUT = {
  async rennt(z) { const Q = K.Q, ziel = { x: -1.2, z: 1.2 }, b = f(BR); if (z) { Q.platz[BR] = ziel; return K.hin(BR, ziel); } K.still(); fx.klack(-.8); for (const n of ['HELD', 'OPA', 'KURZ']) f(n).setz({ lookX: -1, lookY: 0 }); const [l] = K.rand(1.2); K.hin(BR, { x: l - .6, z: 1.2 }); b.g.visible = true; b.setz(POSE13[BR].fackel); Q.trippelt = true; const da = await K.geht(BR, ziel.x, ziel.z, 1.25); Q.trippelt = false; if (!da) return; b.setz({ ...GERADE, ...POSE13[BR].ruhe }); b.impuls({ lean: -.24, sq: -.05 }); await ruhe(.15); },
  /* four pockets, and a small gush out of every one */
  async sucht(z) { K.Q.fest13 = true; if (z) { taschen15(f(BR), 4, true); K.Q.haltung15 = pose(BR, 'sucht', { ...greift(BR, 'L', -.62, 1.05), ...greift(BR, 'R', .62, 1.05), lookY: -.8, lookX: 0 }); return haelt(true); } K.still(); for (let i = 1; i <= 4; i++) { const s = i % 2 ? 'L' : 'R', y = i < 3 ? 1.2 : 1.65; K.Q.haltung15 = { ...greift(BR, s, s === 'L' ? -.52 : .52, y), lookX: s === 'L' ? -.5 : .5, lookY: -.9 }; haelt(false); if (!await ruhe(.1)) return; taschen15(f(BR), i, false); fx.plopp?.(); if (!await ruhe(.24)) return; } BRAEUT.sucht(true); },
  /* the only sentence he does not repeat. Mouth open, a look at the radio, mouth shut, and he shakes his head */
  async stumm(z) { K.Q.stumm15 = true; if (z) return; const b = f(BR); K.still(); K.Q.echo = null; b.setz({ lookX: .3, lookY: .3, browY: .16, browA: .1 }); b.sagMund('a'); if (!await ruhe(.45)) return; b.setz({ lookX: 1, lookY: -.7 }); if (!await ruhe(.45)) return; b.sagMund('zu'); b.setz({ browY: 0, browA: .2 }); if (!await ruhe(.3)) return; for (const x of [-.16, .16, -.14, .14, 0]) { b.setz({ tilt: x, lookX: x * 4 }); if (!await ruhe(.12)) return; } },
  /* exactly as the child has shaken itself, one beat later */
  async entsetzt(z) { const Q = K.Q; Q.haltung15 = pose(BR, 'entsetzt', { ...greift(BR, 'L', -.95, 3.0), ...greift(BR, 'R', .95, 3.0), lean: .2, lookX: 1, lookY: .3 }); haelt(z); Q.graus = [...Q.graus ?? [], BR]; graus(BR); if (z) return; fx.flupp?.(-.2); if (!await ruhe(.22)) return; await schuettelt(BR); },
  /* he takes it out of the hand of the child, with both hands and slowly */
  async geraet(z) { const Q = K.Q, b = f(BR), da = zz => { Q.funk15 = 'braeutigam'; Q.gesteHeld = null; K.haltungen(zz); r().funk.zu(b.handL, true); Q.haltung15 = pose(BR, 'geraet', { ...BEIDE, lookX: 0, lookY: -.6, nod: -.08 }); K.halte(BR, Q.haltung15, zz); LA().haende(BR); stimmen(); }; if (z) return da(true); K.still(); const p = K.wo(r().funk.g); K.halte(BR, { ...K.reicht(BR, 'armR', p.x, p.y), lookX: 1, lookY: -.4 }, false); if (!await ruhe(.45)) return; da(false); await ruhe(.45); },
  haengt(z) { const Q = K.Q; Q.haltung15 = { ...POSE13[BR].sinkt }; f(BR).blume(3, z); if (Q.funk15 === 'braeutigam') { K.halte(BR, { ...Q.haltung15, ...K.pick(NAHM, 'L') }, z); } else haelt(z); if (!z) return ruhe(.3); },
  /* as much air as the whole sentence needs, and then he may not use it */
  async luft(z) { if (z) return; const b = f(BR), k = f('KURZ'); K.still(); b.setz({ sq: .14, lean: .06, nod: .08, browY: .2, lookX: 0, lookY: .4 }); b.sagMund('a'); if (!await ruhe(.55)) return; k.setz({ ...LAUNE.streng, ...greift('KURZ', 'L', -.95, 1.9), lookX: -1, lookY: 0 }); k.impuls({ nod: -.06 }); if (!await ruhe(.45)) return; b.sagMund('zu'); b.setz({ sq: -.08, lean: 0, nod: -.1, browY: 0, lookX: .8, lookY: -.4 }); fx.wusch?.(0); if (!await ruhe(.35)) return; k.setz(K.RUHE.KURZ); b.setz({ sq: 0, nod: 0 }); },
  schleifen(z) { const Q = K.Q; Q.schleifen15 = true; Q.haltung15 = null; schleifen15(f(BR), true, z); if (!z) { fx.flupp?.(-.4); f(BR).impuls({ sq: .1 }); f(BR).setz({ ...LAUNE.froh, lookX: 1, lookY: 0 }); return ruhe(.7); } },
  /* through thirteen arches of water, with the sun behind them */
  async laeuft(z) { const Q = K.Q, b = f(BR), g = GA(), weg = () => { Q.laeuft15 = b.tritt = false; Q.weg15 = true; delete Q.platz[BR]; }; if (z) { g.guss(1); g.bogen(true); weg(); return K.ordne(); } K.still(); Q.laeuft15 = b.tritt = true; Q.haltung15 = null; K.halte(BR, { ...POSE13[BR].rennt, lookX: 1 }, true); b.setz(LAUNE.froh); const N = 32; let bunt = false; /* the rainbow comes while he is still in the middle of the picture */ if (!await K.lauf(N, p => { if (p > .42 && !bunt) { bunt = true; g.bogen(true); } const x = g.guss(p); b.sofort({ x }); b.g.position.x = x; Q.platz[BR] = { x, z: 1.75 }; b.g.position.z = 1.75; if (Math.round(p * N) % 3 === 0) fx.platsch?.(p * 2 - 1); })) return; g.bogen(true); weg(); },
  fern(z, n) { K.Q.fern15 = +n; delete K.Q.platz[BR]; const p = FE().stufe(+n, z); stimmen(); if (!z && +n === 3) return Promise.race([Promise.resolve(p), ruhe(1.7)]); }
};
const schuettelt = async n => { const a = f(n); for (const x of [.16, -.16, .15, -.14, .1, -.06, 0]) { a.impuls({ tilt: x, lean: x * .4 }); if (!await ruhe(1 / 12)) return; } };

/* ---------- the child in the scene of the wrong proposal ---------- */
const HELD = {
  /* as if it would bite: at the end of the arm, up and away. Disgust at marrying, not at anybody */
  async entsetzt(z) { const Q = K.Q, h = f('HELD'), s = h.Z.x > f(BR).Z.x ? 'L' : 'R', d = s === 'L' ? -1 : 1; Q.geste15 = 'entsetzt'; Q.gesteHeld = pose('HELD', 'entsetzt', { ...greift('HELD', s, d * .75, 2.95), ...greift('HELD', s === 'L' ? 'R' : 'L', -d * .8, 1.7), lean: d * -.24, lookX: d, lookY: 1 }); K.haltungen(z); Q.graus = ['HELD']; graus('HELD'); if (z) return; for (const n of ['OPA', 'LEHNE']) f(n).setz({ ...LAUNE.schreck, lookX: Math.sign(h.Z.x - f(n).Z.x) }); fx.flupp?.(.2); if (!await ruhe(.2)) return; await schuettelt('HELD'); },
  /* for once both do the same in the same moment: they breathe out */
  async puh(z) { const Q = K.Q; Q.graus = null; for (const n of ['HELD', BR]) f(n).sagMund('zu'); Q.geste15 = Q.gesteHeld = null; Q.haltung15 = null; K.haltungen(z); K.halte(BR, null, z); K.stell(f(BR), { ...GERADE, ...POSE13[BR].ruhe, lookX: 1, lookY: -.5 }, z); K.stell(f('HELD'), { ...GERADE, ...K.RUHE.HELD }, z); for (const n of ['OPA', 'LEHNE']) K.stell(f(n), { ...LAUNE.neutral }, z); haelt(z); Q.fest13 = true; if (z) { for (const n of ['HELD', BR]) f(n).sofort({ lid: .1, browA: 0, browY: 0 }); return; } for (const n of ['HELD', BR]) { f(n).sagMund('o'); f(n).setz({ sq: -.1, lid: .8, browY: 0, browA: 0 }); } fx.wusch?.(0); if (!await ruhe(.8)) return; for (const n of ['HELD', BR]) { f(n).sagMund('zu'); f(n).setz({ sq: 0, lid: .1 }); } }
};

/* ---------- Lehne carries the last one there is ---------- */
/* stiff and level, the radio still at his mouth */
function traegtIhn() { const l = f('LEHNE'), b = f(BR), x = l.g.position.x - 1.55, y = l.g.position.y + 2.05, z = l.g.position.z + .3; b.g.rotation.z = -Math.PI / 2; b.quer = true; b.sofort({ x, y }); b.g.position.set(x, y, z); K.Q.platz[BR] = { x, y, z }; K.halte(BR, { ...pose(BR, 'funk', NAHM), ...K.pick(POSE13[BR].ruhe, 'R'), lean: 0, tilt: 0, nod: 0, lookX: 0, lookY: .3 }, true); }
const TRAG = { ...greift('LEHNE', 'L', -.84, 2.25), ...greift('LEHNE', 'R', .55, 2.05) };
const LEHNE = {
  reihen: z => { K.Q.stuehle15 = 'reihen'; return GA().stuehle('reihen', z); },
  async hebt(z) { const Q = K.Q, l = f('LEHNE'), nimmt = zz => { Q.getragen15 = true; Q.echo = Q.haltung15 = null; f(BR).tritt = false; K.halte('LEHNE', pose('LEHNE', 'traegt', TRAG), zz); K.ordne(); traegtIhn(); }; if (z) { Q.platz.LEHNE = { x: -.9, z: .8 }; K.hin('LEHNE', Q.platz.LEHNE); return nimmt(true); } K.still(); l.setz({ nod: -.14, lookX: 1, lookY: -.4 }); if (!await ruhe(.35)) return; l.setz({ nod: 0 }); if (!await K.geht('LEHNE', f(BR).Z.x - .95, .7, .5)) return; K.halte('LEHNE', { ...TRAG, ...K.reicht('LEHNE', 'armR', f(BR).Z.x - .1, 1.7), lean: -.1 }, false); if (!await ruhe(.3)) return; nimmt(false); fx.wusch?.(-.1); f(BR).setz({ ...LAUNE.stutzt }); l.impuls({ sq: -.06 }); await ruhe(1.1); },
  /* the final state is known behind the curtain, the way there is shown while it opens (see `vorhang`) */
  stellt(z) { const Q = K.Q; Q.stellt15 = !!z; if (!z) return stelltAb(); }
};
async function stelltAb() {
  const Q = K.Q, l = f('LEHNE'), b = f(BR), seins = { x: -.1, z: 1.2 }, da = K.NUR.tisch15[BR]?.() ?? seins, ziel = { x: da.x, z: da.z } /* where this picture shows him */, heim = { x: -1.5, z: .8 }; Q.stellt15 = false; Q.lehne15 = true; Q.platz.LEHNE = { x: ziel.x - 1.15, z: .9 }; K.ordne(); K.hin('LEHNE', Q.platz.LEHNE); K.halte('LEHNE', pose('LEHNE', 'traegt', TRAG), true); Q.getragen15 = true; traegtIhn(); if (!await ruhe(.45)) return;
  const x0 = b.g.position.x, y0 = b.g.position.y; if (!await K.lauf(5, p => { b.g.rotation.z = -Math.PI / 2 * (1 - p) - .16 * p; b.sofort({ x: x0 + (ziel.x - x0) * p, y: y0 * (1 - p) }); b.g.position.set(b.P.x, b.P.y, ziel.z); })) return; fx.tock?.(-.1); Q.getragen15 = false; b.quer = false; Q.platz[BR] = seins; K.hin(BR, ziel); haelt(true); if (!await ruhe(.35)) return;
  K.halte('LEHNE', { ...TRAG, ...K.reicht('LEHNE', 'armR', ziel.x - .3, 3.1) }, false); if (!await ruhe(.25)) return; b.g.rotation.z = 0; fx.klack(-.1); if (!await ruhe(.2)) return; K.halte('LEHNE', null, false); befehle14.lehne(['stuhl53'], false); Q.abgang15 = () => { Q.abgang15 = null; if (K.Q !== Q) return; Q.lehne15 = false; Q.platz.LEHNE = heim; K.ordne(); }; K.geht('LEHNE', -5, heim.z, .7).then(() => Q.abgang15?.());
}

/* the horror stays in both faces, whatever is typed or said, until they breathe out: eyes wide open, and the child shows its teeth */
function graus(n) { const a = f(n); if (!a.g.visible) return; a.setz({ lid: -.1, browA: .34, browY: .3 }); if (!a.redet && ['zu', 'grins'].includes(a.mund)) a.sagMund(n === 'HELD' && a.m.zaehne ? 'zaehne' : 'o'); }

/* Lehne, behind everybody else, wipes his eyes with his sleeve */
function geruehrt(zack) { const Q = K.Q; Q.geruehrt15 = true; K.ordne(); K.halte('LEHNE', { ...greift('LEHNE', 'R', .12, 3.95), lookX: -.6, lookY: -.6, nod: -.08, lean: 0 }, true); if (zack) return; (async () => { for (let i = 0; i < 6; i++) { if (!await ruhe(.24) || K.Q !== Q) return; f('LEHNE').impuls({ armR: i % 2 ? .1 : -.1, nod: .02 }); } })(); }

/* ---------- every frame ---------- */
function tick(n, alt) {
  alt?.(n); const Q = K.Q; if (!hier() || !Q.ort15) return; for (const o of TEILE()) o.tick?.(n); if (Q.mitte15) folgeMitte(); if (Q.graus) for (const w of Q.graus) graus(w); if (Q.getragen15) { const w = f('LEHNE').g.position, b = f(BR); if (Math.abs(b.g.position.x - w.x + 1.55) > .01) traegtIhn(); } echoTick(); if (Q.stumm15 && !Q.dich15 && f('DRÜBEN').redet && !Q.wart15) { Q.wart15 = true; K.spaeter(.55, () => { if (K.Q === Q && Q.stumm15) dich(false); }); }
  const b = f(BR), h = f('HELD'); if (b.g.visible && !b.redet && !Q.haltung15 && !Q.fest13 && !Q.getragen15 && !Q.mitte15 && !Q.schleifen15 && h.g.visible) b.setz({ lookX: Math.max(-1, Math.min(1, h.Z.x - b.Z.x)), lookY: -.45 }); // to the mouth of the child, always
  if (Q.laeuft15 && n % 2 === 0) b.impuls({ lean: n % 4 ? -.05 : .05 });
}
const schutz = () => { const Q = K.Q, L = [...schutz15(Q) ?? []]; if (!FERN.has(Q.schuss) && !Q.getragen15) for (const n of [BR, 'HELD', 'OPA']) { const a = f(n), p = a.g.position; if (a.g.visible) L.push(Q.graus?.includes(n) ? n === 'HELD' ? [p.x - .5, p.x + 1.3, .7, 3, p.z, 90] : [p.x - 1.1, p.x + 1.1, 1.3, 3.4, p.z, 90] : [p.x - .55, p.x + .55, p.y + (n === 'HELD' ? 1.4 : 1.8), p.y + (n === 'OPA' ? 4 : 3.3), p.z, 40]); } if (Q.getragen15) { const p = f(BR).g.position; L.push([p.x - .1, p.x + 4, p.y - .6, p.y + .8, p.z, 30]); } return L; };

export const befehle15 = {
  ...befehle14,
  ort(a, zack, regie) {
    befehle14.ort(['strasse', 'nachher'], zack, regie); genutzt = true; const Q = K.Q, alt = { tick: Q.tick, stimmen: Q.stimmen, schutz: Q.schutz }; for (const o of TEILE()) o.zurueck?.(); K.halte(BR, null, true); schleifen15(f(BR), false, true); taschen15(f(BR), 0, true); r().voegel('weg', true); r().voegelLeer?.(true);
    Object.assign(Q, { ort15: true, huhnWeg: true, block15: null, flanken15: 'schaut', formular15: 0, lampe15: 3, funk15: 'tisch', stuehle15: null, fern15: 0, theke: false, horchen: false, einstellung: einstellung15, tick: i => tick(i, alt.tick), stimmen: () => stimmen(alt.stimmen), schutz: () => [...alt.schutz?.() ?? [], ...schutz()] }); if (r().huhn11) r().huhn11.g.visible = false; GA().kasten(true); { const v = szene() === 'vorrat'; Fl.vorgedruckt(v); GA().zaun(v); Q.zaun15 = v; Q.tafel15 = v ? [] : null; GA().tafel(Q.tafel15); } /* the open side of the lorry, and the shade it throws */
  },
  auf(a, zack, regie) { const g = befehle14.auf(a, zack, regie); if (a[0] === BR) { K.Q.weg15 = false; K.Q.haltung15 = null; f(BR).haltung11 = null; haelt(true); } return g; },
  rueck(a, zack, regie) { const Q = K.Q; if (a[0] === BR && Q.mitte15) return; const g = befehle14.rueck(a, zack, regie); if (a[0] === BR || a[0] === 'HELD') haelt(zack); return g; }, // inside the block he goes where it goes
  async vorhang(a, zack, regie) { const p = regie.vorhang([a[0]]); if (a[0] === 'auf' && K.Q.stellt15) { const q = stelltAb(); await p; return q; } /* first he is put down like a chair, then somebody speaks */ if (a[1] === 'los' && !zack) return ruhe(.2); return p; },
  stimme(a, zack, regie) { const g = befehle14.stimme(a, zack, regie); if (a[0] === 'DRÜBEN') klangfarbe('DRÜBEN', { hoch: 620, tief: 3400 }); stimmen(); return g; },
  funk: (a, zack) => funk(a[0] ?? (K.Q.formular15 === 4 && szene() === 'versprechen' ? 'kurz' : 'braeutigam'), zack),
  leute: (a, zack) => LEUTE[a[0]](zack),
  braeutigam: (a, zack) => (BRAEUT[a[0]] ?? (() => befehle14.braeutigam(a, zack)))(zack, a[1]),
  lehne: (a, zack) => (LEHNE[a[0]] ?? (() => befehle14.lehne(a, zack)))(zack),
  held: (a, zack) => a[0] === 'entsetzt' ? zack ? (dich(true), HELD.entsetzt(true)) : dich(false) : HELD[a[0]](zack),
  /* the stamp. When his voice has done it already there is nothing left to do */
  async frau(a, zack) { const Q = K.Q; if (szene() === 'ja') geruehrt(zack); if (zack) { if (szene() === 'ja') mitMuetze(true); return tock(true); } if (Q.tock15) { Q.tock15 = false; return; } if (szene() === 'vorsagen') { K.still(); if (!await ruhe(.3)) return; } tock(false); Q.tock15 = false; if (szene() === 'ja') { mitMuetze(false); return; } await ruhe(szene() === 'vorsagen' ? .4 : .1); },
  formular(a, zack) { const n = a[0] === 'rolle' ? 'rolle' : +a[0]; K.Q.formular15 = n; if (n === 'rolle') LE().frau('rolle', zack); GA().formular(n, zack); },
  /* Kurz reads: her finger goes down one line, the line gets dark, its stamp beats once. Only then she speaks */
  async kurz(a, zack, regie) { if (a[0] !== 'liest') return befehle14.kurz(a, zack, regie); const i = +a[1], k = f('KURZ'); GA().zeile(i); traegt('KURZ', k.handL, 'blatt'); K.halte('KURZ', { ...pose('KURZ', 'liest', { ...greift('KURZ', 'L', -.3, 1.5) }), ...greift('KURZ', 'R', .1, 1.95 - i * .1), lookX: -.2, lookY: -.7 }, zack); if (zack) return; K.still(); await ruhe(.5); },
  lampe(a, zack) { if (a[0] === 'zuckt') { if (zack) return; LA().zuckt(); r().nacht13?.blinkt?.(true); f('KURZ').setz({ ...LAUNE.schreck, lookX: -1 }); return ruhe(.3).then(() => { r().nacht13?.blinkt?.(!!f('DRÜBEN').redet); }); } K.Q.lampe15 = +a[0]; LA().stufe(+a[0], zack); },
  /* the screw alone, three jerks, and the nut alone in the sun */
  async mutter(a, zack) { const m = MU(), da = () => traegt('KURZ', f('KURZ').handR, 'mutter'); if (zack) { m.stufe(2, true); return da(); } K.still(); m.stufe(0, true); if (!await ruhe(1)) return; await Promise.race([Promise.resolve(m.stufe(1, false)), ruhe(1.2)]); m.stufe(2, false); da(); await ruhe(.6); },
  leise() { K.Q.leise15 = true; klangfarbe(BR, { v: .45 }); },
  opa: (a, zack) => { if (a[0] === 'muetze') { mitMuetze(zack); if (!zack) { f('OPA').setz({ ...LAUNE.froh, nod: -.12, lookX: 1, lookY: -.4 }); return ruhe(.4); } return; } return befehle14.opa(a, zack); },
  koepfe(a, zack, regie) {
    const Q = K.Q; if (a[0] !== BR) { for (const n of ['OPA', 'KURZ', 'LEHNE', BR]) if (f(n).g.visible) K.stell(f(n), { ...LAUNE.stutzt, lookX: Math.sign(f('HELD').Z.x - f(n).Z.x), lookY: -.4 }, zack); K.stell(f('HELD'), { ...LAUNE.stutzt, lookX: 0, lookY: 0 }, zack); Q.fest13 = true; return; }
    const p = flanken('aermel', zack); for (const n of ['OPA', 'KURZ', 'HELD']) K.stell(f(n), { lookX: Math.sign(f(BR).Z.x - f(n).Z.x) || 1, lookY: .2 }, zack); Q.haltung15 = pose(BR, 'knoepft', { ...greift(BR, 'L', -.14, 1.5), ...greift(BR, 'R', .14, 1.65), lean: .06, lookX: 0, lookY: 0 }); if (zack) return haelt(true); return (async () => { if (!await ruhe(.55)) return; f(BR).setz(LAUNE.schreck); haelt(false); fx.klack(.1); await Promise.all([p, ruhe(.7)]); })();
  },
  /* it turns its back on him, and he bends round it twice to see the mouth */
  umdreh(a, zack, regie) { befehle14.umdreh(a, zack, regie); const Q = K.Q; Q.fest13 = true; if (zack) return; (async () => { const b = f(BR); if (!await ruhe(.25)) return; for (const s of [-1, 1, -1, 1]) { if (Q.haltung15) return; b.setz({ lean: s * -.26, tilt: s * -.1, lookX: 1, lookY: -.3 }); if (!await ruhe(.7)) return; } b.setz({ lean: 0, tilt: 0, lookY: -.6 }); })(); }
};

/* ---------- typed lines ---------- */
const LANG = Object.assign([...SCHUSS15.reihen15], { name: 'lang15' }); LANG[4] -= .85;
export function getippt15(t, zack) {
  const Q = K.Q, h = f('HELD'); if (Fl.offen()) stimmen(); if (Q.echo && !zack) Q.echo = null; if (Q.leise15) { Q.leise15 = false; klangfarbe(BR, null); } if (Q.geste15 && Q.geste15 !== 'entsetzt') gesteAus(zack);
  const zu = n => K.stell(h, { lookX: Math.sign(f(n).Z.x - h.Z.x) || 1, lookY: n === 'KURZ' ? .1 : .5 }, zack); if (/^(Er hat|Nein, die|Bitte nicht|Das war doch|Er will ja|Er ist jetzt|Dann flüstere|Ich schreibe)/.test(t)) zu('KURZ'); else if (h.g.visible && f(BR).g.visible && !Q.gesteHeld) zu(BR);
  if (/^Hörst du das/.test(t)) { Q.geste15 = 'horcht'; Q.gesteHeld = pose('HELD', 'horcht', { ...greift('HELD', 'R', .72, 2.1), tilt: -.1, lookX: 1, lookY: .7 }); K.haltungen(zack); }
  if (/^Das war eigentlich/.test(t)) K.stell(h, { lookX: 0, lookY: -1, nod: -.1 }, zack);
  /* the lines of the form light up one after the other while the child types (tippt15): the camera bends down to it, so that the strip does not lie on them */
  if (/^Keine Angst, wer friert/.test(t)) B.schuss(LANG, true);
}
/* the long sentence: with every part of it one more line of the carpet, and the faces grow softer */
const TEIL = [['Keine Angst,', 1], ['wer friert,', 2], ['wenn einer', 3], ['hält ihn', 3], ['und jetzt', 4]];
export function tippt15(t, n) { if (!hier() || !/^Keine Angst, wer friert/.test(t)) return; for (const [w, i] of TEIL) if (n === t.indexOf(w) + w.length) GA().zeile(i); if (n === t.indexOf('Sonne,') + 6) flanken('weich', false); }
export async function nachZeile15(t, zack) {
  const Q = K.Q, e = ECHO.find(q => q[0].test(t)); if (/^Keine Angst, wer friert/.test(t)) { flanken('weich', zack); if (zack) GA().zeile(4, true); return; }
  if (e) { Q.echo = { t, name: e[1], wen: e[2], tut: e[3], stumm: !!e[4] }; Q.tock15 = false; if (!zack) gesteHeld(e[1]); return; }
  if (/^Wenn einer/.test(t) && !zack) { gesteHeld('faengt'); K.spaeter(1.1, () => { if (K.Q.geste15 === 'faengt') gesteAus(false); }); }
  if (Q.tafel15 && /^(Ein Bräutigam|Morgen wieder|Nur noch einer)/.test(t)) { GA().tafel(Q.tafel15 = [...Q.tafel15.filter(q => q !== t), t]); Fl.vorgedruckt(true, Q.tafel15); }
  if (/^Dann binden Sie/.test(t)) { funk('tisch', zack); if (zack) return; K.still(); const b = f(BR); K.halte(BR, null, true); b.setz({ ...POSE13[BR].rennt, lean: .26, lookX: -1 }); b.tritt = true; fx.trappel?.(); await K.geht(BR, -13, 2.0, 1.1); b.tritt = false; b.g.visible = false; }
  if (/^Lesen Sie einfach|^Nein, er soll ablesen/.test(t) && !zack) klopft();
}
/* the child does not touch him: it knocks on the board with the chalk, and he looks where it knocks */
let klopfNr = 0;
async function klopft() { const h = f('HELD'), nr = ++klopfNr; for (let i = 0; i < 2; i++) { K.Q.geste15 = 'klopft'; K.Q.gesteHeld = { ...K.reicht('HELD', 'armR', 2.55, i ? 2.9 : 2.6), lookX: 1, lookY: .7 }; K.haltungen(false); if (!await ruhe(.14) || nr !== klopfNr || K.Q.geste15 !== 'klopft') return; fx.klack(.4); K.Q.gesteHeld = { ...K.reicht('HELD', 'armR', 2.4, 2.75), lookX: 1, lookY: .7 }; K.haltungen(false); if (!await ruhe(.12) || nr !== klopfNr || K.Q.geste15 !== 'klopft') return; } gesteAus(false); h.setz({ lookX: -1 }); }
export const seite15 = () => hier() && ({ reihen15: 'himmel', lampe15: 'oben' }[K.Q.schuss] ?? false);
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
