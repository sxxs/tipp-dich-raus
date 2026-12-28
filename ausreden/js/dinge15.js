// Episode 15: postures and gestures, the ribbons, the empty pockets, and the pictures from close by: screw and nut, the radio with its small lamp, and the hill he runs up (sets of their own, see gasse15.js).
// Every setter is a state and takes zack last; a movement returns a promise and gives way to the next call.
import { card, put, gruppe, reseed } from './papier.js';
import { rund, innen, hell, hof, wolke, streu, blume } from './pappe11.js';
import { greift } from './figuren11.js';
import { X15, XM, XL, XH, PAPIER15, TINTE15, STEMPEL15, WASSER15, LICHT15, stern, kritzel } from './gasse15.js';
import { fx } from './ton.js';
import { warte } from './uhr.js';
import * as B from './buehne.js';

const TAKT = 1 / 12, O = { cast: false }, BR = 'BRÄUTIGAM', WEISS = '#fffdf8', GOLD = '#f2b632', GOLD2 = '#c98a1c', GOLD3 = '#ffe28a';
const lang = async (n, f, halt) => { for (let i = 0; i < n; i++) { if (halt()) return false; f(i, n < 2 ? 1 : i / (n - 1)); await warte(TAKT); } return !halt(); };
const beide = (wer, l, r) => ({ ...greift(wer, 'L', ...l), ...greift(wer, 'R', ...r) });

/* ---------- postures ---------- */
export const POSE15 = {
  HELD: {
    /* the radio at the end of the arm, up and away, as if it would bite. The body goes the other way */
    entsetzt: { ...beide('HELD', [-1.12, 1.72, 1], [1.06, 1.62, 1]), lean: -.27, tilt: -.12, lookX: -1, lookY: .3 },
    horcht: { ...greift('HELD', 'R', .74, 2.1, 1), tilt: -.1, lookX: 1, lookY: .7 }
  },
  [BR]: {
    funk: { ...greift(BR, 'L', -.42, 2.02, 1) }, geraet: { ...beide(BR, [-.12, 1.6], [.2, 1.5]), lookX: 0, lookY: -.8, nod: -.1 },
    entsetzt: { ...beide(BR, [-.92, 2.96], [.92, 2.96]), lean: .24, tilt: .1, lookX: 1, lookY: .1 }, haeltHin: { ...greift(BR, 'L', .5, 1.9), ...greift(BR, 'R', .7, 1.1) },
    sucht: { ...beide(BR, [-.66, 1.02], [.66, 1.02]), lookX: 0, lookY: -.8 }, knoepft: { ...beide(BR, [-.13, 1.42], [.14, 1.56]), lean: .06, lookX: 0, lookY: 0 }
  },
  KURZ: { liest: { ...greift('KURZ', 'L', -.3, 1.32) } }, OPA: { zwischen: { ...beide('OPA', [-.62, 1.4], [.64, 1.4]) } }, LEHNE: { traegt: { ...beide('LEHNE', [-.84, 2.25], [.55, 2.05]) } }
};
/* what the child does with the last key, and what he makes of it: the same, bigger, towards whoever stands at x. For him the arm on that side is the one that acts */
const wohin = x => x < (B.fig[BR]?.Z.x ?? 0) ? -1 : 1, eins = (d, x, y, a) => greift(BR, d < 0 ? 'L' : 'R', d * x, y, a), still = d => greift(BR, d < 0 ? 'R' : 'L', d * -.56, 1.05);
export const GESTE15 = {
  /* both palms down */ ruhig: { held: { ...beide('HELD', [-1.02, .98, 1], [1.02, .98, 1]), lean: .05 }, echo: x => ({ ...beide(BR, [-.94, 1.55, 1], [.94, 1.55, 1]), lean: wohin(x) * -.07 }) },
  zeigt: { held: { ...beide('HELD', [-1.2, 1.5, 1], [.62, .5]), lean: .06 }, echo: x => ({ ...eins(wohin(x), 1.0, 1.95, 1), ...still(wohin(x)), lean: wohin(x) * -.06 }) },
  halt: { held: { ...beide('HELD', [-.98, 1.72, 1], [.62, .5]), lean: -.04 }, echo: x => ({ ...eins(wohin(x), .72, 2.35, 1), ...still(wohin(x)), lean: wohin(x) * .04 }) },
  winkt: { held: { ...beide('HELD', [-.62, .46], [1.0, 1.78, 1]), lean: .04 }, echo: x => ({ ...eins(wohin(x), .62, 2.9, 1), ...still(wohin(x)), lean: wohin(x) * -.08 }) },
  faengt: { held: { ...beide('HELD', [-1.16, 1.2, 1], [-.12, .92]), lean: .1 }, echo: x => { const d = wohin(x); return { ...eins(d, 1.0, 1.45, 1), ...greift(BR, d < 0 ? 'R' : 'L', d * .42, 1.55), lean: d * -.12 }; } },
  wringt: { held: { ...beide('HELD', [-.14, 1.08], [.18, .84]), lean: .04 }, echo: () => beide(BR, [-.14, 1.66], [.2, 1.36]) },
  /* a hand on Opa's sleeve */ bittet: { held: { ...beide('HELD', [-.98, 1.42, 1], [.62, .5]), tilt: .08, lookX: -1, lookY: .7 }, echo: x => ({ ...eins(wohin(x), .98, 1.72, 1), ...still(wohin(x)), tilt: wohin(x) * -.08 }) }
};

/* ---------- the ribbons of his car: belly, arms, socks, and the largest one on his back, wider than he is ---------- */
/* two loops with a dark opening and folds that run into the knot, two tails with cut ends */
const schleife = (k, x, y, s, lang15 = 1, c = WEISS) => { const q2 = (q, P) => P.map(([a, b]) => [x + q * a * s, y + b * s]), F1 = '#c3d0d8', F2 = '#e6edf0';
  for (const q of [-1, 1]) { k.cut(q2(q, [[-.02, -.02], [.14, -.04], [.42, -.74 * lang15], [.29, -.68 * lang15], [.17, -.82 * lang15]]), c, { edge: .03 }); k.line(q2(q, [[.06, -.12], [.27, -.62 * lang15]]), F1, .025 * Math.min(1, s)); k.cut(q2(q, [[0, .06], [.3, .3], [.66, .4], [.74, .2], [.7, -.12], [.62, -.27], [.3, -.16], [0, -.06]]), c, { edge: .035 }); k.kurve(q2(q, [[.6, .27], [.69, .3], [.68, -.12], [.6, -.16], [.54, .06]]), F1, { edge: 0 }); for (const [a, b] of [[.5, .2], [.52, .04], [.48, -.1]]) k.line(q2(q, [[.12, b * .16], [a, b]]), F2, .03 * Math.min(1, s)); k.line(q2(q, [[.12, .05], [.42, .24]]), F1, .02 * Math.min(1, s)); }
  k.rect(x - .12 * s, y - .13 * s, .24 * s, .26 * s, c, { edge: .03 }); k.line([[x - .03 * s, y - .09 * s], [x - .03 * s, y + .09 * s]], F1, .02 * Math.min(1, s)); };
export function schleifen15(f, an, zack) {
  if (!f || !an && !f.schl15) return; let q = f.schl15; if (!q) { reseed(3800); const vorn = f.fliege.parent, um = (p, w, h, y0, s, x, y, z, l) => { const G = gruppe(p, x, y, z); put(G, card(w, h, k => schleife(k, 0, y0, s, l), { ...O, px: 150 }), 0, -y0, 0); return G; };
    q = f.schl15 = { nr: 0, an: false, G: [um(f.body, 3.0, 3.0, 1.7, 1.55, 0, 2.12, -.12, 1.05), um(vorn, 1.6, 1.3, .8, .62, 0, 1.42, .09), um(f.armL.userData.E, .9, .8, .45, .34, 0, .1, .07), um(f.armR.userData.E, .9, .8, .45, .34, 0, .1, .07), um(f.beine[0], .7, .6, .36, .3, -.2, .46, .05), um(f.beine[1], .7, .6, .36, .3, .2, .46, .05)] }; put(gruppe(vorn, 0, 1.42, .07), card(1, .3, k => k.kurve([[-.36, .06], [.36, .06], [.36, .22], [-.36, .22]], WEISS, { edge: .026 }), { ...O, px: 150 }), 0, -.14, 0); q.G.push(vorn.children.at(-1)); }
  const ich = ++q.nr, neu = an && !q.an; q.an = !!an; for (const G of q.G) { G.visible = !!an; G.scale.set(1, 1, 1); } f.fliege.visible = !an; if (!neu || zack) return;
  return lang(7, i => q.G.forEach((G, j) => { const s = [.1, .5, 1.25, .9, 1.08, 1, 1][Math.max(0, i - (j % 3))]; G.scale.set(s, s, 1); }), () => ich !== q.nr);
}
/* what lived in them: a fish, a rubber duck, a comb */
const FUND = [k => { k.kurve([[-.26, .4], [0, .24], [.2, .38], [0, .54]], '#f08a4b', { edge: .03 }); k.cut([[.14, .39], [.34, .24], [.34, .54]], '#e06a34', { edge: .026 }); k.dot(-.14, .42, .03, '#2b2430'); }, k => { k.kurve([[-.28, .34], [-.1, .2], [.18, .2], [.3, .46], [.1, .38], [-.12, .42]], '#ffd23f', { edge: .03 }); k.ell(-.14, .52, .13, .12, '#ffd23f', { edge: .028, n: 14 }); k.cut([[-.25, .54], [-.38, .49], [-.25, .46]], '#f28a2c', { edge: .018 }); k.dot(-.17, .55, .022, '#2b2430'); }, k => { k.rect(-.28, .42, .56, .12, '#5d8ac4', { edge: .026 }); for (let i = 0; i < 8; i++) k.line([[-.24 + i * .068, .43], [-.24 + i * .068, .26]], '#5d8ac4', .036); }, null];
/* ---------- four pockets turned inside out; out of every one comes a small gush. n: how many so far ---------- */
export function taschen15(f, n, zack) {
  if (!f || !n && !f.tasch15) return; let q = f.tasch15; if (!q) { reseed(3820); const v = f.fliege.parent; q = f.tasch15 = { nr: 0, n: 0, T: [[-.34, 1.02, -1], [.34, 1.02, 1], [-.3, 1.52, -1], [.3, 1.52, 1]].map(([x, y, s]) => { const G = gruppe(v, x, y, .1); G.futter = put(G, card(.6, .6, k => { k.kurve([[-.1, .5], [.1, .5], [s * .2 + .1, .1], [s * .2 - .16, .06]], WEISS, { edge: .028 }); k.line([[0, .42], [s * .14, .2]], '#c9d6de', .02); k.dot(s * .16, .02, .03, WASSER15, .05); }, { ...O, px: 190 }), 0, -.5, 0); G.strahl = put(G, card(1.5, 1.7, k => { k.kurve([[-.09, 1.5], [.09, 1.52], [s * .42 + .08, 1.1], [s * .52 + .14, .3], [s * .52 - .12, .3], [s * .34 - .1, 1.05]], WASSER15, { edge: .024, shade: 0 }); k.line([[s * .1, 1.44], [s * .4, 1.02], [s * .5, .42]], LICHT15, .04); for (const [a, b] of [[.34, .16], [.62, .1], [.76, .34], [.22, .4]]) k.dot(s * a, b, .045, WASSER15, .065); }, { ...O, px: 150 }), 0, -1.56, .02); return G; }) }; }
  const ich = ++q.nr, von = q.n; q.n = n; q.T.forEach((G, i) => { G.visible = i < n; G.strahl.visible = false; }); if (zack || n <= von) return; const G = q.T[n - 1], D = (q.D ??= FUND.map((bau, i) => bau && put(q.T[i], card(.8, .8, bau, { ...O, px: 170 }), 0, -.6, .05)))[n - 1]; q.D.forEach(m => { if (m) m.visible = false; }); fx.platsch?.(n % 2 ? -.15 : .05, .5); const s = n % 2 ? -1 : 1; return lang(5, i => { G.strahl.visible = i < 4; G.strahl.scale.set(n === 4 ? .25 : 1.5, (n === 4 ? .3 : 1.1) * [.5, 1, 1.05, .9, 1][i], 1); /* the last one has only a drop left */ if (D) { D.visible = i < 5; D.position.set(s * [.1, .32, .5, .62, .72][i], -.5 - [0, -.12, .1, .5, 1][i], .05); D.rotation.z = s * -i * .5; } G.futter.scale.set(1, [.3, 1.2, .95, 1, 1][i], 1); }, () => ich !== q.nr).then(ok => { if (D && ok) D.visible = false; G.strahl.visible = false; G.futter.scale.set(1, 1, 1); return ok; });
}

/* ---------- hands from close by ---------- */
const WER = { [BR]: { c: '#8f79c4', d: '#6c58a0', h: '#f0c3a0', h2: '#d99f7a', m: '#fffaf0' }, KURZ: { c: '#8f999f', d: '#69747b', h: '#a9683f', h2: '#8c5230', m: '#69747b' }, HELD: { c: '#2a9d9a', d: '#1f7a7a', h: '#d99f6e', h2: '#c98a5a', m: '#fff3d6' } };
const farben = () => WER;
/* a hand that comes from below and holds something between thumb and fingers. s 1: from the right */
const hand = (k, s, x, y, w) => { const { c, h, h2, m } = w, q = P => P.map(([a, b]) => [x + s * a, y + b]); k.kurve(q([[.5, -4.4], [1.9, -4.4], [1.34, -.9], [.52, -.72]]), c, { edge: .05 }); k.cut(q([[.44, -.86], [1.42, -1.06], [1.48, -.8], [.46, -.6]]), m, { edge: .035 }); k.kurve(q([[.42, -.72], [1.3, -.92], [1.28, -.1], [.98, .3], [.5, .34], [.36, -.1]]), h, { edge: .045 });
  for (const [a, b] of [[.0, .3], [-.05, .02], [.0, -.26], [.1, -.5]]) { k.kurve(q([[a - .1, b - .13], [.74, b - .15], [.8, b + .13], [a - .08, b + .13]]), h, { edge: .034 }); k.line(q([[.34, b - .1], [.36, b + .08]]), h2, .02); } };

/* ---------- screw and nut, larger than life, before the typed line is seen ---------- */
const sechseck = (r, d = 0) => Array.from({ length: 6 }, (_, i) => [Math.cos(i * Math.PI / 3 + d) * r, Math.sin(i * Math.PI / 3 + d) * r]);
/* the nut from the front: a ring. The hole is a hole */
const mutterbild = (k, x, y, r) => { const G = k.g, P = sechseck(r), ringe = (R, c) => { G.fillStyle = c; G.beginPath(); P.forEach(([a, b], i) => G[i ? 'lineTo' : 'moveTo'](x + a * R, y + b * R)); G.closePath(); G.moveTo(x + r * .53, y); G.arc(x, y, r * .53, 0, Math.PI * 2, true); G.fill('evenodd'); }; ringe(1.09, '#7d5a35'); ringe(1.05, '#efe2c2'); ringe(.98, GOLD); G.save(); G.beginPath(); P.forEach(([a, b], i) => G[i ? 'lineTo' : 'moveTo'](x + a * .98, y + b * .98)); G.moveTo(x + r * .53, y); G.arc(x, y, r * .53, 0, Math.PI * 2, true); G.clip('evenodd'); const arc = (R, a, b, c, w) => { G.strokeStyle = c; G.lineWidth = w * r; G.beginPath(); G.arc(x, y, R * r, a, b); G.stroke(); }; k.cut([[x - r, y - r], [x + r, y - r], [x + r, y - r * .3], [x - r, y + r * .1]], 'rgba(190,120,20,.35)', { edge: 0, shade: 0 }); arc(.78, 0, 7, GOLD3, .07); arc(.78, .5, 1.7, '#ffffff', .1); arc(.78, 3.5, 4.3, '#fff0b8', .07); arc(.57, 0, 7, GOLD2, .08); arc(.6, 3.4, 5.6, '#8f5d10', .05); G.restore(); };
const kulisse = (g, X, w = 13) => { const G = gruppe(g, X, 0, 0); reseed(3830); const m = put(G, card(w, 7, k => { const l = k.g.createLinearGradient(0, 6.4, 0, 0); l.addColorStop(0, '#4fb4ee'); l.addColorStop(.7, '#a8def5'); l.addColorStop(1, '#dff4f4'); k.g.fillStyle = l; k.g.fillRect(-w / 2, 0, w, 7); wolke(k, -3.5, 3.9, 1.0, '#ffffff'); wolke(k, 3.7, 4.5, .8, '#ffffff'); wolke(k, 3.0, 1.5, 1.1, '#f2fbff'); }, { ...O, solid: true, px: 60 }), 0, -1.2, -2.2); m.material.bumpScale = 0; m.receiveShadow = false; return G; };
export function mutter15(ort) {
  if (ort.mutter15) return ort.mutter15; const r = {}, g = ort.g, Z = { n: 0, schuss: '' }; let nr = 0, G = null, T = {};
  const bau = () => { if (G) return; G = kulisse(g, XM); reseed(3840); const S = T.s = gruppe(G, 0, 2.62, 0); S.rotation.z = .42;
    put(S, card(5, 1.9, k => { k.cut([[-2.0, .28], [-1.35, .28], [-1.35, 1.62], [-2.0, 1.62]], '#aeb9c0', { edge: .06 }); k.flat(-1.96, .72, .58, .46, '#d5dee3'); k.line([[-1.96, .72], [-1.38, .72]], '#7f8a91', .035); k.line([[-1.96, 1.18], [-1.38, 1.18]], '#7f8a91', .035); const p = k.rect(-1.38, .6, 3.1, .7, '#c3cdd3', { edge: .055 }); innen(k, p, () => { k.flat(-1.4, 1.0, 3.3, .12, '#eef4f7'); k.flat(-1.4, .58, 3.3, .16, 'rgba(70,84,96,.35)'); for (let i = 0; i < 17; i++) k.line([[-.86 + i * .16, .56], [-.76 + i * .16, 1.34]], '#6f7d87', .035); }); k.kurve([[1.7, .64], [1.86, .72], [1.86, 1.18], [1.7, 1.26]], '#aeb9c0', { edge: .04 }); }, { ...O, px: 150 }), 0, -.95, 0);
    /* the nut from the side, on the screw */
    T.m = gruppe(S, .4, 0, .06); put(T.m, card(1.1, 1.7, k => { const p = rund(k, -.36, .18, .72, 1.34, .1, GOLD, { edge: .06 }); innen(k, p, () => { k.flat(-.4, .18, .8, .4, '#d08f1e'); k.flat(-.4, .98, .8, .28, GOLD3); k.flat(-.4, 1.08, .8, .08, '#ffffff'); }); k.line([[-.34, .58], [.34, .58]], GOLD2, .035); k.line([[-.34, 1.26], [.34, 1.26]], GOLD2, .03); }, { ...O, px: 170 }), 0, -.85, 0);
    const W = WER.KURZ; T.h1 = put(G, card(4.4, 5.6, k => hand(k, 1, -.35, 4.6, W), { ...O, px: 110 }), 0, -2, .14); T.h1.visible = false;
    /* alone in the sun, between two fingers */
    T.sonne = put(G, hof(3.2, '255,246,190', .95), .2, 2.64, -.3); T.allein = gruppe(G, 0, 2.36, .1); put(T.allein, card(2.8, 2.8, k => mutterbild(k, 0, 1.4, 1.12), { ...O, px: 220 }), 0, -1.4, 0); /* held at its edge, so that nothing covers the hole */ put(T.allein, card(6.4, 5.8, k => { hand(k, 1, .86, 4.4, W); }, { ...O, px: 120 }), 0, -4.72, .05);
    T.stern = hell(put(gruppe(T.allein, .62, .74, .12), card(1.9, 2.3, k => { stern(k, 0, 1.15, .86, '#fff6c8'); stern(k, 0, 1.15, .62); }, { ...O, px: 130 }), 0, -1.15, 0)).parent; };
  const setz = n => { Z.n = n; if (!G) return; T.s.visible = n < 2; T.m.position.x = n ? 2.6 : .4; T.m.visible = n < 1; T.h1.visible = false; T.allein.visible = T.sonne.visible = n === 2; T.allein.position.y = 2.36; T.stern.scale.set(1, 1, 1); T.stern.rotation.z = .2; };
  /* 0 the screw with its nut | 1 the nut has been turned off, in three jerks | 2 the nut alone, held into the sun */
  r.stufe = async (n, zack) => { const ich = ++nr, halt = () => ich !== nr; bau(); if (zack || Z.schuss !== 'mutter15') return setz(n); if (n === 1) { setz(0); Z.n = 1; T.h1.visible = true; const an = x => { T.m.position.x = x; T.h1.position.set(Math.cos(.42) * x + .3, 2.62 + Math.sin(.42) * x - 4.6, .14); }; for (const [a, b] of [[.4, .8], [.8, 1.2], [1.2, 1.62]]) { an(a); fx.knarz?.(.1); if (!await lang(3, i => { an(a + (b - a) * [.45, 1.1, 1][i]); T.m.scale.y = [.82, .94, 1][i]; T.h1.rotation.z = [-.12, -.05, 0][i]; }, halt)) return; await warte(.05); if (halt()) return; } T.m.scale.y = 1; return; }
    if (n === 2) { setz(2); fx.pling?.() ?? fx.klack(.1); return lang(8, i => { T.allein.position.y = 2.36 - [.5, .12, -.06, 0, 0, 0, 0, 0][i]; const s = [0, .3, .9, 1.5, 1.2, .9, 1.1, 1][i]; T.stern.scale.set(s, s, 1); T.stern.rotation.z = .2 + i * .06 - .42; }, halt); } setz(n); };
  r.sicht = s => { Z.schuss = s; if (s === 'mutter15') { bau(); setz(Z.n); } if (G) G.visible = s === 'mutter15'; };
  r.tick = n => { if (G?.visible && Z.n === 2) { const p = (n % 30) / 30; T.stern.scale.setScalar(.82 + .3 * Math.max(0, Math.sin(p * 6.283))); } }; r.zustand = () => Z.n; r.zurueck = () => { nr++; setz(0); r.sicht(''); }; return ort.mutter15 = r;
}

/* ---------- the radio, only hands, thing and a pale point of light. Nothing in this picture moves ---------- */
export function lampe15(ort) {
  if (ort.lampe15) return ort.lampe15; const r = {}, g = ort.g, Z = { n: 3, wer: 'KURZ', schuss: '' }; let nr = 0, G = null, H = {}, T = {};
  const bau = () => { if (G) return; G = kulisse(g, XL); reseed(3850); const F = gruppe(G, 0, 1.18, 0); put(F, card(2.4, 4.4, k => { k.rect(-.62, 2.35, .26, 1.5, '#33343c', { edge: .05 }); rund(k, -.62, 3.74, .26, .2, .08, '#4d5057', { edge: .02 }); rund(k, -.86, .06, 1.72, 2.5, .26, '#8f9c62', { edge: .075 }); k.line([[-.7, .3], [-.7, 2.3]], 'rgba(255,255,255,.28)', .09); rund(k, -.6, 1.42, .82, .78, .08, '#4a5334', { edge: .02 }); for (let i = 0; i < 5; i++) k.line([[-.48, 1.55 + i * .13], [.1, 1.55 + i * .13]], '#aeb98a', .05); rund(k, .34, 1.32, .38, .98, .12, '#39442a', { edge: .02 }); rund(k, -1.02, .7, .22, .84, .07, '#f2b632', { edge: .045 }); for (const [x, y, q] of [[-.4, .92, .17], [.12, .92, .17], [-.4, .44, .11], [-.1, .44, .11], [.2, .44, .11]]) { k.dot(x, y, q, '#4a5334'); k.dot(x - q * .25, y + q * .25, q * .3, 'rgba(255,255,255,.25)'); } }, { ...O, px: 170 }));
    /* the lamp sits in its own dark window, so that even the last point can be seen */
    T.k = put(F, card(.6, .6, k => { k.dot(0, .3, .15, '#1f2a18'); k.dot(0, .3, .115, '#33432a'); }, { ...O, px: 240 }), .53, 1.5, .01); T.l = [1, 2, 3].map(n => hell(put(F, card(.6, .6, k => { const R = [.045, .1, .125][n - 1]; k.dot(0, .3, R, ['#d9f7c8', '#cdf5bf', '#a8ffb0'][n - 1]); k.dot(-R * .25, .3 + R * .3, R * .4, '#ffffff'); }, { ...O, px: 240 }), .53, 1.5, .02))); T.h = [1, 2, 3].map(n => put(F, hof([.2, .42, .7][n - 1], '190,255,170', [.5, .6, .95][n - 1]), .53, 1.8, .03)); };
  const haendeAuf = () => { if (!G) return; for (const n in H) H[n].visible = n === Z.wer; if (H[Z.wer]) return; reseed(3860); const W = farben()[Z.wer] ?? WER[BR]; H[Z.wer] = put(G, card(6.6, 6.2, k => { const U = 4.3; if (Z.wer === 'KURZ') { /* she holds up the cable that nothing comes out of any more */ const P = []; for (let i = 0; i <= 90; i++) { const t = i / 90; P.push([.55 + t * 1.75 + Math.sin(t * 44) * .1, U - 1.1 + Math.sin(t * 3.0) * -.35 + t * 1.9 + Math.cos(t * 44) * .12]); } k.line(P, '#2b2a33', .09); k.line(P, '#6d6b78', .03); hand(k, 1, 1.85, U + .25, W); hand(k, -1, -.72, U + -.2, W); } else { hand(k, 1, .74, U + -.1, W); hand(k, -1, -.74, U + -.1, W); } }, { ...O, px: 120 }), 0, -2.15, .12); };
  const zeig = n => { if (!G) return; T.l.forEach((m, i) => { m.visible = i === n - 1; }); T.h.forEach((m, i) => { m.visible = i === n - 1; }); };
  /* 3 pale | 2 very pale, it flickers and stays | 1 only a point */
  r.stufe = async (n, zack) => { const ich = ++nr; Z.n = +n; zeig(Z.n); if (zack || !G?.visible) return; for (const [w, s] of [[0, .12], [Z.n, .1], [0, .2], [Math.min(3, Z.n + 1), .08], [0, .1], [Z.n, 0]]) { if (ich !== nr) return; zeig(w); if (s) await warte(s); } };
  /* the lamp shines once more, as bright as it can: Yes */
  r.strahlt = async () => { const ich = ++nr; if (!G?.visible) return; for (const [w, s] of [[3, .16], [2, .06], [3, .55]]) { zeig(w); await warte(s); if (ich !== nr) return; } zeig(Z.n); };
  r.zuckt = async zack => { const ich = ++nr; if (zack || !G?.visible) return zeig(Z.n); for (const [w, s] of [[0, .16], [Z.n, .1], [0, .3], [Z.n, 0]]) { if (ich !== nr) return; zeig(w); if (s) await warte(s); } };
  /* whose hands: BRÄUTIGAM, KURZ or HELD */
  r.haende = (wer = 'KURZ') => { Z.wer = wer; if (G) haendeAuf(); };
  r.sicht = s => { Z.schuss = s; if (s === 'lampe15') { bau(); zeig(Z.n); haendeAuf(); } if (G) G.visible = s === 'lampe15'; }; r.tick = () => { }; r.zustand = () => [Z.n, Z.wer]; r.zurueck = () => { nr++; Z.n = 3; Z.wer = 'KURZ'; r.sicht(''); }; return ort.lampe15 = r;
}

/* ---------- the hill. He gets smaller and the ribbon stays the brightest point: 1 on his way | 2 he turns round and waves | 3 over the top, until the ribbon is gone ---------- */
export function fern15(ort) {
  if (ort.fern15) return ort.fern15; const r = {}, g = ort.g, Z = { n: 0, schuss: '', t: 0, weg: false }; let nr = 0, G = null, T = {}; const ZH = -2.4, GIPFEL = [2.75, 4.86];
  const WEG = [[-2.6, .1], [-.4, .78], [1.9, 1.42], [3.5, 1.98], [3.2, 2.48], [1.2, 2.86], [-.1, 3.24], [.4, 3.66], [1.8, 4.04], [2.5, 4.42], [2.75, 4.8]], auf = p => { const q = p * (WEG.length - 1), i = Math.min(WEG.length - 2, q | 0), a = q - i, P = j => WEG[Math.max(0, Math.min(WEG.length - 1, j))], c = d => .5 * (2 * P(i)[d] + (P(i + 1)[d] - P(i - 1)[d]) * a + (2 * P(i - 1)[d] - 5 * P(i)[d] + 4 * P(i + 1)[d] - P(i + 2)[d]) * a * a + (3 * P(i)[d] - P(i - 1)[d] - 3 * P(i + 1)[d] + P(i + 2)[d]) * a ** 3); return [c(0), c(1)]; };
  const bau = () => { if (G) return; G = gruppe(g, XH, 0, 0); reseed(3870); const flach = m => { m.material.bumpScale = 0; m.receiveShadow = false; return m; };
    flach(put(G, card(24, 13, k => { const l = k.g.createLinearGradient(0, 13, 0, 4); l.addColorStop(0, '#4fb4ee'); l.addColorStop(.6, '#a4dcf4'); l.addColorStop(1, '#eef8ee'); k.g.fillStyle = l; k.g.fillRect(-12, 0, 24, 13); for (const [x, y, a] of [[-6.2, 9.6, 1.6], [6.6, 9.9, 1.4], [-1.8, 10.8, .9], [-9.4, 7.7, 1.1]]) wolke(k, x, y, a, '#ffffff'); const h = (f, c) => { const P = [[-12, 0]]; for (let x = -12; x <= 12.1; x += .5) P.push([x, f(x)]); P.push([12, 0]); k.cut(P, c, { jit: 0, shade: 0, edge: .03 }); }; h(x => 5.5 + Math.sin(x * .35 + 2) * .5, '#b0ded2'); h(x => 5.0 + Math.sin(x * .3 + .6) * .5, '#96d29a');
      /* very small, very far away: a white house with a clock. Nobody says anything about it */ k.rect(7.1, 5.5, .95, .42, '#fffdf4', { edge: .022, shade: 0 }); k.cut([[7.0, 5.9], [8.15, 5.9], [7.95, 6.12], [7.2, 6.12]], '#8f9aa8', { edge: .02, shade: 0 }); k.rect(7.46, 6.0, .22, .34, '#fffdf4', { edge: .018, shade: 0 }); k.dot(7.57, 6.2, .055, '#5b6470'); for (let i = 0; i < 4; i++) k.flat(7.2 + i * .22, 5.62, .1, .13, '#7fa6bd'); }, { ...O, solid: true, px: 46 }), 0, -1.6, -5));
    /* the hill itself, with a path that winds up and gets thinner. He walks before it and, at the very end, behind it */
    flach(put(G, card(19, 9.6, k => { k.g.translate(0, 2); const f = x => 1.2 + 5.3 * Math.exp(-((x - 2.9) ** 2) / 34) + Math.sin(x * 1.3) * .03, P = [[-9.4, -2]]; for (let x = -9.4; x <= 9.41; x += .35) P.push([x, f(x) + .0]); P.push([9.4, -2]); innen(k, k.cut(P, '#6cc74a', { edge: .055, shade: 0, jit: 0 }), () => { const l = k.g.createLinearGradient(0, 6.6, 0, 0); l.addColorStop(0, '#8ade5e'); l.addColorStop(1, '#55b340'); k.g.fillStyle = l; k.g.fillRect(-9.5, -2, 19, 9); for (let i = 0; i < 170; i++) { const x = streu(-9.2, 9.2), y = streu(.1, 6.2), s = 1 - y / 9; k.kurve([[x - .14 * s, y], [x + .14 * s, y], [x + .09 * s, y + .4 * s], [x - .04 * s, y + .28 * s]], i % 2 ? '#56ad40' : '#93e468', { edge: 0, shade: 0 }); if (i % 4 === 0) k.dot(x + .3, y, .05 * s, ['#ffffff', '#ffe27a', '#f6c8dc'][i % 3]); } for (const [c, d] of [['#9a7a48', .07], ['#d9b983', 0]]) for (let i = 0; i < 160; i++) { const p = i / 160, [x, y] = auf(p), [u, v] = auf(Math.min(1, p + 1 / 160)); k.line([[x, y + 1.6], [u, v + 1.6]], c, .36 - p * .28 + d * (1 - p * .6)); } }); }, { ...O, px: 76 }), 0, -3.6, ZH));
    /* the dry chairs stay behind in the grass */
    T.m = gruppe(G, 0, 0, ZH + .1); T.leib = gruppe(T.m); reseed(3880); T.f = [0, 1].map(i => put(T.leib, card(3.4, 4.2, k => { for (const s of [-1, 1]) { const y = (s > 0) === !!i ? .18 : 0; k.cut([[s * .06, .3 + y], [s * .28, .3 + y], [s * .32, 1.4], [s * .02, 1.4]], '#6c58a0', { edge: .04 }); k.kurve([[s * .03, .02 + y], [s * .36, .02 + y], [s * .34, .4 + y], [s * .06, .4 + y]], '#8fc6ea', { edge: .035 }); } k.kurve([[-.38, .95], [.38, .95], [.42, 1.3], [.32, 1.6], [.48, 2.05], [.36, 2.25], [-.36, 2.25], [-.48, 2.05], [-.32, 1.6], [-.42, 1.3]], '#8f79c4', { edge: .045 }); k.line([[-.42, 2.05], [-.66, 1.6], [-.56, 1.2]], '#7d5a35', .26); k.line([[-.42, 2.05], [-.66, 1.6], [-.56, 1.2]], '#8f79c4', .2); k.rect(-.14, 2.2, .28, .3, '#f0c3a0', { edge: .02 }); for (const s of [-1, 1]) k.kurve([[s * .36, 2.86], [s * .6, 2.8], [s * .72, 3.06], [s * .64, 3.3], [s * .36, 3.24]], '#f0c3a0', { edge: .035 }); k.kurve([[-.28, 2.46], [.28, 2.46], [.47, 2.9], [.48, 3.36], [0, 3.74], [-.48, 3.36], [-.47, 2.9]], '#e0bd62', { edge: .045 }); for (const x of [-.2, 0, .2]) k.line([[x * .4, 3.6], [x * 1.3, 2.7]], '#b98f38', .03); schleife(k, 0, 1.95, 1.75, .8); }, { ...O, px: 120 })));
    T.arm = gruppe(T.leib, .42, 2.05, -.02); put(T.arm, card(.6, 1.6, k => { k.line([[0, .1], [.02, 1.1]], '#7d5a35', .28); k.line([[0, .1], [.02, 1.1]], '#8f79c4', .22); k.ell(.02, 1.3, .15, .16, '#f0c3a0', { edge: .035, n: 12 }); }, { ...O, px: 120 }), 0, -.1, 0); };
  /* how far on the path, how big */
  const STUFE = [null, { a: .02, b: .2, s: [.62, .56] }, { a: .3, b: .47, s: [.46, .4] }, { a: .66, b: 1, s: [.31, .2] }];
  const stell = p => { const s = STUFE[Z.n]; if (!s || !G) return; const q = s.a + (s.b - s.a) * Math.min(1, p), [x, y] = auf(q); T.p = q; T.m.position.set(x, y, ZH + .1); const m = s.s[0] + (s.s[1] - s.s[0]) * Math.min(1, p); T.m.scale.set(m, m, 1); if (Z.n === 3 && p > 1) { T.m.position.z = ZH - .1; T.m.position.y = GIPFEL[1] - (p - 1) * .95; T.m.position.x = GIPFEL[0] + (p - 1) * .15; } };
  const LANG = { 1: 34, 2: 52, 3: 22 }; // steps for the way that is seen; in 3 another nine behind the ridge
  const zeig = () => { if (!G) return; T.m.visible = !!Z.n && !Z.weg; };
  r.stufe = (n, zack) => { const ich = ++nr; Z.n = +n; Z.t = 0; Z.weg = false; if (Z.n) bau(); if (G) G.visible = Z.schuss === 'huegel15'; if (!Z.n) return zeig(); if (zack) { Z.t = LANG[Z.n]; Z.weg = Z.n === 3; stell(1); return zeig(); } zeig(); stell(0); if (Z.n < 3) return; return lang(LANG[3] + 11, () => { }, () => ich !== nr).then(ok => { if (ok) { Z.weg = true; zeig(); } return ok; }); };
  r.kopf = () => { if (!G || !Z.n) return [XH + 2, 3, ZH]; const p = T.m.position, s = T.m.scale.y; return [XH + p.x, p.y + 3.4 * s, p.z]; };
  r.sicht = s => { Z.schuss = s; const an = s === 'huegel15'; if (an) { bau(); zeig(); stell(Z.t / (LANG[Z.n] ?? 1)); } if (G) G.visible = an; };
  r.tick = n => { if (!G?.visible || !Z.n || Z.weg) return; const L = LANG[Z.n]; if (Z.n === 3 ? Z.t < L * 2 : Z.t < L) { Z.t++; const p = Z.t / L; stell(Z.n === 3 && p > 1 ? 1 + (Z.t - L) / 11 : p); } const geht = Z.t < L || Z.n === 3; T.f[0].visible = geht ? (n >> 1) % 2 === 0 : true; T.f[1].visible = geht && !T.f[0].visible; T.leib.position.y = geht && n % 4 < 2 ? .12 : 0; T.leib.rotation.z = geht ? (n % 4 < 2 ? .05 : -.05) : 0; T.arm.visible = Z.n === 2 && Z.t > 8; if (T.arm.visible) T.arm.rotation.z = -.25 + Math.sin(n * .9) * .4; };
  r.zustand = () => Z.n; r.zurueck = () => { nr++; Z.n = 0; Z.t = 0; Z.weg = false; zeig(); r.sicht(''); }; return ort.fern15 = r;
}

/* ---------- what goes through the air at the radio. zisch: he whispers | sturm: he roars into it | drueben: it roars back ---------- */
export function striche15(ort) {
  if (ort.striche15) return ort.striche15; const r = {}, G = gruppe(ort.g); let was = null; const T = {};
  const strahlen = (R0, R1, n, dick, c) => () => { reseed(3880 + n); const w = R1 * 2 + .3; return hell(put(G, card(w, w, k => { for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + .2, q = i % 2 ? 1 : .72, C = Math.cos(a), S = Math.sin(a); k.kurve([[C * R0 - S * dick * .3, w / 2 + S * R0 + C * dick * .3], [C * R0 + S * dick * .3, w / 2 + S * R0 - C * dick * .3], [C * R1 * q + S * dick, w / 2 + S * R1 * q - C * dick], [C * R1 * q - S * dick, w / 2 + S * R1 * q + C * dick]], c, { edge: 0, shade: 0, jit: 0 }); } }, { ...O, px: 110 }), 0, -w / 2, 0)); };
  const BAU = { zisch: strahlen(.34, .62, 9, .03, '#ffffff'), sturm: strahlen(.55, 1.5, 14, .085, '#fffbe6'), drueben: strahlen(.5, 1.7, 16, .1, '#ffe27a') };
  r.zeig = w => { was = w; for (const n in T) T[n].visible = false; if (w) (T[w] ??= BAU[w]()).visible = true; G.visible = !!w; };
  r.tick = n => { if (!was) return; const p = ort.funk.g; p.updateWorldMatrix(true, false); const e = p.matrixWorld.elements; G.position.set(e[12], e[13] + .15, e[14] - .12); G.rotation.z = (n % 3) * .23; G.scale.setScalar([.86, 1.1, 1][n % 3]); };
  r.zeig(null); return ort.striche15 = r;
}

/* ---------- in the hands. Origin where the hand holds them, as in dinge12.js ---------- */
const ding = (w, h, y, bau, px = 200) => () => { reseed(3890); const m = card(w, h, bau, { ...O, px }); m.geometry.translate(0, -y, .03); return m; };
export const TRAGEN15 = {
  mutter: () => { const G = gruppe({ add() { } }), m = ding(.7, .7, .1, k => mutterbild(k, 0, .4, .21), 260)(); G.add(m); const s = hell(card(.6, .7, k => stern(k, 0, .35, .25, '#fffbe0'), { ...O, px: 200 })); s.position.set(.13, .1, .06); G.add(s); return G; },
  blatt: ding(1.1, 1.6, 1.35, k => { k.cut([[-.42, .2], [.4, .16], [.42, 1.46], [-.42, 1.48]], PAPIER15, { edge: .03, shade: 0 }); for (let i = 0; i < 6; i++) { kritzel(k, -.34, .16, 1.32 - i * .18, .11, TINTE15, .02, i + 1); k.g.strokeStyle = STEMPEL15; k.g.lineWidth = .018; k.g.beginPath(); k.g.arc(.28, 1.32 - i * .18, .055, 0, 7); k.g.stroke(); } })
};
