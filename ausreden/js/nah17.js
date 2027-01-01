// Episode 17, what is only seen from very close by. dose17: the socket, the nail, a board with the radio, and the corner of whatever large thing has just been plugged in. lang17 and schreib17: the pad of Frau Rast while she takes down the longest order of her life, first over her shoulder, then her face.
// Both add themselves to `teile` of the courtyard: shot, frame and clearing away come from there.
import { card, put, gruppe, reseed } from './papier.js';
import { rund, innen, streu } from './pappe11.js';
import { fx } from './ton.js';
import { warte } from './uhr.js';
import { HOF17, SCHUSS17 } from './mass17.js';
import { FARBE17, KABEL17, TAKT17, steckerSeite, geraet17, hand17, griff17, stift17Bild } from './dinge17.js';

const O = { cast: false };

/* ---------- at the socket ---------- */
export function wand17(ort) {
  if (ort.wand17) return ort.wand17; const H = ort.hof17, r = {}, [dx, dy, dz] = HOF17.dose, L = {}; let g = null, da = false, liegt = null, nr = 0;
  const bau = () => { if (g) return; g = gruppe(H.g); reseed(8300); const M = SCHUSS17.dose17[0];
    /* the wall once more, its plaster drawn for this distance */ put(g, card(4.2, 3.2, k => { k.g.fillStyle = FARBE17.creme; k.g.fillRect(-2.1, 0, 4.2, 3.2); const l = k.g.createLinearGradient(-2.1, 3.2, 2.1, 0); l.addColorStop(0, 'rgba(110,52,48,.34)'); l.addColorStop(.55, 'rgba(110,52,48,.06)'); l.addColorStop(1, 'rgba(255,220,140,.3)'); k.g.fillStyle = l; k.g.fillRect(-2.1, 0, 4.2, 3.2); for (let i = 0; i < 60; i++) { const x = streu(-2.1, 2.1), y = streu(0, 3.2), b = streu(.06, .22); k.line([[x, y], [x + b, y + streu(-.02, .02)]], i % 3 ? 'rgba(150,88,40,.26)' : 'rgba(255,240,200,.4)', streu(.012, .024)); } }, { ...O, solid: true, px: 200 }), M, .7, dz - .06);
    /* a board on two irons. The radio stands on it, right beside the hole */ const [x, y, z] = HOF17.funknah; put(g, card(1.3, .5, k => { for (const s of [-1, 1]) { k.line([[s * .38, .36], [s * .38, .06]], '#5b4a36', .05); k.line([[s * .38, .08], [s * .24, .34]], '#5b4a36', .035); } k.rect(-.56, .34, 1.12, .11, '#c99358', { edge: .024 }); k.line([[-.5, .41], [.5, .41]], 'rgba(255,240,200,.5)', .018); }, { ...O, px: 260 }), x, y - .42, z - .04); };
  const ecke = { /* the refrigerator reaches into the picture with its edge and its name, the cash register with its keys */
    schrank: () => put(g, card(1.5, 2.5, k => { const p = rund(k, -.75, -.6, 1.4, 2.55, [.1, .16, .1, .1], '#f6eccb', { edge: .045 }); innen(k, p, () => { k.flat(-.75, 1.12, 1.5, .03, '#b9a877'); k.line([[.54, 0], [.54, 1.85]], 'rgba(150,120,60,.28)', .06); }); rund(k, .14, 1.34, .46, .26, .07, '#8fb47a', { edge: .024 }); k.text('Polar', .37, 1.42, .13, '#fffdf3', 'Bowlby'); }, { ...O, px: 240 }), dx - .98, 1.2, -.75),
    kasse: () => { const m = put(g, geraet17('kasse', 300), dx - 1.32, 1.0, -.72); m.scale.set(1.75, 1.75, 1); return m; } };
  const lage = () => { if (!da) return; const Z = H.zustand(); for (const n of ['schrank', 'kasse']) { const an = n === 'schrank' ? Z.kuehl !== 'weg' : Z.kasse !== 'weg' || Z.dose === 'kasse'; if (an) L[n] ??= ecke[n](); if (L[n]) L[n].visible = an; } };
  /* thrown out: in an arc into the air, and then it dangles over its own cable */
  const kabel = was => { const [c, h, d] = KABEL17[was], q = gruppe(g), s = steckerSeite(was); q.add(s); s.scale.setScalar(.8); const m = put(q, card(.7, 2.5, k => { for (const [f, w] of [['#4b3620', d + .034], [c, d], [h, d * .28]]) { k.g.strokeStyle = f; k.g.lineWidth = w; k.g.lineCap = 'round'; k.g.beginPath(); k.g.moveTo(-.2, 1.9); k.g.bezierCurveTo(-.2, 2.42, .24, 2.42, .24, 1.8); k.g.lineTo(.24, 0); k.g.stroke(); } }, { ...O, px: 240 }), .2, -1.64, -.01); q.userData = { s, m }; return q; };
  r.faellt = async (was, zack) => { bau(); const ich = ++nr; if (liegt) liegt.visible = false; liegt = null; if (!was || was === 'frei' || was === 'funk') return; liegt = L['k_' + was] ??= kabel(was); liegt.visible = true; const { s, m } = liegt.userData, ziel = [dx + .36, dy - .44]; const setz = (x, y, a) => { liegt.position.set(x, y, -.62); s.rotation.z = a; }; if (zack) return setz(...ziel, Math.PI / 2 * -1); m.visible = false;
    const von = [dx + .06, dy + .02]; for (let i = 1; i <= 6; i++) { if (ich !== nr) return; const p = i / 6; setz(von[0] + (ziel[0] - von[0]) * p, von[1] + (ziel[1] - von[1]) * p + Math.sin(p * Math.PI) * .36, 3.1 - p * 4.67); m.visible = i > 3; await warte(TAKT17 * .8); } fx.tock?.(-.2);
    for (let i = 0; i < 16; i++) { if (ich !== nr) return; const a = Math.sin(i * 1.1) * .26 * (1 - i / 16); liegt.rotation.z = a * .5; s.rotation.z = -1.57 + a; await warte(TAKT17); } if (ich === nr) liegt.rotation.z = 0; };
  r.sicht = s => { da = s === 'dose17'; if (da) bau(); else r.faellt(null); if (g) g.visible = da; lage(); }; r.tick = lage; r.zustand = () => 0; r.zurueck = () => { da = false; r.faellt(null); if (g) g.visible = false; };
  H.teile.add(r); return ort.wand17 = r;
}

/* ---------- she takes down the longest order of her life ---------- */
/* the sentence in her words, and the letter with which each of them is complete */
const SATZ = 'Wir nehmen alle dasselbe, bitte nichts, aber nicht warm und auch nicht kalt, dazu keinen Tee, auch nicht später, und sonst möchten wir wirklich nichts mehr.', bis = w => SATZ.indexOf(w) + w.length;
export const ZETTEL17 = [['dasselbe', bis('dasselbe,')], ['nichts', bis('bitte nichts,')], ['nicht warm', bis('nicht warm')], ['nicht kalt', bis('nicht kalt,')], ['kein Tee', bis('keinen Tee,')], ['nicht später', bis('nicht später,')], ['sonst nichts', bis('wirklich nichts')]];
/* lang17: over her shoulder. Her pad lies before the table, and while the child types one line after the other stands on it. schreib17: her face, and what she makes of it */
export function mitschrift17(ort) {
  if (ort.mitschrift17) return ort.mitschrift17; const H = ort.hof17, r = {}, Z = { n: 0 }; let L = null, S = null, wo = '', tn = 0, zug = 99, nr = 0, regt = -99, lauf = null;
  /* a pad with its spiral along the upper edge: middle of the lower edge at 0, 0 */
  const blatt = (k, b, h, ys) => { k.cut([[-b / 2 + .06, -.05], [b / 2 + .06, -.04], [b / 2 + .05, h - .06], [-b / 2 + .07, h - .07]], '#d8cfa6', { edge: .03 }); k.cut([[-b / 2, 0], [b / 2, .01], [b / 2 - .01, h], [-b / 2, h - .01]], '#fffbe6', { edge: .03 }); for (const y of ys) k.line([[-b / 2 + .08, y - .05], [b / 2 - .08, y - .05]], '#b9d2bd', .012); k.flat(-b / 2 + .02, h - .15, b - .04, .12, '#3c9c5a'); for (let x = -b / 2 + .12; x < b / 2 - .05; x += .15) { k.dot(x, h - .09, .026, '#1d4a2c'); k.line([[x, h - .09], [x + .02, h + .05]], '#8b9490', .022); } };
  /* pencil and fist, its point at 0, 0. The sleeve comes from the lower right */ const hand = (G, lang, s) => { const q = gruppe(G), m = card(2.4, 3.6, k => { k.g.save(); k.g.translate(-.5, 2.6); k.g.rotate(-.62); stift17Bild(k, 0, 0, .8 * s); k.g.restore(); griff17(k, -.5 + .3 * s, 2.6 + .24 * s, .46 * s, .42, 1, lang); }, { ...O, px: 200 }); put(q, m, .5, -2.6, 0); return q; };
  /* two columns of four lines */ const YL = [1.06, .77, .48, .19], platz = i => [i < 4 ? -1.3 : .03, YL[i % 4]];
  const bauL = () => L ??= (() => { reseed(8330); const g = gruppe(H.g, .84, 1.43, 4.0); g.rotation.z = .02; put(g, card(3.1, 1.75, k => { blatt(k, 2.86, 1.5, YL); k.line([[-.03, .1], [-.03, 1.3]], '#e6b8a8', .012); }, { ...O, px: 210 }), 0, 0, 0); put(g, card(1.2, 2.2, k => griff17(k, .1, 1.5, .62, -.34, -1, 2.6), { ...O, px: 180 }), -1.52, -1.24, .04);
    const w = ZETTEL17.map(([t], i) => { const [x, y] = platz(i), m = put(g, card(1.5, .42, k => hand17(k, t, -.7, .12, .262, { stil: 4, col: '#3a342c' }), { ...O, px: 260 }), x + .7, y - .12, .02); m.visible = false; return m; }); return { g, w, hand: hand(g, 3.4, .92) }; })();
  const YS = [1.3, 1.11, .92, .73, .54, .35, .16];
  const bauS = () => S ??= (() => { reseed(8340); const g = gruppe(H.g, SCHUSS17.schreib17[0] - 1.42, 1.02, 2.05); g.rotation.z = .04; g.scale.setScalar(.85); put(g, card(1.5, 1.8, k => { blatt(k, 1.22, 1.62, YS); ZETTEL17.forEach(([t], i) => hand17(k, t, -.52, YS[i], .172, { stil: 4, col: '#3a342c' })); /* her thumb holds it at its edge */ k.ell(.6, .2, .1, .075, FARBE17.haut, { edge: .024, n: 14 }); }, { ...O, px: 300 }));
    const strich = gruppe(g, 0, 0, .012); put(strich, card(1.0, .16, k => k.line([[-.44, .07], [-.15, .09], [.16, .06], [.42, .08]], '#d4502f', .03), { ...O, px: 200 }), -.1, 0, 0); const stift = put(gruppe(H.g), card(.5, .9, k => stift17Bild(k, 0, .04, .74), { ...O, px: 220 }), 0, -.04, 0); return { g, strich, stift: stift.parent }; })();
  const lageL = () => { if (!L) return; L.w.forEach((m, i) => { m.visible = i < Z.n - (zug < 3 ? 1 : 0); }); const i = Math.max(0, Z.n - 1), [x, y] = platz(i), b = ZETTEL17[i][0].length * .12, warte_ = tn - regt > 14; /* she writes across the line, then the point rests at its end. And whoever lets her wait hears it tap */
    const p = Math.min(1, zug / 6), dx = Z.n ? p * b + .03 : 0, dy = zug < 6 ? [0, .05][zug % 2] : warte_ && tn % 30 < 8 ? [0, .07][tn % 2] : tn - regt < 3 ? [.02, 0][tn % 2] : .03; L.hand.position.set(x + dx, y + dy + (Z.n ? 0 : .02), .05); if (zug < 99) zug++; };
  /* n letters of the sentence are typed. Answers the number of a line that has just been completed, or -1 */
  r.bei = n => { regt = tn; const jetzt = ZETTEL17.filter(z => n >= z[1]).length; if (jetzt <= Z.n) return -1; Z.n = jetzt; zug = 0; fx.kritzel?.(); return jetzt - 1; };
  r.leer = () => { Z.n = 0; zug = 99; regt = tn; if (L) lageL(); };
  /* she reads it once more. The pencil runs down the lines, and stops: not warm, and not cold either. rast: what her hand and her face do */
  r.liest = (rast, zack) => { bauS(); const ich = ++nr, gilt = () => ich === nr && wo === 'schreib17', an = (x, y) => { const q = [S.g.position.x + x * .85, S.g.position.y + y * .85, 2.12]; /* the pencil comes from below, and her face stays free */ S.stift.position.set(q[0], q[1], 2.1); S.stift.rotation.z = -2.15; rast.hand([q[0] + .36, q[1] - .24, 2.14]); }, zeig = i => { S.strich.visible = i >= 2; S.strich.position.y = YS[Math.min(3, i)] - .135; }; S.stift.visible = true;
    if (zack) { an(.5, YS[3]); zeig(3); rast.miene(3); return lauf = Promise.resolve(); } zeig(0); return lauf = (async () => { for (let i = 0; i < 4; i++) { rast.miene(i); if (i > 1) fx.kritzel?.(); for (const x of i < 2 ? [-.3, .1, .46] : [-.5, -.15, .2, .46]) { if (!gilt()) return; an(x, YS[i] - (i > 1 ? .07 : 0)); if (x > 0) zeig(i); await warte(TAKT17 * .9); } } rast.miene(4); for (let i = 0; i < 4; i++) { if (!gilt()) return; an(.5, YS[3] + (i % 2) * .05); await warte(TAKT17); } })(); };
  r.fertig = () => lauf ?? Promise.resolve(); r.ort = () => [.84, 1.43, 4.0];
  r.sicht = s => { if (s !== wo) { nr++; if (s === 'lang17') { bauL(); r.leer(); } } wo = s; if (s === 'schreib17') bauS(); if (L) L.g.visible = s === 'lang17'; if (S) S.g.visible = S.stift.visible = s === 'schreib17'; };
  r.tick = () => { tn++; if (wo === 'lang17') lageL(); }; r.zustand = () => 0; r.zurueck = () => { wo = ''; nr++; lauf = null; Z.n = 0; if (L) L.g.visible = false; if (S) S.g.visible = S.stift.visible = false; }; H.teile.add(r); return ort.mitschrift17 = r;
}
