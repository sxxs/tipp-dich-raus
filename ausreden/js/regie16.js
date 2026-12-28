// Episode 16 „Alle Vögel sind schon da“: the stage commands of the script. The street of episode 11 late in the evening, at a feast where nothing may be heard. What is not in here is done by regie13.js (the street at night, the bridegroom) to regie11.js, `kern` is the way in.
// Place, lanterns, light and shots are in fest16.js, the birds in voegel16.js, the crowd and the bride in leute16.js, glockenspiel, plates, book, egg and postures in dinge16.js. Here is only when and who.
// The joke of the episode is a chain: raised hands are applause (fremde, rede), everybody holds a tone (tanz), somebody is glad. Raised hands are therefore always the same posture, `hoch` with open hands.
// Each command gets its arguments, zack (final state at once) and the commands of folge.js.
import * as B from './buehne.js';
import * as R from './regie.js';
import { card } from './papier.js';
import { fx } from './ton.js';
import { LAUNE } from './figuren.js';
import { greift } from './figuren11.js';
import { klangfarbe } from './stimme.js';
import { tippe } from './tippen.js';
import { HUHN } from './texte.js';
import { laufend } from './folge.js';
import { SCHUSS11, kern as K } from './regie11.js';
import { traegt } from './regie12.js';
import { befehle13, einstellung13, zustand13 } from './regie13.js';
import { TRAGEN } from './dinge12.js';
import { POSE13, opa13 } from './figuren13.js';
import { ring15 } from './haende15.js';
import { stuhl } from './wiese11.js';
import { SCHUSS16, NUR16, NAH16, FERN16, schutz16, licht16, PLATZ16, TANZ16, fest16 } from './fest16.js';
import { voegel16 } from './voegel16.js';
import { leute16 } from './leute16.js';
import { POSE16, hand16, glocken16, toene16, buch16, ei16, flecken16 } from './dinge16.js';

const BR = 'BRÄUTIGAM', BT = 'BRAUT', ALLE = ['HELD', 'OPA', 'LEHNE', 'KURZ', BR, BT], f = n => B.fig[n], r = () => B.st.ort(), hier = () => B.ortIst() === 'strasse', szene = () => laufend()?.szene, ruhe = s => K.ruhe(s);
const F = () => fest16(r()), V = () => voegel16(r()), L = () => leute16(r()), G = () => glocken16(r()), T = () => toene16(r()), BU = () => buch16(r()), EI = () => ei16(r()), TEILE = () => [F(), V(), L(), G(), T(), BU(), EI()];
for (const n in SCHUSS16) SCHUSS16[n].name = n; Object.assign(SCHUSS11, SCHUSS16); Object.assign(K.NUR, NUR16(() => K.Q)); for (const n of NAH16) K.NAH.add(n); K.RUHE[BT] ??= {};
const FERN = new Set(FERN16), da = n => f(n).g.visible, zu = (a, b) => Math.sign(f(b).Z.x - f(a).Z.x) || 1;

/* undone whenever the place is cleared */
let genutzt = false;
function raeume16() {
  if (!genutzt) return; genutzt = false; const A = r(), b = f(BR), o = f('OPA'); for (const n of ALLE) { hand16(f(n), 'L', null); hand16(f(n), 'R', null); flecken16(f(n), false); klangfarbe(n, null); } klangfarbe('DRÜBEN', null); b.strauss.visible = true; ring15(b, false); b.tritt = false; b.sitzt(false, true); f(BT).leer?.();
  for (const n of [BR, BT, 'KURZ']) { const a = f(n); a.haltung11 = null; a.fest = null; a.g.visible = false; a.g.position.y = 0; a.sofort({ y: 0, lean: 0, tilt: 0, nod: 0, sq: 0 }); a.sagMund('zu'); } f('RAST').sofort({ y: 0 }); o.muetzeAb(false, true); opa13(o).muetzeTief?.(false, true); f('LEHNE').atem = 1;
  if (A?.fest16) for (const n of ['fest16', 'voegel16', 'leute16', 'glocken16', 'toene16', 'buch16', 'ei16']) A[n]?.zurueck?.(); if (A?.stuhl16) A.stuhl16.visible = false; if (A?.huhn11) { A.huhn11.g.visible = A.huhn11.kissen.visible = true; A.huhn11.leer(); }
}
B.raeumer.add(raeume16);

/* ---------- small things in hands ---------- */
const glas = () => card(.5, .6, k => { k.cut([[-.15, .06], [.15, .06], [.2, .5], [-.2, .5]], '#dfe9ee', { edge: .025, shade: 0 }); k.flat(-.15, .1, .3, .27, '#c8283c'); k.flat(-.11, .12, .04, .3, 'rgba(255,255,255,.7)'); }, { px: 170 });
TRAGEN.saft16 = () => { const m = glas(); m.position.set(0, -.12, .1); return m; };
/* the knees of somebody who kneels on the ground: his legs are below the street */
TRAGEN.knie16 = () => { const m = card(2.2, .8, k => { for (const s of [-1, 1]) k.kurve([[s * .08, .1], [s * .1, .42], [s * .34, .56], [s * .68, .44], [s * .78, .2], [s * .6, .08]], '#6c58a0', { edge: .035 }); for (const s of [-1, 1]) k.line([[s * .2, .4], [s * .46, .42]], '#5a4888', .025); }, { px: 130 }); m.position.set(0, 1.1, .12); return m; };
TRAGEN.rot16 = () => { const m = card(1.5, .5, k => { for (const s of [-1, 1]) k.dot(s * .42, .25, .17, 'rgba(214,40,48,.62)'); }, { px: 120, cast: false }); m.position.set(0, .2, .2); return m; };
TRAGEN.jacke16 = () => { const m = card(1.9, 1.7, k => { k.kurve([[-.34, 1.42], [-.62, 1.24], [-.78, .3], [-.7, .12], [-.2, .16], [-.12, 1.2]], '#6f5a3e', { edge: .035 }); k.kurve([[.34, 1.42], [.62, 1.24], [.78, .3], [.7, .12], [.2, .16], [.12, 1.2]], '#7a6446', { edge: .035 }); k.kurve([[-.4, 1.46], [.4, 1.46], [.3, 1.28], [-.3, 1.28]], '#8a7350', { edge: .03 }); for (const y of [.5, .8]) k.dot(.3, y, .05, '#33281b'); }, { px: 130 }); m.position.set(0, -.04, .3); m.scale.set(1, .96, 1); return m; };

/* ---------- postures of the group. The main figures do what the crowd does, with their own arms ---------- */
const beide = (n, l, q, o) => ({ ...greift(n, 'L', ...l), ...greift(n, 'R', ...q), ...o }), stuhlArm = { ...greift('LEHNE', 'L', -.84, 2.25) };
const WACH = { lid: .12, nod: 0, tilt: 0, lookY: 0 }, P16 = (n, wie) => POSE16[n]?.[wie] ?? null, OFFEN = new Set(['hoch']);
/* wie: a posture of POSE16 | an object | null for at rest. Lehne keeps his chair in the left hand as long as he has it */
function haltung(n, wie, zack) {
  const Q = K.Q, o = typeof wie === 'string' ? P16(n, wie) : wie; if (Q.wie16[n] === 'schnarcht' && wie !== 'schnarcht') { f(n).fest = null; /* the posture holds the eyes closed */ K.stell(f(n), WACH, zack); } Q.wie16[n] = typeof wie === 'string' ? wie : null; for (const s of ['L', 'R']) hand16(f(n), s, OFFEN.has(wie) && !(n === 'LEHNE' && s === 'L' && Q.stuhl53) && !(n === BT && Q.torte16 && Q.torte16 !== 'weg') ? 'offen' : null);
  if (n !== BT) { if (wie !== 'prost' && f(n).handR) traegt(n, f(n).handR, 'saft16', false); else if (wie === 'prost' && f(n).handR) traegt(n, f(n).handR, 'saft16'); }
  if (n === 'HELD') { Q.gesteHeld = o; K.haltungen(zack); if (!o && !zack) K.stell(f(n), K.RUHE.HELD, zack); return; }
  const l = n === 'LEHNE' && Q.stuhl53 ? { ...o ?? {}, ...stuhlArm } : o; K.halte(n, l, zack); if (!o) K.stell(f(n), { ...K.gerade, ...n === 'LEHNE' && Q.stuhl53 ? K.pick(K.RUHE.LEHNE, 'R') : n === BR ? K.pick(POSE13[BR].ruhe, 'L') : K.RUHE[n] ?? {}, ...n === BR ? greift(BR, 'R', .6, 1.05) : {} }, zack);
}
const gruppe = (wie, zack, wer = ['OPA', 'LEHNE', 'KURZ']) => { K.Q.gruppe16 = wie; for (const n of wer) if (K.Q.platz[n]) haltung(n, wie, zack); };
const miene = (w, zack, wer = ALLE) => { for (const n of wer) if (K.Q.platz[n]) K.stell(f(n), w === 'froh' ? { ...LAUNE.froh, lid: .1 } : LAUNE[w], zack); };
const schauen = (x, y, zack, ohne) => { for (const n of ALLE) if (n !== ohne && da(n)) K.stell(f(n), { lookX: Math.max(-1, Math.min(1, (x - f(n).Z.x) * .8)), lookY: y }, zack); };

/* ---------- voices: everybody whispers, and nothing gets smaller to read. It is a colour of the sound ---------- */
const FUNK = { hoch: 620, tief: 3400 }, STIMMEN = ['OPA', 'KURZ', 'LEHNE', BR, 'HELD'];
function farben() { const Q = K.Q, an = !!Q.fluester16; for (const n of STIMMEN) { klangfarbe(n, null); if (an) klangfarbe(n, n === BR && Q.ruft16 ? { v: 1.3 } : { v: .6, hoch: 420 }); } klangfarbe('DRÜBEN', null); klangfarbe('DRÜBEN', an ? { ...FUNK, v: .6 } : FUNK); }

/* what the child looks like once it knows. It does not smile again tonight */
const BANG = { lid: 0, browA: .4, browY: .24, lookX: .5, lookY: 0 }, ERNST = { lid: 0, browA: .32, browY: .16, lookX: .5, lookY: .35, tilt: 0, nod: 0 };

/* ---------- the shots ---------- */
export const schnitt16 = () => !!K.Q?.schnitt16;
/* the script says where to look, and some pictures have two versions: cream in eight faces, the choir with the birds above it, only the child and Opa after the flight (nothing else tells yet what has happened) */
const anders = name => name === 'ring16' && ['sahne', 'lecken'].includes(K.Q.leute16) ? 'gesichter16' : name === 'tisch16' && szene() === 'schnarchen' ? 'chor16' : name === 'funk16' && szene() === 'weiss' ? 'weiss16' : name;
export function einstellung16(name, zack) {
  if (!hier()) return name; const Q = K.Q, vor = Q.schuss; if (SCHUSS11[name]) Q.bild16 = name; name = anders(name); if (Q.geht16) { for (const n of Q.geht16) delete Q.platz[n]; Q.geht16 = null; } if (name === 'bank16' && !Q.bank16) setzen(); if (name === 'abend16' && szene() === 'weiss') Q.weiss16 = true;
  if (Q.mundzu16 && name !== vor) { Q.mundzu16 = false; haltung(BR, Q.gruppe16 && P16(BR, Q.gruppe16) ? Q.gruppe16 : null, true); }
  const E = einstellung13(name, zack); Q.schnitt16 = FERN.has(name) || FERN.has(vor); if (!SCHUSS11[name]) return E;
  K.L().weg(); Q.form = null; r().fern.koepfe(false); /* nobody sits in the cars */ licht16(name, !!Q.spaet16); for (const o of TEILE()) o.sicht?.(name); r().funk.imBild(!FERN.has(name) && !['tisch16', 'chor16', 'opa16', 'hammer16', 'stuhl16', 'fenster16'].includes(name)); r().funk.kabel(!Q.bank16); punktlicht(); huhnPlatz(name); flecken(); f(BR).strauss.visible = false; Q.bang16 = name === 'weiss16'; if (Q.bang16) for (const n of ['HELD', 'OPA']) K.stell(f(n), BANG, true); if (name === 'nah16') { Q.ernst16 = true; K.stell(f('HELD'), ERNST, true); } if (name === 'auto16') Q.kegel16 ? V().schein(true) : null;
  return E;
}
/* the picture again, because what is in it has changed */
const neuesBild = () => { const Q = K.Q; B.schuss(einstellung16(Q.bild16 ?? Q.schuss, true), true); R.setzBlase(); };
const flecken = () => { const Q = K.Q, an = Q.schwarm16 === 'federn' && (szene() !== 'weiss' || !!Q.weiss16); for (const n of ALLE) flecken16(f(n), an); };
/* the point on the radio: it glows as long as somebody could answer */
const punktlicht = () => { const Q = K.Q; r().nacht13?.blinkt(false); r().funk.lampe(Q.lampe16 !== 'aus' && !!Q.lampe16); };

/* ---------- where voices come from that have no head in the picture ---------- */
const stimmen = alt => {
  alt?.(); const Q = K.Q, s = Q.schuss, quelle = (n, x, y) => R.quelle(n, () => K.am(innerWidth * x, innerHeight * y), { r: innerHeight * .01, nah: true });
  R.quelle('RAST', () => { const p = F().mund(); return K.punkt(...p); }, { x: 6.9, r: innerHeight * .03, nah: true });
  if (s === 'auto16') quelle(BR, .97, .3); if (s === 'seite16') R.quelle('KURZ', () => K.am(innerWidth * .97, innerHeight * .37), { r: innerHeight * .01, nah: true, unten: true }); /* below the line that says until when */ if (s === 'gesichter16') { quelle('LEHNE', .1, .3); quelle('OPA', .4, .2); } if (s === 'stuhl16') quelle('LEHNE', .24, .1); if (s === 'opa16') quelle('KURZ', .97, .3); if (s === 'nah16') quelle('KURZ', .97, .25); if (s === 'hammer16') quelle('OPA', .03, .24);
};

/* ---------- the hen. It walks, it waits beside Lehne, it sits ---------- */
const henne = () => r().huhn11, X53 = () => PLATZ16.stuhl53;
function huhnPlatz(name) {
  const Q = K.Q, h = henne(), w = Q.huhn16; if (!h) return; r().g.add(h.g); if (r().stuhl16) r().stuhl16.visible = !!Q.steht53 && name !== 'tanz16'; h.kissen.visible = w !== 'ei'; h.g.visible = !!w && !FERN.has(name) && !(name === 'tanz16' && w !== 'wartet'); /* in the front row it would sit before the dancers */ if (!w) return; const l = Q.platz.LEHNE?.x ?? -3.4, p = w === 'vornweg' ? { x: Q.huhnX, y: 0, z: 7.4 } : w === 'stuhl' || w === 'ei' ? { ...X53(), y: .78 } : { y: 0, ...PLATZ16.huhn(l) }; h.g.position.set(p.x, p.y ?? 0, p.z + (w === 'stuhl' || w === 'ei' ? .1 : 0)); h.g.scale.setScalar(w === 'vornweg' ? .85 : .72); h.g.rotation.z = 0;
}
/* chair fifty-three in the grass, for the first time without Lehne */
function stuhlSteht(an) { const A = r(); K.Q.steht53 = !!an; if (!A.stuhl16) { if (!an) return; const m = A.stuhl16 = TRAGEN.stuhl53_16?.() ?? stehend(); A.g.add(m); } const p = X53(); A.stuhl16.visible = !!an; A.stuhl16.position.set(p.x, 0, p.z); }
const stehend = () => { const m = TRAGEN.stuhl(stuhl); m.rotation.z = 0; m.scale.set(-1.2, 1.2, 1); return m; };

/* ---------- the crowd ---------- */
const MIT = { ausholen: 'ausholen', haende: 'hoch', prost: 'prost', herz: 'herz' };
const LEUTE = {
  ring(z) { K.Q.leute16 = 'ring'; return L().stell('ring', z); },
  async ausholen(z) { stand('ausholen', z); if (z) return; K.still(); fx.wusch?.(1); await ruhe(.55); },
  async haende(z) {
    const wer = szene() === 'rede' ? ['OPA', 'LEHNE', 'KURZ', BT] : undefined; stand('haende', z, wer); haltung('HELD', szene() === 'fremde' ? 'hoch' : null, z); miene('froh', z, ['OPA', 'LEHNE', 'KURZ']); if (szene() === 'fremde') { K.stell(f(BR), LAUNE.schreck, z); } if (z) return szene() === 'fremde' ? haltung(BR, 'hoch', true) : undefined;
    fx.stoff?.(); if (szene() !== 'fremde') return ruhe(.7); /* the two see a wall of hands and do not know what it means */ if (!await ruhe(.45)) return; haltung(BR, 'hoch', false);
  },
  prost(z) { stand('prost', z, ['OPA', 'LEHNE', 'KURZ', BR]); },
  async herz(z) { stand('herz', z); for (const n of ['OPA', 'KURZ', 'LEHNE']) if (K.Q.platz[n]) K.stell(f(n), { ...LAUNE.froh, tilt: .16 }, z); if (!z) await ruhe(.4); },
  async sahne(z) { K.Q.leute16 = 'sahne'; const p = L().stell('sahne', z); neuesBild(); if (z) return; fx.splat?.(); await p; },
  async lecken(z) { K.Q.leute16 = 'lecken'; const p = L().stell('lecken', z); neuesBild(); if (z) return; K.still(); await Promise.race([p, ruhe(2)]); },
  schlange16(z) { const Q = K.Q; Q.leute16 = 'schlange'; const p = L().stell('schlange', z); T().wo('kasten', true); Q.bild16 = 'ring16'; B.schuss(einstellung16(SCHUSS16.schlange16 ? 'schlange16' : 'ring16', true), true); haltung('OPA', { ...greift('OPA', 'R', 1.0, 1.9), ...greift('OPA', 'L', -.6, 1.6), lookX: 1, lookY: 0 }, z); if (!z) return Promise.race([p, ruhe(.8)]); },
  async schnarchen(z) { const Q = K.Q; Q.leute16 = 'schnarchen'; const p = L().stell('schnarchen', z); gruppe('schnarcht', z, ['KURZ', BR, BT, 'LEHNE']); haltung('HELD', 'schnarcht', z); if (z) return; K.still(); fx.schnarch?.(); await Promise.race([p, ruhe(.3)]); },
  tanzen(z) { const Q = K.Q; Q.leute16 = 'tanzen'; Q.tanz16 = 'walzer'; const p = L().stell('tanzen', z); F().lampions('still'); gruppe('paar', z); for (const n of [BR, BT]) paarung(z); miene('froh', z); K.ordne(); return z ? undefined : Promise.race([p, ruhe(.2)]); },
  /* one light after the other, and everybody is gone but Kurz, the child and Opa */
  async schlafen(z) {
    const Q = K.Q; Q.leute16 = 'weg'; Q.spaet16 = true; const weg = [BR, BT, 'LEHNE']; if (z) { L().stell('weg', true); licht16(Q.schuss, true); F().autolicht(0, true); for (const n of weg) delete Q.platz[n]; K.ordne(); return; }
    K.still(); L().stell('weg', false); licht16(Q.schuss, true); for (const n of weg) if (da(n)) { K.geht(n, f(n).Z.x - 9, .3, 2.2); } F().autolicht(5, true); if (!await ruhe(.3)) return; F().autolicht(0, false); if (!await ruhe(1.7)) return; for (const n of weg) delete Q.platz[n]; K.ordne();
  }
};
/* a state of the crowd that the main figures share */
function stand(w, zack, wer) { K.Q.leute16 = w; const p = L().stell(w, zack); gruppe(MIT[w], zack, wer); return p; }

/* ---------- the bridegroom. Everything he says in `rede` he says with his hands, and he means his shoes ---------- */
const paarung = zack => { const d = zu(BR, BT); haltung(BR, { ...greift(BR, d > 0 ? 'R' : 'L', d * .55, 2.0), ...greift(BR, d > 0 ? 'L' : 'R', -d * .4, 1.4), lookX: d, lookY: 0 }, zack); if (P16(BT, 'paar')) haltung(BT, 'paar', zack); K.stell(f(BT), { lookX: -d, lookY: 0 }, zack); };
const GESTE = {
  schaut: z => haltung(BR, { ...greift(BR, 'R', .3, 2.95), ...greift(BR, 'L', -.62, 1.1), lookX: -1, lookY: .2 }, z), schritt: z => haltung(BR, { ...greift(BR, 'R', .5, .85), ...greift(BR, 'L', -.5, .85), lookX: 0, lookY: -1, nod: -.12 }, z),
  friert: z => haltung(BR, { ...greift(BR, 'R', -.16, 1.75), ...greift(BR, 'L', .16, 1.55), sq: -.08, lookX: 0, lookY: -.4 }, z)
};
/* „No“: three large swings of the head, and the hands wave as well. Every time harder than before */
const NEIN = { ...beide(BR, [-.62, 1.5], [.62, 1.5]), tilt: 0, lean: 0, lookX: 0 };
async function schuettelt(wucht) {
  const b = f(BR); K.still(); b.sagMund('zu'); K.stell(b, { ...LAUNE.schreck, lookY: 0 }, false); for (let i = 0; i < 6; i++) { const s = i % 2 ? 1 : -1; K.halte(BR, { ...greift(BR, 'L', -.62 + s * .24 * wucht, 1.9, 1), ...greift(BR, 'R', .62 + s * .24 * wucht, 1.9, 1), tilt: s * .13 * wucht, lookX: s, lookY: 0, lean: -s * .05 * wucht }, false); b.impuls({ tilt: s * .1 * wucht }); if (!await ruhe(.17)) return; } haltung(BR, NEIN, false);
}
const BRAEUT = {
  /* out of the dark, arms up, and as loud as he can */
  async jubelt(z) { const Q = K.Q; Q.ruft16 = true; farben(); if (z) return haltung(BR, 'hoch', true); K.still(); const p = Q.platz[BR], q = Q.platz[BT], hin = [[BR, p], [BT, q]].filter(x => x[1]); for (const [n, o] of hin) { K.hin(n, { x: o.x + 2.6, z: o.z }); K.geht(n, o.x, o.z, .6); } fx.trappel?.(); if (!await ruhe(.6)) return; haltung(BR, 'hoch', false); K.stell(f(BR), LAUNE.froh, false); f(BR).impuls({ sq: .18 }); fx.wusch?.(1); await ruhe(.35); },
  spaeht(z) { haltung(BR, { ...greift(BR, 'L', -.24, 2.95), ...greift(BR, 'R', .6, 1.05), lookX: -1, lookY: .1, lean: .08 }, z); if (!z) return ruhe(.5); },
  /* five taps, then the shoulders come down */
  async zaehlt(z) { if (z) return; K.still(); for (let i = 0; i < 5; i++) { fx.zaehl?.(i); V().zaehlt?.(i); if (!await ruhe(.16)) return; } fx.wusch?.(0); await ruhe(.1); },
  steht16(z) { haltung(BR, 'prost', z); K.stell(f(BR), { lookX: 0, lookY: -.6, sq: .05 }, z); },
  async schaut(z) { GESTE.schaut(z); if (z) return; K.still(); for (const x of [-1, 0, 1, 0, -1]) { K.halte(BR, { ...f(BR).fest, lookX: x, lean: -x * .08 }, false); if (!await ruhe(.24)) return; } GESTE.schaut(false); f(BR).setz({ lean: 0 }); },
  /* he points at his feet, lifts one, and thinks better of it */
  async schritt(z) { GESTE.schritt(z); if (z) return; K.still(); const b = f(BR), x = b.Z.x; b.impuls({ sq: .06 }); if (!await ruhe(.45)) return; b.setz({ x: x + .28, lean: -.12, y: .1 }); if (!await ruhe(.35)) return; b.setz({ x, lean: 0, y: 0 }); fx.tapp?.(.3); await ruhe(.4); },
  async friert(z) { GESTE.friert(z); K.stell(f(BR), LAUNE.traurig, z); if (z) return; K.still(); K.Q.zittert16 = true; await ruhe(1.2); },
  /* on all fours below the chairs. He comes out two chairs away from what he is looking for */
  async kriecht(z) {
    const Q = K.Q, b = f(BR), o = PLATZ16.kopfloch, ziel = { x: o.x ?? o[0], y: o.y ?? -1.25, z: o.z ?? o[2] ?? 6.1 }, unten = zz => { Q.kriecht16 = true; traegt(BR, b.g, 'knie16'); Q.platz[BR] = ziel; haltung(BR, { ...greift(BR, 'L', -.5, 1.2), ...greift(BR, 'R', .42, 1.2), lean: 0, sq: 0, lookX: -.4, lookY: -.3 }, zz); K.hin(BR, ziel); }; Q.zittert16 = false; if (z) { haltung(BT, null, true); unten(true); return opaMuetze(true, true); }
    K.still(); haltung(BT, null, false); b.setz({ sq: -.2, lookY: -1 }); if (!await K.geht(BR, ziel.x + 1.2, 5.2, .7)) return; for (let i = 1; i <= 5; i++) { b.setz({ y: ziel.y * 1.5 * i / 5, lean: .1 * (i % 2 ? 1 : -1) }); if (!await ruhe(1 / 12)) return; } fx.knarz?.(.1); opaMuetze(true, false); if (!await ruhe(.45)) return; unten(false); b.sofort({ y: ziel.y * 1.5 }); b.setz({ y: ziel.y }); F().wackel?.(1); await ruhe(.3);
  },
  /* he hops off alone and is nearly at the light when he notices */
  async polka(z) { const Q = K.Q; Q.tanz16 = 'polka'; const w = { x: 2.95, z: .5 }; Q.heim16 ??= Q.platz[BR]; if (z) { Q.platz[BR] = w; return K.ordne(); } K.still(); const b = f(BR); b.impuls({ lean: -.35, nod: -.1 }); f(BT).impuls({ nod: -.1 }); if (!await ruhe(.45)) return; b.tritt = true; K.geht(BR, w.x, w.z, 1.0); },
  /* both think of the same song: he counts with his head, and then it is one step */
  async walzer(z) { const Q = K.Q, h = Q.heim16 ?? { x: 1, z: 1.2 }; f(BR).tritt = false; f(BT).dreht?.(false); if (z) { Q.platz[BR] = h; K.ordne(); Q.tanz16 = 'walzer'; return paarung(true); } K.still(); Q.tanz16 = null; if (!await K.geht(BR, h.x, h.z, .55)) return; paarung(false); for (let i = 0; i < 3; i++) { for (const n of [BR, BT]) f(n).impuls({ nod: -.07 }); if (!await ruhe(.26)) return; } Q.tanz16 = 'walzer'; },
  /* in the middle of it: everything stops, down to the drops */
  async niest(z) { if (z) return; const Q = K.Q, b = f(BR); K.still(); Q.starr16 = true; L().stell('starr', false); F().lampions('halt'); K.halte(BR, null, false); for (const [o, s] of [[{ nod: .05, lookY: .6, browY: .2, lid: .3 }, .3], [{ nod: .1, lookY: 1, tilt: .1, lid: .7 }, .3], [{ nod: .16, lookY: 1, tilt: .14, lid: 1 }, .35]]) { b.setz(o); b.sagMund(o.lid > .5 ? 'a' : 'o'); b.impuls({ nod: .03 }); if (!await ruhe(s)) return; } V().auge(3, true, false); }
};
function opaMuetze(an, zack) { f('OPA').muetzeAb(an, zack); if (an) K.stell(f('OPA'), { ...LAUNE.traurig, lookX: 1, lookY: -.4 }, zack); }

/* ---------- the bride. She never speaks, and she sees more than the others ---------- */
const BRAUTE = {
  torte(z) { K.Q.torte16 = 'arm'; f(BT).torte?.('arm', z); }, hoch(z) { K.Q.torte16 = 'hoch'; f(BT).torte?.('hoch', z); K.stell(f(BT), LAUNE.schreck, z); if (!z) return ruhe(.8); },
  /* everybody nods at the vest. She bends down to the face above it, and Opa has seen it */
  async finger(z) { const h = f('HELD'), b = f(BT), x = h.Z.x + 1.5; K.Q.platz[BT] = { x, z: 1.1 }; if (z) { K.ordne(); b.finger?.(true); return; } K.still(); miene('froh', false, ['KURZ', 'LEHNE']); haltung('HELD', null, false); if (!await K.geht(BT, x, 1.1, .7)) return; b.setz({ lean: .3, lookX: -1, lookY: -.6, nod: -.1 }); h.setz({ ...LAUNE.stutzt, lookX: 1, lookY: .7 }); if (!await ruhe(.45)) return; b.finger?.(true); if (!await ruhe(.45)) return; f('OPA').setz({ ...LAUNE.froh, lookX: 1, lookY: .1 }); f('OPA').impuls({ nod: -.14 }); await ruhe(.3); },
  rueckt(z) { const Q = K.Q, p = Q.platz[BT], x = (Q.platz[BR]?.x ?? .7) + .95; K.stell(f(BT), { ...LAUNE.froh, lookX: -1 }, z); if (!p) return; if (z) { Q.platz[BT] = { x, z: p.z }; return K.ordne(); } K.geht(BT, x, p.z, .4); return ruhe(.35); },
  async drueckt(z) { const Q = K.Q, b = f(BR), x = b.Z.x + .72, zb = (Q.platz[BR]?.z ?? 1.1) - .1; Q.zittert16 = false; if (z) { Q.platz[BT] = { x, z: zb }; return K.ordne(); } K.still(); K.geht(BT, x, zb, .3); if (!await ruhe(.3)) return; K.halte(BT, { ...K.reicht(BT, 'armL', b.Z.x - .3, 1.75), ...K.reicht(BT, 'armR', b.Z.x + .2, 1.5), tilt: .12, lid: 2, lookX: -1 }, false); b.setz({ ...LAUNE.schreck, sq: .1, lean: .06, tilt: .1, lookX: 1, lookY: .4 }); fx.stoff?.(); await ruhe(.8); },
  lacht(z) { K.halte(BT, null, z); f(BT).lacht?.(true, z); K.Q.lacht16 = true; gruppe(null, z); L().stell('ring', z); K.Q.leute16 = 'ring'; },
  walzer(z) { f(BT).dreht?.(true, z); K.Q.dreht16 = true; },
  /* pinched, red, swallowed. Everybody breathes out, and on it goes */
  async nase(z) {
    if (z) return; const Q = K.Q, b = f(BR), t = f(BT); K.halte(BT, { ...K.reicht(BT, zu(BT, BR) < 0 ? 'armL' : 'armR', b.Z.x, 2.95), lookX: zu(BT, BR), lookY: .2 }, false); b.sagMund('zu'); fx.klatsch?.(); traegt(BR, b.head, 'rot16'); b.setz({ lid: 0, browY: .3, browA: .3, nod: 0 }); t.setz({ ...LAUNE.schreck }); if (!await ruhe(.75)) return; b.impuls({ nod: -.12 }); fx.gluck?.(); if (!await ruhe(.4)) return; traegt(BR, b.head, 'rot16', false); b.setz({ ...LAUNE.froh, tilt: 0 }); b.impuls({ nod: -.08 }); K.halte(BT, null, false); fx.wusch?.(0);
    for (const n of ALLE) if (da(n)) f(n).impuls({ sq: -.08 }); if (!await ruhe(.3)) return; Q.starr16 = false; V().auge(3, false, false); F().lampions('still'); L().stell('tanzen', false); paarung(false);
  },
  /* they come round to where the child stands, and both look at it */
  strahlt(z) { for (const n of [BR, BT]) K.stell(f(n), { ...LAUNE.froh, lookX: zu(n, 'HELD'), lookY: -.3 }, z); K.stell(f('HELD'), { ...LAUNE.froh, lookX: 1, lookY: .5 }, z); if (!z) return ruhe(.4); }
};

/* ---------- Opa and his glockenspiel ---------- */
const amKasten = { ...beide('OPA', [-.2, 1.7], [.7, 1.75]), lookX: .4, lookY: -.7 };
const OPA = {
  async schraubt(z) { haltung('OPA', amKasten, z); K.Q.schraubt16 = true; if (z) return G().schraube(true); K.still(); G().schraube(false); f('OPA').impuls({ armR: .2 }); if (K.Q.leute16 !== 'schnarchen') { fx.quietsch(); return ruhe(.55); } (async () => { for (let i = 0; i < 4; i++) { fx.quietsch(.45); f('OPA').impuls({ armR: .3 }); if (!await ruhe(.42)) return; } })(); },
  async kurbelt(z) { haltung('OPA', { ...amKasten, ...greift('OPA', 'R', 1.0, 1.7) }, z); if (z) return G().kurbel(true); K.still(); fx.kurbel?.(); await Promise.race([G().kurbel(false), ruhe(2.6)]); },
  /* eight of them, against his chest, as many as he has arms */
  toene(z) { const Q = K.Q; Q.toene16 = 'opa'; G().stufe('leer', z); Q.glocken16 = 'leer'; T().wo('opa', z); haltung('OPA', P16('OPA', 'arm') ?? { ...beide('OPA', [-.42, 1.35], [.42, 1.35]) }, z); }
};

/* ---------- the plates ---------- */
/* half way between holding and applause: the main figures, as far as p says */
function haende(p, zack) { for (const n of ['OPA', 'LEHNE', 'KURZ']) { if (!da(n)) continue; const a = P16(n, 'paar') ?? P16(n, 'haelt') ?? K.RUHE[n], b = P16(n, 'hoch') ?? a, o = {}; for (const k in { ...a, ...b }) if (typeof (a[k] ?? b[k]) === 'number') o[k] = (a[k] ?? 0) + ((b[k] ?? 0) - (a[k] ?? 0)) * p; for (const s of ['L', 'R']) hand16(f(n), s, p > .15 ? 'offen' : null); K.halte(n, o, zack); } }
function oben(p, zack) { K.Q.oben16 = p; L().oben(p, zack); T().oben(p, zack); haende(p, zack); }
const TOENE = {
  /* one after the other. Lehne needs both hands: he hesitates, and puts his chair down for the first time */
  async verteilt(z) {
    const Q = K.Q, l = TANZ16.haupt.LEHNE, da0 = f('LEHNE').g.visible && { x: 4.9, z: 2.1 }; Q.toene16 = 'verteilt'; Q.leute16 = 'toene'; const p = T().wo('verteilt', z), q = L().stell('toene', z); G().sicht(Q.schuss); K.ordne(); if (z) { if (Q.platz.LEHNE) Q.platz.LEHNE = { x: l[0], z: l[1] }; gruppe('paar', true); return; }
    K.still(); gruppe('paar', false, ['OPA', 'KURZ']); if (da0) K.hin('LEHNE', da0); K.stell(f('LEHNE'), { ...LAUNE.stutzt, lookX: -1, lookY: -.8 }, false); if (!await ruhe(1)) return; LEHNE.legt53(false); if (!await ruhe(.25)) return; HUHNE.stuhl(false); f('LEHNE').setz({ ...LAUNE.stutzt, lookX: -1, lookY: -.6 }); if (!await ruhe(.45)) return; KURZ.uhr(false); if (!await K.geht('LEHNE', l[0], l[1], 1.0)) return; haltung('LEHNE', 'paar', false); f('LEHNE').setz(LAUNE.neutral); await Promise.race([Promise.all([p, q]), ruhe(1)]);
  },
  /* he is glad. All eyes go to him, then everybody looks at his own hands, and only then they open */
  async oben(z, n) { const Q = K.Q, p = (+n || 0) / 100; if (z) return oben(p, true); K.still(); schauen(f('LEHNE').Z.x, .4, false, 'LEHNE'); if (!await ruhe(.4)) return; for (const m of ['OPA', 'KURZ', 'LEHNE']) f(m).setz({ lookX: 0, lookY: -.8 }); if (!await ruhe(.5)) return; for (let i = 1; i <= 7; i++) { oben(p * i / 7, false); if (!await ruhe(1 / 12)) return; } if (K.Q === Q) await ruhe(.15); },
  /* the dance at last, with its four holes. The bridegroom calls into the middle of it, the rest goes on */
  async fallen(z) { const Q = K.Q; Q.toene16 = 'weg'; Q.laechelt16 = false; oben(1, z); if (z) { T().fallen(true); L().stell('freut', true); return L().gesicht('oh', true); } K.still(); L().stell('freut', false); L().gesicht('froh'); miene('froh', false); T().fallen(false); if (!await ruhe(.85)) return; L().gesicht('oh'); for (const n of ['HELD', 'OPA', 'LEHNE', 'KURZ']) { f(n).setz({ ...LAUNE.schreck, lookY: -.3 }); f(n).sagMund('o'); } f(BR).setz({ ...LAUNE.froh, lookX: 0, lookY: .3 }); f(BR).sagMund('froh'); await ruhe(1.5); }
};

/* ---------- Lehne ---------- */
const LEHNE = {
  schnarcht(z) { K.Q.schnarcht16 = true; f('LEHNE').atem = 3; haltung('LEHNE', 'schnarcht', z); K.stell(f('LEHNE'), { lid: 2, nod: -.16, tilt: .1, lookX: 0 }, z); },
  still(z) { K.Q.schnarcht16 = false; f('LEHNE').atem = 1; if (z) return K.halte('KURZ', { ...greift('KURZ', 'R', 1.05, 2.0), lookX: 1, lookY: .5 }, true); K.still(); f('KURZ').setz({ ...LAUNE.stutzt, lookX: 1, lookY: .5 }); return ruhe(.5).then(ok => { if (ok) K.halte('KURZ', { ...greift('KURZ', 'R', 1.05, 2.0), lookX: 1, lookY: .5 }, false); }); },
  async wach(z) { const Q = K.Q, l = f('LEHNE'); Q.schnarcht16 = false; Q.leute16 = 'ring'; l.atem = 1; for (const n of ['KURZ', BR, BT, 'HELD']) if (Q.platz[n]) haltung(n, null, z); haltung('LEHNE', null, z); L().stell('ring', z); K.stell(l, { ...LAUNE.streng, nod: 0, tilt: 0, lookX: -1, lookY: -.2 }, z); if (!z) { K.still(); l.impuls({ nod: .1 }); schauen(l.Z.x, .4, false, 'LEHNE'); await ruhe(.35); } },
  legt53(z) { const Q = K.Q; if (Q.stuhl53) { Q.stuhl53 = false; traegt('LEHNE', f('LEHNE').handL, 'stuhl', false); if (!z) fx.tock(-.4); } stuhlSteht(true); if (z) haltung('LEHNE', Q.leute16 === 'toene' ? 'paar' : null, true); }
};

/* ---------- Kurz: book, watch and the lamp on her helmet ---------- */
const buchArm = beide('KURZ', [-.62, .98], [.62, .98]);
const KURZ = {
  async schreibt(z) { befehle13.kurz(['blaettert'], true); K.halte('KURZ', { ...buchArm, lookX: 0, lookY: -.8 }, z); if (z) return; K.still(); for (let i = 0; i < 4; i++) { K.halte('KURZ', { ...buchArm, ...greift('KURZ', 'R', .1 + (i % 2) * .22, 1.18), lookX: 0, lookY: -.8 }, false); fx.kratz?.(.2); if (!await ruhe(.16)) return; } K.halte('KURZ', { ...buchArm, lookX: 0, lookY: -.8 }, false); fx.papier(.3); },
  /* one can read it: what the child has typed in the first scene */
  async zeigt16(z) { if (z) { K.halte('KURZ', null, true); K.stell(f('KURZ'), K.RUHE.KURZ, true); zurueckAusDemRing(true); return; } /* it is over as soon as it is seen */ K.Q.buch16 = 'satz'; const o = { ...beide('KURZ', [.45, 1.0], [.7, 1.5]), lookX: -1, lookY: 0 }; K.halte('KURZ', o, z); K.stell(f('KURZ'), LAUNE.streng, z); BU().seite('satz', z); K.still(); zurueckAusDemRing(false); if (!await ruhe(.9)) return; f(BR).setz({ lookY: -.7 }); f(BR).impuls({ nod: -.12 }); await ruhe(.45); BU().seite(null); K.Q.buch16 = null; K.halte('KURZ', null, false); K.stell(f('KURZ'), K.RUHE.KURZ, false); },
  async leuchtet16(z) { K.Q.kegel16 = true; if (z) return V().schein(true); K.still(); fx.klack(.2); await Promise.race([V().schein(false), ruhe(2.8)]); },
  uhr(z) { if (z || K.Q.uhrGesehen) return; K.Q.uhrGesehen = true; f('KURZ').setz({ lookX: -.4, lookY: -.9 }); K.spaeter(.5, () => { f('KURZ').setz({ lookX: 0, lookY: 0 }); f('KURZ').impuls({ nod: -.1 }); }); },
  liest16(z) { K.Q.buch16 = 'leih'; BU().seite('leih', z); }
};
/* he stands again, without shoes and with grass on his knees */
function zurueckAusDemRing(zack) { const Q = K.Q; if (!Q.kriecht16) return; Q.kriecht16 = false; traegt(BR, f(BR).g, 'knie16', false); Q.platz[BR] = { x: 1.0, z: 1.3 }; Q.platz[BT] = { x: 2.1, z: 1 }; f(BR).sofort({ y: 0 }); K.hin(BR, Q.platz[BR]); haltung(BR, null, true); f(BT).lacht?.(false); opaMuetze(false, true); K.ordne(); K.stell(f(BR), { ...LAUNE.traurig, lookX: 1, lookY: -.5 }, zack); }

/* ---------- the hen ---------- */
const HUHNE = {
  vornweg(z) { const Q = K.Q; Q.huhn16 = 'vornweg'; Q.huhnX = 5.2; henne().schaut(false, true); huhnPlatz(Q.schuss); },
  wartet(z) { const Q = K.Q; Q.huhn16 = 'wartet'; henne().schaut(true, true); huhnPlatz(Q.schuss); },
  async stuhl(z) { const Q = K.Q, neu = Q.huhn16 !== 'stuhl'; stuhlSteht(true); if (!z && !neu) return; Q.huhn16 = 'stuhl'; const h = henne(), a = h.g.position.clone(); h.schaut(false, true); huhnPlatz(Q.schuss); if (z) return; const b = h.g.position.clone(); fx.flupp?.(-.4); for (let i = 1; i <= 5; i++) { const p = i / 5; h.g.position.lerpVectors(a, b, p); h.g.position.y += Math.sin(p * Math.PI) * .7; if (!await ruhe(1 / 12)) return; } fx.gack?.(); },
  /* it stands up, there it lies, clean and white, and it sits down again */
  async ei(z) { const Q = K.Q, h = henne(), y = X53(); Q.huhn16 = 'ei'; Q.ei16 = true; const neben = { x: y.x + 1.25, y: -.12, z: y.z + .1 }; h.kissen.visible = false; if (z) { h.g.position.set(neben.x, neben.y, neben.z); EI().zeig(true); return; } K.still(); fx.gack?.(); for (const d of [.3, .6, .5]) { h.g.position.y = .78 + d; h.g.position.x += .42; if (!await ruhe(.09)) return; } h.g.position.set(neben.x, neben.y, neben.z); EI().zeig(true); fx.plopp?.(); if (!await ruhe(1.1)) return; }
};
const setztSich = zack => { const Q = K.Q; if (Q.huhn16 !== 'ei') return; if (!Q.waechter16) { Q.waechter16 = true; wache(zack); } EI().zeig(false); huhnPlatz(Q.schuss); if (!zack) { fx.pfumpf?.(-.3); henne().nickt(); } };

/* and he stands beside it like a guard */
function wache(zack) { const p = X53(), z = { x: p.x - 1.25, z: 4.4 }; if (K.Q.platz.LEHNE) { K.Q.platz.LEHNE = z; if (zack) K.ordne(); else K.geht('LEHNE', z.x, z.z, .5); } haltung('LEHNE', { ...greift('LEHNE', 'L', -.5, 1.1), ...greift('LEHNE', 'R', .5, 1.1), lookX: 0, lookY: .1 }, zack); }

/* ---------- the last pictures: on the step of the van ---------- */
function bankFunk() { const A = r(); return A.bank16 ??= (() => { const g = f('HELD').g.clone(false); g.clear(); A.g.add(g); return g; })(); }
function setzen() {
  const Q = K.Q, o = f('OPA'); Q.bank16 = true; Q.geht16 = null; for (const n of ['KURZ', 'LEHNE', BR, BT]) delete Q.platz[n]; haltung('OPA', { ...K.pose('OPA', 'setzen'), lookX: 1, lookY: -.3 }, true); traegt('HELD', f('HELD').body, 'jacke16'); Q.spaet16 = true; K.stell(o, LAUNE.froh, true);
}
/* between the two, where the hand of either could reach it. Where it lies its small light can still be seen */
function legtHin(zack) { const Q = K.Q, p = PLATZ16.funk ?? { x: -2.65, y: .62, z: 1.7 }, g = bankFunk(); g.position.set(p.x, p.y, p.z); g.scale.setScalar(1); g.rotation.set(0, 0, 0); g.visible = true; Q.funkHand = false; Q.funkBank = true; r().funk.zu(g, true); Q.gesteHeld = null; K.haltungen(zack); K.stell(f('HELD'), K.RUHE.HELD, zack); if (!zack) fx.klack(-.2); }
function schlaeft(zack) { const Q = K.Q, o = opa13(f('OPA')); if (Q.schlaeft16) return; Q.schlaeft16 = true; haltung('OPA', { ...K.pose('OPA', 'setzen'), ...K.pick(POSE13.OPA.schlaf, 'L'), ...K.pick(POSE13.OPA.schlaf, 'R'), lid: 2, lean: .06, tilt: .06, nod: -.05, lookX: 0, lookY: -.4 }, zack); o.muetzeTief?.(true, zack); if (!zack) fx.stoff?.(); }

/* ---------- every frame ---------- */
/* what a figure is saying, from its first letter on. [who, the line, what happens at the beginning] */
const BEI = [
  [BR, /^Auf meinem Hochzeitsauto/, () => { K.Q.mundzu16 = true; haltung(BR, P16(BR, 'mundzu') ?? { ...beide(BR, [-.1, 2.6], [.1, 2.6]) }, false); }], [BR, /^Wir haben nur Torte/, () => haltung(BR, 'hoch', false)], [BR, /^Grüße von/, () => winkt()], [BR, /^Dreißig\. Stimmt/, () => fx.wusch?.(0)],
  ['LEHNE', /^Kirsche/, () => { }], ['OPA', /^Er will eine Rede/, () => K.stell(f('OPA'), { ...LAUNE.froh, lookX: 1 }, false)], ['LEHNE', /^Auf dem wird/, () => setztSich(false)]
];
const winkt = () => { const b = f(BR); b.setz(LAUNE.froh); };
const gesagt = () => document.querySelector('#blasen .blase:not(.weg) .p')?.textContent ?? '';
const beginnt = () => { const Q = K.Q; for (const n of STIMMEN) { const an = !!f(n).redet; if (an && !Q.redet16[n]) { const t = gesagt(); for (const [w, wort, tu] of BEI) if (w === n && wort.test(t)) tu(); } Q.redet16[n] = an; } };
function tick(n, alt) {
  const Q = K.Q; alt?.(n); if (!hier() || !Q.ort16) return; if (!Q.starr16) for (const o of TEILE()) o.tick?.(n); else { V().tick?.(n); } beginnt(); if (Q.lampe16 === 'aus') r().funk.lampe(false);
  if (n % 12 === 0 && (Q.uhr16 || Q.schuss === 'nah16' || ['tisch16', 'chor16', 'hammer16'].includes(Q.schuss) && ['da', 'torte'].includes(Q.glocken16) && szene() !== 'schnarchen')) fx.ticken(n % 24 === 0, Q.uhr16 ? .3 : .4, .3);
  if (Q.schnarcht16 && n % 30 === 0 && !STIMMEN.some(m => f(m).redet)) { fx.schnarch?.(); f('LEHNE').impuls({ sq: .05 }); }
  if (Q.laechelt16 && n % 4 === 0) for (const m of ALLE) if (da(m) && !f(m).redet) f(m).sagMund('froh');
  if (Q.bang16) for (const m of ['HELD', 'OPA']) if (!f(m).redet) f(m).sagMund('klein');
  if (Q.ernst16 && n % 2 && !f('HELD').redet) f('HELD').sagMund('klein');
  if (Q.zittert16 && n % 2) f(BR).impuls({ lean: n % 4 === 1 ? .05 : -.05 });
  if (Q.huhn16 === 'vornweg') { Q.huhnX = Math.max(-2.6, Q.huhnX - .085); const h = henne().g; h.position.x = Q.huhnX; h.position.y = Math.abs(Math.sin(n * .9)) * .09; h.rotation.z = Math.sin(n * .9) * .06; }
  if (Q.tanz16 && !Q.starr16 && n % 6 === 0) { const s = n % 12 ? 1 : -1; if (Q.tanz16 === 'walzer') for (const m of [BR, BT]) { const p = Q.platz[m]; if (p && da(m)) f(m).setz({ x: p.x + s * .12, lean: s * .06 }); } if (Q.leute16 === 'tanzen') for (const m of ['OPA', 'LEHNE', 'KURZ']) if (da(m)) { f(m).setz({ lean: s * .05 }); f(m).impuls({ sq: .03 }); } }
  if (Q.leute16 !== 'tanzen' && Q.tanz16 === 'walzer' && n % 6 === 0 && da('LEHNE')) f('LEHNE').fuss?.(n % 12 ? .35 : 0); // his foot has understood already
}
const schutz = () => { const Q = K.Q, S = [...schutz16(Q) ?? []]; if (FERN.has(Q.schuss)) return S; for (const n of [BR, BT]) { const a = f(n), p = a.g.position; if (da(n)) S.push([p.x - .55, p.x + .55, p.y + 1.8, p.y + 3.5, p.z, 40]); } if (Q.gruppe16 === 'hoch') for (const n of ALLE) if (da(n)) { const a = f(n), p = a.g.position; S.push([p.x - .9, p.x + .9, a.headY * .8, a.headY + 2, p.z, 6]); } return S; };

export const befehle16 = {
  ...befehle13,
  ort(a, zack, regie) {
    befehle13.ort(a, zack, regie); genutzt = true; const Q = K.Q, alt = { tick: Q.tick, stimmen: Q.stimmen, schutz: Q.schutz }, s = szene(); for (const o of TEILE()) o.zurueck?.(); r().voegelLeer?.(true); r().voegel('weg', true); r().funk.lampe(false); stuhlSteht(false); traegt('HELD', f('HELD').body, 'jacke16', false);
    Object.assign(Q, { ort16: true, szene: s, figuren: ALLE, abgestellt: true, wie16: {}, redet16: {}, gruppe16: null, leute16: 'ring', schwarm16: 'fern', toene16: 'kasten', glocken16: 'leer', haus16: 'dunkel', fluester16: false, huhn16: null, uhr16: false, lampe16: 0, einstellung: einstellung16, tick: i => tick(i, alt.tick), stimmen: () => stimmen(alt.stimmen), schutz: () => [...alt.schutz?.() ?? [], ...schutz()], mitLeuten: () => false });
    if (['weiss', 'schein'].includes(s)) stuhlSteht(true); f(BR).strauss.visible = false; ring15(f(BR), true); farben(); F().haus('dunkel', true); F().uhr(false, true); F().lampions('still'); if (s === 'schein') F().autolicht(5, true);
  },
  /* the hands are where the group has them, also for whoever is put on the stage later */
  auf(a, zack, regie) {
    const n = a[0], Q = K.Q; if (n === 'RAST') { const g = regie.auf([n, a[1], 'sofort', 'z=0']); f(n).headY ??= 2; f(n).sofort({ y: -30 }); return g; } /* one sees the outline in the window. Where she stands nobody is, and no strip has to make room */ const g = befehle13.auf(a, zack, regie); f(BR).strauss.visible = false; if (n === BT) { const z = a.find(q => q.startsWith('z=')); Q.platz[BT] = { x: +a[1], z: z ? +z.slice(2) : 1 }; K.halte(BT, null, true); f(BT).torte?.('weg', true); f(BT).lacht?.(false); f(BT).dreht?.(false); f(BT).finger?.(false); K.ordne(); }
    if (n === 'KURZ') f('KURZ').faehrt(false); if (Q.gruppe16 && P16(n, Q.gruppe16) && n !== 'HELD') haltung(n, Q.gruppe16, true); else if (n === BR) haltung(BR, null, true); flecken(); huhnPlatz(Q.schuss); return g;
  },
  rueck(a, zack, regie) { const Q = K.Q; if (a[0] !== 'LEHNE' || !Q.stuhl53) Q.wie16[a[0]] = null; return befehle13.rueck(a.filter(q => q !== 'sofort'), zack || a.includes('sofort'), regie); },
  stimme(a, zack, regie) { const g = befehle13.stimme(a, zack, regie); farben(); return g; },
  /* an: everybody whispers until the next change of place */
  fluester(a, zack) { const Q = K.Q; Q.fluester16 = a[0] === 'an'; farben(); if (a[0] === 'aus' && szene() === 'schein') Q.geht16 = ['KURZ']; /* then she goes too, in the cut */ },
  vertipper(a) { K.Q.vertipper16 = a[0]; },
  async schwarm(a, zack) {
    const Q = K.Q, w = a[0]; if (w === 'auge') { Q.auge16 = true; if (zack) V().auge(3, true, true); else await Promise.race([V().auge(3, true, false), ruhe(.6)]); return; } if (w === 'zu') { const vor = Q.schwarm16; Q.auge16 = false; Q.ruft16 = false; farben(); V().auge(3, false, zack); Q.schwarm16 = 'sitzt'; if (vor === 'fast' || zack) V().stufe('sitzt', zack); if (!zack) await ruhe(.3); return; }
    Q.schwarm16 = w === 'landet' ? 'sitzt' : w; const p = V().stufe(zack && w === 'landet' ? 'sitzt' : w, zack); flecken(); if (w === 'auf') { F().lampions('schaukeln'); if (!zack) { K.still(); fx.fluegel?.(); } } if (zack) return; if (w === 'fast') { fx.stoff?.(); return; } if (w === 'landet') return Promise.race([p, ruhe(.9)]); /* the rest while Opa speaks */
  },
  huhn: (a, zack) => HUHNE[a[0]](zack),
  glocken(a, zack) { const Q = K.Q, w = a[0]; if (w === 'zehn') { G().haemmer(true); Q.haemmer16 = true; return; } Q.glocken16 = w; return G().stufe(w, zack); },
  opa: (a, zack) => (OPA[a[0]] ?? (() => befehle13.opa(a, zack)))(zack),
  toene: (a, zack) => TOENE[a[0]](zack, a[1]),
  leute: (a, zack) => LEUTE[a[0]](zack),
  lehne(a, zack) { if (a[0] === 'stuhl53') { befehle13.lehne(a, zack); stuhlSteht(false); return; } return LEHNE[a[0]](zack); },
  braeutigam: (a, zack) => BRAEUT[a[0]](zack),
  braut: (a, zack) => BRAUTE[a[0]](zack),
  kurz: (a, zack) => KURZ[a[0]](zack),
  /* on the step Opa takes it out of the hand of the child, before it has said a word */
  async funk(a, zack, regie) { const Q = K.Q; if (!Q.bank16) { befehle13.funk([], zack, regie); farben(); punktlicht(); return; } if (zack) return legtHin(true); K.still(); const h = f('HELD'), o = f('OPA'); K.nimmFunk(false); punktlicht(); o.setz({ lookX: 1, lookY: -.3 }); if (!await ruhe(.35)) return; Q.gesteHeld = { ...greift('HELD', 'R', .4, 1.9), lookX: .3, lookY: 0 }; K.haltungen(false); if (!await ruhe(.45)) return; Q.gesteHeld = { ...greift('HELD', 'R', .12, .95), lookX: -.6, lookY: .3 }; K.haltungen(false); /* it sinks by itself, so that his hand stays below the face */ if (!await ruhe(.3)) return; K.halte('OPA', { ...K.pose('OPA', 'setzen'), ...K.reicht('OPA', 'armR', h.Z.x - .3, .95), lookX: 1, lookY: -.5 }, false); if (!await ruhe(.45)) return; legtHin(false); h.setz({ lookX: -1, lookY: .6 }); haltung('OPA', { ...K.pose('OPA', 'setzen'), lookX: 1, lookY: -.3 }, false); await ruhe(.3); },
  uhr16(a, zack) { const Q = K.Q; if (zack) { Q.uhr16 = true; return F().uhr(true, true); } K.still(); return (async () => { K.halte('KURZ', { ...K.reicht('KURZ', 'armR', 2.95, 2.7), lookX: 1, lookY: .6 }, false); if (!await ruhe(.45)) return; Q.uhr16 = true; F().uhr(true, false); if (!await ruhe(.4)) return; K.halte('KURZ', null, false); K.stell(f('KURZ'), { ...K.gerade, ...K.RUHE.KURZ }, false); schauen(3.1, .8, false); await ruhe(.5); })(); },
  lampe(a, zack) { const Q = K.Q; if (a[0] === 'zuckt') { Q.lampe16 = 1; r().funk.lampe(true); if (!zack) { f('HELD').setz(LAUNE.schreck); return ruhe(.2); } return; } Q.lampe16 = a[0] === 'aus' ? 'aus' : 1; punktlicht(); },
  haus(a, zack) { K.Q.haus16 = a[0]; const p = F().haus(a[0], zack); if (zack) return; if (a[0] !== 'schatten') return Promise.race([Promise.resolve(p), ruhe(.9)]).then(() => a[0] === 'licht' ? ruhe(.5) : undefined); },
  /* `tanz`: the plates play it themselves as they fall */
  ton(a, zack, regie) { if (zack || a[0] === 'tanz' || a[0] === 'fluegel' /* with the birds */) return; if (a[0] === 'pling') return T().pling(); if (a[0] === 'gaehn') return gaehnt(); return regie.ton(a); }
};
/* one yawns, and it wanders along the row */
async function gaehnt() { fx.gaehn?.(); for (const n of ['OPA', 'KURZ', BR, BT, 'LEHNE'].filter(n => da(n)).sort((a, b) => f(b).Z.x - f(a).Z.x)) { const a = f(n); if (n !== BT) a.sagMund('a'); a.setz({ lid: 2, nod: .05 }); K.spaeter(.55, () => { if (!a.redet) a.sagMund('zu'); a.setz({ lid: .5, nod: 0 }); }); if (!await ruhe(.24)) return; } await ruhe(.3); }

/* ---------- typed lines ---------- */
export function getippt16(t, zack) {
  const Q = K.Q, h = f('HELD'), zu1 = n => { if (da(n) && da('HELD')) K.stell(h, { lookX: zu('HELD', n), lookY: .4 }, zack); }; if (Q.huhn16 === 'vornweg') { }
  if (/^(Leise, sonst|Unser Besuch|Nein, die sind|Nicht klatschen|Das ist Applaus|Sie werden zu laut|Ohne Musik)/.test(t)) zu1(BR); else if (/^(Wer schläft|Gut, aber|Und solange)/.test(t)) zu1('KURZ'); else if (/^(Doch, jetzt schon|Solange die schlafen)/.test(t)) zu1('LEHNE'); else if (/^(Nicht so laut|Kann das|Ja, auch|Jeder nimmt|Es sollte)/.test(t)) zu1('OPA');
  if (/^Und wann wird sie/.test(t)) { Q.ernst16 = true; K.stell(h, { ...ERNST, lookX: zu('HELD', 'KURZ'), lookY: .2 }, zack); } /* no smile when the answer comes */
  if (/^Nicht so laut/.test(t)) K.stell(h, LAUNE.schreck, zack);
  if (/^Ich bin aber hellwach/.test(t)) { schlaeft(zack); K.stell(h, { ...LAUNE.neutral, lid: 0, lookX: 1, lookY: .8 }, zack); }
  if (/^Aufwachen!/.test(t)) K.stell(h, { ...LAUNE.schreck, lookX: -1, lookY: .2 }, zack);
}
/* every key: the hands go on opening, whatever the child types against it. And the bird that was woken by a slip sleeps again */
export function tippt16(t, n) {
  const Q = K.Q; if (!hier() || !Q.ort16) return; if (Q.zuck16) { Q.zuck16 = false; if (Q.vertipper16 === 'auge') V().zuck(false); }
  if (/^Nicht freuen/.test(t)) oben(.4 + .6 * n / t.length, false); if (/^Leise, sonst/.test(t) && n === t.length) { Q.ruft16 = false; farben(); }
}
/* a slip of the finger: one bird opens an eye. In the last two scenes it is the hen. Nothing is lost, nothing is counted */
export function patzer16() { const Q = K.Q; if (!hier() || !Q.ort16 || !Q.vertipper16) return; Q.zuck16 = true; if (Q.vertipper16 === 'auge') V().zuck(true); else if (Q.huhn16 && henne().g.visible) henne().nickt(); }
export async function nachZeile16(t, zack) {
  const Q = K.Q; if (/^Leise, sonst/.test(t)) { haltung(BR, null, zack); K.stell(f(BR), { ...LAUNE.stutzt, lookX: -1 }, zack); }
  if (/^Das ist Applaus/.test(t)) { Q.torte16 = 'weg'; f(BT).torte?.('weg', zack); G().torteDa?.(true); L().stell('haende', true); for (const n of [BR, BT]) { haltung(n, 'hoch', zack); K.stell(f(n), LAUNE.froh, zack); } miene('froh', zack); if (!zack) await ruhe(.5); }
  if (/^Sie werden zu laut/.test(t)) { haltung(BR, null, zack); f(BR).sagMund('zu'); if (!zack) { f(BR).impuls({ nod: -.12 }); await ruhe(.35); } }
  const w = [/^Er hat sie überall/, /^Ohne sie geht er/, /^Ohne sie ist ihm/].findIndex(q => q.test(t)); if (w >= 0) { Q.zittert16 = false; if (!zack) await schuettelt([.7, 1, 1.35][w]); else haltung(BR, NEIN, true); }
  if (/^Ja, auch zwischen/.test(t)) { const p = G().loeffel(false, zack); if (!zack) await Promise.race([p, ruhe(.4)]); }
  if (/^Halt, wecken/.test(t)) { haltung('KURZ', null, zack); if (!zack) f('KURZ').impuls({ nod: -.12 }); }
  if (/^Dann müssen wir alle/.test(t) && !zack) f('OPA').setz(LAUNE.froh);
  /* everybody stands still and smiles, both hands around a tone. One second to see it */
  if (/^Von mir aus nie/.test(t)) { Q.tanz16 = null; Q.laechelt16 = true; Q.leute16 = 'toene'; L().stell('toene', zack); L().gesicht('froh'); gruppe('paar', zack); miene('froh', zack); for (const n of [BR, BT]) { const p = Q.platz[n]; if (p) K.stell(f(n), { x: p.x, lean: 0 }, zack); } if (!zack) await ruhe(1); }
  if (/^Nicht freuen/.test(t)) oben(1, zack);
  if (/^Ein Ei\?/.test(t)) setztSich(zack);
}
/* where the stamps may lie: not on what the line is about */
export const seite16 = () => hier() && ({ schuhe16: 'himmel', seite16: 'himmel', hand16: 'oben', tisch16: 'himmel', nah16: 'himmel' }[K.Q.schuss] ?? false);
/* nothing interrupts where it is solemn, in the chain before the fright, or in a picture that is a joke of its own */
export const ohneHuhn16 = () => hier() && (szene() === 'schein' || !K.Q.huhn16 || K.Q.ei16 || K.Q.oben16 > 0 || ['auto16', 'schuhe16', 'hand16', 'gesichter16', 'opa16', 'seite16', 'nah16', 'fenster16'].includes(K.Q.schuss));

/* Whoever does not type for a while: the hen. It has sat beside Lehne all evening and looks at the radio now. Not a sound but its voice, and nobody would interrupt it */
const mal = { lauf: null, n: 0 };
export async function ablenkung16() {
  const q = K.Q, vor = q.bild16 ?? q.schuss, h = henne(); R.stille(true); await ruhe(.2); if (K.Q !== q) return; q.ente = true; const p = h.g.position, S = Object.assign([p.x + .1, p.y + 1.25, p.z + 4.4, p.x + .1, p.y + .95, p.z], { name: 'huhn16' }); SCHUSS11.huhn16 = S; K.NUR.huhn16 = {}; einstellung16('huhn16', true); B.schuss(S, true); h.funk(true, true); fx.funk?.(); R.quelle('OPA', () => K.am(innerWidth * .97, innerHeight * .2), { r: innerHeight * .01, nah: true });
  await R.sag('OPA', 'prueft', HUHN.frage); B.st.sus = .75; await tippe(HUHN.tippt, { verdacht: 0, milde: true, start: 'Schnell, sag etwas!', fuss: 'Schnell, sag etwas!' }); R.stille(true); h.nickt(); const oft = mal.lauf === laufend() ? ++mal.n : (mal.lauf = laufend(), mal.n = 1); if (oft === 1) await ruhe(.6); await R.sag('OPA', 'glaubt', HUHN.antwort, { weiter: oft === 1 }); R.stille(true); B.st.sus = 0;
  if (K.Q !== q) return; h.funk(false, true); B.schuss(einstellung16(vor, true), true); q.ente = false;
}
/* the state in short, for the test that resumes at every line */
export const zustand16 = () => { const Q = K.Q, A = r(), da = hier(), ohr = Q.wie16 ?? {}; return zustand13() + JSON.stringify({ q: ['schwarm16', 'leute16', 'toene16', 'glocken16', 'haus16', 'fluester16', 'huhn16', 'uhr16', 'lampe16', 'gruppe16', 'torte16', 'kriecht16', 'tanz16', 'oben16', 'bank16', 'schlaeft16', 'spaet16', 'stuhl53', 'weiss16'].map(k => +Q[k] === Q[k] ? Math.round(Q[k] * 100) : Q[k] || 0), wie: Object.entries(ohr).filter(x => x[1]).sort().join(';'), teile: da && ['fest16', 'voegel16', 'leute16', 'glocken16', 'toene16', 'buch16', 'ei16'].map(n => A[n]?.zustand?.() ?? 0) }); };
/* the same test looks in the middle of a movement: everything at its end */
export function ruhig16() { if (!K.Q?.ort16) return; const Q = K.Q; for (const n of ALLE) if (da(n)) f(n).sofort(Q.tanz16 === 'walzer' && [BR, BT].includes(n) ? { x: Q.platz[n].x, lean: 0 } : Q.leute16 === 'tanzen' ? { lean: 0 } : {}); /* the dance sways */ }
