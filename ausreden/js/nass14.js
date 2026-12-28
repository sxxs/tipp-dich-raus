// Episode 14: what the rain does to people and beds. Drops that fly in through the open hatch and the puddle they leave beside the blanket, and the bridegroom, who stands in it: strands on his forehead, drops at the tips of the hair, the nose and the chin.
// Few cards, all states. rein: 0 dry | 1 to 3: it rains in, the puddle grows | the puddle stays when the hatch is shut.
import { card, put, gruppe } from './papier.js';
import { X13 } from './innen13.js';
import * as B from './buehne.js';

const O = { cast: false }, W = '#8cc9ea', HELL = '#e4f6ff';
/* where the drops come from and where they burst, measured from X13: past the faces, onto the end of the blanket and the bench */
const BAHN = [[3.3, 2.35, 1.75, .1], [1.55, 3.2, 1.0, .5], [3.45, 2.7, 2.35, .06], [1.62, 2.7, 1.3, .3], [1.7, 3.5, .85, .55], [3.2, 2.0, 2.0, .12]];

/* the bridegroom: wet through and still polite. It hangs on his head, so there is one of it, however often the street is built anew. Drops beside the hair, at the nose and the chin, never below the eyes: he does not cry */
const tropfenBild = (k, x, y, s, c = '#a9dff7') => k.kurve([[x - .05 * s, y], [x + .05 * s, y], [x + .055 * s, y + .07 * s], [x, y + .19 * s], [x - .055 * s, y + .07 * s]], c, { edge: .013, shade: 0 });
let nh = null, fallen = null; function haar() {
  if (nh) return nh; nh = gruppe(B.fig['BRÄUTIGAM'].head, 0, 0, .17); const S = [[-.44, .98, -.05], [-.2, 1.02, .03], [.06, 1.02, -.02], [.3, .98, .05]];
  put(nh, card(1.7, 1.7, k => { for (const [a, b, c] of S) { k.kurve([[a - .1, b], [a + .1, b + .02], [a + .07 + c, b - .26], [a + .01 + c, b - .4], [a - .06 + c, b - .24]], '#d8ab42', { edge: .02 }); } }, { ...O, px: 190 }), 0, 0, 0);
  fallen = [[-.62, .5], [0, .1], [.0, -.12], [.64, .56]].map(([x, y], i) => { const m = put(nh, card(.3, .4, k => tropfenBild(k, 0, .05, 1.35, '#c2e9fb'), { ...O, px: 170 }), x, y - .1, .1); m.userData = { y: y - .1, i }; return m; }); return nh;
}

export function nass14(ort) {
  if (ort.nass14) return ort.nass14; const r = {}, g = gruppe(ort.g, X13, 0, 0), Z = { stufe: 0, regnet: false, schuss: '', mann: false }; haar(); g.visible = false;
  /* the puddle on the bench and the dark, wet end of the blanket */
  const lache = put(g, card(2.4, .62, k => { k.kurve([[-1.0, .1], [-.3, .03], [.7, .05], [1.05, .2], [.9, .4], [.3, .5], [-.5, .46], [-1.02, .34]], W, { edge: .032, shade: 0 }); k.line([[-.6, .34], [.1, .37]], HELL, .05); k.line([[.25, .22], [.7, .24]], HELL, .036); }, { ...O, px: 130 }), 1.95, -.12, .72);
  const fleck = put(g, card(1.3, 1.1, k => { k.kurve([[-.62, .24], [-.3, .08], [.2, .06], [.42, .16], [.44, .56], [.2, .74], [-.3, .7], [-.6, .48]], 'rgba(38,26,70,.62)', { edge: 0, shade: 0 }); for (const [x, y] of [[-.34, .3], [.12, .54], [.24, .22], [-.1, .4]]) { k.kurve([[x - .06, y - .06], [x + .06, y - .06], [x + .02, y + .1], [x - .02, y + .1]], W, { edge: .014, shade: 0 }); } }, { ...O, px: 130 }), .92, -.12, .7);
  /* it runs down the wall below the sill */
  const wand = put(g, card(2.4, 1.2, k => { for (const [x, l] of [[-.9, .7], [-.45, 1.0], [.05, .6], [.5, .95], [.95, .75]]) { k.line([[x, 1.16], [x + .02, 1.16 - l]], 'rgba(96,58,84,.5)', .09); k.kurve([[x - .05, 1.12 - l], [x + .07, 1.12 - l], [x + .03, 1.32 - l], [x - .01, 1.32 - l]], W, { edge: .016, shade: 0 }); } }, { ...O, px: 120 }), 2.45, .42, -.8);
  const tropfen = BAHN.map((b, i) => { const m = put(g, card(.3, .52, k => k.kurve([[-.075, .06], [.075, .06], [.1, .18], [.02, .46], [-.02, .46], [-.1, .18]], i % 2 ? HELL : '#c2e9fb', { edge: .02, shade: 0 }), { ...O, px: 150 }), 0, 0, .8); m.rotation.z = -.42; m.userData = { b, i }; return m; });
  const platsch = [0, 1].map(() => put(g, card(.7, .5, k => { for (const q of [-.22, 0, .22]) { k.line([[q * .4, .04], [q, .34 - Math.abs(q) * .5]], HELL, .045); k.dot(q * 1.25, .38 - Math.abs(q) * .5, .036, HELL); } }, { ...O, px: 130 }), 0, 0, .84));

  const auf = () => { const s = Z.stufe; g.visible = Z.schuss === 'bank13' && s > 0; lache.scale.setScalar([.01, .5, .8, 1.08][s]); fleck.scale.setScalar([.01, .55, .85, 1.1][s]); wand.scale.set(1, [.01, .55, .85, 1][s], 1); wand.position.y = 1.58 - 1.16 * wand.scale.y; for (const m of [...tropfen, ...platsch]) m.visible = false; nh.visible = Z.mann; };
  r.rein = (s, regnet) => { Z.stufe = s; Z.regnet = !!regnet; auf(); };
  r.mann = an => { Z.mann = !!an; nh.visible = Z.mann; };
  r.sicht = s => { Z.schuss = s; auf(); };
  r.tick = n => {
    if (nh.visible) for (const m of fallen) { const { y, i } = m.userData, p = (n + i * 7) % 26, nase = i === 1; m.visible = p < (nase ? 14 : 10); m.position.y = y - (nase ? 0 : Math.max(0, p - 5) ** 2 * .035); m.scale.setScalar(p < 2 ? .6 : 1); } /* the one at the nose only hangs there */
    if (!g.visible) return; for (const m of platsch) m.visible = false;
    for (const m of tropfen) { const { b, i } = m.userData, p = (n + i * 5) % 14, q = p / 7; m.visible = Z.regnet && p < 8 && (i < 4 || Z.stufe > 1); if (m.visible) m.position.set(b[0] + (b[2] - b[0]) * q, b[1] + (b[3] - b[1]) * (q * .55 + q * q * .45), -.7 + q * 1.5); if (Z.regnet && (p === 8 || p === 9)) { const s = platsch[i % 2]; s.visible = true; s.position.set(b[2], b[3] - .04, .84); s.scale.setScalar(p === 8 ? .8 : 1.15); } }
  };
  r.zustand = () => ({ stufe: Z.stufe, regnet: +Z.regnet, mann: +Z.mann });
  r.zurueck = () => { Object.assign(Z, { stufe: 0, regnet: false, schuss: '', mann: false }); auf(); };
  r.zurueck(); return ort.nass14 = r;
}
