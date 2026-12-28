// Episode 14 „Nur draußen“: the stage commands of the script. The street of episode 11 in the rain and after it, and the lorry of Lehne from the side. What is not in here is done by regie13.js, regie12.js and regie11.js, `kern` is the way in.
// The lorry is a set of its own on the same street (X14): `@ort laderaum` is the street with Q.laster, and places in the script are then measured in the lorry. Sets, people, rain and props are in laderaum14.js, leute14.js, regen14.js and dinge14.js. Here is only when and who.
// The people act as one block: all of them start and stop in the same picture. Each command gets its arguments, zack (final state at once) and the commands of folge.js.
import * as B from './buehne.js';
import * as R from './regie.js';
import { fx } from './ton.js';
import { LAUNE } from './figuren.js';
import { card, put, gruppe } from './papier.js';
import { greift } from './figuren11.js';
import { KLAPPE, KLAPPE_OPA } from './wagen.js';
import { klangfarbe } from './stimme.js';
import { SCHUSS11, kern as K, getippt11, nachZeile11, ablenkung11 } from './regie11.js';
import { traegt } from './regie12.js';
import { befehle13, einstellung13, zustand13 } from './regie13.js';
import { TRAGEN } from './dinge12.js';
import { POSE13 } from './figuren13.js';
import { X13 } from './innen13.js';
import { X14, PLATZ14, SCHUSS14, NUR14, NAH14, schutz14, licht14, laderaum14 } from './laderaum14.js';
import { leute14 } from './leute14.js';
import { regen14 } from './regen14.js';
import { nass14 } from './nass14.js';
import { stuhlhut, TRAGEN14, wolke14, dino14, huhnFuesse, fersen } from './dinge14.js';

const TAKT = 1 / 12, BR = 'BRÄUTIGAM', f = n => B.fig[n], r = () => B.st.ort(), hier = () => B.ortIst() === 'strasse', ruhe = s => K.ruhe(s), pose = (n, wie) => POSE13[n][wie];
const LA = () => laderaum14(r()), LE = () => leute14(r()), RE = () => regen14(r()), W = () => wolke14(r()), DI = () => dino14(r()), NA = () => nass14(r()), henne = () => r().huhn11;
Object.assign(TRAGEN, TRAGEN14); for (const n in SCHUSS14) SCHUSS14[n].name = n; Object.assign(SCHUSS11, SCHUSS14); Object.assign(K.NUR, NUR14(() => K.Q)); K.NUR.kante14 = Object.fromEntries([['HELD', -.25], [BR, .32], ['KURZ', 0], ['OPA', .3]].map(([n, d]) => [n, () => { const p = K.Q.platz[n]; return p ? { ...p, x: p.x + d, y: (p.y ?? 0) + ({ KURZ: .75, OPA: -.75 }[n] ?? 0) } : null; }])); /* Kurz higher up on the ramp: the typed strip lies below the chin */ /* a little apart, so that the woman between them is seen */ /* where he sits is what the bridegroom thinks of */ for (const n of NAH14) K.NAH.add(n);
/* after the rain nobody waits at the ramp: Kurz outside in the sun and Lehne at the back are both in the picture */
/* from nearer: only Lehne, whoever he carries, and whoever already stands in the hold */
K.NUR.trag14 = Object.fromEntries(['LEHNE', 'KURZ', 'OPA', BR].map(n => [n, () => { const Q = K.Q, p = Q.platz[n]; return p && (n === 'LEHNE' || n === 'KURZ' && Q.dichtGetragen || n === 'OPA' && Q.block === 'dach' || p.x > X14 + kante) ? p : null; }]));
/* fat cheeks in the hatch and the child who has said it */
const LUKENAH = Object.assign([X13 + 1.5, 2.72, 6.9, X13 + 1.5, 2.6, 0], { name: 'bank13' });
/* the two who meet at the foot of the ramp */
const AMFUSS = Object.assign([X14 - 7.5, 4.2, 11.4, X14 - 7.5, 3.86, 0], { name: 'trag14' });
/* after the rain: much sky and meadow, Kurz alone in front, and the others small in the dark at the right edge */
const HOF = Object.assign([X14 - 7.1, 3.8, 22.5, X14 - 7.1, 3.5, 0], { name: 'rampe14' });
const IM_LASTER = new Set(['rampe14', 'trag14', 'kasten14', 'kante14', 'saal14']), HUETE = ['OPA', 'KURZ', BR];
const { kante, boden, rampe, bahn, sitz } = PLATZ14, FUSS = rampe[1][0];
/* the ramp: how high somebody stands at x, measured in the lorry */
const hoehe = (x, z = 0) => z >= bahn - .3 || x < FUSS ? 0 : x > kante ? boden : boden * (x - FUSS) / (kante - FUSS);
const imLaster = (x, z) => ({ x: X14 + x, y: hoehe(x, z), z });

/* undone whenever the place is cleared */
let genutzt = false, klappe13 = null, bank13 = null;
function raeume14() {
  if (!genutzt) return; genutzt = false; r().wagen.schild.visible = true; nummer(null, false); for (const i in getragen) getragen[i].visible = false; fx.trommeln?.(0); for (const n of HUETE) stuhlhut(f(n), 'aus', true); f('KURZ').quer = f(BR).quer = false; f('KURZ').g.rotation.z = f(BR).g.rotation.z = 0; backen(false); lauscher(false); if (strahl) strahl.removeFromParent(); f(BR).sitzt(false, true); klangfarbe(BR, null); K.NUR.klappe13 = klappe13; K.NUR.bank13 = bank13;
  const A = r(); for (const n of ['laderaum14', 'leute14', 'regen14', 'wolke14', 'dino14', 'nass14']) A?.[n]?.zurueck?.(); if (A?.huhn11) { A.huhn11.g.visible = true; huhnFuesse(A.huhn11, true, false); }
}
B.raeumer.add(raeume14);

/* ---------- the shots ---------- */
/* second pictures of the same place: they borrow everything of the shot they are named after and only look from somewhere else.
   unten14: the boots of whoever stands on the meadow and what goes by behind them below the vehicles | nah14: child and Kurz, one above the other | tauch14: only the counter, from below which somebody rises | winkt14: the bridegroom on his three chairs | hell14: the lorry a little closer, for the one who nearly has to get off | sturz14: the hold down to the wheels, for whoever has fallen over */
const NEBEN = { unten14: ['ampel11', [-6.15, .78, 4.7, -6.15, 1.0, 0]], nah14: ['theke14', [-2.2, 2.75, 9.6, -2.2, 2.4, 0]], tauch14: ['theke14', [-2.75, 3.1, 7.4, -2.75, 3.15, 0]], winkt14: ['kasten14', [X14 - .5, 4.3, 7.6, X14 - .5, 4.45, 0]], hell14: ['kasten14', [X14 - .7, 4.3, 10.8, X14 - .7, 4.55, 0]], sturz14: ['kasten14', [X14 - .2, 3.3, 12.6, X14 - .2, 3.2, 0]] };
for (const n in NEBEN) SCHUSS11[n] = Object.assign(NEBEN[n][1], { name: NEBEN[n][0] });
export function einstellung14(name, zack) {
  if (hier() && !NEBEN[name] && NEBEN[K.Q.nachEnte]?.[0] === name) name = K.Q.nachEnte; if (hier()) { K.Q.nachEnte = null; K.Q.neben = NEBEN[name] ? name : null; r().wagen.schild.visible = true; } if (NEBEN[name] && hier()) { const n = name; einstellung14(NEBEN[n][0], zack); K.Q.neben = n; r().wagen.schild.visible = n !== 'unten14'; /* it would only be half in the picture */ if (K.Q.theke) { RE().sicht(NEBEN[n][0], NEBEN[n][1]); prasseln(); } return NEBEN[n][1]; }
  if (!hier()) return name; const Q = K.Q, E = einstellung13(name, zack); if (!SCHUSS11[name]) return E; const A = r();
  Q.zuEnde?.(); if (Q.dichtGetragen && !['rampe14', 'trag14'].includes(name)) lassFallen(); A.ampel.rotlicht(false); licht14(name, !!Q.hell); LA().sicht(name); for (const o of [LE(), RE(), W(), DI(), NA()]) o.sicht(name); prasseln(); huhnPlatz(name); if (Q.theke) A.funk.zu(theke(), true); return name === 'rampe14' && Q.hell ? HOF : name === 'trag14' && Q.block === 'dach' ? AMFUSS : name === 'bank13' && Q.presstNah ? LUKENAH : E;
}
/* the radio on the counter of the hatch */
const theke = () => { const A = r(); return A.theke14 ??= gruppe(A.g, KLAPPE[0] + .62, 2.12, -.85); };
/* where the heavy drops burst: on the helmet of Kurz, on the edge of the roof */
const prasseln = () => { const Q = K.Q, s = Q.schuss; if (Q.regen !== 'laut') return RE().prasselt(null); if (Q.hockt14 && ['klappe13', 'theke14'].includes(s)) { const h = f('KURZ'), y = h.g.position.y + h.headY + .72; return RE().prasselt([[-.3, 0], [.05, .08], [.36, -.02]].map(([a, b]) => [h.Z.x + a, y + b, h.g.position.z + .2])); } RE().prasselt(null); };
/* the hen is belted in beside the child wherever the two sit, until it has got off */
const HUHN = { bank13: [X13 - 1.12, 1.2, .3, .62], klappe13: [KLAPPE[0] - .78, 2.0, -.95, .5], theke14: [KLAPPE[0] - .78, 2.0, -.95, .5] };
function huhnPlatz(name) { const h = henne(), Q = K.Q, p = HUHN[name]; if (!h) return; h.g.visible = !Q.huhnWeg; if (name === 'huhn11') return; if (!p) return; r().g.add(h.g); h.g.position.set(...p.slice(0, 3)); h.g.scale.setScalar(p[3]); }

function tick(n, alt) {
  alt?.(n); const Q = K.Q; for (const o of [LA(), LE(), RE(), W(), DI(), NA()]) o.tick?.(n);
  if (Q.steigt) { const a = f(Q.steigt); if (Math.abs(a.P.x - a.Z.x) < .02) Q.steigt = null; else { a.P.y = hoehe(a.P.x - X14, a.g.position.z); if (n % 4 === 1) fx.tapp?.(.2); } }
  if (Q.steigen) for (const m of Q.steigen) { const a = f(m); a.P.y = hoehe(a.P.x - X14, a.g.position.z); }
  if (Q.tennis) { const w = f(BR).redet || Q.tennis === 'r' ? 'r' : 'l'; if (w !== Q.frauBlick) { Q.frauBlick = w; LE().frau(w); } } // she looks at whoever is speaking, as at a tennis match
  const spricht = f('DRÜBEN').redet; if (spricht !== Q.drueben14) { Q.drueben14 = spricht; if (spricht && Q.ohr) { Q.neigt = Math.min(.16, (Q.neigt ?? 0) + .04); f(BR).setz({ lean: .2 + Q.neigt }); } /* with every sentence that he does not hear he tips a little further */ if (!spricht && Q.hockt14 && !Q.braue) braue(); }
  if (Q.ohr && !Q.steht14) f(BR).setz({ lookX: -1, lookY: -.15 }); // to the mouth of the child, never to the radio
}
/* the voice of somebody who is not in the picture */
const LINKS = new Set(['bank13', 'klappe13', 'theke14', 'huhn11', 'ampel11']);
const braue = () => { const Q = K.Q, k = f('KURZ'); Q.braue = Math.min(3, (Q.braue ?? 0) + 1); const n = Q.braue; k.setz({ browY: .1 + n * .08, lookX: -.3, lookY: 1 }); k.sagMund(n === 3 ? 'f' : 'klein'); K.spaeter(n === 3 ? 2.4 : 1.7, () => { if (K.Q.hockt14 && K.Q.braue === n) { k.setz({ browY: .02, lookX: 0, lookY: 0 }); k.sagMund('klein'); } }); }; // familiar again: she counts along with her brow
const stimmen = alt => {
  alt?.(); const Q = K.Q, s = Q.schuss; if (['klappe13', 'theke14'].includes(s)) for (const n of ['OPA', 'HELD']) R.quelle(n); /* today the hatch is open and both are to be seen in it */
  if (LINKS.has(s) && Q.reihen) for (const n of ['LEHNE', BR]) if (Q.platz[n]?.x > 100) R.quelle(n, () => K.am(innerWidth * .03, innerHeight * .24), { x: -20, r: innerHeight * .01, nah: true });
  /* behind the blind one hears him as through a door, without a face */
  if (Q.dumpf && s === 'bank13') R.quelle(BR, () => K.punkt(X13 + 2.4, 2.7, -.9), { x: X13 + 2.4, r: innerHeight * .02, nah: true, dumpf: true }); if (s === 'socken13') R.quelle(BR, () => K.am(innerWidth * .5, innerHeight * .2), { r: innerHeight * .01, nah: true, dumpf: true });
  if (Q.liegt14 && s === 'kasten14') R.quelle(BR, () => K.punkt(X14 - 2.7, 2.2, 2), { x: X14 - 2.7, r: innerHeight * .02, nah: true }); // his head is where his feet were
  if (Q.theke && Q.funkStimme) R.quelle('DRÜBEN', () => { const p = K.wo(r().funk.g); return K.punkt(p.x + .2, p.y + .5, p.z); }, { x: KLAPPE[0] + .6, r: innerHeight * .02, nah: true, streng: true });
};
/* what no strip and no bubble may cover */
const schutz = () => [...schutz14(K.Q) ?? [], .../^fern/.test(K.Q.dino ?? '') && ['kreis14', 'ampel11'].includes(K.Q.schuss) ? [[-1.6, 2.6, ...K.Q.dino.endsWith('3') ? [2.9, 4.5] : K.Q.dino.endsWith('2') ? [1.5, 3.4] : [.2, 3.1], -2.95, 60]] : []];

/* ---------- small things several commands need ---------- */
const gerade = n => ({ ...K.gerade, y: K.Q.platz[n]?.y ?? 0 });
const frei = (n, zack, z) => { K.halte(n, null, zack); K.stell(f(n), { ...gerade(n), ...n === BR ? pose(BR, 'ruhe') : n === 'LEHNE' && K.Q.stuhl53 ? K.pick(K.RUHE.LEHNE, 'R') : K.RUHE[n], ...z }, zack); if (n === 'LEHNE' && K.Q.stuhl53) K.halte('LEHNE', stuhlArm, zack); };
const stuhlArm = { ...greift('LEHNE', 'L', -.84, 2.25) };
/* chair 53 is either under his arm or stands just behind the edge of the lorry */
const stuhl53 = (an, zack) => { K.Q.stuhl53 = !!an; LA().stuhl53(!an); nummer(traegt('LEHNE', f('LEHNE').handL, 'stuhl', !!an), an); frei('LEHNE', zack); };
/* today its number is to be read: there are thirty-nine others in the picture */
let nr53 = null; function nummer(m, an) { if (m && !nr53) { nr53 = card(.62, .42, k => { k.rect(-.27, .05, .54, .31, '#fffaf0', { edge: .026 }); k.text('53', 0, .115, .25, '#17161c'); }, { px: 240, cast: false }); m.add(nr53); nr53.position.set(-.45, .2, .2); nr53.rotation.z = .1; } if (nr53) nr53.visible = !!an; }
const schaut = (n, x, y, zack) => { if (f(n).g.visible) K.stell(f(n), { lookX: Math.max(-1, Math.min(1, x - f(n).Z.x)), lookY: y }, zack); };
/* whoever sits in the bed looks at the hatch. The posture of the child there holds its eyes too */
const zurLuke = zack => { const Q = K.Q; if (Q.gesteHeld) { Q.gesteHeld = { ...Q.gesteHeld, lookX: 1, lookY: .1 }; K.haltungen(zack); } K.stell(f('OPA'), { lookX: 1, lookY: .1 }, zack); };
const alleSchauen = (x, y, zack) => { for (const n of K.Q.figuren) schaut(n, x, y, zack); };
/* fat cheeks: he keeps the hatch shut */
let bk = null; function backen(an) { if (an && !bk) { bk = gruppe(f(BR).head, 0, .12, .16); put(bk, card(1.3, .6, k => { for (const s of [-1, 1]) { k.ell(s * .3, .22, .2, .19, '#f0c3a0', { edge: .026, n: 18 }); k.dot(s * .31, .22, .11, 'rgba(236,96,90,.35)'); } }, { px: 170, cast: false }), 0, 0, 0); } if (bk) bk.visible = !!an; }
/* along the ramp, up or down: x measured in the lorry */
function steigt(n, x1, dauer) { const a = f(n), z = a.g.position.z, ziel = imLaster(x1, z), g = K.geht(n, ziel.x, z, dauer); K.Q.platz[n] = ziel; a.setz({ y: ziel.y }); K.Q.steigt = n; return g; }
const stelle = (n, x, z, zack) => { K.Q.platz[n] = imLaster(x, z); if (zack !== undefined) K.hin(n, K.Q.platz[n]); };
/* three chairs high: the real figures sit in front of the first row */
function setzReihe(zack) { for (const n of ['HELD', BR, 'OPA']) { const p = K.Q.platz[n]; if (!p || p.x < 100) continue; K.Q.platz[n] = { x: X14 + sitz[n].x, y: sitz[n].y, z: sitz[n].z }; if (n === BR) f(BR).sitzt(true, true); } K.ordne(); LE().frau('r', true); }

/* somebody horizontal under the arm of Lehne, stiff like a chair: [who, side], side 0: head first across him, 1 and -1: one sticks out on each side */
const getragen = {}; function unterArm(...l) { for (const i in getragen) getragen[i].visible = false; for (const [i, s] of l) { const m = getragen[i] ??= LE().steif(i); f('LEHNE').g.add(m); m.scale.x = s < 0 ? -1 : 1; m.position.set(s ? s * 1.3 : -.1, s ? 1.95 : 1.75, s ? .34 : .3); m.visible = true; } LE().arme(l.map(q => q[0])); }
/* where the first three stand in the hold */
const STEHT = [-2.5, -1.5, -.55], OBEN = -3.35; /* and where he sets them down from */
function lassFallen() { const Q = K.Q, k = f('KURZ'); Q.dichtGetragen = false; unterArm(); k.quer = false; k.g.rotation.z = 0; traegt('KURZ', k.body, 'buch', false); K.halte('KURZ', null, true); K.stell(k, { ...K.gerade, ...K.RUHE.KURZ }, true); frei('LEHNE', true); }
const TRAG2 = { ...greift('LEHNE', 'L', -.8, 2.15), ...greift('LEHNE', 'R', .8, 2.15) }, TRAG = { ...greift('LEHNE', 'L', -.66, 2.0), ...greift('LEHNE', 'R', .5, 2.05) };

const BRAEUT = {
  strauss(zack) { frei(BR, zack); f(BR).blume(1, zack); K.Q.horchen = false; },
  /* three polite knocks. The last picture knocks in the same rhythm */
  async klopft(zack) { if (zack) return; K.still(); for (let i = 0; i < 3; i++) { fx.tock(.9); if (K.Q.schuss === 'bank13') { zurLuke(false); f('OPA').impuls({ nod: .03 }); const I = r().nacht13.innen; for (const d of [.1, -.06, 0]) { I.ruckt(d); if (!await ruhe(TAKT)) return I.ruckt(0); } if (!await ruhe(.05)) return; } else if (!await ruhe(.3)) return; } await ruhe(.25); },
  presst(zack) { const b = f(BR); K.Q.presst = K.Q.fest13 = true; if (K.Q.nassB) { K.Q.presstNah = true; if (K.Q.schuss === 'bank13') B.schuss(einstellung14('bank13', zack), true); } K.halte(BR, { ...pose(BR, 'ruhe'), sq: .05, nod: .05, browY: .22, browA: .1, lid: .03, /* else his mouth opens in surprise */ lookX: -.7, lookY: .1 }, zack); b.sagMund('zu'); backen(true); if (!zack) { K.still(); fx.plopp?.(); b.impuls({ sq: -.08 }); } },
  redet(zack) { K.Q.presst = K.Q.fest13 = false; backen(false); if (!K.Q.reihen) frei(BR, zack); else { K.halte(BR, null, zack); K.stell(f(BR), { ...gerade(BR), ...pose(BR, 'ruhe') }, zack); } if (K.Q.luke === 'zu') { K.Q.dumpf = true; klangfarbe(BR, { tief: 620, v: .85 }); stimmen(); } },
  /* his belt was too short: he lies on the floor of the lorry, both socks up */
  async liegt(zack) {
    const Q = K.Q, b = f(BR), L = PLATZ14.liegt, da = () => { Q.liegt14 = Q.fest13 = true; Q.platz[BR] = { x: X14 + L.x, y: L.y, z: L.z + .5 }; K.ordne(); stimmen(); b.g.rotation.z = L.dreh; b.quer = true; K.halte(BR, { ...greift(BR, 'L', -.75, 2.3), ...greift(BR, 'R', .7, 2.9), lookX: 0, lookY: .4 }, true); }; if (zack) { LA().kippt(true, true); return da(); }
    K.still(); b.setz({ ...LAUNE.schreck, lean: .3 }); const p = LA().kippt(true, false); if (!await ruhe(.2)) return; da(); fx.pfumpf?.(-.3); b.impuls({ sq: -.1 }); await p; await ruhe(.3);
  },
  /* before anything is typed: it hammers on the roof, he puts his big hand behind his ear and leans over */
  async horcht(zack) { const b = f(BR); BRAEUT.ohr(zack); if (zack) return; K.still(); B.beben(.45); LA().zittert(ruhe); RE().schlaegt(ruhe); b.impuls({ lean: -.12 }); b.setz({ browY: .2, browA: .24 }); await ruhe(.8); },
  /* he is back on his three chairs, wrings out a sleeve and waves */
  async winkt(zack) { const b = f(BR), fertig = z => { K.halte(BR, null, z); K.stell(b, { ...gerade(BR), ...pose(BR, 'ruhe') }, z); }; if (zack) return fertig(true); K.still(); K.halte(BR, { ...greift(BR, 'L', .1, 1.5), ...greift(BR, 'R', .34, 1.6), lookX: 0, lookY: -.8 }, false); if (!await ruhe(.15)) return; ausgewrungen(b); fx.guss?.(-.2); b.impuls({ sq: -.05 }); if (!await ruhe(.42)) return; for (const x of [1.0, .6, 1.0, .6]) { K.halte(BR, { ...pose(BR, 'ruhe'), ...greift(BR, 'R', x, 3.1), lookX: 1, lookY: .2 }, false); if (!await ruhe(.18)) return; } fertig(false); },
  ohr(zack) { K.Q.ohr = K.Q.fest13 = true; lauscher(true); K.halte(BR, { ...K.pick(pose(BR, 'ruhe'), 'R'), ...greift(BR, 'L', -.62, 2.95), lean: .2, tilt: .06, lookX: -1, lookY: -.15 }, zack); },
  /* he gets up, and the row is tied to him */
  async jawort(zack) { const Q = K.Q, b = f(BR); Q.steht14 = Q.fest13 = true; Q.ohr = Q.tennis = false; Q.wolke = 0; lauscher(false); W().braut(0, zack); W().torte(0, zack); b.sitzt(false, zack); K.halte(BR, { ...pose(BR, 'hoch'), lookX: 0, lookY: .3, y: K.Q.platz[BR].y - .4 }, zack); const p = LE().saal('steht', zack); if (zack) return; K.still(); for (let i = 0; i < 3; i++) { fx.knarz?.(.2 - i * .2); b.impuls({ sq: .05 }); if (!await ruhe(.14)) return; } await p; },
  /* the last picture knocks as politely as the first one */
  async socken(zack) { if (zack) return fersen(true); K.still(); if (!await ruhe(.4)) return; await fersen(false); await befehle13.braeutigam(['socken'], false); }
};

const LEUTE = {
  kreis(zack) { K.Q.kreis14 = 'denkt'; return LE().kreis('denkt', zack); }, leer(zack) { K.Q.kreis14 = 'leer'; return LE().kreis('leer', zack); },
  auf(zack) { K.Q.kreis14 = 'auf'; if (!zack) { K.still(); schaut('OPA', 9, .2); } const g = LE().kreis('auf', zack); if (!zack) return Promise.all([g, ruhe(.3)]); },
  setzt(zack) { K.Q.kreis14 = 'denkt'; const g = LE().kreis('denkt', zack); if (zack) return; K.stell(f('OPA'), { lookX: -1, lookY: .1 }); return Promise.all([g, ruhe(.12)]); },
  /* one card less in his hands with every one of them */
  async nimmt(zack) { const Q = K.Q, l = f('LEHNE'); Q.nimmt = true; if (Q.stuhl53) { Q.stuhl53 = false; traegt('LEHNE', l.handL, 'stuhl', false); } LA().stuhl53(false); traegt('LEHNE', l.handL, 'liste', false); traegt('LEHNE', l.handR, 'bleistift', false); const p = LE().nimmt(true, zack); K.halte('LEHNE', { ...greift('LEHNE', 'L', -1.0, 2.5), ...greift('LEHNE', 'R', 1.0, 2.5), lookX: 1, lookY: -.3 }, zack); if (zack) return; K.still(); await p; await ruhe(.45); },
  gestaut(zack) { const Q = K.Q; Q.zuEnde?.(); for (const i of [0, 1, 2]) LE().stell(i, null); /* they are three of the ten */ if (Q.nimmt) { Q.nimmt = false; LE().nimmt(false, true); listeBei(true); } return block('gestaut', zack); },
  async hinaus(zack) { const p = block('hinaus', zack); if (!zack) { K.still(); await Promise.race([p, ruhe(2.3)]); } },
  dach(zack) { for (const n of HUETE) { stuhlhut(f(n), 'dach', zack); } return block('dach', zack); },
  /* in the lorry against the roof, before it against the chairs: first Opa, then all the others */
  async kopfhoch(zack) {
    const Q = K.Q, saal = Q.schuss === 'saal14', hoch = (n, z) => K.stell(f(n), { ...saal ? {} : { y: (Q.platz[n]?.y ?? 0) + .16 }, nod: .09, lean: 0, lookX: 0, lookY: 1 }, z); if (Q.reihen) { Q.reihen = 'kopfhoch'; if (saal) K.halte(BR, pose(BR, 'hoch'), zack); const p = saal ? LE().saal('hoch', zack) : LE().reihen('kopfhoch', zack); for (const n of [BR, 'HELD', 'OPA']) hoch(n, zack); if (zack) return; K.still(); fx.klonk?.(1); B.beben(.5); if (!await ruhe(.3)) return; fx.klonk?.(12); return Promise.all([p, ruhe(.5)]); }
    /* outside: his chair, all the others in a wave from the left, and then his own once more, against the upper edge of the hatch. That is why Lehne puts his hand up */
    hoch('OPA', zack); hopst('OPA', zack); const auch = async (n, s) => { if (s && !await ruhe(s)) return; hoch(n, zack); hopst(n, zack); }; if (zack) { for (const n of ['KURZ', BR]) auch(n); block('kopfhoch', true); return LEHNE.halt(true); }
    K.still(); fx.klonk?.(1); if (!await ruhe(.35)) return; auch(BR, .08); auch('KURZ', .24); for (const n of ['HELD', 'LEHNE']) f(n).setz({ lookY: 1 }); block('kopfhoch', false); fx.klonk?.(12); if (!await ruhe(.5)) return; hopst('OPA', false); f('OPA').impuls({ sq: .08 }); if (!await ruhe(TAKT)) return; fx.klonk?.(1); B.beben(.3); LA().wackelt(ruhe); if (!await ruhe(.18)) return; LEHNE.halt(false); await ruhe(.2);
  },
  /* chairs with legs. They pass the ramp in front of the open side and walk out of the picture on the right */
  async kopfein(zack) { const Q = K.Q; for (const n of HUETE) { stuhlhut(f(n), 'tief', zack); K.stell(f(n), { y: 0, nod: 0, lookY: 0 }, zack); } const p = block('kopfein', zack); if (zack) { HUETE.forEach((n, i) => stelle(n, 4.5 + i, bahn, true)); return; } K.still(); if (!await ruhe(.25)) return; HUETE.forEach((n, i) => { const x = X14 + 4.5 + i; f(n).setz({ lookX: 1 }); K.geht(n, x, bahn, 3.2); }); fx.trappel?.(.5); await Promise.race([p, ruhe(.75)]); },
  umgedreht(zack) { const Q = K.Q; Q.platz.HELD = { x: -4.7, z: 2.7 }; HUETE.forEach((n, i) => { stuhlhut(f(n), 'sitzoben', zack); Q.platz[n] = { x: [-2.9, 1.9, 3.3][i], z: [1.6, 1.4, 1.8][i] }; }); K.ordne(); Q.kreis14 = 0; LE().kreis(null, true); /* they hold the chairs of the circle in their hands, there are no others */ const p = block('umgedreht', zack); if (!zack) return Promise.all([p, ruhe(1.0)]); },
  schlange(zack) { LE().blockOrt(null); for (const n of HUETE) stuhlhut(f(n), 'aus', true); return block('schlange', zack); },
  async hinein(zack) { const p = block('hinein', zack), Q = K.Q; HUETE.forEach((n, i) => { stuhlhut(f(n), 'aus', true); }); if (zack) { Q.steigen = HUETE; HUETE.forEach((n, i) => K.hin(n, K.Q.platz[n] = { x: X14 - [1.4, 2.4, 4.1][i], z: .45 })); return; } for (const n of [...HUETE, 'HELD']) f(n).impuls({ nod: -.1 }); if (!await ruhe(.45)) return; /* one after the other, past Lehne */ Q.steigen = HUETE; HUETE.forEach((n, i) => { const x = X14 - [1.4, 2.4, 4.1][i]; K.geht(n, x, .45, 1.9 + i * .5); }); await Promise.race([p, ruhe(.6)]); },
  klemmt(zack) { K.Q.reihen = 'klemmt'; return LE().reihen('klemmt', zack); },
  async hoch(zack, a) { const Q = K.Q; Q.reihen = 'hoch'; if (a?.includes('gurt')) { Q.gurt = true; LE().gurt(true, true, !Q.laster); } const p = LE().reihen('hoch', zack); if (zack) return setzReihe(true); K.still(); setzReihe(false); await p; },
  async rumpelt(zack) { const p = LE().reihen('rumpelt', zack); if (zack) return; return Promise.race([p, ruhe(.45)]); },
  /* the bridegroom starts, and the belt takes all of them along. Lehne already shouts while they are in the air */
  async huepft(zack) { if (zack) return LE().reihen('huepft', true); const b = f(BR); K.still(); b.setz({ ...LAUNE.froh, lookX: 0, lookY: .4 }); for (const n of ['HELD', 'OPA']) f(n).setz({ ...LAUNE.froh }); LE().reihen('huepft', false); await ruhe(.4); },
  nickt(zack) { const p = LE().reihen('nickt', zack); if (zack) return; for (const n of [BR, 'HELD', 'OPA']) { f(n).setz({ lookX: 0, lookY: -1 }); K.spaeter(.45, () => f(n).impuls({ nod: -.12 })); } return Promise.race([p, ruhe(.8)]); }
};
/* the chair on a head that comes up from below: it hops and stays higher */
function hopst(n, zack) { const h = f(n).stuhl14, y0 = h?.position.y; if (!h) return; h.userData.y0 ??= y0; const u = h.userData.y0; if (zack) { h.position.y = u + .3; return; } K.lauf(6, (p, i) => { if (f(n).stuhl14 === h && K.Q.block !== 'kopfein') h.position.y = u + [.42, .7, .62, .26, .36, .3][i - 1]; }); }
const block = (w, zack) => { K.Q.block = w; return LE().block(w, zack); };
/* to the right, the bunch held up like a guide with a party, and all of them hop along behind it */
async function mitgehen(zack) { const Q = K.Q, b = f(BR); LE().stell(0, null); if (zack) { stelle(BR, 1.6, bahn, true); K.halte(BR, { ...pose(BR, 'fackel'), ...greift(BR, 'R', .7, 3.3) }, true); return block('mit', true); } K.halte(BR, { ...pose(BR, 'ruhe'), ...greift(BR, 'R', .7, 3.3), lookX: 1 }, false); b.g.position.z = bahn; Q.platz[BR].z = bahn; K.geht(BR, X14 + 1.6, bahn, 2.4); block('mit', false); } /* the strip comes at once, they are on their way */
async function halt(zack) { const Q = K.Q; if (Q.block !== 'mit') return; const b = f(BR); if (zack) { block('halt', true); LE().stell(0, STEHT[0], 0, true); stelle(BR, -8.6, 1.4, true); return frei(BR, true); } K.still(); const x = Math.min(b.P.x, X14 + 1.6); K.hin(BR, { x, z: bahn }); Q.platz[BR] = { x, z: bahn }; const p = block('halt', false); b.setz({ lookX: -1 }); if (!await ruhe(.3)) return; b.impuls({ nod: -.12 }); if (!await ruhe(.3)) return; frei(BR, false); K.geht(BR, X14 - 8.6, 1.4, 1.1); await p; LE().stell(0, STEHT[0], 0, true); }
const listeBei = an => { const l = f('LEHNE'); traegt('LEHNE', l.handL, 'liste', an); traegt('LEHNE', l.handR, 'bleistift', an); };

const LEHNE = {
  /* he runs to his lorry with a pile, sets it down and takes his own chair */
  async rettet(zack) { const Q = K.Q, l = f('LEHNE'), ziel = { x: -5.3, z: .5 }, da = z => { l.stapel(false, true); Q.stapelArm = false; Q.platz.LEHNE = ziel; if (z) K.hin('LEHNE', ziel); stuhl53(true, z); }; if (zack) return da(true); Q.stapelArm = true; l.stapel(true, true); K.halte('LEHNE', K.pose('LEHNE', 'stapel'), true); K.hin('LEHNE', { x: .6, z: .5 }); l.g.visible = true; (async () => { if (!await K.geht('LEHNE', ziel.x, ziel.z, 2.1)) return; fx.rums?.(); da(false); })(); },
  /* before the curtain opens he has the first one under his arm already */
  traegt(zack) { const Q = K.Q; Q.stuhl53 = false; LA().stuhl53(true); traegt('LEHNE', f('LEHNE').handL, 'stuhl', false); listeBei(false); unterArm([0, 0]); stelle('LEHNE', -6.3, .6, true); K.halte('LEHNE', TRAG, true); },
  /* up the ramp, set down: tock, askew like a chair, pushed straight with one finger. ZWEI: one under each arm | NOCHMAL: the very same picture as the first time, only that she has been in | KURZ: the last two */
  async laedt(zack, wen) {
    const Q = K.Q, l = f('LEHNE'), k = f('KURZ'); if (wen === 'KURZ') {
      /* the cut finds him on the ramp: Kurz horizontal, the lamp on, the book under her arm, and she does not move a finger. Everybody else is in again */
      Q.zuEnde?.(); Q.dichtGetragen = true; LE().tief = true; /* the others stand further back, behind her head is only the wall */ Q.stuhl53 = false; LA().stuhl53(true); listeBei(false); traegt('LEHNE', l.handL, 'stuhl', false); for (const i of [0, 1, 2]) LE().stell(i, null); block('gestaut', true); unterArm([2, -1]); stelle('LEHNE', -5.3, .5, true); K.halte('LEHNE', { ...TRAG2, lid: .5 }, true); stelle('OPA', -.95, .1, true); stelle(BR, .5, .3, true); Q.platz.KURZ = { x: X14 - 5.3, y: hoehe(-5.3) + 1.95, z: .92 }; K.hin('KURZ', Q.platz.KURZ); k.g.visible = true; k.g.rotation.z = -Math.PI / 2; k.quer = true; K.halte('KURZ', { ...greift('KURZ', 'L', -.6, .72), ...greift('KURZ', 'R', .6, .72), lookX: 0, lookY: 0, lid: .2 }, true); const m = traegt('KURZ', k.body, 'buch'); m.position.set(.5, .5, .42); m.scale.setScalar(.62); K.ordne(); if (!zack) { fx.knarz?.(-.1); return ruhe(.15); } return;
    }
    const zwei = wen === 'ZWEI', wer = zwei ? [1, 2] : [0], nochmal = wen === 'NOCHMAL'; Q.stuhl53 = false; LA().stuhl53(true); traegt('LEHNE', l.handL, 'stuhl', false);
    const da = () => { Q.zuEnde = null; unterArm(); if (!nochmal) for (const i of wer) LE().stell(i, STEHT[i], 0, true); listeBei(true); stelle('LEHNE', -7.4, .6, true); frei('LEHNE', true); };
    if (zack && nochmal) return da(); if (!zack) K.still(); Q.zuEnde?.(); let lauft = true; Q.zuEnde = () => { lauft = false; da(); }; const noch = async s => await ruhe(s) && lauft;
    if (zwei || nochmal) stelle('LEHNE', zwei ? -5.6 : -5.0, .6, true); listeBei(false); unterArm(...zwei ? [[1, 1], [2, -1]] : [[0, 0]]); K.halte('LEHNE', { ...zwei ? TRAG2 : TRAG, lid: .4 }, true); if (nochmal) { for (const i of [0, 1, 2]) LE().stell(i, null); LE().arme([0]); }
    if (zack) stelle('LEHNE', zwei ? -4.0 : OBEN, .6, true); else {
    if (!await noch(zwei ? .25 : nochmal ? .08 : .15)) return; if (!await steigt('LEHNE', zwei ? -4.0 : OBEN, nochmal ? .7 : zwei ? .6 : .8) || !lauft) return; if (nochmal) return; }
    /* one tock for each of them. Meanwhile he may count, also when somebody resumes at that line. The next picture finishes it */
    const stellt = async () => { for (const i of wer) { unterArm(...zwei && i === 1 ? [[2, -1]] : []); LE().stell(i, STEHT[i], i === 1 ? -7 : 6, false); if (!zack || i > 1) fx.tock(.6 - i * .1); if (!await noch(zwei ? .55 : .35)) return; } K.halte('LEHNE', { ...K.reicht('LEHNE', 'armR', X14 + STEHT[wer.at(-1)] - .5, 2.9) }, false); if (!await noch(.25)) return; for (const i of wer) LE().stell(i, STEHT[i], 0, false); fx.klack(.1); if (!await noch(.2)) return; Q.zuEnde = null; listeBei(true); frei('LEHNE', false); steigt('LEHNE', -7.4, .8); };
    stellt(); return zack ? undefined : ruhe(.1);
  },
  /* the hand goes up */
  halt(zack) { K.halte('LEHNE', { ...greift('LEHNE', 'R', .92, 3.95), lookX: 1, lookY: .5 }, zack); if (!zack) { f('LEHNE').setz(LAUNE.streng); f('LEHNE').impuls({ sq: -.06 }); } },
  rampe(zack) { stuhl53(false, true); K.halte('LEHNE', { ...greift('LEHNE', 'L', -1.05, 3.5), lookX: -1, armR: .21, foreR: -.24 }, zack); },
  /* three seats, one after the other, with a flat hand. He stands still, and the row moves up, one place for every „Nass.“ It goes on under his words, also when somebody resumes here, and stops with the next picture */
  async fuehlt(zack) {
    const Q = K.Q, l = f('LEHNE'), X = -1.25, W = 1.5, wo = (n, j) => { Q.platz[HUETE[n]] = { x: X + (n - j) * W, z: 1.6 }; }, hand = (y, z) => K.halte('LEHNE', { ...K.reicht('LEHNE', 'armR', X, y, undefined, { lean: -.06 }), lean: -.06, lookX: 1, lookY: -.9 }, z);
    Q.platz.LEHNE = { x: -2.55, z: 2.0 }; Q.platz.HELD = { x: -5.3, z: 2.5 }; const noch = async s => await ruhe(s) && Q.schuss === 'nass14'; for (const n of [0, 1, 2]) wo(n, 0); K.ordne(); frei('LEHNE', true); LE().blockOrt(1.9, .5);
    if (!zack) K.still(); for (const n of ['HELD', ...HUETE]) f(n).setz({ lookX: Math.sign(l.Z.x - f(n).Z.x), lookY: .3 }); if (zack) hand(1.2, true); else { hand(2.4, false); if (!await ruhe(.3)) return; hand(1.2, false); fx.platsch?.(); if (!await ruhe(.12)) return; }
    (async () => { for (const j of [1, 2]) { if (!await noch(j === 1 ? .55 : .66)) return; hand(2.4, false); for (const n of [0, 1, 2]) K.geht(HUETE[n], X + (n - j) * W, 1.6, .3); fx.stapf?.(0); if (!await K.lauf(4, p => { if (Q.schuss === 'nass14') LE().blockOrt(1.9 - W * (j - 1 + p), .5); }) || Q.schuss !== 'nass14') return; hand(1.2, false); fx.platsch?.(); f(HUETE[j]).impuls({ sq: -.05 }); } if (!await noch(.8)) return; l.setz({ lookX: 0, lookY: -.3 }); })();
  },
  /* the pile stands: he cannot believe it and shakes it again */
  async prueft(zack) { if (zack) return; const l = f('LEHNE'), alt = l.Z.x; K.still(); for (let i = 0; i < 2; i++) { const s = K.reicht('LEHNE', 'armL', alt - 1.0, 2.6); K.halte('LEHNE', { ...s, lookX: -1, lookY: -.2 }, false); if (!await ruhe(.2)) return; for (const d of [.07, -.07, .05]) { l.impuls({ lean: d }); if (!await ruhe(TAKT)) return; } fx.knarz?.(.1); if (!await ruhe(i ? .25 : .3)) return; if (!i) l.setz({ ...LAUNE.stutzt, lookX: 0, lookY: 0 }); } frei('LEHNE', false); },
  async gurtet(zack) { const Q = K.Q; Q.gurt = true; const p = LE().gurt(true, zack); if (zack) return; const l = f('LEHNE'); K.still(); for (const i of [0, 1]) { K.halte('LEHNE', { ...greift('LEHNE', 'L', -1.35, 2.3), ...greift('LEHNE', 'R', -.7, 2.2), lean: .14, lookX: -1, lookY: -.3 }, false); if (!await ruhe(.56)) return; K.halte('LEHNE', { ...greift('LEHNE', 'L', -.35, 2.5), ...greift('LEHNE', 'R', .45, 2.6), lean: -.26, lookX: -1, lookY: -.2 }, false); if (!await ruhe(i ? .5 : .4)) return; } await p; frei('LEHNE', false); },
  stuhl53(zack) { stuhl53(true, zack); }
};
/* beside the wet seat that Opa holds */
const stelleL = () => { K.Q.platz.LEHNE = { x: -4.15, z: 1.75 }; K.hin('LEHNE', K.Q.platz.LEHNE); f('LEHNE').g.visible = true; frei('LEHNE', true); };

const OPA = {
  /* he lifts his chair as he would lift his hat, and everything that has gathered between the legs goes over Lehne */
  async hut(zack) { const o = f('OPA'), ab = () => K.stell(o, { ...LAUNE.traurig, nod: -.18, lookX: 0, lookY: -1 }, zack); if (zack) { K.halte('LEHNE', null, true); K.stell(f('LEHNE'), K.pick(K.RUHE.LEHNE, 'L'), true); return ab(); } const l = f('LEHNE'); K.still(); o.setz({ ...LAUNE.froh, lookX: 1, lookY: .5 }); const h = o.stuhl14 ?? null; if (!await ruhe(.2)) return; if (h) h.rotation.z = -.55; o.setz({ nod: -.14 }); schwall(l.Z.x, l.g.position.y); fx.guss?.(); l.setz({ ...LAUNE.schreck, lid: 1, sq: -.12 }); if (!await ruhe(.45)) return; if (h) h.rotation.z = 0; l.setz({ ...LAUNE.streng, sq: 0 }); K.halte('LEHNE', null, false); K.stell(l, K.pick(K.RUHE.LEHNE, 'L'), false); ab(); await ruhe(.35); }
};
/* what comes out of one wet sleeve */
let strahl = null; function ausgewrungen(b) { strahl ??= card(.9, 1.7, k => { k.kurve([[-.12, 1.6], [.12, 1.6], [.2, .9], [.3, .1], [.05, .02], [-.26, .1], [-.18, .9]], 'rgba(150,206,238,.96)', { edge: .035 }); for (const x of [-.08, .04, .14]) k.line([[x * .6, 1.45], [x, .3]], '#f4fcff', .035); for (const [x, y] of [[-.36, .2], [.38, .3], [-.32, .5]]) k.dot(x, y, .055, '#cfe8f5'); }, { px: 130, cast: false }); const m = strahl; b.g.add(m); m.position.set(.22, -.1, .5); m.scale.set(1, 1, 1); m.visible = true; K.lauf(6, (p, i) => { m.scale.y = [.5, .9, 1.05, 1, .8, .4][i - 1]; m.position.y = [.75, .1, -.15, -.2, -.3, -.5][i - 1]; }).then(() => { m.visible = false; m.removeFromParent(); }); }
/* a big flat hand behind the ear, seen from far away */
let lh = null; function lauscher(an) { if (an && !lh) { lh = gruppe(f(BR).head, -.66, .16, -.06); put(lh, card(1.1, 1.3, k => { for (const [o, c] of [[.05, '#fff1d8'], [0, '#f0c3a0']]) { k.kurve([[-.02, .06 - o], [.3 + o, .12], [.36 + o, .5], [.16, .74 + o], [-.18 - o, .7], [-.26 - o, .3]], c, { edge: o ? .03 : 0, shade: 0 }); for (const [x, y, u, v] of [[-.16, .62, -.34, .98], [.0, .68, -.08, 1.1], [.16, .66, .16, 1.08], [.28, .5, .36, .92]]) k.line([[x, y], [u, v]], c, .15 + o * 2); } for (const [x, y, u, v] of [[-.09, .6, -.12, .78], [.08, .62, .07, .8], [.22, .58, .24, .74]]) k.line([[x, y], [u, v]], '#d39d78', .024); k.line([[-.12, .3], [.12, .24]], '#d39d78', .024); }, { px: 170, cast: false }), 0, -.42, 0); lh.rotation.z = .5; lh.scale.setScalar(.95); } if (lh) lh.visible = !!an; }
/* a sheet of water for a third of a second */
let wasser = null; function schwall(x, y) { if (!wasser) wasser = card(1.9, 3.6, k => { k.kurve([[-.62, .1], [-.2, .0], [.3, .08], [.7, .02], [.56, 1.5], [.44, 2.6], [.1, 3.4], [-.3, 3.3], [-.5, 2.2]], 'rgba(170,212,236,.92)', { edge: .04 }); for (let i = 0; i < 6; i++) k.line([[-.4 + i * .17, .3 + i % 2 * .3], [-.32 + i * .13, 2.5 - i % 3 * .3]], '#f4fcff', .04); for (const [a, b] of [[-.8, .4], [.84, .6], [-.7, 1.1], [.76, 1.4]]) k.dot(a, b, .08, '#cfe8f5'); }, { px: 90, cast: false }); const m = wasser; r().g.add(m); m.position.set(x, y + 2.6, 2.2); m.visible = true; K.lauf(4, (p, i) => { m.position.y = y + [2.2, 1.4, .5, .1][i - 1]; m.scale.y = [1, 1.15, 1, .5][i - 1]; }).then(() => { m.removeFromParent(); }); }

const KURZ = {
  /* right below the hatch: we see her, the child does not. She holds the cable out of the puddle, and it rains on her helmet */
  async hockt(zack) { const Q = K.Q, k = f('KURZ'), ziel = { x: -3.3, y: -.62, z: .5 }, da = z => { Q.hockt14 = true; Q.platz.KURZ = ziel; K.hin('KURZ', ziel); k.g.visible = true; K.halte('KURZ', { ...greift('KURZ', 'R', .74, 2.0), ...greift('KURZ', 'L', -.5, .9), sq: -.12, browA: .02, lid: .12 }, z); K.stell(k, { lookX: 0, lookY: 0, browY: .02, tilt: 0 }, z); k.sagMund('klein'); traegt('KURZ', k.handR, 'kabelrolle'); prasseln(); }; if (zack) return da(true); K.still(); if (!await K.geht('KURZ', -2.2, .9, .6)) return; k.setz({ lean: .2, sq: -.2, lookX: -1, lookY: -1 }); if (!await ruhe(.25)) return; da(false); fx.knarz?.(-.2); await ruhe(.3); },
  /* first the helmet, for a whole second. Then the lamp over the edge, then her eyes */
  async taucht(zack) { const Q = K.Q, k = f('KURZ'), auf = { x: -3.3, y: 0, z: .5 }, da = z => { Q.hockt14 = false; k.sagMund('zu'); Q.platz.KURZ = { x: -2.05, z: .9 }; traegt('KURZ', k.handR, 'kabelrolle'); K.halte('KURZ', null, z); K.stell(k, { ...K.gerade, ...K.RUHE.KURZ, lookX: -1, lookY: .4 }, z); prasseln(); }; if (zack) { da(true); return K.hin('KURZ', Q.platz.KURZ); } K.still(); schaut('HELD', -2.4, -.2); K.halte('KURZ', { ...K.RUHE.KURZ, lookX: 0, lookY: 0, lid: 1 }, false); const tief = Q.neben === 'tauch14' ? -2.0 : -.62; if (!await K.lauf(tief < -1 ? 14 : 9, p => { const y = tief + (-.18 - tief) * p; k.sofort({ y }); k.g.position.y = y; prasseln(); })) return; f('HELD').setz({ ...LAUNE.stutzt, lookY: -1 }); if (!await ruhe(.4)) return; if (!await K.lauf(3, p => { const y = -.18 + .18 * p; k.sofort({ y }); k.g.position.y = y; })) return; f('HELD').setz({ ...LAUNE.schreck, lookY: -1 }); K.halte('KURZ', null, false); k.setz({ ...LAUNE.streng, lookY: 1 }); if (!await ruhe(.3)) return; da(false); await K.geht('KURZ', -2.05, .9, .3); },
  kabel(zack) { const k = f('KURZ'); K.Q.kabel = true; traegt('KURZ', k.handR, 'kabelrolle'); K.halte('KURZ', { ...greift('KURZ', 'R', .5, 1.1), ...greift('KURZ', 'L', -.62, .98), lookX: 1, lookY: .3 }, zack); }
};

/* ---------- rain ---------- */
function regen(w, zack) { const Q = K.Q; Q.regen = w; RE().setz(w, zack); fx.trommeln?.(w === 'laut' ? 2 : w === 'leise' ? 1 : 0); prasseln(); NA().mann(w !== 'aus'); if (w === 'aus' && Q.laster && !Q.hell) { Q.hell = true; LA().wetter('nachher', zack); LA().sonne(true, zack); licht14(Q.schuss, true); } }

export const befehle14 = {
  ...befehle13,
  /* laderaum: the same street, the picture is the lorry, and x is measured in it */
  ort(a, zack, regie) {
    const innen = a[0] === 'laderaum', zeit = a.find(w => w === 'nachher') ?? 'regen'; befehle13.ort(['strasse', zeit], zack, regie); genutzt = true; const Q = K.Q, alt = { tick: Q.tick, stimmen: Q.stimmen, schutz: Q.schutz }; klappe13 = K.NUR.klappe13; bank13 = K.NUR.bank13;
    K.NUR.klappe13 = K.NUR.theke14 = { ...klappe13, HELD: () => K.Q.wiese14 ? K.Q.platz.HELD : K.Q.luke === 'auf' ? { x: KLAPPE[0] + .12, y: KLAPPE[1], z: KLAPPE[2] } : null, OPA: () => K.Q.wiese14 ? K.Q.platz.OPA : K.Q.luke === 'auf' ? { x: KLAPPE[0] - 1.0, y: KLAPPE_OPA[1], z: KLAPPE[2] - .04 } : null, [BR]: () => null }; K.NUR.bank13 = { ...bank13, [BR]: () => K.Q.draussen && K.Q.luke !== 'zu' ? { x: X13 + 2.62, y: -.62, z: -1.12 } : null };
    for (const o of [LA(), LE(), RE(), W(), DI(), NA()]) o.zurueck?.(); Object.assign(Q, { laster: innen, hell: zeit === 'nachher', regen: 'aus', einstellung: einstellung14, tick: i => tick(i, alt.tick), stimmen: () => stimmen(alt.stimmen), schutz: () => [...alt.schutz?.() ?? [], ...schutz()] }); Q.wiese14 = !innen && zeit === 'nachher'; /* the two are not in the van any more */ DI().draussen = !innen; LA().wetter(zeit === 'nachher' ? 'nachher' : 'regen', true); RE().setz('aus', true); r().nacht13.innen.wetter(zeit);
  },
  auf(a, zack, regie) {
    const n = a[0], Q = K.Q, im = Q.laster || a.includes('laster'), b = a.filter(w => w !== 'laster'), z = +(a.find(w => w.startsWith('z='))?.slice(2) ?? 0), x = +a[1]; if (im) b[1] = String(X14 + x); if (n === 'KURZ') { f('KURZ').quer = false; f('KURZ').g.rotation.z = 0; } const g = befehle13.auf(b, zack, regie); if (im && Q.platz[n]) { Q.platz[n] = imLaster(x, z); if (zack || a[2] === 'sofort') K.hin(n, Q.platz[n]); if (Q.reihen && Q.reihen !== 'klemmt' && sitz[n]) setzReihe(true); } if (n === BR && !im) Q.draussen = x < 1; return g;
  },
  rueck(a, zack, regie) { const im = K.Q.laster || a.includes('laster'), b = a.filter(w => w !== 'laster'); if (!im) return befehle13.rueck(b, zack, regie); b[1] = String(X14 + +a[1]); const z = +(a.find(w => w.startsWith('z='))?.slice(2) ?? K.Q.platz[a[0]]?.z ?? 0), g = befehle13.rueck(b, zack, regie); K.Q.platz[a[0]] = imLaster(+a[1], z); K.hin(a[0], K.Q.platz[a[0]]); /* in the lorry somebody moves in the cut */ return a.includes('sofort') ? undefined : g; },
  /* los: the first one already speaks while it opens */
  async vorhang(a, zack, regie) { const p = regie.vorhang([a[0]]); if (a[1] === 'los' && !zack) { f('LEHNE').g.visible && K.Q.kreis14 && LEHNE.rettet(false); return ruhe(.2); } return p; },
  regen: (a, zack) => regen(a[0], zack),
  glas(a) { K.Q.glas14 = a[0]; RE().glas(a[0]); },
  luke(a, zack) { const Q = K.Q, g = befehle13.luke(a, zack); if (a[0] === 'auf') { Q.dumpf = false; klangfarbe(BR, null); } if (!zack) { fx.klack?.(.5); } if (a[1] === 'nass') { Q.nassB = 1; NA().rein(1, true); } if (a[0] === 'zu' && Q.nassB) { NA().rein(Q.nassB, false); if (Q.presstNah) { Q.presstNah = false; if (Q.schuss === 'bank13') B.schuss(einstellung14('bank13', zack), true); } } if (Q.schuss === 'bank13') zurLuke(zack); stimmen(); K.ordne(); return g; },
  bett(a, zack) { const g = befehle13.bett(a, zack); r().funk.zu(r().nacht13.innen.brett, true); return g; },
  stimme(a, zack, regie) { return befehle13.stimme(a, zack, regie); },
  /* on the counter of the hatch, or at the left ear of the child in the lorry */
  funk(a, zack, regie) { const Q = K.Q; if (Q.laster && Q.regen !== undefined && a[0] === 'ohr') { Q.funkOhr = true; Q.gesteHeld = { ...greift('HELD', 'L', -.98, 1.62), tilt: .1 }; K.haltungen(zack); r().funk.zu(f('HELD').handL, true); r().funk.kabel(false); return; } if (Q.laster) return befehle13.funk(a, zack, regie); Q.theke = true; r().funk.kabel(true); r().funk.zu(theke(), true); klangfarbe('DRÜBEN', { hoch: 620, tief: 3400 }); },
  torte: (a, zack) => W().torte(a[0] === 'aus' ? 0 : +a[0], zack),
  wolke(a, zack) { const n = a[0] === 'aus' ? 0 : +a[0]; K.Q.wolke = n; return W().braut(n, zack); },
  frau(a, zack) { const w = a[0]; if (w === 'tennis') { K.Q.tennis = 'l'; K.Q.frauBlick = null; return LE().frau('l', zack); } K.Q.tennis = false; K.Q.stempel14 = false; if (w === 'stempel') { const Q = K.Q, p = LE().frau(zack ? 'haucht' : 'stempel', zack); if (zack) return; Q.stempel14 = true; (async () => { await p; if (!await ruhe(.25) || K.Q !== Q || !Q.stempel14) return; await LE().frau('haucht', false); })(); return; /* she breathes on it while the radio answers */ } return LE().frau(w, zack); },
  braeutigam: (a, zack) => (BRAEUT[a[0]] ?? (() => befehle13.braeutigam(a, zack)))(zack),
  leute: (a, zack) => a[0] === 'mit' ? mitgehen(zack) : (LEUTE[a[0]] ?? (() => befehle13.leute(a, zack)))(zack, a),
  lehne: (a, zack) => (LEHNE[a[0]] ?? (() => befehle13.lehne(a, zack)))(zack, a[1]),
  /* the child looks for somebody who listens: left, right, and not down */
  async umsehen(a, zack) { if (zack) return; const h = f('HELD'); K.still(); for (const s of [-1, 1]) { h.setz({ lookX: s, lookY: 0, tilt: -s * .3, lean: -s * .1 }); if (!await ruhe(.42)) return; } h.setz({ lookX: .2, tilt: 0, lean: 0 }); },
  opa(a, zack) { if (a[0] === 'muetze' && K.Q.steht14) { const o = f('OPA'); o.muetzeAb(true, zack); if (!zack) { o.setz({ ...LAUNE.froh, nod: -.14, lookY: -.3 }); o.impuls({ sq: -.04 }); } return; } /* it stays off until the row sits down. She breathes on her stamp at the same time */ return (OPA[a[0]] ?? (() => befehle13.opa(a, zack)))(zack); },
  kurz: (a, zack, regie) => (KURZ[a[0]] ?? (() => befehle13.kurz(a, zack, regie)))(zack),
  reihe(a, zack) { K.Q.steht14 = false; f('OPA').muetzeAb(false, zack); K.halte(BR, { ...pose(BR, 'hoch'), y: K.Q.platz[BR].y }, zack); f(BR).sitzt(true, zack); const p = LE().saal('sitzt', zack); if (zack) return p; }, // he already goes on while they sink
  /* unten: only his feet under the vehicles | schild: he reads, looks down at himself and goes | fern: so many backs on the footpath */
  dino(a, zack) { const w = a[0]; K.Q.dino = a.join(' '); if (!zack) K.still(); if (w === 'fern') return DI().fern(+(a[1] ?? 2), +(a[2] ?? 1), zack); /* they walk on while somebody speaks */ if (w === 'unten' && !zack) { DI().unten(false); return ruhe(.35); } /* and Lehne speaks while the feet pass behind his boots */ return DI()[w](zack); },
  /* the same movement as the dinosaur, then the belt is open and it goes after the two */
  async huhn(a, zack, regie) { const w = a[0], Q = K.Q, h = henne(); if (w === 'fuesse') { if (zack) return; K.still(); return huhnFuesse(h, false); } if (w !== 'ab') return befehle13.huhn(a, zack, regie); const weg = () => { Q.huhnWeg = true; h.g.visible = false; huhnFuesse(h, true, false); }; if (zack) return weg(); const x = h.g.position.x, y = h.g.position.y, s = h.g.scale.x || 1, G = h.gurt, P = h.kissen, g0 = G.position.clone(), p0 = P.position.clone(), heim = () => { G.scale.set(1, 1, 1); G.position.copy(g0); G.visible = true; P.position.copy(p0); }; /* the belt runs back up over its shoulder, the cushion stays where it is */
    for (const q of [.72, .4, .14]) { G.scale.setScalar(q); G.position.set(.5 * (1 - q), g0.y + 1 * (1 - q), g0.z); if (!await ruhe(TAKT)) { heim(); return weg(); } } G.visible = false; if (!await ruhe(.3)) { heim(); return weg(); }
    for (let i = 0; i < 9; i++) { h.g.position.set(x + i * .34, y + Math.max(0, .34 - i * .03) * (i % 2) - i * .02, h.g.position.z); P.position.set(p0.x - (h.g.position.x - x) / s, p0.y - (h.g.position.y - y) / s, p0.z); if (i % 2) fx.tapp?.(.4); if (!await ruhe(TAKT)) break; } heim(); h.g.position.set(x, y, h.g.position.z); weg(); }
};

/* while a line is being typed */
export function getippt14(t, zack) {
  const h = f('HELD'), Q = K.Q; getippt11(t, zack); if (zack && /^Erst in den Laster/.test(t)) return halt(true); if (/^(Kopf hoch|Falsche|Dann zieht)/.test(t)) K.stell(h, { lookX: Math.sign(f('OPA').Z.x - h.Z.x) || 1, lookY: .5 }, zack); if (/^(Die Braut fragt|Ihre Braut hat)/.test(t)) K.stell(h, { lookX: 1, lookY: .5, tilt: 0 }, zack); if (/^Keine Sorge/.test(t)) K.stell(f('LEHNE'), { lookX: -.6, lookY: .5 }, zack);
}
export async function nachZeile14(t, zack) {
  const Q = K.Q; if (Q.nassB && /^(Noch nicht|Klappe zu)/.test(t)) NA().rein(Q.nassB = /^N/.test(t) ? 2 : 3, true); // before anything is waited for: when resuming the hatch shuts right behind it
  await nachZeile11(t, zack); if (/^Erst in den Laster/.test(t)) return halt(zack);
  if (/^Nicht Ihre\. Unsere/.test(t) && !zack) { f(BR).setz({ lookX: 0, lookY: -.6 }); await ruhe(.3); f(BR).impuls({ nod: -.1 }); await ruhe(.2); }
  if (/^Kommt wieder/.test(t) && !zack) await DI().nickt(false);
  if (Q.hockt14 && !zack && /\b(du|dir|bring)\b/i.test(t)) braue();
  if (/^Die Braut fragt/.test(t)) Q.tennis = false;
}
/* the long sentence: every comma has a small answer in the hold, so that nobody types it into a still picture */
export function tippt14(t, n) { if (!hier() || !/^Um elf heiraten/.test(t)) return; const bis = w => n === t.indexOf(w) + w.length; if (bis('Funk,')) { f(BR).setz({ ...LAUNE.froh, lookX: 0, lookY: .3 }); f(BR).impuls({ sq: .07 }); } if (bis('Torte,')) LE().frauNickt(); if (bis('eingeladen')) LE().reckt(); }
/* stamps of a caught word beside the strip instead of above it, where faces are */
export const seite14 = () => { const Q = K.Q; return hier() && (Q.neben === 'nah14' ? 'oben' : Q.schuss === 'kante14' ? 'rechts' : Q.laster && Q.hell && Q.schuss === 'rampe14' ? 'himmel' : !!Q.wiese14 && Q.schuss === 'klappe13'); };
/* no suspicion, therefore no hen: once it has gone after the two it stays away, and nobody interrupts the question of the bride */
export const ohneHuhn14 = () => { const Q = K.Q; return hier() && !!(Q.huhnWeg || Q.laster && Q.wolke === 4); };
/* the hen is on the radio */
export const ablenkung14 = () => ablenkung11({ licht: () => { const A = r(); K.Q.nachEnte = K.Q.neben; A.ampel.rotlicht(false); licht14('huhn11', !!K.Q.hell); LA().sicht('huhn11'); for (const o of [LE(), RE(), W(), DI()]) o.sicht('huhn11'); A.nacht13?.sicht('huhn11'); if (henne()) henne().g.visible = true; } });
/* the state in short, for the test that resumes at every line */
export const zustand14 = () => { const Q = K.Q, A = r(), da = hier(); return zustand13() + JSON.stringify({ laster: +!!Q.laster, regen: Q.regen ?? 0, hell: +!!Q.hell, wolke: Q.wolke ?? 0, block: Q.block ?? 0, reihen: Q.reihen ?? 0, gurt: +!!Q.gurt, kreis: Q.kreis14 ?? 0, weg: +!!Q.huhnWeg, dino: Q.dino ?? 0, hockt: +!!Q.hockt14, theke: +!!Q.theke, glas: Q.glas14 ?? 0, nass: da && A.nass14?.zustand(), steht: +!!Q.steht14, liegt: +!!Q.liegt14, teile: da && ['laderaum14', 'leute14', 'regen14', 'wolke14', 'dino14'].map(n => A[n]?.zustand?.()).map(z => z && 'frau' in z ? { ...z, frau: Q.tennis ? 0 : Q.stempel14 ? 'haucht' : z.frau } : z) }); };
