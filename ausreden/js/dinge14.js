// Episode 14: chairs on heads, small things in hands, what the bridegroom thinks of, the dinosaur with its suitcase and the old duck as far as they are near (on the hill: pfad14.js), and feet: those of the hen and the heels of the last picture.
import * as T from 'three';
import { card, put, gruppe, F } from './papier.js';
import { vonVorn } from './kino12.js';
import { rund, innen, boden } from './pappe11.js';
import { greift } from './figuren11.js';
import { X14 } from './laderaum14.js';
import { pfad14 } from './pfad14.js';
import { fx } from './ton.js';
import { warte } from './uhr.js';
import * as B from './buehne.js';

const TAKT = 1 / 12, METALL = '#5c7d92', HOLZ = ['#c98a45', '#b9773a', '#d29a55'], WASSER = '#8cc4e2';
const lauf = async (n, g, halt) => { for (let i = 0; i < n; i++) { if (halt()) return false; g(i, n < 2 ? 1 : i / (n - 1)); await warte(TAKT); } return !halt(); };

/* ---------- a chair over the head. dach: on it, legs up, the back hangs down behind | tief: over the head, the back before the face | sitzoben: turned round, held before the belly ---------- */
const chair = { // origin: middle of the seat
  beine: i => card(1.7, 1.5, k => { for (const q of [-1, 1]) { k.line([[q * .42, .1], [q * .46, 1.2]], 'rgba(50,34,24,.55)', .13); k.line([[q * .42, .1], [q * .46, 1.2]], METALL, .09); k.dot(q * .46, 1.24, .065, '#33383d'); } k.line([[-.44, .72], [.44, .72]], METALL, .06); k.rect(-.6, .02, 1.2, .16, HOLZ[i], { edge: .034 }); k.line([[-.5, .12], [.5, .12]], 'rgba(255,230,180,.5)', .025); }, { px: 150, cast: false }),
  lehne: i => card(1.5, 1.3, k => { for (const q of [-1, 1]) k.line([[q * .42, 1.2], [q * .42, .2]], METALL, .085); k.cut([[-.57, .08], [.57, .1], [.55, .66], [-.55, .64]], HOLZ[i], { edge: .036 }); k.line([[-.42, .22], [.4, .24]], 'rgba(120,70,30,.35)', .03); }, { px: 150, cast: false }), auf: i => card(1.7, 2, k => { vonVorn(k, 0, 0, i, 1.15); k.ell(0, .84, .4, .11, WASSER, { n: 16, edge: .018, shade: 0 }); k.line([[-.22, .87], [.06, .88]], '#e8f8ff', .03); }, { px: 150, cast: false }) };
const HUT = { OPA: { i: 0, t: .02 }, KURZ: { i: 1, t: .06 }, 'BRÄUTIGAM': { i: 2, t: .02 } };
export function stuhlhut(f, wie, zack) {
  let q = f.hut14; if (!q) { if (wie === 'aus') return; const { i } = HUT[f.name] ?? { i: 0 }; q = f.hut14 = { kopf: gruppe(f.head), bauch: gruppe(f.body), wie: 'aus' }; put(q.kopf, chair.beine(i), 0, 0, .02); q.hinten = put(q.kopf, chair.lehne(i), 0, -1.16, -.2); q.vorn = put(q.kopf, chair.lehne(i), 0, -1.2, .36); put(q.bauch, chair.auf(i), 0, 0, .5); }
  const top = (f.scheitel ?? 3.6) - f.headY + (HUT[f.name]?.t ?? 0), vor = q.wie; q.wie = wie; f.stuhl14 = wie === 'aus' ? null : q.kopf; q.kopf.rotation.z = 0; q.kopf.visible = wie === 'dach' || wie === 'tief'; q.bauch.visible = wie === 'sitzoben'; q.hinten.visible = wie === 'dach'; q.vorn.visible = wie === 'tief'; q.bauch.position.y = f.headY * .28;
  const ziel = wie === 'tief' ? top - .32 : top; q.kopf.position.y = ziel; q.vorn.position.y = (f.eyes?.[0]?.g.position.y ?? .42) - .38 - ziel; // the board is right before the eyes
  /* the hands hold on to the seat, or to what is before the belly */
  const n = f.name, s = f.headY + ziel, p = wie === 'aus' ? null : wie === 'sitzoben' ? { ...greift(n, 'L', -.58, f.headY * .28 + .9), ...greift(n, 'R', .58, f.headY * .28 + .9) } : { ...greift(n, 'L', -1.02, s - .5), ...greift(n, 'R', 1.02, s - .5) }; if (p) f[zack ? 'sofort' : 'setz'](p);
  if (zack || vor === wie || wie === 'aus') return; const ich = q.nr = (q.nr ?? 0) + 1, von = vor === 'dach' && wie === 'tief' ? top : null; if (von !== null) lauf(4, i => { q.kopf.position.y = [von, von - .3, ziel - .08, ziel][i]; }, () => q.nr !== ich);
}

/* ---------- in the hands. Origin where the hand holds them, as in dinge12.js ---------- */
const ding = (w, h, y, bau) => { const m = card(w, h, bau, { px: 190, cast: false }); m.geometry.translate(0, -y, .05); return m; };
export const TRAGEN14 = {
  stempel: () => ding(.7, 1, .4, k => { k.rect(-.2, .06, .4, .14, '#3b2f3a', { edge: .024 }); k.rect(-.18, .2, .36, .08, '#5a7fd0', { edge: .02 }); k.kurve([[-.07, .28], [.07, .28], [.12, .74], [0, .86], [-.12, .74]], '#a0522d', { edge: .026 }); }),
  liste: () => ding(1, 1.2, .2, k => { k.cut([[-.36, .06], [.38, .1], [.36, 1.02], [-.38, .98]], '#a9713c', { edge: .034 }); k.cut([[-.3, .12], [.31, .15], [.3, .94], [-.32, .91]], '#fffdf4', { edge: .018 }); k.rect(-.12, .92, .24, .12, '#8d9299', { edge: .02 }); for (let i = 0; i < 5; i++) { k.line([[-.12, .8 - i * .13], [.22, .81 - i * .13]], '#2f62b8', .026); k.line([[-.25, .8 - i * .13], [-.21, .76 - i * .13], [-.15, .86 - i * .13]], '#3f8a4e', .024); } }),
  bleistift: () => ding(.4, 1, .36, k => { k.line([[0, .2], [.05, .84]], '#7d5a35', .13); k.line([[0, .2], [.05, .84]], '#ffd23f', .09); k.line([[.05, .84], [.055, .9]], '#e5677f', .09); k.line([[0, .2], [-.01, .11]], '#f0d2a0', .07); k.dot(-.012, .09, .026, F.tusche); }),
  /* the cable from the van to the lorry, on a drum */
  kabelrolle: () => ding(1.3, 1.5, .98, k => { k.g.strokeStyle = '#33383d'; k.g.lineWidth = .1; k.g.beginPath(); k.g.arc(0, .98, .17, Math.PI * .02, Math.PI * .98); k.g.stroke(); k.ell(0, .56, .52, .52, '#33383d', { n: 26, edge: .036 }); k.ell(0, .56, .43, .43, '#b3745a', { n: 24, edge: .02 }); for (const q of [.36, .29, .22]) { k.g.strokeStyle = '#8c5644'; k.g.lineWidth = .025; k.g.beginPath(); k.g.arc(0, .56, q, 0, 7); k.g.stroke(); } k.ell(0, .56, .15, .15, '#d0b878', { n: 14, edge: .024 }); k.dot(0, .56, .05, '#33383d'); k.line([[.45, .34], [.56, .16], [.5, .04]], '#33383d', .1); k.line([[.45, .34], [.56, .16], [.5, .04]], '#b3745a', .06); })
};

/* ---------- what he thinks: his bride, in a dress with three tiers. She has the outline of a cake, which he does not notice ---------- */
const HAUT = '#f0c3a0', RAHM = '#fffaf0', ROSE = '#f4a6c4';
const stufen = (k, x, y, s, n = 3) => { for (const [i, b, h] of [[0, .66, .4], [1, .48, .36], [2, .31, .32]].slice(0, n)) { const u = y + [0, .38, .72][i] * s; k.kurve([[x - b * s, u], [x + b * s, u], [x + b * .96 * s, u + h * s], [x - b * .96 * s, u + h * s]], RAHM, { edge: .03 }); const m = [5, 4, 3][i]; for (let j = 0; j < m; j++) { const a = x - b * s + (j + .5) * 2 * b * s / m, r = b * s / m * .92; k.kurve([[a - r, u + h * s], [a + r, u + h * s], [a + r * .7, u + h * s - .1 * s], [a, u + h * s - .17 * s], [a - r * .7, u + h * s - .1 * s]], ROSE, { edge: .016 }); } } };
const brautKopf = (k, x, y, s, m) => { k.kurve([[x - .3 * s, y + .5 * s], [x + .3 * s, y + .5 * s], [x + .46 * s, y - .16 * s], [x + .3 * s, y - .02 * s], [x - .3 * s, y - .02 * s], [x - .46 * s, y - .16 * s]], 'rgba(255,255,255,.95)', { edge: .02 }); k.ell(x, y + .24 * s, .27 * s, .28 * s, '#7a4a2c', { n: 16, edge: .024 }); k.ell(x, y + .19 * s, .215 * s, .225 * s, HAUT, { n: 16, edge: .018 }); k.kurve([[x - .22 * s, y + .26 * s], [x - .1 * s, y + .38 * s], [x + .12 * s, y + .38 * s], [x + .22 * s, y + .26 * s], [x + .05 * s, y + .33 * s]], '#7a4a2c', { edge: 0 }); for (const q of [-.16, -.05, .06, .17]) { k.dot(x + q * s, y + .47 * s + (Math.abs(q) < .1 ? .03 : 0) * s, .058 * s, ROSE); k.dot(x + q * s, y + .47 * s + (Math.abs(q) < .1 ? .03 : 0) * s, .022 * s, '#ffcf4a'); }
  for (const q of [-1, 1]) { if (m === 'strahlt') k.g.lineWidth = .02; if (m === 'strahlt') k.line([[x + q * .09 * s - .035 * s, y + .19 * s], [x + q * .09 * s, y + .225 * s], [x + q * .09 * s + .035 * s, y + .19 * s]], F.tusche, .024 * s); else { k.dot(x + q * .09 * s, y + .2 * s, .034 * s, F.tusche); k.line([[x + q * .05 * s, y + .27 * s], [x + q * .13 * s, y + (.25) * s]], '#5a3420', .018 * s); } k.dot(x + q * .14 * s, y + .12 * s, .036 * s, 'rgba(240,110,120,.45)'); } if (m === 'strahlt') k.kurve([[x - .09 * s, y + .12 * s], [x + .09 * s, y + .12 * s], [x, y + .03 * s]], '#8a2f34', { edge: .012 }); else if (m === 'klein') k.line([[x - .04 * s, y + .07 * s], [x + .04 * s, y + .085 * s]], '#8a2f34', .022 * s); else k.ell(x, y + .075 * s, .035 * s, .042 * s, '#8a2f34', { edge: 0 }); };
const braut = (k, x, y, s, m) => { stufen(k, x, y, s); for (const q of [-1, 1]) k.kurve([[x + q * .22 * s, y + .98 * s], [x + q * .3 * s, y + .92 * s], [x + q * .1 * s, y + .66 * s], [x + q * .03 * s, y + .72 * s]], HAUT, { edge: .018 }); for (const [a, b] of [[-.06, .7], [.06, .72], [0, .79]]) { k.dot(x + a * s, y + b * s, .06 * s, '#ffe27a'); k.dot(x + a * s, y + b * s, .024 * s, '#c98a1c'); } brautKopf(k, x, y + 1.0 * s, s, m); };
const wolkeR = (k, w, h) => { const P = []; for (let i = 0; i < 11; i++) { const a = i / 11 * Math.PI * 2 + .2; P.push([Math.cos(a) * w * .4, h * .5 + Math.sin(a) * h * .39]); } for (const [x, y] of P) k.dot(x, y, w * .135 + .04, '#7d8ea0'); k.ell(0, h * .5, w * .43, h * .42, '#7d8ea0', { edge: 0, n: 24, shade: 0 }); for (const [x, y] of P) k.dot(x, y, w * .135, '#fffdf8'); k.ell(0, h * .5, w * .42, h * .41, '#fffdf8', { edge: 0, n: 24, shade: 0 }); };
export function wolke14(ort) {
  if (ort.wolke14) return ort.wolke14; const r = {}, g = gruppe(ort.g, X14, 0, 0), Z = { braut: 0, torte: 0, schuss: '' }, BG = gruppe(g, 1.0, 5.36, 1.5), TG = gruppe(g, -4.62, 4.75, 1.5), BK = {}, TK = {}; let bn = 0, tn = 0;
  const hand = (k, x, y, w) => { k.g.save(); k.g.translate(x, y); k.g.rotate(w); k.kurve([[-.5, -.08], [-.1, -.1], [-.08, .1], [-.5, .1]], '#8fa0b4', { edge: .024 }); k.kurve([[-.1, -.09], [.12, -.12], [.2, -.02], [.18, .1], [-.02, .13], [-.12, .08]], HAUT, { edge: .024 }); k.line([[.02, .1], [.1, .18]], HAUT, .07); k.g.restore(); };
  const bild = n => card(2.9, 2.6, k => { wolkeR(k, 2.55, 2.5); const G = k.g; if (n === 1) { braut(k, 0, .42, 1.0, 'strahlt'); for (const [x, y] of [[-.78, 1.5], [.78, 1.62], [-.72, .9], [.84, 1.05]]) { k.line([[x - .09, y], [x + .09, y]], '#f0b83a', .035); k.line([[x, y - .09], [x, y + .09]], '#f0b83a', .035); } }
    if (n === 2) { G.save(); G.translate(.05, .42); G.rotate(-.2); braut(k, 0, 0, 1.0, 'klein'); G.restore(); }
    if (n === 3) { G.save(); G.translate(.03, .42); G.rotate(-.07); braut(k, 0, 0, 1.0, 'klein'); G.restore(); hand(k, .74, 1.42, Math.PI - .15); hand(k, .92, .82, Math.PI + .05); hand(k, -.86, .86, .1); }
    if (n === 4) { braut(k, -.42, .5, .88, 'o'); G.save(); G.setLineDash([.09, .07]); G.strokeStyle = '#8f79c4'; G.lineWidth = .045; G.beginPath(); G.arc(.6, 1.55, .22, 0, 7); G.stroke(); G.beginPath(); G.moveTo(.34, .56); G.lineTo(.34, 1.05); G.quadraticCurveTo(.36, 1.27, .6, 1.29); G.quadraticCurveTo(.84, 1.27, .86, 1.05); G.lineTo(.86, .56); G.closePath(); G.stroke(); G.restore(); } }, { px: 150, cast: false, glow: '#ffffff', glowI: .3 });
  const punkte = put(g, card(1, .9, k => { for (const [x, y, q] of [[-.26, .16, .075], [-.05, .36, .11], [.22, .62, .15]]) { k.dot(x, y, q + .03, '#7d8ea0'); k.dot(x, y, q, '#fffdf8'); } }, { px: 140, cast: false, glow: '#ffffff', glowI: .3 }), -.08, 5.12, 1.46);
  /* what Drüben means: a cake. small, out of the radio. 3: nothing on top */
  const torte = n => card(1.5, 1.6, k => { const G = k.g; k.kurve([[.1, .5], [.4, .42], [.68, .02], [.62, .5]], '#fffdf8', { edge: .03 }); rund(k, -.66, .36, 1.32, 1.16, .22, '#fffdf8', { edge: .034 }); k.kurve([[.2, .46], [.42, .42], [.62, .12], [.56, .5]], '#fffdf8', { edge: 0, shade: 0 }); k.line([[-.44, .46], [.44, .46]], '#9fb0bd', .05); G.save(); G.translate(0, .49); if (n > 1) { /* once it is askew it stays askew */ G.save(); stufen(k, 0, 0, .56, 1); G.restore(); G.translate(.05, .2); G.rotate(-.2); for (const [y, b, h] of [[.0, .27, .2], [.18, .18, .18]]) { k.kurve([[-b, y], [b, y], [b, y + h], [-b, y + h]], RAHM, { edge: .024 }); k.line([[-b, y + h - .03], [b, y + h - .03]], ROSE, .06); } } else stufen(k, 0, 0, .56); if (n === 3) { /* the same outline as in his thought */ G.setLineDash([.055, .04]); G.strokeStyle = '#8f79c4'; G.lineWidth = .036; G.beginPath(); G.arc(0, .74, .12, 0, 7); G.stroke(); G.beginPath(); G.moveTo(-.15, .38); G.lineTo(-.15, .52); G.quadraticCurveTo(-.13, .6, 0, .61); G.quadraticCurveTo(.13, .6, .15, .52); G.lineTo(.15, .38); G.closePath(); G.stroke(); } else { for (const [x, c] of [[-.05, '#2b2d3a'], [.055, '#ffffff']]) { const y = n === 2 ? .36 : .585; k.kurve([[x - .045, y], [x + .045, y], [x + .03, y + .1], [x - .03, y + .1]], c, { edge: .014 }); k.dot(x, y + .135, .036, HAUT); } } G.restore(); }, { px: 190, cast: false, glow: '#ffffff', glowI: .3 });
  const auf = () => { const da = Z.schuss === 'kante14' || Z.schuss === ''; BG.visible = punkte.visible = da && !!Z.braut; TG.visible = da && !!Z.torte; for (const n in BK) BK[n].visible = +n === Z.braut; for (const n in TK) TK[n].visible = +n === Z.torte; BG.scale.setScalar(.66); TG.scale.setScalar(1); BG.rotation.z = 0; };
  r.sicht = s => { Z.schuss = s; auf(); };
  const plopp = (G, halt) => lauf(4, i => G.scale.setScalar([.4, .85, 1.08, 1][i] * (G === BG ? .66 : 1)), halt);
  r.braut = (n, zack) => { const ich = ++bn, vor = Z.braut; Z.braut = n || 0; if (n) BK[n] ??= put(BG, bild(n)); auf(); if (zack || !n || n === vor || !BG.visible) return; fx.plopp?.(.2); if (n === 2) return (async () => { if (await plopp(BG, () => ich !== bn)) await lauf(5, i => { BG.rotation.z = [0, -.05, -.02, -.04, 0][i]; }, () => ich !== bn); })(); return plopp(BG, () => ich !== bn); };
  r.torte = (n, zack) => { const ich = ++tn, vor = Z.torte; Z.torte = n || 0; if (n) TK[n] ??= put(TG, torte(n)); auf(); if (zack || !n || n === vor || !TG.visible) return; return plopp(TG, () => ich !== tn); };
  r.tick = n => { if (BG.visible && Z.braut) { BG.position.y = 5.36 + Math.round(Math.sin(n * .11) * 2) * .018; } };
  r.zustand = () => ({ braut: Z.braut, torte: Z.torte }); r.zurueck = () => { bn++; tn++; Object.assign(Z, { braut: 0, torte: 0, schuss: '' }); auf(); }; r.zurueck(); return ort.wolke14 = r;
}

/* ---------- the dinosaur. First only feet below the cars, then all of it before the sign, then backs on the footpath ---------- */
const FUSS = F.knochen, FUSS2 = '#cfbc92', ORANGE = '#f08a24', ORANGE2 = '#d9701c', KOPFGRUEN = '#3f7d4a';
const dinoFuss = (k, x, y, c, s = 1) => { k.kurve([[x - .15 * s, y + 1.3 * s], [x + .15 * s, y + 1.3 * s], [x + .13 * s, y + .4 * s], [x - .15 * s, y + .36 * s]], c, { edge: .034 }); for (const [a, b] of [[.12, .5], [.02, .38], [-.12, .2]]) k.kurve([[x + (a - .1) * s, y + .02], [x + (a + b * .6) * s, y + .02], [x + (a + b * .75) * s, y + .12 * s], [x + (a + .06) * s, y + .32 * s], [x + (a - .12) * s, y + .32 * s]], c, { edge: .032 }); k.kurve([[x - .26 * s, y + .08 * s], [x - .12 * s, y + .05 * s], [x + .16 * s, y + .28 * s], [x + .12 * s, y + .46 * s], [x - .14 * s, y + .46 * s]], c, { edge: .032 }); };
const entenFuss = (k, x, y, s = 1) => { k.line([[x, y + .6 * s], [x + .02 * s, y + .14 * s]], ORANGE2, .07 * s); k.kurve([[x - .05 * s, y + .16 * s], [x + .06 * s, y + .17 * s], [x + .3 * s, y + .02 * s], [x + .1 * s, y + .035 * s], [x - .04 * s, y]], ORANGE, { edge: .02 }); };
/* the old duck on its own feet */
const laufente = () => { const g = new T.Group(), b = [0, 1].map(i => put(g, card(1.2, .7, k => { entenFuss(k, i ? -.22 : .12, i ? 0 : .02, 1); entenFuss(k, i ? .2 : -.04, i ? .1 : .0, 1); }, { px: 130, cast: false }), 0, 0, -.02)); put(g, card(1.9, 1.7, k => { k.kurve([[-.82, .74], [-.62, .4], [.1, .3], [.46, .5], [.42, .84], [-.2, .9], [-.62, 1.02]], F.creme); k.kurve([[-.5, .76], [-.36, .5], [.1, .48], [.22, .68], [-.1, .8]], '#cfd6da', { edge: .03 }); k.kurve([[.16, .66], [.44, .62], [.58, .96], [.58, 1.26], [.32, 1.38], [.16, 1.12]], KOPFGRUEN); k.kurve([[.52, 1.02], [.88, .96], [.89, 1.07], [.56, 1.17]], ORANGE); k.dot(.4, 1.19, .05, '#fff'); k.dot(.415, 1.19, .03, F.tusche); k.rect(.12, .72, .36, .09, F.rot, { edge: .015 }); }, { px: 130, cast: false })); g.schritt = i => { b[0].visible = !(i % 2); b[1].visible = !!(i % 2); }; g.schritt(0); return g; };
const koffer = k => { k.g.strokeStyle = '#5a3420'; k.g.lineWidth = .05; k.g.beginPath(); k.g.arc(0, .72, .13, 0, Math.PI); k.g.stroke(); k.kurve([[-.5, .06], [.5, .06], [.52, .4], [.46, .74], [-.46, .74], [-.52, .4]], '#a4552f'); for (const s of [-1, 1]) k.rect(s * .28 - .04, .08, .08, .64, '#6b3420', { edge: .014 }); k.cut([[-.17, .25], [.16, .2], [.18, .49], [-.15, .54]], F.gelb, { edge: .014 }); k.dot(.005, .37, .085, F.rot); };

export function dino14(ort) {
  if (ort.dino14) return ort.dino14; const r = {}, g = gruppe(ort.g), Z = { unten: false, da: false, schuss: '' }, P = pfad14(ort, laufente); let nr = 0;
  const X = 2.55, SCHILD = Object.assign([4.7, 3.4, 10.2, 4.7, 3.12, 0], { name: 'schild11' }), S = Object.assign([X - .2, 1.15, 5.8, X - .2, 1.0, 0], { name: 'fuesse14' }); // the light, him, the sign: nothing covers anything
  /* two steps that take turns: the same card twice, one foot in the air. They walk on the footpath behind the road, a strip of it is seen */
  const SPUR = -2.5, GR = 1.28, PH = [[.42, 0], [.1, .0], [-.3, 0], [-.5, .1], [-.1, .2], [.3, .12]]; let U = null, E = null;
  const unten = () => { if (U) return; U = gruppe(g, 0, 0, SPUR); U.fuss = [0, 1].map(i => { const m = put(U, card(1.1, 1.5, k => dinoFuss(k, 0, 0, i ? FUSS2 : FUSS, .95), { px: 150, cast: false }), 0, 0, i ? -.06 : 0); m.scale.setScalar(GR); return m; }); U.koffer = gruppe(U, 0, 1.2, .05); put(U.koffer, card(1.2, 1, koffer, { px: 150, cast: false }), 0, -.92, 0).scale.setScalar(1.12); U.ente = laufente(); U.add(U.ente); U.ente.scale.setScalar(.95);
    boden(g, 16, .62, k => { k.flat(-8, 0, 16, .62, '#e8d3a0'); k.flat(-8, 0, 16, .07, '#c9b07a'); }, -6, SPUR + .4, .02, { solid: true }); U.weg = g.children[g.children.length - 1]; };
  const stellU = (x, i) => { for (const j of [0, 1]) { const [a, h] = PH[(i + j * 3) % 6]; U.fuss[j].position.x = x + a * .9 * GR; U.fuss[j].position.y = h * GR; } U.koffer.position.set(x + 1.0, 1.06 + (i % 3) * .02, .05); U.koffer.rotation.z = Math.sin(i * 1.05) * .2; U.ente.position.set(x - 2.3, i % 2 ? .07 : 0, .04); U.ente.schritt(i >> 1); };
  const D = () => B.fig.DINO, dinoDa = (an, x = 0, z = 0, y = 0) => { const d = D(); if (!d) return; Z.da = an; d.g.visible = an; if (!an) { if (d.k14) { d.k14 = false; d.frisch?.(); d.koffer.visible = false; d.tempo = 1; } return; } d.k14 = true; d.frisch?.(); d.vorn?.(false); d.hinten.visible = false; d.koffer.visible = true; d.ente.visible = false; d.g.scale.setScalar(1); d.sofort({ x, y }); d.g.position.set(x, y, z); };
  const weg = () => { if (Z.da) dinoDa(false); if (E) E.visible = false; if (U) U.visible = U.weg.visible = false; Z.unten = false; }, leer = () => { P.weg(); weg(); };
  /* along behind the vehicles. In the gap below the quilt one sees them whole, up to the knees. Nobody turns round, only a soft step */
  r.unten = async zack => { const ich = ++nr; leer(); if (zack) return; unten(); U.visible = U.weg.visible = true; Z.unten = true; const x0 = -9.1, x1 = -2.2, n = 34; if (!await lauf(n, (i, p) => { stellU(x0 + (x1 - x0) * p, i); if (i % 3 === 0) fx.tapp?.(-.8 + p * .9); }, () => ich !== nr)) return; leer(); };
  /* he comes from the left, stands still, the suitcase swings on. He reads, looks down at himself: two feet. One of them says so. A nod, of which one sees the ribs. The next picture has him on his way */
  r.schild = async zack => {
    const ich = ++nr, halt = () => ich !== nr, ende = () => { if (!halt()) leer(); }; leer(); if (zack) return;
    B.schuss(SCHILD, true); const d = D(), z = -.1; dinoDa(true, X - 1.9, z); d.tempo = 1.7; d.stell('ruhe', true); d.setz({ x: X, lookX: 1, lookY: .1, lid: .1 }); if (!E) { E = laufente(); g.add(E); } E.visible = true; E.position.set(X - 4.6, 0, .5); E.scale.setScalar(.95); let j = 0;
    const ente = (x, n) => lauf(n, (i, p) => { E.position.x += (x - E.position.x) / Math.max(1, n - i); E.schritt(j++); E.position.y = j % 2 ? .07 : 0; }, halt);
    if (!await ente(X - 2.5, 10)) return ende(); /* his eye is as high as the sign */ d.stell('liest'); d.setz({ hals: -.5, hals2: .1, kopf: -.04, lookX: 1, lookY: .05 }); if (!await lauf(11, () => {}, halt)) return ende(); const RUNTER = { hals: -.62, hals2: -.5, kopf: -1.0, tief: 0, lookX: 0, lookY: -1 }; d.setz(RUNTER); if (!await lauf(5, () => {}, halt)) return ende();
    /* close: one foot is lifted and put down, then the ribs come down twice */
    const alt = d.gestellt; B.schuss(S, true); d.sofort({ x: X, ...RUNTER }); E.position.x = X - 2.3; const f = d.fuss[0]; d.gestellt = true; let ok = await lauf(3, () => {}, halt); if (ok) ok = await lauf(7, i => { f.y = [.12, .3, .36, .36, .2, 0, 0][i]; f.an = i > 4; if (i === 5) fx.tapp?.(.2); }, halt); if (ok) ok = await lauf(3, () => {}, halt); if (ok) ok = await lauf(7, i => { d.sofort({ tief: [.1, .24, .12, 0, .2, .1, 0][i] }); }, halt); f.y = 0; f.an = true; d.gestellt = alt; ende();
  };
  /* the walkers on the hill: pfad14.js. The first number says how many they are, the second how far up */
  r.fern = (n, stufe, zack) => { ++nr; leer(); if (n) P.zeig(stufe, n, zack); };
  r.nickt = zack => { if (!zack) return P.nickt(lauf); };
  r.sicht = s => { Z.schuss = s; P.waesche(ort.zeit === 'nachher' && !!r.draussen); P.schild(['schild11', 'fuesse14'].includes(s) || ort.zeit === 'nachher' && !!r.draussen && s === 'kreis14'); if (Z.da && !/^(fuesse14|schild11)$/.test(s) || Z.unten && s !== 'ampel11') weg(); P.sicht(s); };
  r.tick = n => { P.tick(n); }; r.zustand = () => ({ fern: P.da() }); r.zurueck = () => { nr++; leer(); P.zurueck(); Z.schuss = ''; }; r.zurueck(); return ort.dino14 = r;
}

/* ---------- the hen: the same movement as the dinosaur, as long, with the same sound: head down, foot up, foot down, a nod ---------- */
let hn = 0;
export async function huhnFuesse(huhn, zack) {
  const ich = ++hn, halt = () => ich !== hn, leib = huhn.g.children.find(q => q.isGroup), kopf = leib?.children.filter(q => q.isGroup)[0], fuss = leib?.children.filter(q => q.isMesh).slice(-1)[0]; if (!leib || !kopf || !fuss) return; const y0 = -.04, k0 = .86, ab = () => { kopf.userData.fest = null; kopf.position.y = k0; kopf.rotation.x = 0; fuss.position.y = y0; fuss.rotation.z = 0; };
  if (zack) return ab(); huhn.schaut(false, true); const senk = v => { kopf.rotation.x = v * .5; kopf.position.y = k0 - v * .16; };
  /* twelve times a second the hen puts its head back where it belongs: so ours is drawn after that */
  const alt = huhn.tick; let v = 0; huhn.tick = n => { alt(n); if (halt()) { huhn.tick = alt; return; } senk(v); };
  const s = async (n, f) => lauf(n, f ?? (() => {}), halt); try { if (!await s(8)) return; if (!await s(3, i => { v = [.4, .8, 1][i]; senk(v); })) return; if (!await s(6)) return; if (!await s(7, i => { fuss.position.y = y0 + [.08, .2, .24, .24, .14, 0, 0][i]; if (i === 5) fx.tapp?.(.2); })) return; if (!await s(3)) return; for (const q of [0, .5, 0]) { v = q; senk(v); if (!await s(3)) return; } } finally { huhn.tick = alt; ab(); }
}

/* ---------- the last picture: both heels knock three times against the pile, in the rhythm of the three polite knocks of the first scene ---------- */
let fn = 0;
export async function fersen(zack) {
  const ich = ++fn, I = B.st.ort()?.nacht13?.innen, S = I?.zehG?.parent; if (!S) return; S.rotation.x = 0; S.position.y = 0; S.scale.set(1, 1, 1); if (zack) return;
  const paar = async w => lauf(3, i => { S.position.y = w * [.09, .05, 0][i]; S.scale.y = 1 - w * [.03, .0, 0][i]; if (i === 0) fx.tock?.(.0); }, () => ich !== fn);
  for (let i = 0; i < 3; i++) { if (!await paar(1)) break; if (!await lauf(1, () => {}, () => ich !== fn)) break; } S.position.y = 0; S.scale.set(1, 1, 1);
}
