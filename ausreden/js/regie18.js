// Episode 18 „Seid ihr fertig?“: the stage commands of the script. A child wants fourteen cars ready to leave, and out of everything it orders they build a village. What is not in here is done by regie13.js to regie11.js, `kern` is the way in.
// The village, its pictures and its light are in dorf18.js (measures, shots and places too), the many people in leute18.js, sign, cap, keys, butterfly and sounds in dinge18.js. Here is only when and who.
// Two pairs carry the episode, and both halves of each run through the same function: the step back (`schritt`, once for a photo, once for an office) and the lights (`lichter18`, on from front to back, out from front to back).
// Each command gets its arguments, zack (final state at once) and the commands of folge.js.
import * as T3 from 'three';
import * as B from './buehne.js';
import * as R from './regie.js';
import * as Fl from './flaechen.js';
import { card, put, gruppe, F } from './papier.js';
import { fx, fluestert, an } from './ton.js';
import { LAUNE } from './figuren.js';
import { greift } from './figuren11.js';
import { klangfarbe, satzklang } from './stimme.js';
/* not everybody has every mouth, and one that is not there leaves an empty face: who has no smile of his own smiles with his closed one */ const mund = (n, k) => f(n).sagMund(k in f(n).m ? k : 'zu');
/* four lines were recorded 4 to 6 dB below their neighbours, three of them are the joke */ const LAUTER = { 'Noch mal das Foto. Alle da?': 2.07, 'Ich hatte die Augen zu. Noch mal.': 1.78, 'Rot. Ich halte.': 1.68, 'Von hinten sehen Sie auch sehr nett aus.': 1.62 };
import { tippe, tastenSeite } from './tippen.js';
import { HUHN } from './texte.js';
import { stand } from './schreiben.js';
import { laufend } from './folge.js';
import { SCHUSS11, kern as K, henne11 } from './regie11.js';
import { traegt } from './regie12.js';
import { befehle13, einstellung13, zustand13 } from './regie13.js';
import { TRAGEN } from './dinge12.js';
import { tasten17, frei17 } from './regie17.js';
import { SCHUSS18, FERN18, STAND18, SET18, ZEIT18, px18, py18, dorf18, hin18 } from './dorf18.js';
import { leute18, ARM18 } from './leute18.js';
import { sache18 } from './bild18.js';
import { KAM18 } from './reihe18.js';
import { schild18, muetze18, hat18, falter18, TON18 } from './dinge18.js';

const BR = 'BRÄUTIGAM', BT = 'BRAUT', RA = 'RAST', ALLE = ['HELD', 'OPA', 'LEHNE', 'KURZ', BR, BT, RA], f = n => B.fig[n], r = () => B.st.ort(), hier = () => B.ortIst() === 'strasse', szene = () => laufend()?.szene, ruhe = s => K.ruhe(s), TAKT = 1 / 12;
const D = () => dorf18(r()), L = () => leute18(r()), SCH = () => schild18(r()), MU = () => muetze18(r()), FA = () => falter18(r()), ALLES = () => { D(); L(); SCH(); MU(); FA(); }, da = n => f(n).g.visible, zu = (a, b) => Math.sign(f(b).Z.x - f(a).Z.x) || 1;
const beide = (n, l, q, o) => ({ ...greift(n, 'L', ...l), ...greift(n, 'R', ...q), ...o });
/* at rest he holds a bunch of flowers, in the older episodes. Here there is none, and the arm that holds it hangs down */ const RUHT = n => n === BR ? { ...K.RUHE[BR], ...greift(BR, 'L', -.62, 1.0), ...greift(BR, 'R', .62, 1.0) } : K.RUHE[n];
function haltung(n, o, zack) { const Q = K.Q; if (n === 'HELD') { Q.gesteHeld = o ??= Q.hat18 === 'schluessel' ? ARM18.heldMuetze : null; K.haltungen(zack); if (!o && !zack) K.stell(f(n), K.RUHE.HELD, zack); return; } if (o && n === 'OPA') f(n).fest = null, K.stell(f(n), { ...K.gerade, y: f(n).Z.y, ...K.RUHE[n] }, zack); K.halte(n, o, zack); if (!o) K.stell(f(n), { ...K.gerade, y: f(n).Z.y, ...RUHT(n) }, zack); }

/* ---------- shots and places ---------- */
Object.assign(SCHUSS11, SCHUSS18); K.RUHE[RA] ??= {}; K.RUHE[BT] ??= {};
/* the cars in front of which somebody with a name gets out. As many are out as words are typed, and nobody before his light is out */ const DRAN = { LEHNE: 2, [BR]: 13, KURZ: 14 }, draussen = () => Math.min(K.Q.raus18, K.Q.aus18);
/* [x, z, y, size, turn] from dorf18.js. `name/scene` goes before `name`: in the second photo the child stands somewhere else */
const ort18 = (s, n) => s === 'ruf18' && K.Q.leute18 === 'aussteigen' ? (DRAN[n] ?? 0) <= draussen() ? STAND18.raus18[n] : null : ['kurz18', 'frage18', 'wink18', 'stimm18', 'jubel18'].includes(K.Q.kam18) ? STAND18[K.Q.kam18][n] ?? null : s === 'ende18' && n === 'KURZ' && K.Q.kurz18 === 'hier' ? STAND18.ende18b.KURZ : s === 'ruf18' && n === 'OPA' && K.Q.wart18 ? STAND18.ruf18.OPA : s === 'zaun18' && szene() === 'ueben' ? STAND18.zaun18b[n] ?? null : s === 'ruf18' && n === 'OPA' && K.Q.opa18 === 'schluessel' ? STAND18.opaRaus18.OPA : s === 'foto18' && n === 'HELD' && szene() === 'zurueck' ? STAND18.zurueck18.HELD : s === 'ruf18' && K.Q.leute18 === 'steuer' ? STAND18[K.Q.nah18 ? 'nah18' : 'steuer18'][n] ?? null : s === 'schild18' && szene() === 'ortsschild' ? STAND18.schild18b[n] : s === 'schild18' && n === 'HELD' ? [SET18.schild18 + (K.Q.malt18 ?? -.8), ...STAND18.schild18.HELD.slice(1)] :  s === 'tuer18' && n === 'KURZ' && K.Q.post18 ? STAND18.tuer18b.KURZ : STAND18[s]?.[n];
function platz18(s, n) {
  const Q = K.Q, p = Q.platz[n]; if (Q.weg18?.has(n)) return null; if (s === 'duo18' && n !== 'HELD' && n !== 'OPA') return null; if (s === 'foto18' && n === 'HELD' && szene() === 'ortsschild' && !Q.drin18) return null; if (s === 'foto18' && n === 'KURZ' && Q.drin18) return null; /* somebody has to press the button */
  let o = Q.extra18?.[s]?.[n] ?? ort18(s, n); if (o === undefined) return FERN18.has(s) ? null : p ?? null; if (!o || !p && n !== 'HELD') return null;
  let [x, z, y = 0, m = 1, w] = o; if (s === 'foto18' && n !== 'HELD') { const t = L().zustand(), cx = SCHUSS18.foto18[0], q = Math.sign(x - cx); x = cx + (x - cx) * t.s + q * t.spalt; y = MITTE + (y - MITTE) * t.s + t.dy; m *= t.s; } return { x, z, y, m, w };
}
/* the height around which the block of the photo grows smaller, as in leute18.js */ const MITTE = 3.24, lueckeX = () => STAND18.foto18.HELD[0];
/* the van as in episode 11, but today everybody has a place in front of his number. Only here: the older episodes ask the same table */
const WAGEN = Object.fromEntries(ALLE.map(n => [n, () => platz18('wagen11', n)])); Object.defineProperty(K.NUR, 'wagen11', { get: () => hier() && K.Q?.ort18 ? WAGEN : undefined, enumerable: false });
for (const s in SCHUSS18) { K.NUR[s] = Object.fromEntries(ALLE.map(n => [n, () => platz18(s, n)])); if (FERN18.has(s)) K.NAH.add(s); }
/* in a painted set everybody is a flat card with a size of his own, and whoever lies is turned */
function ordne() { if (!genutzt) return; /* a step still on its way when the place is left must not make anybody small again */ kind18 = f('HELD'); K.ordne(); const s = K.Q.schuss; for (const n of ALLE) { const g = f(n).g, p = FERN18.has(s) && platz18(s, n); g.userData.mass18 ??= g.scale.x; if (p) { const v = g.visible; hin18(n, [p.x, p.z, p.y, p.m, p.w]); g.visible = v || n === 'HELD'; } else { g.scale.setScalar(g.userData.mass18 * (s === 'reihe18' && platz18(s, n)?.m || 1)); g.rotation.z = 0; } f(n).liegt18 = !!(p && p.w); } }

/* ---------- what somebody holds ---------- */
/* the blue one with the dots: the same that stood on the bonnet and was wrapped */ TRAGEN.topf18 = () => { const m = card(1.7, 1.7, k => { k.g.scale(.74, .74); k.g.translate(0, -.12); sache18(k, 'topf', 0, 0, 1); }, { px: 180, cast: false }); m.position.set(0, -.62, .1); return m; };
/* the hammock, worn like a scarf: cloth in stripes, tassels at both ends */
TRAGEN.matte18 = () => { const m = card(2.0, 2.0, k => { const G = k.g, weg = (a, c, w, d) => { G.save(); G.strokeStyle = c; G.lineWidth = w; G.lineCap = 'butt'; G.setLineDash(d ?? []); G.beginPath(); a.forEach((p, i) => G[i ? 'lineTo' : 'moveTo'](...p)); G.stroke(); G.restore(); }; for (const A of [[[-.56, 1.66], [-.5, 1.3], [-.28, 1.0], [-.34, .42]], [[.56, 1.66], [.5, 1.3], [.28, 1.0], [.3, .58]]]) { weg(A, '#8a5426', .4); weg(A, '#fff1cf', .33); weg(A, '#ef8a3c', .33, [.13, .1]); const [x, y] = A.at(-1); for (let i = -2; i <= 2; i++) k.line([[x + i * .07, y + .01], [x + i * .085, y - .2]], '#8a5426', .03); } }, { px: 150, cast: false }), g = new T3.Group(); g.add(m); m.position.set(0, .82, .3); return g; };
TRAGEN.rolle18 = () => { const m = card(1.5, 1.9, k => { k.cut([[-.1, 1.45], [.6, 1.5], [.5, .2], [-.05, .1]], '#fff1ec', { edge: .035 }); for (const [x, y] of [[.15, 1.15], [.36, .8], [.1, .5], [.38, 1.3]]) { k.dot(x - .045, y, .06, '#e8506a'); k.dot(x + .045, y, .06, '#e8506a'); k.cut([[x - .1, y - .015], [x, y - .13], [x + .1, y - .015]], '#e8506a', { edge: 0, shade: 0 }); } k.rect(-.4, 1.36, 1.1, .22, '#f6b8c2', { edge: .035 }); k.dot(-.4, 1.47, .1, '#c98f5a'); }, { px: 150, cast: false }); m.position.set(.1, -1.35, .08); return m; };
TRAGEN.brief18 = () => { const m = card(.9, .7, k => { k.cut([[-.36, .08], [.36, .08], [.36, .56], [-.36, .56]], '#fffdf2', { edge: .035 }); k.line([[-.35, .55], [0, .28], [.35, .55]], '#b9a57c', .025); k.dot(0, .3, .07, '#d8405a'); }, { px: 200, cast: false }); m.position.set(0, -.5, .08); m.scale.setScalar(1.35); return m; };
/* from her hand up into the window of the nine, in four pictures, and there he holds it */
async function briefAn(zack) { const Q = K.Q, t = D().set('tuer18'), m = t.brief ??= put(t.g, card(.8, .6, k => { k.cut([[-.32, .06], [.32, .06], [.32, .5], [-.32, .5]], '#fffdf2', { edge: .035 }); k.line([[-.31, .49], [0, .24], [.31, .49]], '#b9a57c', .025); k.dot(0, .27, .065, '#d8405a'); }, { px: 200, cast: false }), 0, 0, 1.0); traegt('KURZ', f('KURZ').handL, 'brief18', false); const ziel = [px18(806), py18(372)], von = [px18(545), py18(470)]; Q.brief18 = true; m.visible = true; if (!zack) fx.papier?.(.3); for (const q of zack ? [1] : [.25, .5, .78, 1]) { m.position.set(von[0] + (ziel[0] - von[0]) * q, von[1] + (ziel[1] - von[1]) * q + Math.sin(q * Math.PI) * .5, 1.0); m.rotation.z = (1 - q) * .5; if (!zack && !await ruhe(TAKT * 1.4)) return; } }
/* the phone with the photo on it */ const handy = an => traegt('OPA', f('OPA').handL, 'handy', an);
/* the sign and the arm of the child: the brush is where the stroke ends, and the child walks along behind the sign */
function malt18() { const Q = K.Q, t = D().set('schild18'), an = szene() === 'zurueck' && Q.hat18 === 'pinsel'; t.tafel.position.x = an ? 0 : -.75; Q.malt18 = t.malt(an ? Q.strich18 ?? 0 : null); }
/* under the light. hoch: all look up to the red lamp and the watch. Otherwise: down to the child, and nobody smiles */
function wissen18(hoch, zack) { const o = hoch ? { lookX: .9, lookY: .9, nod: .06 } : { lookX: .7, lookY: -.55, nod: 0 }; for (const n of ['KURZ', 'OPA', 'LEHNE', BR]) { f(n).sagMund(n === 'LEHNE' ? 'zu' : 'klein'); K.stell(f(n), { ...LAUNE.neutral, browY: hoch ? .12 : .04, browA: hoch ? 0 : .16, lid: .1, ...o, ...(n === 'LEHNE' && { lookX: hoch ? 1 : .9 }) }, zack); } D().set('wissen18').sieht(hoch); }
function hat(was, zack) { K.Q.hat18 = was; return hat18(f('HELD'), was, zack); }
/* the cap is not in his hand either: it goes from arm to arm */ const barhaupt = () => { const o = f('OPA'); o.muetzeAb(true, true); const h = o.inHand?.('muetze'); if (h) o.traegt(null, h); };
const leerHaendig = (h = f('HELD')) => { const o = f('OPA'); handy(false); traegt('OPA', o.body, 'matte18', false); traegt('OPA', o.handL, 'muetze17', false); traegt('LEHNE', f('LEHNE').handR, 'topf18', false); traegt('KURZ', f('KURZ').handL, 'brief18', false); traegt(BR, f(BR).handR, 'rolle18', false); hat18(o, null, true); hat18(h, null, true); o.muetzeAb(false, true); };

/* ---------- cleared away whenever the place changes ---------- */
let genutzt = false, kind18 = null; /* the child of the street: when an episode of the museum begins, B.fig.HELD is already the other one while we clear away */
function raeume18() {
  if (!genutzt) return; genutzt = false; document.body.classList.remove('schmal18'); if (K.Q) K.Q.augen18 = false; if (f('LEHNE').fest?.lid === 2) delete f('LEHNE').fest.lid; weit(false); ruft(false); jubelAus(); const A = r(); A?.leute18?.ruhig(); A?.leute18?.stell('weg', true); /* first: coming to rest puts the people of the photo on their spots once more, at their size */ leerHaendig(kind18 ?? undefined); fluestert(false); for (const n of ALLE) { klangfarbe(n, null); R.quelle(n); const a = n === 'HELD' && kind18 || f(n); a.g.scale.setScalar(a.g.userData.mass18 ?? a.g.scale.x); a.g.rotation.z = 0; a.liegt18 = false; a.fest = null; a.haltung11 = null; for (const k of ['lean', 'sq', 'tilt', 'nod']) if (k in a.Z) a.Z[k] = a.P[k] = 0; /* hands are measured from the shoulder */ } klangfarbe('DRÜBEN', null); satzklang(null); R.quelle('DRÜBEN'); delete (kind18 ?? f('HELD')).sagMund; for (const n of STRENG) delete f(n).sagMund;
  f(BR).strauss.visible = true; f(BT).leer?.(); f(BT).g.visible = false; f(RA).zurueck?.(); f(RA).g.visible = false; A?.falter18?.auf?.(false); A?.dorf18?.zurueck(); if (A?.huhn11) A.huhn11.g.visible = true; A?.klapptisch?.(true); A?.funk?.imBild(true);
}
B.raeumer.add(raeume18);

/* ---------- where voices come from ---------- */
const SEITE = { OPA: [.05, .24], LEHNE: [.95, .24], KURZ: [.95, .22], [BR]: [.06, .2], [BT]: [.06, .2], RAST: [.95, .24], HELD: [.5, .66] };
const ausKopf = n => { const p = K.wo(f(n).head); return K.punkt(p.x + (f(n).g.rotation.z < 0 ? .5 : -.5), p.y + (n === BR ? .12 : .5), p.z); };
const stimmen = alt => {
  alt?.(); const Q = K.Q; for (const n of ALLE) {
    if (Q.schuss === 'foto18') { const o = STAND18.foto18[n], x = n === 'HELD' ? 0 : o ? o[0] - SET18.foto18 : 2.5; R.quelle(n, () => [da(n) ? K.wo(f(n).head).x === undefined ? 0 : B.punkt(K.wo(f(n).head).x, 3, 0)[0] : B.punkt(SET18.foto18 + x, 3, 0)[0], innerHeight * .695], { r: innerHeight * .004, nah: true, unten: true, hinten: 'rand', bis: .835, breit: .76 }); continue; } /* on the lower frame of the telephone, never on the photo */
    const k = !da(n) && L().kopf?.(n), [sx, sy] = (Q.schuss === 'zaun18' && n === 'HELD') ? [.52, .5] : Q.schuss === 'pakete18' && n === 'HELD' ? [.5, .1] : SEITE[n];
    if (Q.nah18 && ['KURZ', 'HELD'].includes(n)) { R.quelle(n, () => ausKopf(n), { r: innerHeight * .06, nah: true, bis: n === 'KURZ' ? .3 : undefined, frei: () => { const p = K.wo(f('HELD').head); return n === 'KURZ' ? [] : [[p.x - 6, p.x - 1.0, p.y - 2, p.y + 3, p.z, 120]]; } }); continue; } /* everybody has the room above the own head: what Kurz says must not hang on the child */
    if (Q.nah18 && n === 'OPA') { R.quelle(n, () => { const p = K.wo(f(n).head); return K.punkt(p.x - .5, p.y + .45, p.z); }, { r: innerHeight * .02, breit: .42, platz: [.24, .115] }); continue; } /* what he asks here turns the scene: two wide lines over the helmet, and the tail goes to his window */
    if (Q.kam18 === 'wink18' && n === 'LEHNE') { R.quelle(n, () => ausKopf(n), { r: innerHeight * .07, nah: true, frei: () => [[SET18.funk18 + .05, SET18.funk18 + 2.2, 3.9, 6.6, 0, 120]] }); continue; } /* not over the waving hand */
    if (Q.ruft18 && n === 'LEHNE') { R.quelle(n, () => [B.punkt(f(n).Z.x, 3, 1)[0], innerHeight * .6], { r: innerHeight * .01, nah: true, unten: true, bis: .955 }); continue; } /* below his chest: mouth, hands and the ears of the other one stay free */
    if (Q.kam18 === 'kurz18' && n === 'KURZ') { R.quelle(n, () => { const p = K.wo(f(n).head); return K.punkt(p.x, p.y + 1.05, p.z); }, { r: 0, breit: .5, platz: [.64, .1] }); continue; } /* wide and above them, and the tail ends on her helmet: in a narrow one her lines stand beside her like a tower */
    if (Q.kam18 === 'zaehl18' && n === 'KURZ') { R.quelle(n, () => { const p = K.wo(f(n).head); return K.punkt(p.x, p.y + 1.05, p.z); }, { r: 0, breit: .56, platz: [.665, .095] }); continue; } /* she is a long way from being brief here: wide, over her light */
    if (Q.schuss === 'gras18' && n === 'HELD') { R.quelle(n, () => B.punkt(SET18.gras18 + px18(550), py18(236), .4), { r: 0, breit: .405, platz: [.486, .075] }); continue; } /* above its own curls, between the boots on the left and the head on the right: nobody lies there */
    if (Q.schuss === 'ende18' && n === 'KURZ') { R.quelle(n, () => { const p = K.wo(f(n).head); return K.punkt(p.x, p.y - .1, p.z); }, { r: innerHeight * .01, nah: true, unten: true, bis: .9 }); continue; } /* over her book: above her there are the sign and the light */
    if (Q.schuss === 'elf18' && n === 'OPA') R.quelle(n, () => [innerWidth * .3, innerHeight * .25], { r: innerHeight * .01, nah: true, bis: .24 }); /* he stands beside us: at the upper edge, and the eleven stays free */ else if (Q.schuss === 'rund18' && ['LEHNE', 'OPA'].includes(n)) R.quelle(n, () => [innerWidth * (n === 'OPA' ? .3 : .6), innerHeight * .97], { r: innerHeight * .01, nah: true, bis: .93 }); /* his arm came from down there */ else if (Q.schuss === 'gras18' && n === BR) R.quelle(n, () => B.punkt(SET18.gras18 + px18(690), py18(565), .4), { r: innerHeight * .03, nah: true, bis: .95, frei: () => [[SET18.gras18 + px18(590), SET18.gras18 + px18(1090), py18(535), py18(410), .3, 90]] }) /* beside his own head and not across the man above him */; else if (k) R.quelle(n, () => { const q = L().kopf(n) ?? k; return Array.isArray(q) ? K.punkt(...q) : K.punkt(q.x, q.y, q.z); }, { x: Array.isArray(k) ? k[0] : k.x, r: innerHeight * .05, nah: true });
    else if (!da(n)) R.quelle(n, () => K.am(innerWidth * sx, innerHeight * sy), { r: innerHeight * .01, nah: true }); else if (f(n).liegt18) R.quelle(n, () => ausKopf(n), { r: innerHeight * .05, nah: true }); else R.quelle(n);
  }
  if (Q.schuss === 'funk18') R.quelle('DRÜBEN', () => K.punkt(SET18.funk18 + .8, 2.95, 0), { r: innerHeight * .01, nah: true }); else R.quelle('DRÜBEN');
};
const schutz = () => { const Q = K.Q, S = [], s = Q.schuss, [cx, cy, , , , cz] = SCHUSS18[s] ?? [0, 0]; for (const n of ALLE) if (da(n)) { if (f(n).liegt18) { const p = K.wo(f(n).head), m = f(n).g.scale.y, x = p.x - Math.sign(f(n).g.rotation.z) * .65 * m; S.push([x - .85 * m, x + .85 * m, p.y - .75 * m, p.y + .75 * m, p.z, 90]); continue; } const a = f(n), m = a.g.scale.y / (a.g.userData.mass18 ?? a.g.scale.y), y = a.g.position.y + a.headY * m; const b = (n === 'OPA' ? .95 : .7) * m; S.push([a.Z.x - b, a.Z.x + b, y - .05, y + (1.2 + (n === 'OPA' ? .3 : 0)) * m, a.g.position.z, 45]); }
  /* before the step back the sign is cut off anyway: faces come first */ if (s !== 'foto18' || Q.schritt18 !== 'vor') for (const q of D().schutz?.(s) ?? []) S.push(q); for (const q of L().schutz?.(s) ?? []) S.push(q); void cx, cy, cz; return S; };

/* ---------- the face of the child: what it alone has noticed ---------- */
/* typing and the praise for a line ask for a friendly mouth, so the feeling is held on to */
const MIENE = { ernst: [{ browA: .3, browY: .05, lid: .1, tilt: .03 }, 'klein'], faellt: [{ browA: .44, browY: .22, lid: 0, tilt: .05 }, 'klein'], gerade: [{ browA: 0, browY: 0, lid: .1, tilt: 0, lean: 0, lookX: 0, lookY: 0 }, 'flach18'], leise: [{ browA: .3, browY: .12, lid: .1, tilt: .05 }, 'zu'], allein: [{ browA: .36, browY: .05, lid: .08, tilt: .03, lookX: 0, lookY: 0 }, 'klein'], genervt: [{ browA: -.16, browY: -.02, lid: .36, tilt: .03 }, 'klein'], wach: [{ browA: .08, browY: .1, lid: .02, tilt: .02 }, 'klein'], /* the van, and who will sit in it alone */ seit: [{ browA: .34, browY: .08, lid: .1, tilt: .04, lookX: -1, lookY: .1 }, 'klein'], stolz: [{ browA: .05, browY: .2, lid: .1, tilt: -.04 }, 'zu'], /* its own word on a real sign */ staunt: [{ browA: .1, browY: .26, lid: .02, tilt: -.05, lookX: .9, lookY: .5 }, 'zu'], stutzt: [{ browA: .06, browY: .26, lid: 0, tilt: .05, lookX: 1, lookY: .1 }, 'flach18'], /* somebody goes on a journey of five steps */ skeptisch: [{ browA: -.12, browY: .05, lid: .3, tilt: -.05, lookX: 1, lookY: .1 }, 'flach18'], ergeben: [{ browA: .22, browY: .06, lid: .28, tilt: .05, lookX: .8, lookY: .2 }, 'flach18'], empoert: [{ browA: -.22, browY: .04, lid: .14, tilt: .02 }, 'klein'], jubel: [{ browA: .16, browY: .34, lid: .3, tilt: .04, lookX: 0, lookY: 0 }, 'lacht18'] }, RUHIG = ['froh', 'laechel', 'grins', 'zaehne', 'zu', 'klein', 'flach18', 'lacht18'];
function halteMiene(sofort) { const Q = K.Q, h = f('HELD'), m = MIENE[Q.miene18]; if (!m) { if (Q.hielt18) { Q.hielt18 = false; delete h.sagMund; h.fest = Q.gesteHeld ? { ...Q.gesteHeld } : null; } return; } if (!Q.hielt18) { Q.hielt18 = true; h.sagMund = k => Object.getPrototypeOf(h).sagMund.call(h, RUHIG.includes(k) ? MIENE[Q.miene18]?.[1] ?? k : k); } h.fest = { ...Q.gesteHeld, ...m[0] }; if (sofort) h.sofort({}); else h.setz({}); if (RUHIG.includes(h.mund) && h.mund !== m[1]) h.sagMund(m[1]); }
/* it laughs with its whole mouth. That happens twice in this episode, and the photo keeps one of them */
function lachmund() { const h = f('HELD'); if (h.m.lacht18) return; const z = h.m.zaehne, m = h.m.lacht18 = put(z.parent, card(.9, .7, k => { k.kurve([[-.34, .54], [0, .48], [.34, .54], [.24, .2], [0, .07], [-.24, .2]], '#4c0f1d', { edge: .03 }); k.kurve([[-.17, .2], [0, .27], [.17, .2], [.08, .11], [-.08, .11]], '#e8607a', { edge: 0, shade: 0 }); k.kurve([[-.28, .5], [0, .45], [.28, .5], [.22, .37], [0, .33], [-.22, .37]], F.creme, { edge: 0, shade: 0 }); }, { cast: false })); m.position.copy(z.position); m.position.y -= .15; m.visible = false; }
/* its closed mouth is a smile. This one is a line */ function flachmund() { const h = f('HELD'); if (h.m.flach18) return; const z = h.m.klein, m = h.m.flach18 = put(z.parent, card(.5, .3, k => k.line([[-.13, .19], [.13, .19]], F.tusche, .046), { cast: false })); m.position.copy(z.position); m.visible = false; }
const miene = (w, zack) => { if (w === 'jubel') lachmund(); if (MIENE[w]?.[1] === 'flach18') flachmund(); K.Q.miene18 = w; halteMiene(zack); };

/* their closed mouths smile, and where nobody smiles they get the small one: at once, also between two syllables */
const STRENG = ['KURZ', 'OPA', BR], gilt18 = n => K.Q?.schuss === 'wissen18' || n === 'KURZ' && K.Q?.kam18 === 'kurz18' && K.Q.miene18 === 'ernst';
function ohneLaecheln() { for (const n of STRENG) { const a = f(n); if (!Object.hasOwn(a, 'sagMund')) a.sagMund = k => Object.getPrototypeOf(a).sagMund.call(a, ['zu', 'laechel'].includes(k) && gilt18(n) ? 'klein' : k); } }

/* ---------- the shots ---------- */
export const schnitt18 = () => !!K.Q?.schnitt18;
export function einstellung18(name, zack) {
  for (const b of document.querySelectorAll('#blasen .blase:not(.weg)')) { b.style.left = '0'; queueMicrotask(() => R.setzBlase()); } /* measured again in the next picture */
  if (!hier()) return name; const nah = name === 'nah18', kam = KAM18[name] ? name : null; if (K.Q?.ort18) { K.Q.nah18 = nah; K.Q.kam18 = kam; } if (nah) name = 'ruf18'; if (kam) name = KAM18[kam][0]; /* one set, more cameras */ const Q = K.Q, vor = Q.schuss; if (name.endsWith('18') || zack) for (const q of document.querySelectorAll('#tippen .streifen.fertig')) q.remove(); if ((FERN18.has(name) || vor === 'lehne18') && vor !== name && !zack) R.stille(true);
  if (name !== 'foto18' && Q.still18) { D().blitz(false, true); Q.still18 = false; if (f('LEHNE').fest) delete f('LEHNE').fest.lid; miene(null, true); mund('HELD', 'laechel'); } if (name === 'ortsschild') { if (vor === 'rund18') { B.schuss(einstellung18('mitte18', true), true); Q.nah18 = false; Q.kam18 = null; } /* somebody turned the page before Opa was seen */ Q.schuss = name; if (!zack) R.stille(true); for (const n of ALLE) if (n !== 'HELD') R.quelle(n, () => [innerWidth * .95, innerHeight * .74], { r: innerHeight * .01, nah: true }); /* whoever speaks now stands beside the sign, and what is written on it stays free */ return name; }
  if (Q.horcht18 && vor !== name) { Q.horcht18 = false; haltung('LEHNE', null, true); }
  const E = einstellung13(name, zack); if (!SCHUSS11[name]) return E; Q.schnitt18 = FERN18.has(name) || FERN18.has(vor); K.L().weg(); Q.form = null; r().fern.koepfe(false); D().zeit(Q.zeit18); L().kam = kam; if (name !== 'zaun18') Q.weg18.delete('HELD'); D().zeig(name); D().weit(name === 'ruf18' && !nah, nah); if (vor !== name) { Q.augen18 = false; weit(false); ruft(false); } if (Q.jubel18 && kam !== 'jubel18') jubelAus(); if (Q.zaehlt18 && kam !== 'stimm18') { Q.zaehlt18 = false; haltung('KURZ', null, true); } L().stell(wer18(name), true); FA().setz(name, name === 'gras18' && Q.nase18 ? 'nase' : undefined); funk(); ordne(); if (name === 'foto18') { handy(false); if (['foto', 'mappe'].includes(Q.opa18)) haltung('OPA', Q.drin18 ? ARM18.opaLuecke : ARM18.opaFoto, true); } /* the picture is the telephone: it stands somewhere and waits */ if (name === 'foto18' && Q.drin18 && !Q.still18 && szene() === 'ortsschild') standbild(true); if (name === 'tuer18' && D().set('tuer18').brief) D().set('tuer18').brief.visible = Q.brief18; if (name === 'arm18') haltung('LEHNE', ARM18.lehneArm, true); f('HELD').ruecken(name === 'wissen18' || kam === 'wink18', true); if (name === 'wissen18') wissen18(!Q.weiss18, true); if (name === 'schild18') { malt18(); ordne(); if (szene() === 'ortsschild') miene('staunt', true); } if (name === 'foto18' && szene() === 'zurueck' && !Q.miene18 && Q.schritt18 === 'vor') miene('allein', true); /* all look into the camera, only one looks at the others */ huhn(); ohneLaecheln(); if (kam === 'kurz18' && Q.horcht18) miene('ernst', true); /* nobody heard it: serious from the cut on, not from her first word */ halteMiene(true); if (kam === 'kurz18' && Q.horcht18) f('HELD').tick(1); stimmen(); return nah ? SCHUSS11.nah18 : kam ? SCHUSS11[kam] : E;
}
/* what the many do in this picture. Where they are only the village they stand in it */
const NURIN = { liegen: ['gras18'], pakete: ['pakete18'], tausch: ['pakete18'], ausgepackt: ['pakete18'] }, REIHE = new Set(['reihe', 'umdrehen', 'zweite', 'hallo', 'fahren', 'stau', 'herum', 'nummer']), BILD = new Set(['foto', 'luecke']);
const wer18 = s => { const w = K.Q.leute18; if (s === 'gras18') return 'liegen'; if (s === 'pakete18') return NURIN[w] ? w === 'ausgepackt' ? 'tausch' : w : 'pakete'; if (s === 'foto18') return K.Q.schritt18 === 'vor' ? 'vorfoto' : w === 'luecke' ? w : 'foto'; if (s === 'zaun18') return w === 'herum' ? w : 'weg'; if (s === 'arm18') return 'still'; if (['reihe18', 'wagen11', 'heim18', 'matte18'].includes(s)) return REIHE.has(w) ? w : 'reihe'; if (['elf18', 'muetze18', 'rund18', 'tuer18', 'schild18', 'duo18', 'huhn18', 'ampel11'].includes(s)) return 'weg'; return NURIN[w] || REIHE.has(w) || BILD.has(w) || !w ? 'dorf' : w; };
/* radio and hen live in the yard behind the gate until the evening */
function funk() { const Q = K.Q, A = r(); A.klapptisch(false); A.funk.imBild(false); /* there is one radio, and until evening it is in there */ r().funk.lampe(Q.lampe18 === 'waechst' && !FERN18.has(Q.schuss)); }
function huhn() { const h = r().huhn11; if (h) h.g.visible = false; } /* seen only in the yard, on the map, in the ring */

/* ---------- what begins with the first letter of a spoken line ---------- */
const BEI = [
  ['LEHNE', /^(Tschüss\? Ich habe|Das wird es doch)/, z => miene('genervt', z)], ['LEHNE', /^Und was machen wir/, z => miene('seit', z)], ['KURZ', /^Stimmt\. Ab hier/, z => miene('stutzt', z)], [BR, /^Ich war kurz/, z => miene('skeptisch', z)], ['LEHNE', /^Gern\. Rund/, z => haltung('HELD', null, z)],
  ['OPA', /^Fix und fertig/, () => f('OPA').impuls({ nod: .05 })], [BR, /^Ich komme nicht mal/, z => { if (z) return; const b = f(BR); b.setz({ nod: .16, tilt: .1 }); K.spaeter(1.1, () => b.setz({ nod: 0, tilt: 0 })); }],
  ['LEHNE', /^Dann nehme ich mein/, z => { K.stell(f('LEHNE'), { nod: 0, lid: 0, browY: .2, lookX: 0, lookY: 0 }, z); }], ['OPA', /^Die Elf ist doch/, z => { Q18('schief18', true); haltung('OPA', { tilt: .34, lean: .1, lookX: .6, lookY: -.1 }, z); if (!z) elfGerade(); }],
  /* the map still stands while he already asks */ ['OPA', /^Jetzt das Foto/, z => { const Q = K.Q, hin = () => { if (K.Q === Q && Q.schuss === 'rund18') B.schuss(einstellung18('mitte18', true), true); }; if (z) hin(); else ruhe(.95).then(hin); }], ['LEHNE', /^Bürgermeister!/, z => { if (z) return haltung('LEHNE', null, true); ruft(true); rufmund(); D().weht(true); const b = document.querySelector('#blasen .blase:not(.weg)'); if (b) { b.classList.add('ruft18'); R.setzBlase(); } B.beben(.5); f('LEHNE').impuls({ sq: .1, y: .1 }); }], ['OPA', /^Da wollte ich/, () => f('OPA').impuls({ sq: .05 })], ['LEHNE', /^Jetzt habe ich die Augen/, z => { if (z) augen(true); }], ['KURZ', /^Dann wählen wir/, z => { augen(false); miene('ernst', z); }],
  ['KURZ', /^Noch elf Stunden/, z => miene('ernst', z)], ['KURZ', /^Dann funkt keiner/, z => miene('ernst', z)], ['LEHNE', /^Und Sie\?/, z => { if (K.Q.miene18 === 'jubel') miene(null, z); haltung('HELD', null, z); }], ['OPA', /^Sie schreibt: Du lachst/, () => miene('leise')], ['KURZ', /^Das wissen wir/, z => miene('faellt', z)],
  ['LEHNE', /^Lachst|^Wir sind doch gerade/, z => K.stell(f('LEHNE'), LAUNE.schreck, z)], ['OPA', /^Ja\. Deiner/, z => { const o = f('OPA'); K.stell(o, { lookX: 0, lookY: -.2, lid: .2, browA: .15, browY: .08 }, z); }], ['DRÜBEN', /^Erst um fünf/, z => miene('gerade', z)],
  /* what only the child finds serious */ ['LEHNE', /^Und Sie\? Steigen/, z => { L().ernst(true); miene('gerade', z); }], ['KURZ', /^(Ab der Fünf|Moment)/, z => miene('ernst', z)], ['KURZ', /^Das sind alle/, z => miene('faellt', z)], ['OPA', /^(Doch\. Genau bis|Der Lautsprecher)/, z => miene(null, z)], ['OPA', /^Sie schreibt: Noch/, z => miene('allein', z)], ['OPA', /^Du fährst doch/, z => miene('leise', z)], ['OPA', /^(Und bis dahin|Ohne dich)/, z => miene('allein', z)], ['LEHNE', /^Meine haben Sie/, z => { if (szene() === 'zurueck') miene('gerade', z); }], [BR, /^Rot\. Wie/, z => miene('gerade', z)]
];
const Q18 = (k, v) => { K.Q[k] = v; };
const gesagt = () => [...document.querySelectorAll('#blasen .blase .p')].map(p => p.textContent);
const beginnt = () => { const Q = K.Q, t = [...ALLE, 'DRÜBEN'].some(n => f(n).redet) && gesagt(); if (t) for (const b of BEI) if (f(b[0]).redet && !Q.bei18.has(b) && t.some(x => b[1].test(x))) { Q.bei18.add(b); b[2](false); } };
export function gesagt18(wer, t, zack = true) { const Q = K.Q; if (Q?.ort18) for (const b of BEI) if (b[0] === wer && b[1].test(t) && !Q.bei18.has(b)) { Q.bei18.add(b); b[2](zack); } }
function tick(n, alt) {
  const Q = K.Q; alt?.(n); if (!hier() || !Q.ort18) return; beginnt(); halteMiene(); for (const w of ALLE) if (!da(w) && L().kopf?.(w)) L().mund(w, !!f(w).redet && n % 4 < 2);
  if (Q.ruft18 && f('LEHNE').redet) rufmund();
  if (Q.schuss === 'gras18') for (const w of ['OPA', 'LEHNE', BR]) if (da(w) && !f(w).redet) { f(w).blink = 20; } /* not a breath: the same picture twice */
  if (Q.winkt18 && da('LEHNE')) { const l = f('LEHNE'), q = Math.sin(n * .33); l.P.armR = l.Z.armR + q * .12; l.P.foreR = l.Z.foreR + q * .42; } if (Q.augen18) { f('LEHNE').blink = 20; f('LEHNE').P.lid = f('LEHNE').Z.lid = -.25; } if (Q.still18) for (const w of ALLE) if (da(w)) { f(w).blink = 20; if (w === 'LEHNE') f(w).P.lid = f(w).Z.lid = 2; }
}

/* ---------- the step back. One function for both photos: nothing in it knows which of them it is ---------- */
const ruhigGesicht = z => { for (const n of ALLE) if (da(n) && n !== 'HELD') { f(n).sagMund('zu'); K.stell(f(n), { ...LAUNE.neutral, lookX: 0, lookY: 0 }, z); } };
const laechelt = () => { for (const n of ALLE) if (da(n) && n !== 'HELD') { f(n).sofort({ ...LAUNE.neutral, lid: .3, browY: .12, lookX: 0, lookY: 0 }); mund(n, 'laechel'); } };
async function schritt(zack) {
  const Q = K.Q; Q.leute18 = 'foto'; Q.schritt18 = 'nach'; const mit = o => { if (K.Q !== Q) return; ordne(); if (o.lach) laechelt(); };
  if (zack) { L().stell('foto', true, mit); return; } R.stille(true); K.still(); ruhigGesicht(true); await L().stell('foto', false, mit);
}
/* the picture that stays: white all around, and nobody breathes */
function standbild(zack) { const Q = K.Q, h = f('HELD'); Q.still18 = true; D().blitz(true, zack); miene('jubel', true); laechelt(); /* they stay shut when his mood for the line comes */ f('LEHNE').fest = { ...f('LEHNE').fest, lid: 2 }; f('LEHNE').sofort({ lid: 2 }); }

/* wide open, and not one blink until somebody else speaks */ function augen(an) { const Q = K.Q, l = f('LEHNE'); Q.augen18 = an; if (an) { l.fest = { ...l.fest, lid: -.25, browY: .58, lookX: 0, lookY: 0 }; l.sofort({ lid: -.25, browY: .58, lookX: 0, lookY: 0 }); l.blink = 20; } else if (l.fest?.lid === -.25) { l.fest = null; K.stell(l, LAUNE.froh, true); } weit(an); }
/* white all around a small pupil, and the brows up under his hair */ function weit(an) { const l = f('LEHNE'); l.staunt = l.staunte = an; /* then figuren11.js draws no lids and both brows level */ for (const e of l.eyes) { e.g.scale.setScalar(an ? 1.46 : 1); e.p.scale.setScalar(an ? .42 : 1); } }

/* ---------- the crooked eleven ---------- */
async function elf(gerade) { const Q = K.Q, vor = Q.schuss; if (vor === 'elf18') return; K.still(); R.stille(true); D().tuer(11, gerade ? -.14 : 0); B.schuss(einstellung18('elf18', true), true); const ok = await ruhe(gerade ? .7 : .8); if (ok && Q.schuss === 'elf18') B.schuss(einstellung18(vor, true), true); }

/* he says it with his head askew, and with his next words one sees what he sees */
async function elfGerade() { const Q = K.Q, vor = Q.schuss; if (!await ruhe(.8) || K.Q !== Q || Q.schuss !== vor || vor === 'elf18' || !f('OPA').redet) return; D().tuer(11, -.14); B.schuss(einstellung18('elf18', true), true); D().tuer(11, -.14); }

const stellt = (w, z) => { K.Q.leute18 = w; return L().stell(w, z); };
const nimmt = (w, z) => { K.Q.leute18 = w; if (z) { L().stell(w, true); } else K.still(); };
const LEUTE = {
  liegen18: z => stellt('liegen', z), pakete: z => stellt('pakete', true),
  /* they swap with their neighbours. What is in there comes out while the child types, word by word */ async auspacken(z) { nimmt('tausch', z); if (z) return; K.spaeter(.8, () => TON18.wusch(.6)); /* they are still changing places when the child begins */ L().stell('tausch', false); await ruhe(.2); },
  reihe18: z => stellt('reihe', true), async umdrehen(z) { nimmt('umdrehen', z); if (z) return; TON18.wusch(.8); await L().stell('umdrehen', false); },
  async zweite(z) { nimmt('zweite', z); if (!z) { TON18.wusch(.4); await L().stell('zweite', false); } }, /* they go on talking while the child already types */ hallo18: z => { const p = stellt('hallo', z); return z ? p : ruhe(2.4); },
  /* seen from the front, Lehne with his arms around two of them. They go on talking for a moment, and then nobody says a word */
  async still18(z) { const Q = K.Q; Q.leute18 = 'still'; if (z) return L().stell('still', true); K.still(); R.stille(true); if (Q.schuss !== 'arm18') B.schuss(einstellung18('arm18', true), true); const g = D().set('arm18'); g.still(false); f('LEHNE').sagMund('laechel'); K.stell(f('LEHNE'), LAUNE.froh, true); if (!await ruhe(.55)) return; L().stell('still', true); f('LEHNE').sagMund('klein'); K.stell(f('LEHNE'), { ...LAUNE.schreck, lookX: 0 }, false); await ruhe(.35); },
  /* the second time they go all the way round. That happens in the cut: at the fence one sees them pass */
  fahren18(z) { const Q = K.Q, rund = Q.leute18 === 'stau'; Q.leute18 = rund ? 'herum' : 'fahren'; if (rund) Q.weg18.add('HELD'); /* the child comes after them, with its next line at the latest */ if (z) return L().stell(Q.leute18, true); K.still(); for (let i = 0; i < 4; i++) K.spaeter(i * .3, () => TON18.brumm(.7, i)); if (rund) { B.schuss(einstellung18('zaun18', true), true); L().stell('herum', false); Q.weg18.add('HELD'); ordne(); K.spaeter(3.3, () => { Q.weg18.delete('HELD'); if (K.Q === Q && Q.schuss === 'zaun18') geht18('HELD', 'zaun18', ort18('zaun18', 'HELD'), -4).then(() => { if (K.Q === Q) { Q.extra18 = null; if (Q.schuss === 'zaun18') ordne(); } }); }); return ruhe(.5); } return L().stell('fahren', false); },
  /* near: the red light, his foot on a brake that is not there, and behind him they arrive one after the other */
  async stau18(z) { nimmt('stau', z); if (z) return miene('genervt', true); miene('genervt', true); for (let i = 0; i < 6; i++) K.spaeter(i * .225, () => TON18.tapp(i ? .5 : .9, i)); await L().stell('stau', false); }, /* home again: he stands on his mat, and the others are back at their cars */ nummer1(z) { const Q = K.Q; Q.platz.OPA = { x: -.95, z: 1 }; Q.weg18.add('LEHNE'); return stellt('nummer', true); },
  foto: schritt,
  /* first the smile has to have been seen. Then they look at each other, and there is room for one more */
  async luecke(z) { const Q = K.Q, o = f('OPA'), arm = () => { Q.opa18 = 'luecke'; handy(false); haltung('OPA', ARM18.opaLuecke, true); }, mit = () => { if (K.Q === Q) ordne(); }; Q.leute18 = 'luecke'; if (z) { L().stell('luecke', true, mit); arm(); return; } K.still(); if (!await ruhe(.5)) return; o.setz({ lookX: -1, lookY: 0 }); f('LEHNE').setz({ lookX: 1, lookY: 0 }); if (!await ruhe(.4)) return; TON18.tapp(.6, 1); arm(); await L().stell('luecke', false, mit); await ruhe(.4); },
  klatschen18: z => { const Q = K.Q; Q.jubel18 = true; if (Q.kam18 !== 'jubel18') B.schuss(einstellung18('jubel18', true), true); miene('gerade', true); if (!z) fx.applaus?.(.55, 70); Q.leute18 = 'klatschen'; return L().stell('klatschen', z, n => { if (K.Q === Q && Q.kam18 === 'jubel18') jubelArme(n); }).then?.(() => z || K.Q !== Q ? 0 : ruhe(.1)); }, steuer: z => { const Q = K.Q; Q.wart18 = false; Q.licht18 ??= 'weg'; Q.ring18 = false; D().ring?.(false, z); const g = stellt('steuer', z); ordne(); return g; }, /* the lights are still going out. They get out with the next words of the child, and the ring of chairs is back with its last one */ aussteigen(z) { const Q = K.Q; Q.leute18 = 'aussteigen'; Q.raus18 = 0; if (!Q.welle18) Q.aus18 = 14; if (!z) R.stille(true); L().reihum('raus', 0); ordne(); },
  nicken(z) { if (K.Q.kam18 === 'stimm18') return zaehlt(z); for (const n of ALLE) if (da(n) && n !== 'HELD' && !z) { K.spaeter(Math.abs(f(n).Z.x - f('HELD').Z.x) * .08, () => f(n).impuls({ nod: -.14 })); } const w = K.Q.leute18; return z ? L().stell('nicken', true) : L().stell('nicken', false).then?.(() => { if (K.Q.leute18 === w) return; }); }
};

/* somebody gets out: as many as the sentence has words by now */
function steigtAus(n) { const Q = K.Q, vor = draussen(); if (n !== undefined) Q.raus18 = n; const jetzt = draussen(); if (Q.leute18 !== 'aussteigen' || Q.schuss !== 'ruf18' || jetzt === vor) return; L().reihum('raus', jetzt / 14); ordne(); TON18.tueren(.3); TON18.tapp(.5, jetzt); }
/* she in front with her book and her pen: every voice is a stroke, and one sees it */
const stift = (n, z) => haltung('KURZ', { ...K.RUHE.KURZ, ...greift('KURZ', 'L', -.9 + (n % 5) * .07, 1.5 + (n % 2) * .14, 1), ...greift('KURZ', 'R', .6, .9), lookX: n % 3 ? -.8 : -.9, lookY: n % 3 ? -.9 : .5, nod: -.04 }, z);
async function zaehlt(z) { const Q = K.Q; Q.zaehlt18 = true; stift(0, true); f('KURZ').sagMund('klein'); await L().stell('nicken', z, n => { if (K.Q === Q && Q.kam18 === 'stimm18') stift(n, true); }); }
/* both arms up over the head, and together again */
const JUBEL = {}; /* their own arms do not reach over hat and hair: two painted pairs instead, behind the head */
function jubelArme(n) { for (const [w, b, y, h, c, d, hut1] of [['OPA', .46, 2.3, 4.75, '#8fd3b6', '#f1c3a2', .2], [BR, .42, 1.94, 4.25, '#8f6bc0', '#f0c3a0', .17]]) { const P = JUBEL[w] ??= [0, 1].map(j => { const m = put(f(w).body, card(3.4, 3.2, k => { for (const s of [-1, 1]) { const H = [s * (j ? .62 : .13), h - y - (j ? .16 : 0) + .2], E = [s * (j ? 1.12 : .96), (h - y) * .52], S = [s * b, .2]; for (const [farbe, r] of [['#7d5a35', .4], [c, .31]]) { k.line([S, E], farbe, r); k.line([E, H], farbe, r); } k.ell(H[0], H[1] + .1, hut1, hut1 * 1.15, d, { edge: .045, n: 14 }); k.line([[H[0] - s * .02, H[1] + .12], [H[0] + s * .02, H[1] + .3]], 'rgba(125,90,53,.5)', .03); } }, { px: 150, cast: false }), 0, y - .2, -.06); return m; }); P.forEach((m, j) => { m.visible = j === n; }); f(w).armL.visible = f(w).armR.visible = false; K.stell(f(w), { ...LAUNE.froh, browA: 0, browY: .24, lid: .34, lookX: w === 'OPA' ? -.7 : .7, lookY: .1, y: f(w).Z.y }, true); mund(w, 'laechel'); } }
function jubelAus() { const Q = K.Q; if (!Q?.jubel18) return; Q.jubel18 = false; for (const w of ['OPA', BR]) { JUBEL[w]?.forEach(m => { m.visible = false; }); f(w).armL.visible = f(w).armR.visible = true; haltung(w, null, true); } }

const OPA = {
  liegt18(z) { K.Q.opa18 = 'liegt'; f('OPA').muetzeAb(true, true); haltung('OPA', { ...beide('OPA', [-.26, 1.7], [.26, 1.7]), lid: .9, lookX: 0, lookY: 0 }, z); },
  /* far away from himself, as people do who cannot see what is near */
  foto(z) { const o = f('OPA'); K.Q.opa18 = 'foto'; handy(true); if (K.Q.schuss === 'gras18') R.quelle('OPA', () => ausKopf('OPA'), { r: innerHeight * .03, breit: .405, platz: [.486, .075] }); /* two sentences: wide, above the child, otherwise they lie on its forehead */ haltung('OPA', { ...K.RUHE.OPA, ...greift('OPA', 'L', -1.5, 2.9), lid: .25, lookX: -1, lookY: .3 }, z); if (!z) { fx.stoff?.(.2); o.impuls({ tilt: -.05 }); } },
  pinsel(z) { const o = f('OPA'), d = zu('OPA', 'HELD'); K.Q.opa18 = 'pinsel'; traegt('OPA', o.body, 'matte18', true); hat18(o, 'pinsel', z); haltung('OPA', { ...K.RUHE.OPA, ...greift('OPA', d > 0 ? 'R' : 'L', d * 1.3, 2.0), lookX: d, lookY: -.3 }, z); },
  /* only for the two of them */ mappe(z) { K.Q.opa18 = 'mappe'; handy(true); const d = zu('OPA', 'HELD'); haltung('OPA', { ...greift('OPA', d > 0 ? 'R' : 'L', d * .8, 1.3), lean: -d * .08, lookX: d, lookY: -.7 }, true); f('OPA').tick(1); /* the arms of a figure are turned twelve times a second: until then the phone hung on the arm of the photo, in front of the child */ K.stell(f('HELD'), { lookX: -d, lookY: -.5 }, z); },
  async schuhe(z) { K.Q.opa18 = 'schuhe'; miene('gerade', z); if (z) return; const o = f('OPA'); K.still(); /* twice to and fro, with his whole body */ for (let i = 0; i < 4; i++) { o.setz({ lean: i % 2 ? .12 : -.12, x: o.Z.x + (i % 2 ? .3 : -.3) }); o.impuls({ y: .06, sq: .04 }); fx.schrubb?.(i % 2 ? .3 : -.1); if (!await ruhe(.24)) break; } o.setz({ lean: 0 }); ordne(); },
  /* the flat hand on its head: so many centimetres */
  async misst18(z) { const Q = K.Q; Q.opa18 = 'misst'; if (!z) K.still(); if (Q.schuss !== 'duo18') B.schuss(einstellung18('duo18', true), true); const h = f('HELD'), d = zu('OPA', 'HELD'), m = h.g.scale.y; handy(false); f('OPA').g.position.z = h.g.position.z + .12; /* from above, never across the face */ const arm = hoch => ({ ...K.reicht('OPA', d > 0 ? 'armR' : 'armL', h.Z.x - d * .05, h.g.position.y + (h.headY + 1.62 + hoch) * m, h.g.position.z + .1), lean: -d * .06, lookX: d, lookY: -.2 }); if (!z) { haltung('OPA', arm(.9), true); if (!await ruhe(.3)) return; } haltung('OPA', arm(0), z); if (z) return; fx.klatsch?.(); h.impuls({ sq: .07 }); await ruhe(.45); },
  async tippt18(z) { K.Q.opa18 = 'tippt'; const arm = p => ({ ...greift('OPA', 'L', -.25, 1.7), ...greift('OPA', 'R', .05, p ? 1.72 : 2.0), lookX: -.2, lookY: -.9 }); handy(true); haltung('OPA', arm(0), z); if (z) return; K.still(); for (let i = 0; i < 5; i++) { haltung('OPA', arm(1), false); fx.taste?.(i); if (!await ruhe(.12)) return; haltung('OPA', arm(0), false); if (!await ruhe(i === 3 ? .34 : .14)) return; } fx.summt?.(); f('OPA').impuls({ tilt: .06, sq: .03 }); await ruhe(.35); },
  /* his cap, and one key in it */
  async schluessel(z) { const Q = K.Q, o = f('OPA'); Q.opa18 = 'schluessel'; if (Q.schuss !== 'duo18') B.schuss(einstellung18('duo18', true), true); handy(false); const halt = { ...greift('OPA', 'L', -.5, 1.55), ...greift('OPA', 'R', .25, 1.9), lookX: 0, lookY: -.8 }, da1 = () => { barhaupt(); hat18(o, 'schluessel', true); }; if (z) { da1(); haltung('OPA', halt, true); return; } K.still(); haltung('OPA', { ...greift('OPA', 'L', -.45, 3.7), ...greift('OPA', 'R', .5, 1.6), lookY: -.2 }, false); if (!await ruhe(.35)) return; da1(); haltung('OPA', halt, false); if (!await ruhe(.3)) return; TON18.kling(1, 0); await ruhe(.1); }
};
const nurRuhe = (n, z) => haltung(n, null, z);
const topf = z => { traegt('LEHNE', f('LEHNE').handR, 'topf18', true); haltung('LEHNE', { ...K.RUHE.LEHNE, ...greift('LEHNE', 'R', .75, 2.1), lookX: .5, lookY: -.5 }, z); };
/* one word, and it has to reach the last car: breath, head back, both hands around his mouth. The bows on the line feel it, and the bridegroom knew that it was coming */
function rufmund() { const l = f('LEHNE'); if (!l.m.ruft18) { const z = l.m.a, m = l.m.ruft18 = put(z.parent, card(1.3, 1.1, k => { k.kurve([[-.34, .78], [0, .86], [.34, .78], [.42, .44], [.26, .12], [0, .05], [-.26, .12], [-.42, .44]], '#4c0f1d', { edge: .045 }); k.kurve([[-.24, .2], [0, .36], [.24, .2], [0, .1]], '#e8607a', { edge: 0, shade: 0 }); k.kurve([[-.28, .76], [0, .82], [.28, .76], [.25, .64], [-.25, .64]], F.creme, { edge: 0, shade: 0 }); }, { cast: false })); m.position.copy(z.position); m.position.y -= .32; } if (l.mund !== 'ruft18') l.sagMund('ruft18'); }
const TRICHTER = () => ({ ...greift('LEHNE', 'L', -.66, 4.3, -1), ...greift('LEHNE', 'R', .66, 4.3, -1), tilt: 0, nod: .2, lean: 0, lid: .75, browY: .3, browA: .1, lookX: 0, lookY: .4 });
function ruft(an, z = true) { const Q = K.Q, l = f('LEHNE'), b = f(BR); if (!Q || !an && !Q.ruft18) return; Q.ruft18 = an; if (!an) { haltung('LEHNE', null, true); haltung(BR, null, true); l.sagMund('zu'); B.st.ort()?.dorf18?.weht(false); return; } haltung('LEHNE', TRICHTER(), z); haltung(BR, beide(BR, [-.56, 2.5], [.56, 2.5], { lid: 2, browY: -.06, browA: -.3, tilt: .12, lean: .07, lookX: 0 }), z); b.sagMund('klein'); stimmen(); }
const LEHNE = {
  async ruft18(z) { const l = f('LEHNE'), b = f(BR); if (!z) { K.still(); R.stille(true); } haltung('LEHNE', beide('LEHNE', [-1.05, 2.5], [1.05, 2.5], { sq: -.1, nod: .12, lid: .1, browY: .25 }), z); if (z) return; l.sagMund('o'); b.setz({ lookX: -1, lookY: .7, browY: .2 }); fx.stoff?.(.3); await ruhe(.34); },
  /* before he says so */ async augen18(z) { if (!z) K.still(); augen(true); if (!z) await ruhe(.3); },
  async nickt18(z) { if (z) return; const l = f('LEHNE'); K.still(); for (let i = 0; i < 2; i++) { l.impuls({ nod: -.16 }); if (!await ruhe(.3)) return; } },
  async topf(z) { K.Q.topf18 = true; D().topf(true); /* there is one pot: it was on the bonnet, now he has it */ topf(z); if (z) return; const m = traegt('LEHNE', f('LEHNE').handR, 'topf18', true); K.still(); for (const q of [.5, -.3, -1, -.5, .5]) { m.scale.x = q; if (!await ruhe(TAKT)) break; } m.scale.x = 1; },
  laedt18(z) { K.Q.ring18 = false; D().ring?.(false, z); },
  async stuehle18(z) { const Q = K.Q; Q.ring18 = true; if (Q.schuss === 'rund18') { Q.karte18 = true; if (z) return D().karte(true); K.still(); R.stille(true); await D().karte(false); return; } D().ring?.(true, z); D().huhn?.(true); if (!z) { fx.klack?.(-.4); return ruhe(.4); } },
  /* two blows, and it stands. The village is one piece larger with the second */
  async schild(z) { SCH().name(K.Q.name18 = stand('ort').text); D().stufe(5, true); K.Q.dorf18 = 5; if (z) return; K.still(); B.schuss(einstellung18('schild18', true), true); for (let i = 0; i < 2; i++) { TON18.hammer(1, i); B.beben(.5 - i * .15); if (!await ruhe(.34)) return; } },
  horcht(z) { K.Q.horcht18 = true; haltung('LEHNE', { ...K.RUHE.LEHNE, ...greift('LEHNE', 'R', .85, 3.25), tilt: -.1, lookX: .6 }, z); }, laechelt(z) { f('LEHNE').sagMund('laechel'); K.stell(f('LEHNE'), LAUNE.froh, z); },
  /* large, over the red light, slowly, as one waves to somebody far away */ async winkt18(z) { const Q = K.Q; if (!z) { K.still(); R.stille(true); } Q.winkt18 = true; if (Q.kam18 !== 'wink18') B.schuss(einstellung18('wink18', true), true); haltung('LEHNE', { ...K.RUHE.LEHNE, ...greift('LEHNE', 'R', 1.15, 5.25), lookX: .9, lookY: .3, lid: .3 }, true); f('LEHNE').sagMund('laechel'); if (!z) await ruhe(.9); }
};
const KURZ = {
  /* two steps with a letter, from the ten to the nine */
  async post(z) { const Q = K.Q, a = STAND18.tuer18.KURZ, b = STAND18.tuer18b.KURZ, arm = () => haltung('KURZ', { ...K.RUHE.KURZ, ...greift('KURZ', 'L', -.92, 2.12), lookX: .8, lookY: .1 }, true); /* held up beside her head, so that everybody sees what is carried here */ if (!z) { /* handed out of the window of the ten */ K.still(); haltung('KURZ', { ...K.RUHE.KURZ, ...greift('KURZ', 'L', -.7, 2.5), lookX: -1, lookY: .8 }, true); traegt('KURZ', f('KURZ').handL, 'brief18', true); fx.papier?.(.4); if (!await ruhe(.3)) return; } traegt('KURZ', f('KURZ').handL, 'brief18', true); arm(); if (!z) { for (const q of [.5, 1]) { Q.extra18 = { tuer18: { KURZ: a.map((v, i) => v + (b[i] - v) * q) } }; ordne(); arm(); f('KURZ').impuls({ y: .14 }); TON18.tapp(.6, 2); if (!await ruhe(.34)) break; } } if (K.Q !== Q) return; Q.extra18 = null; Q.post18 = true; ordne(); },
  /* she takes the phone. The child goes into the gap, under his arm, and the gap is gone. Click */
  async foto(z) {
    const Q = K.Q; Q.drin18 = true; if (z) { ordne(); return standbild(true); } K.still(); R.stille(true); const [x, zz, y, m] = STAND18.foto18.HELD; miene(null, true);
    for (const [dx, hoch] of [[2.1, 0], [1.3, .18], [.6, 0], [0, .12], [0, 0]]) { Q.extra18 = { foto18: { HELD: [x + dx, zz + .5, y + hoch, m] } }; ordne(); if (!hoch) TON18.tapp(.5, 2); if (!await ruhe(.14)) return; } Q.extra18 = null; ordne(); f('HELD').impuls({ sq: .06 }); miene('leise', false); if (!await ruhe(.45)) return;
    fx.klick?.(); standbild(false); await ruhe(TAKT * 2);
  },
  /* the watch ticks. Then they all look at the child: they have thought about it already */
  async weiss(z) { const Q = K.Q; Q.weiss18 = true; if (z) { if (Q.schuss === 'wissen18') wissen18(false, true); return; } K.still(); R.stille(true); const t = D().set('wissen18'); for (let i = 0; i < 2; i++) { if (i) { t.zeiger.rotation.z -= Math.PI / 30; fx.ticken(false, .8, .35); } if (!await ruhe(i ? .5 : .25)) return; } wissen18(false, false); await ruhe(.3); },
  /* around the post and one step further. There she nods */
  async schritt(z) { const Q = K.Q, p = ort18('ende18', 'KURZ'); if (z || !p) { Q.kurz18 = 'drueben'; ordne(); miene('stutzt', true); return; } K.still(); K.spaeter(.35, () => { if (K.Q === Q && Q.schuss === 'ende18') miene('stutzt'); }); await geht18('KURZ', 'ende18', p, 3.8); if (K.Q !== Q) return; Q.kurz18 = 'drueben'; f('KURZ').setz({ lookX: -1, lookY: .5 }); f('KURZ').impuls({ nod: -.14 }); await ruhe(.1); }
};
/* somebody trips to his place from x further left, in hops */
async function geht18(n, s, [x, z, y = 0, m = 1], von, zurueck) { const Q = K.Q, N = 8; for (let i = 0; i <= N; i++) { const p = zurueck ? 1 - i / N : i / N; Q.extra18 = { ...Q.extra18, [s]: { ...Q.extra18?.[s], [n]: [x - von * (1 - p), z, y + (i % 2 ? .12 : 0), m] } }; ordne(); if (i % 2 === 0) TON18.tapp(.35, 2); if (!await ruhe(.1)) return false; } return true; }
const BRAEUT = {
  async papier(z) { traegt(BR, f(BR).handR, 'rolle18', true); haltung(BR, { ...K.RUHE[BR], ...greift(BR, 'R', .95, 3.0), lookX: -.6, lookY: 0 }, z); if (!z) { K.still(); fx.papier?.(.6); f(BR).impuls({ y: .08, sq: .05 }); } },
  /* he walks past the sign, stands in the red light, looks up, looks round, and comes back from his journey */
  async verreist(z) { const Q = K.Q, p = ort18('ende18', BR), heim = STAND18.ende18b.KURZ; if (z || !p) { Q.kurz18 = 'hier'; ordne(); miene('skeptisch', true); return; } miene('skeptisch'); const b = f(BR), hand = an => haltung(BR, an ? { ...K.RUHE[BR], ...greift(BR, 'R', .42, 2.75) } : null, false); K.still(); Q.weg18.delete(BR); b.setz({ ...LAUNE.neutral, lookX: 1, lookY: 0 }); /* she comes back in the meantime: over there he is alone */ const sie = geht18('KURZ', 'ende18', heim, heim[0] - STAND18.ende18.KURZ[0]); await ruhe(.3); await geht18(BR, 'ende18', [p[0] + WEIT, ...p.slice(1)], WEIT); await sie; if (K.Q !== Q) return; Q.kurz18 = 'hier'; f('KURZ').setz({ lookX: 1, lookY: .2 }); R.stille(true); /* the hand above his eyes: how foreign everything is here */ hand(true); b.setz({ lookX: 1, lookY: .7, browY: .25, tilt: .06 }); if (!await ruhe(.5)) return hand(false); b.setz({ lookX: -.6, lookY: 1, tilt: -.06 }); if (!await ruhe(.4)) return hand(false); /* once round himself */ hand(false); b.setz({ lookX: 0, lookY: 0, tilt: 0 }); b.ruecken?.(true); TON18.tapp(.35, 2); if (!await ruhe(.35)) return b.ruecken?.(false, true); b.ruecken?.(false); TON18.tapp(.35, 2); if (!await ruhe(.35)) return; b.setz(LAUNE.froh); await geht18(BR, 'ende18', [p[0] + WEIT, ...p.slice(1)], WEIT, true); if (K.Q !== Q) return; Q.extra18 = null; ordne(); b.setz({ ...LAUNE.froh, lookX: -1, lookY: 0 }); b.impuls({ y: .14, sq: .06 }); }
}, WEIT = 5.1;
const RAST = {
  loeffel(z) { f(RA).traegt('loeffel', z); f(RA).tu('steht', z); }, async schild(z) { f(RA).traegt(null, true); if (z) return; K.still(); f(RA).setz(LAUNE.froh); },
  async gibt(z) { K.Q.extra18 = null; if (z) { K.Q.weg18.add(RA); return ordne(); } K.still(); const p = ort18('funk18', RA); if (p) { const Q = K.Q; Q.gibt18 = true; f(RA).setz({ lookX: 1 }); /* she is still on her way when the lamp goes on */ geht18(RA, 'funk18', [p[0] + 3.4, ...p.slice(1)], 3.4).then(() => { if (K.Q === Q) gegangen(); }); return ruhe(.5); } K.Q.weg18.add(RA); ordne(); }
};

function gegangen() { const Q = K.Q; if (!Q.gibt18) return; Q.gibt18 = false; Q.weg18.add(RA); Q.extra18 = null; ordne(); }
function welleEnde() { const Q = K.Q; if (!Q.welle18) return; Q.welle18 = false; Q.aus18 = 14; if (Q.leute18 === 'aussteigen') { L().reihum('raus', draussen() / 14); ordne(); } }

export const befehle18 = {
  ...befehle13,
  ort(a, zack, regie) {
    befehle13.ort(['strasse', a[1]], zack, regie); genutzt = true; const Q = K.Q, alt = { tick: Q.tick, stimmen: Q.stimmen, schutz: Q.schutz }, s = szene(), A = r(); K.L(); ALLES(); D().zurueck(); L().ruhig(); L().stell('weg', true); leerHaendig(); A.voegel('weg', true); A.funk.lampe(false); A.kasten.gesperrt(true, true); f(BR).strauss.visible = false; f(BT).leer?.(); f(RA).traegt?.(null, true);
    satzklang(LAUTER); Object.assign(Q, { ort18: true, figuren: ALLE, abgestellt: true, weg18: new Set(), bei18: new Set(), extra18: null, zeit18: ZEIT18[s] ?? a[1], dorf18: 0, leute18: 'dorf', licht18: null, hat18: null, strich18: 0, name18: stand('ort').text, lampe18: 'aus', hof18: null, schritt18: 'vor', luecke18: false, drin18: false, still18: false, miene18: null, opa18: null, topf18: false, ring18: true, winkt18: false, schief18: false, fluester18: false, nah18: false, nase18: false, post18: false, weiss18: false, malt18: null, kurz18: null, augen18: false, wart18: false, welle18: false, raus18: 0, aus18: 14, ruft18: false, brief18: false, jubel18: false, zaehlt18: false, gibt18: false, kam18: null, packt18: 0, einstellung: einstellung18, tick: i => tick(i, alt.tick), stimmen: () => stimmen(alt.stimmen), schutz: () => [...FERN18.has(K.Q.schuss) ? [] : alt.schutz?.() ?? [], ...schutz()], mitLeuten: () => false });
    SCH().name(Q.name18); SCH().strich(0, true); D().zeit(Q.zeit18); /* the second photo is taken in the last sun */ D().daemmer({ zurueck: .95, elf: .4 }[s] ?? 0, true); document.body.classList.toggle('schmal18', s === 'abfahrt'); for (const n of ALLE) { f(n).fest = null; f(n).haltung11 = null; }
  },
  auf(a, zack, regie) {
    const n = a[0], Q = K.Q, z = a.find(q => q.startsWith('z=')), g = befehle13.auf(a, zack, regie); Q.platz[n] = { x: +a[1], z: z ? +z.slice(2) : 1 }; Q.weg18.delete(n); if (n === 'KURZ') f('KURZ').faehrt(false); if (n === BR) { f(BR).strauss.visible = false; haltung(BR, null, true); } if (n === BT) K.halte(BT, null, true); if (n === RA) { f(RA).tu('steht', true); f(RA).stift('Tasche', true); } ordne(); return g;
  },
  /* to where the script sends him, in the cut. In a picture of its own one only sees it in the next */
  rueck(a, zack, regie) { const Q = K.Q; if (a[0] === 'KURZ') Q.post18 = false; if (a[0] === 'KURZ' && Math.abs(+a[1]) < 8) traegt('KURZ', f('KURZ').handL, 'brief18', false); if (a[0] === 'OPA') haltung('OPA', Q.schief18 ? { tilt: .34, lean: .1, lookX: .6 } : null, true); const z = a.find(q => q.startsWith('z=')); if (FERN18.has(Q.schuss) || zack || a.includes('sofort')) { Q.platz[a[0]] = { x: +a[1], z: z ? +z.slice(2) : Q.platz[a[0]]?.z ?? 1 }; return ordne(); } return befehle13.rueck(a, zack, regie); },
  dorf(a, zack) { const Q = K.Q, n = +a[0]; zack = zack || a.includes('sofort'); if (n >= 5) SCH().name(Q.name18 = stand('ort').text); if (n === 6) { Q.strich18 = 1; SCH().strich(1, true); } if (n === Q.dorf18) return; Q.dorf18 = n; return D().stufe(n, zack); },
  leute: (a, zack) => LEUTE[a[0]](zack),
  async lichter18(a, zack) {
    const Q = K.Q, w = a[0]; Q.licht18 = w; if (zack) { D().lichter(w, true); if (w === 'an') { haltung('HELD', beide('HELD', [-.75, 2.35], [.75, 2.35]), true); miene('jubel', true); } /* both end with his next words */ if (w === 'opa') { miene('faellt', true); Q.leute18 = 'steuer'; } return; }
    K.still(); if (Q.schuss !== 'ruf18' || Q.nah18) B.schuss(einstellung18('ruf18', true), true); const h = f('HELD');
    R.stille(true); if (w === 'an') { miene(null, true); await D().lichter('an', false, i => { TON18.klick(1 - i * .04, i); if (i === 0) h.setz({ lookX: 1, lookY: .4, tilt: -.06, browY: .2 }); if (i === 6) h.setz({ browY: .3, lookX: .2, lookY: .6 }); }); if (K.Q !== Q) return; haltung('HELD', beide('HELD', [-.75, 2.35], [.75, 2.35]), false); miene('jubel', false); h.impuls({ y: .16, sq: .08 }); return ruhe(.45); }
    if (w === 'opa') { await D().lichter('opa', false, () => { TON18.klick(1, -12); haltung('HELD', null, false); miene('faellt', false); }); if (K.Q !== Q) return; B.schuss(einstellung18('duo18', true), true); return; }
    /* his own is out: that is when he says it. The wave runs on to the back below his words, and below those of the child */ Q.welle18 = true; Q.aus18 = 1; L().ernst(true); await new Promise(ok => { D().lichter('aus', false, i => { if (Q.schuss === 'ruf18') TON18.klick(1 - i * .04, 1 - i); const vor = draussen(); Q.aus18 = i + 1; if (Q.leute18 === 'aussteigen' && Q.schuss === 'ruf18' && draussen() !== vor) { L().reihum('raus', draussen() / 14); ordne(); TON18.tueren(.3); } }, ok).then(() => { if (K.Q === Q) welleEnde(); ok(); }); });
  },
  opa: (a, zack) => (OPA[a[0]] ?? (() => befehle13.opa(a, zack)))(zack),
  lehne: (a, zack) => (LEHNE[a[0]] ?? (() => befehle13.lehne(a, zack)))(zack),
  kurz: (a, zack, regie) => (KURZ[a[0]] ?? (() => befehle13.kurz(a, zack, regie)))(zack),
  braeutigam: (a, zack) => (BRAEUT[a[0]] ?? (() => befehle13.braeutigam(a, zack)))(zack),
  rast: (a, zack) => RAST[a[0]](zack),
  async hat(a, zack) {
    const w = a[0], Q = K.Q; if (w !== 'malt') { if (w === 'pinsel') { hat18(f('OPA'), null, true); if (Q.opa18 === 'pinsel') nurRuhe('OPA', zack); if (Q.opa18 === 'pinsel') Q.opa18 = null; } if (w === 'schluessel') { hat18(f('OPA'), null, true); nurRuhe('OPA', true); barhaupt(); /* it cannot be on his head and in the arms of the child */ } hat(w, zack); return haltung('HELD', w === 'pinsel' && szene() === 'geschenke' ? { ...K.RUHE.HELD, ...beide('HELD', [-.98, 1.82], [.98, 1.72]), lookX: .5, lookY: -.3 } : null, zack); /* a present is held up, above the strip */ } if (zack) return;
    /* the same door three times, only the number is another one */ K.still(); R.stille(true); const vor = Q.schuss; for (const n of [1, 9, 10]) { D().tuer(n); if (n === 1) B.schuss(einstellung18('elf18', true), true); fx.stoff?.(.5); if (!await ruhe(.45)) return; } B.schuss(einstellung18(vor, true), true);
  },
  /* `auf los`: whoever speaks first is heard while the curtain still opens */ vorhang(a, zack, regie) { const p = regie.vorhang(a); return a[0] === 'auf' && a[1] === 'los' && !zack ? ruhe(.2) : p; },
  async muetze(a, zack) { if (zack) return; K.still(); R.stille(true); await MU().herum(false, i => TON18.kling(1, i)); },
  strich(a, zack) { const Q = K.Q; Q.strichwort18 = true; if (zack) return; SCH().strich(Q.strich18 = 0, true); malt18(); ordne(); K.stell(f('HELD'), { lookX: -.4, lookY: -.9 }, true); },
  dose(a, zack) { const Q = K.Q; Q.hof18 = a[0]; D().hof(a[0], true); if (!zack && a[0] === 'funk') { fx.klack?.(.5); return ruhe(.1); } },
  lampe(a, zack) { K.Q.lampe18 = a[0]; D().lampe?.(a[0], zack); funk(); if (!zack && a[0] === 'waechst') return ruhe(.15); /* it grows while Kurz speaks */ },
  fluester(a) { const an = a[0] === 'an'; K.Q.fluester18 = an; for (const n of ['OPA', 'HELD']) { klangfarbe(n, null); if (an) klangfarbe(n, { v: .75, hoch: 420 }); } fluestert(an); if (!an) miene(null); },
  funk(a, zack, regie) { befehle13.funk(a, zack, regie); funk(); },
  ton(a, zack, regie) { if (zack) return; if (a[0] === 'uhr18') { /* nothing but the watch: tick, tack */ return (async () => { fx.ticken(false, 1, .35); if (await ruhe(.42)) fx.ticken(true, 1, .35); return ruhe(.3); })(); } if (a[0] === 'brumm18') return TON18.brumm(1); return regie.ton(a); }
};

/* ---------- with the words the child types ---------- */
const GESICHT = [[/^(Nein, zum zehnten|Aber die stehen|Warte, Opa, die|Halt, ihr sollt)/, 'genervt'], [/^(Grün wird sie|Dann müssen alle|Jeder bekommt|Gar keine, ich|Das muss alles)/, 'wach'], [/^Dann komme ich/, 'seit'], [/^Meine Stimme/, 'wach'], [/^Und, ist es da/, 'ergeben'], [/^(Aufstehen!|Für mich|Sagt euch|Wir üben)/, null], [/^Ganz egal/, 'genervt'], [/^(Aber ihr steht|Nicht alle, nur|Dann fahrt lieber)/, 'genervt'], [/^(Dann dreht euch|Jeder bleibt hinter|Nirgendwohin)/, 'wach'], [/^(Sehr schön, und|Gut, und jetzt)/, null]];
export function getippt18(t, zack) {
  const Q = K.Q, h = f('HELD'); if (!Q?.ort18) return; const zu1 = n => { if (da(n) && da('HELD')) K.stell(h, { lookX: zu('HELD', n), lookY: .3 }, zack); };
  if (/^(Opa|Warte, Opa|Fahr ruhig|Das sind meine)/.test(t)) zu1('OPA'); else if (/^(Gar keine|Aber die stehen|Meine Stimme)/.test(t)) zu1('KURZ'); else if (/^(Nein, zum zehnten|Grün wird)/.test(t)) zu1('LEHNE');
  /* the row: what it gets is always exactly what it asked for */ for (const [re, m] of GESICHT) if (re.test(t)) miene(m, zack); if (/^Nirgendwohin/.test(t) && Q.weg18.delete('HELD')) ordne();
  if (/^Ihr müsst aber/.test(t)) miene('ernst', zack); if (/^Dann trete ich/.test(t)) miene('gerade', zack); if (/^Nein, ich will/.test(t)) miene('empoert', zack); /* and it stays so: nobody smiles after that */ if (/^Später, Opa/.test(t)) miene(null, zack); if (/^Halt, ihr sollt/.test(t)) Q.wort18 = 0; if (/^Das sagen hier/.test(t)) miene('allein', zack); if (/^Fahr ruhig/.test(t)) miene('leise', zack); if (/^Alle mal her/.test(t)) miene(null, zack); if (/^Das sind meine/.test(t)) miene('leise', zack);
  if (GROSS.test(t)) miene('wach', zack); if (/^Ihr wart eben/.test(t)) miene(null, zack); if (/^(Wenn keiner|Ich wollte nur)/.test(t)) miene('ernst', zack); if (/^(Ich bin schon|Opa und ich|Opa, schreib)/.test(t)) miene(null, zack); if (/^(Ich bleibe hier|Macht euch)/.test(t)) miene(null, zack); if (/^So, dieses Dorf/.test(t)) { miene('stolz', zack); Q.strichwort18 = true; } if (/^Das muss alles/.test(t)) haltung('HELD', { ...K.RUHE.HELD, ...greift('HELD', 'R', 1.15, 1.75), lookX: 1, lookY: 0 }, zack); if (/^Opa, schreib/.test(t)) miene('wach', zack);
}
/* the longest sentence has a picture for every part of it */
const GROSS = /^Ihr packt jetzt/, TEIL = ['Ihr packt', 'und nichts', 'jeder steigt', 'vorne bleibt', 'und wer fertig'];
/* one place, one sky: with every letter it gets a little later and the village a little emptier. The boxes go into the cars, the ring onto the lorry, one after the other sits at the wheel, grandfather last, with a free seat beside him, and then they wait in the dark */
function gross18(t, n) {
  const Q = K.Q, A = [...TEIL.map(w => t.indexOf(w)), t.length], an = i => n > A[i], teil = i => Math.max(0, Math.min(1, (n - A[i]) / (A[i + 1] - A[i] - 1))); D().daemmer(D().spaet.an * n / t.length);
  if (an(0) && !an(1)) { const k = L().reihum('packt', teil(0)); if (k > Q.packt18) TON18.tapp(.4, k); Q.packt18 = k; }
  if (an(1) && Q.ring18) { L().reihum('packt', 1); Q.ring18 = false; D().ring?.(false, false); fx.klack?.(.3); Q.packt18 = 0; }
  if (an(2) && !an(4)) { if (Q.leute18 !== 'steuer') { Q.leute18 = 'steuer'; Q.wart18 = true; ordne(); } const k = L().reihum('steigt', teil(2)); if (k > Q.packt18 && !an(3)) TON18.klick(.35, -k); if (k > Q.packt18 + 3 || k === 2 && Q.packt18 < 2) TON18.tueren(.3); Q.packt18 = k; }
  if (an(3) && Q.wart18) { Q.wart18 = false; ordne(); TON18.klick(.6, 0); f('OPA').setz({ lookX: -1, lookY: -.2 }); miene('wach'); }
}
export function tippt18(t, n) {
  const Q = K.Q; if (!hier() || !Q.ort18) return; if (Q.flog18) { Q.flog18 = false; FA().auf(false); }
  if (/^Halt, ihr sollt/.test(t)) { const w = t.slice(0, n).split(' ').length - 1 + (n === t.length ? 1 : 0); if (w > (Q.wort18 ?? 0)) { Q.wort18 = w; TON18.ratsch(1, w); L().auspack(w, false); } }
  if (/^So, dieses Dorf/.test(t)) { Q.strich18 = n / t.length; SCH().strich(Q.strich18, true); malt18(); ordne(); if (da('HELD')) f('HELD').impuls({ lean: n % 2 ? .03 : -.03, y: n % 3 ? 0 : .05 }); }
  /* they walk as far as one has typed */ if (/^Nirgendwohin/.test(t)) L().zugs(n / t.length);
  if (GROSS.test(t)) gross18(t, n);
  /* with the last letter it has heard itself: who is to sit in the van beside Opa then? */ if (/^Dann komme ich/.test(t) && n === t.length) miene('seit');
  /* the letter is given away while it is still being talked about */ if (/^Aber die stehen/.test(t) && n === 12) { haltung('KURZ', null, false); briefAn(false); }
  /* with every word two or three doors open, from the front to the back: they are still getting out while the child says it */ if (/^Ihr wart eben/.test(t)) { steigtAus(Math.round((t.slice(0, n).split(' ').length - (n < t.length)) / 6 * 14)); }
}
/* a slip of the finger: the butterfly goes up. The next letter that fits puts it down again */
export function patzer18() { const Q = K.Q; if (!hier() || !Q.ort18) return; Q.flog18 = true; FA().auf(true); }
export async function nachZeile18(t, zack) {
  const Q = K.Q; if (!Q?.ort18) return; if (Q.flog18) { Q.flog18 = false; FA().auf(false); }
  if (/^Halt, ihr sollt/.test(t)) { L().auspack(7, zack); Q.leute18 = 'ausgepackt'; if (!zack) await ruhe(.35); }
  if (/^Ihr wart eben/.test(t)) { Q.raus18 = 14; Q.ring18 = true; D().ring?.(true, zack); if (!zack) fx.klack?.(-.4); if (zack || !Q.welle18) { L().reihum('raus', draussen() / 14); ordne(); } }
  if (/^Warte, Opa, die Elf/.test(t) && !zack) await elf(false);
  if (GROSS.test(t)) { document.body.classList.remove('schmal18'); Q.wart18 = false; D().daemmer(D().spaet.an, zack); Q.leute18 = 'steuer'; Q.ring18 = false; D().ring?.(false, true); if (Q.schuss !== 'ruf18') B.schuss(einstellung18('ruf18', true), true); }
  if (/^So, dieses Dorf/.test(t)) { Q.strich18 = 1; SCH().strich(1, true); if (Q.schuss === 'schild18') { malt18(); ordne(); } haltung('HELD', null, zack); }
  if (/^Aber die stehen/.test(t) && !Q.brief18) { briefAn(true); haltung('KURZ', null, zack); }
  /* the same picture, and not one of them has moved. Only the butterfly has come down */
  if (/Seid ihr fertig\?$/.test(t)) { Q.nase18 = true; miene('gerade', zack); } if (/^Später, Opa/.test(t)) miene(null, zack);
  if (/Seid ihr fertig\?$/.test(t) && !zack) { K.still(); R.stille(true); B.schuss(einstellung18('gras18', true), true); await ruhe(.8); }
}

/* ---------- keyboard, stamps, the hen, the state ---------- */
const tastenVor = tastenSeite(t => hier() && K.Q?.ort18 ? tasten18(t) : tastenVor(t));
/* the photo: the line is about the gap between them, so the paper keyboard lies at the lower edge of the telephone, far on the right, and where a bubble hangs it goes to the other side */
function tasten18(t) {
  const wo = tasten17(t); if (K.Q.schuss !== 'foto18') return wo; const W = innerWidth, H = innerHeight, g = .66, w = t.offsetWidth * g, h = t.offsetHeight * g, st = document.querySelector('#tippen .streifen')?.getBoundingClientRect(), y = Math.min(H * .78, (st?.top ?? H) - 8) - h, B2 = [...document.querySelectorAll('#blasen .blase:not(.weg)')].map(b => b.getBoundingClientRect()), frei = x => !B2.some(b => x < b.right + 6 && x + w > b.left - 6 && y < b.bottom && y + h > b.top - 16), rechts = W * .965 - w, x = [rechts, W * .035].find(frei) ?? rechts;
  for (const [k, v] of [['--tx', x + 'px'], ['--ty', y + 'px'], ['--tg', g]]) t.style.setProperty(k, v); return wo;
}
/* so many seconds before the end of this sentence one may already write, or the next picture comes (only with sound: otherwise it has to be read first) */ export const frueh18 = t => /^Man liest nur noch/.test(t) ? 1.9 : /^Noch elf Stunden/.test(t) ? .9 : /^Noch mal das Foto/.test(t) ? .6 : /^Meine auch/.test(t) && an() ? .02 : 0;
export const seite18 = () => hier() && K.Q?.ort18 ? frei17 : false, frei18 = (s, streif, wo) => {
  /* every picture has one place for its stamps, on no face and on nothing the joke needs: [middle x, middle y] in parts of the picture. A third number makes it smaller, where there is less room */
  const p = s.classList.contains('urteil') && STEMPEL[K.Q.kam18] || s.classList.contains('urteil') && STEMPEL[K.Q.schuss]; if (!p) return frei17(s, streif, wo); if (p[2]) { s.style.fontSize = ''; s.style.fontSize = parseFloat(getComputedStyle(s).fontSize) * p[2] + 'px'; } const w = s.offsetWidth, h = s.offsetHeight, x = Math.max(innerWidth * .04, Math.min(innerWidth * .96 - w, innerWidth * p[0] - w / 2)), y = Math.min(innerHeight * .985 - h, innerHeight * p[1] - h / 2); return [x, y];
}, STEMPEL = { tuer18: [.14, .92, .78], pakete18: [.17, .93, .85], gras18: [.15, .94, .8], ruft18: [.2, .92, .8], duo18: [.17, .83], elfauto18: [.2, .94], wahl18: [.18, .7], kram18: [.62, .8, .85], ruf18: [.76, .93], reihe18: [.5, .95], kurz18: [.74, .94], frage18: [.7, .94] };
/* no hen where a picture is a joke of its own or the sentence is quiet */
export const ohneHuhn18 = () => hier() && !!K.Q?.ort18 && (['foto18', 'pakete18', 'schild18', 'muetze18', 'elf18', 'duo18', 'funk18', 'wissen18', 'ende18', 'lehne18', 'zaun18' /* there it is in the picture already */].includes(K.Q.schuss) || !!K.Q.kam18 || !!K.Q.nah18 || !!Fl.offen() || ['opa', 'aus'].includes(K.Q.licht18));
export const ernst18 = () => hier() && (['opa', 'aus'].includes(K.Q?.licht18) || szene() === 'elf' || K.Q?.schuss === 'foto18');
/* no stamp on the two photos: there a moment of nothing belongs to the joke */ export const ohneNote18 = () => hier() && !!K.Q?.ort18 && (['foto18', 'schild18', 'muetze18', 'wissen18', 'ende18'].includes(K.Q.schuss) || !!K.Q.nah18 || ['opa', 'aus'].includes(K.Q.licht18));
/* Whoever does not type for a while: the hen on chair fifty-three. It taps its spoon against an empty jar, as somebody does who wants to make a speech. A set of its own (huhn18), no radio: that has no electricity before the evening. Back to exactly the camera there was */
const malHuhn = { lauf: null, n: 0 };
export async function ablenkung18() {
  const q = K.Q, vor = q.nah18 ? 'nah18' : q.kam18 ?? q.schuss, extra = q.extra18; R.stille(true); await ruhe(.2); if (K.Q !== q) return; q.ente = true;
  const h = henne11(), t = D().set('huhn18'), weg = () => { h.gurt.visible = h.kissen.visible = true; h.g.visible = false; }; B.schuss(einstellung18('huhn18', true), true); t.wo(q.dorf18 > 3); t.g.add(h.g); h.g.position.set(0, 1.5, .1); h.g.scale.setScalar(2.0); h.leer(); h.gurt.visible = h.kissen.visible = false; h.g.visible = true;
  try {
    for (let i = 0; i < 3; i++) { t.klopf(true); TON18.kling(.8, 7); if (!await ruhe(.12)) return; t.klopf(false); if (!await ruhe(.16)) return; }
    R.quelle('OPA', () => K.am(innerWidth * .03, innerHeight * .24), { r: innerHeight * .05, nah: true });
    await R.sag('OPA', 'prueft', HUHN.frage); B.st.sus = .75; await tippe(HUHN.tippt, { verdacht: 0, milde: true, start: 'Schnell, sag etwas!', fuss: 'Schnell, sag etwas!' }); R.stille(true); h.nickt(); fx.gack?.(); const oft = malHuhn.lauf === laufend() ? ++malHuhn.n : (malHuhn.lauf = laufend(), malHuhn.n = 1); if (oft === 1) await ruhe(.6); await R.sag('OPA', 'glaubt', HUHN.antwort, { weiter: oft === 1 }); R.stille(true); B.st.sus = 0;
  } finally { weg(); }
  if (K.Q !== q) return; q.extra18 = extra; B.schuss(einstellung18(vor, true), true); q.ente = false;
}
export const zustand18 = () => { const Q = K.Q, A = r(); if (!A?.dorf18 || !Q?.ort18) return zustand13(); return zustand13() + JSON.stringify({ q: ['dorf18', 'licht18', 'hat18', 'strich18', 'lampe18', 'hof18', 'schritt18', 'luecke18', 'drin18', 'still18', 'miene18', 'opa18', 'topf18', 'ring18', 'winkt18', 'schief18', 'fluester18', 'post18', 'nah18', 'kam18', 'nase18', 'kurz18', 'augen18', 'wart18', 'raus18', 'ruft18', 'jubel18', 'brief18'].map(k => Q[k] ?? 0), kappe: !!f('OPA').ab, name: Q.name18 === stand('ort').text, leute: wer18(Q.schuss ?? 'platz18'), weg: [...Q.weg18].sort(), teile: ['dorf18', 'leute18'].map(n => A[n]?.zustand?.() ?? 0), rast: da(RA) && f(RA).zustand?.() || 0 }); };
/* what goes on while somebody speaks is ended */
export function ruhig18() { const Q = K.Q; if (!Q?.ort18) return; L().ruhig(); D().ruhig?.(); welleEnde(); gegangen(); for (const n of ALLE) if (da(n)) f(n).sofort({}); f(RA).ruhig?.(); if (da(RA)) { const p = platz18(Q.schuss, RA); if (p) f(RA).g.position.z = p.z; } }
