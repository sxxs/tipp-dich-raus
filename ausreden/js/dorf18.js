// Episode 18: the village that nobody has decided. Six states of the street, the three lights, all shots and the painted sets far away on the same axis. dorf18(ort).zeig(schuss) puts the street away and back.
// Every setter is a state and takes zack last: the final state at once. Whoever brings things of his own (leute18.js, dinge18.js) adds himself to `teile`: then he gets tick, sicht and zurueck from here.
import * as T from 'three';
import * as B from './buehne.js';
import { card, put, gruppe, reseed } from './papier.js';
import { rund, innen, streu, boden, klar, hell, hof } from './pappe11.js';
import { fx } from './ton.js';
import { warte, nach } from './uhr.js';
import { LEUTE, ROSA, ROT, BAND, LACK, VIOLETT, himmel18, huegel18, baum18, wiese18, schattenwurf, schattenei, schein, ampel18, schleife18, herz, fetzen18, wimpel18, stuhl18, zahl18, van18, mensch18, front18, kopf18, kraeftig, LAMPE18, glas18, seite18, sache18, beine18 } from './bild18.js';
import { schild18, TON18 } from './dinge18.js';
import { BAUEN18, gasse18 } from './bilder18.js';
import { luft18, glanz18, uhr18k, BAUENN18, KAMN18 } from './nah18.js';
import { BAUENR, KAM18 } from './reihe18.js';

/* ---------- measures. The painted sets stand beyond those of episode 17; the camera is the same for all of them: 105.6 pixels are one unit at 1100x700, the middle of the picture is y 3 ---------- */
export const X18 = 1200, SETS = ['gras18', 'pakete18', 'tuer18', 'elf18', 'zaun18', 'rund18', 'foto18', 'ruf18', 'muetze18', 'schild18', 'funk18', 'reihe18', 'arm18', 'uhr18', 'elfauto18', 'wissen18', 'ende18', 'huhn18'], SET18 = Object.fromEntries(SETS.map((n, i) => [n, X18 + i * 50]));
export const SCHUSS18 = { ...Object.fromEntries(SETS.map(n => [n, [SET18[n], 3.2, 12, SET18[n], 3.28, 0]])), /* a little further away: under the photo there is room for a bubble and below it for the strip */ foto18: [SET18.foto18, 2.83, 13.5, SET18.foto18, 2.91, 0], platz18: [-1.6, 5.0, 14.2, -1.6, 2.9, 1], duo18: [-.5, 2.6, 8.6, -.5, 2.6, 1], lehne18: [-.2, 3.5, 10.6, -.2, 3.5, 1], /* the set ruf18 once more, close: Opa at his wheel, the child beside his lights */ nah18: [1551.64, 2.3, 6.9, 1551.64, 2.3, 0] };
/* more cameras for a set: [set, x, y, distance] */ Object.assign(KAM18, KAMN18); for (const n in KAM18) { const [s, x, y, z] = KAM18[n]; SCHUSS18[n] = [SET18[s] + x, y - .04, z, SET18[s] + x, y, 0]; }
/* more places to look from on the real street */ Object.assign(SCHUSS18, { /* so far that one sees all of them in front of their numbers again */ heim18: [-5.1, 4.0, 21, -5.1, 3.9, 0], ruft18: [2.35, 2.85, 10, 2.35, 2.75, 0], herz18: [1.25, 2.75, 9.8, 1.25, 2.65, 0], topf18: [-.75, 3.35, 11.9, -.75, 3.25, 0], wahl18: [-.35, 3.2, 11.2, -.35, 3.1, 0], kram18: [1.0, 3.45, 13.2, 1.0, 3.35, 0], mitte18: [-3.3, 2.75, 9.8, -3.3, 2.65, 0], matte18: [.75, 2.1, 9.9, .75, 2.0, 0] });
for (const n in SCHUSS18) SCHUSS18[n].name = n;
export const FERN18 = new Set(SETS);
export const ZEIT18 = { startklar: 'nachmittag', geschenke: 'nachmittag', hausnummern: 'nachmittag', hallo: 'nachmittag', ueben: 'nachmittag', ortsschild: 'gold', stimme: 'gold', abfahrt: 'gold', zurueck: 'gold', elf: 'abend' };
/* from the pixels of the picture at 1100x700 to the units of a set */
export const px18 = x => (x - 550) / 105.6, py18 = y => 3 + (350 - y) / 105.6;
/* where a real figure stands: [x, z, y, s, rotation]. null: not in this picture */
const in18 = (n, o) => { for (const k in o) if (o[k]) o[k][0] += SET18[n]; return o; };
export const STAND18 = {
  foto18: in18('foto18', { OPA: [.85, .5, .78, .9], LEHNE: [-1.55, -.34, 1.04, .9], 'BRÄUTIGAM': [-2.14, .42, .8, .9], BRAUT: [-3.36, .36, .84, .9], HELD: [0, .95, .8, .82], KURZ: [-1.72, .8, .2, .86], RAST: null }),
  /* from above: Opa on the left, the bridegroom below in the middle, Lehne on the right with his boots outside. Turned by a quarter */
  gras18: in18('gras18', { HELD: [0, .5, py18(456), .78], OPA: [px18(40), .3, py18(478), .82, -Math.PI / 2], LEHNE: [px18(1092), .3, py18(478), .86, Math.PI / 2], 'BRÄUTIGAM': [px18(396), .4, py18(556), .78, -Math.PI / 2], KURZ: null, RAST: null }),
  tuer18: in18('tuer18', { HELD: [px18(928), .9, py18(640), .84], KURZ: [px18(362), .7, py18(632), .84] }),
  tuer18b: in18('tuer18', { KURZ: [px18(590), .7, py18(632), .84] }), // two steps further, at the nine
  ruf18: in18('ruf18', { HELD: [px18(296), .9, py18(622), .64], KURZ: [px18(384), .8, py18(618), .5], LEHNE: [px18(548), .7, py18(604), .62], OPA: [px18(636), .75, py18(622), .62], 'BRÄUTIGAM': [px18(463), .6, py18(598), .5], BRAUT: null }), // all of them on the grass: where the road begins is measured, see strasse18
  /* everybody at the wheel, the child very small beside the sign */
  /* out again and beside the child: in front of the lorry he would hide the one who speaks next */ opaRaus18: in18('ruf18', { OPA: [px18(392), .8, py18(618), .6] }),
  steuer18: in18('ruf18', { HELD: [px18(262), .9, py18(614), .58], OPA: [px18(900), .1, py18(612) + .24, .6], LEHNE: null, KURZ: null, 'BRÄUTIGAM': null, BRAUT: null }), // the seat beside him is free
  nah18: in18('ruf18', { HELD: [1.2, .9, .12, .88], KURZ: [-.22, 1.0, .16, .88], OPA: [px18(900), .1, py18(612) + .24, .6], LEHNE: null, 'BRÄUTIGAM': null, BRAUT: null }),
  frage18: in18('ruf18', { HELD: [-1.2, .9, .62, .6], OPA: [px18(900), .1, py18(612) + .24, .6], KURZ: null, LEHNE: null, 'BRÄUTIGAM': null, BRAUT: null }),
  /* the real street. Nobody here from among those with a name: in the row they are cards like all others (leute18.js) */
  platz18: { BRAUT: null }, // she stands with the others, on their card
  uhr18: in18('uhr18', { KURZ: [-.35, .6, .55, 1.16], HELD: [-2.4, .9, -.1, .98], OPA: null, LEHNE: null, 'BRÄUTIGAM': null, BRAUT: null, RAST: null }),
  elfauto18: in18('elfauto18', { OPA: [-3.55, .5, .55, .92], HELD: [1.5, .9, .42, .9], KURZ: [3.05, .8, .5, .98], LEHNE: null, 'BRÄUTIGAM': null, BRAUT: null, RAST: null }),
  arm18: in18('arm18', { LEHNE: [.06, .3, .34, .98], HELD: null, OPA: null, KURZ: null, 'BRÄUTIGAM': null, BRAUT: null, RAST: null }),
  reihe18: { HELD: [SET18.reihe18 + 3.9, .9, .52, .78], OPA: null, LEHNE: null, KURZ: null, 'BRÄUTIGAM': null, BRAUT: null, RAST: null },
  /* each in front of his own number: Opa on his mat before the one. Lehne before the two is a card */
  ruft18: { HELD: [1.2, 1.3, 0, 1], KURZ: null, RAST: [5, .6, 0, 1], OPA: null, LEHNE: null, 'BRÄUTIGAM': null, BRAUT: null },
  herz18: { HELD: [-.7, 1.2, 0, .95], 'BRÄUTIGAM': [1.25, 1, 0, 1], BRAUT: [3.15, .9, 0, 1], OPA: null, LEHNE: null, KURZ: null, RAST: null },
  topf18: { LEHNE: [-2.3, .9, 0, 1], OPA: [-.4, 1, 0, 1], HELD: [1.35, 1.2, 0, .9], KURZ: null, 'BRÄUTIGAM': null, BRAUT: null, RAST: null },
  /* it stands on a crate, like somebody who leads a building site: so its face is above the two answers */ wahl18: { LEHNE: [-1.75, .9, 0, 1], HELD: [.75, 1.2, .74, 1], KURZ: null, OPA: null, 'BRÄUTIGAM': null, BRAUT: null, RAST: null },
  kram18: { LEHNE: [-2.6, 1, 0, 1], HELD: [-.95, 1.2, 0, .95], OPA: [4.5, .8, 0, .95], KURZ: null, 'BRÄUTIGAM': null, BRAUT: null, RAST: null },
  mitte18: { OPA: [-3.3, .7, 0, 1], HELD: null, LEHNE: null, KURZ: null, 'BRÄUTIGAM': null, BRAUT: null, RAST: null },
  heim18: { OPA: [.12, .45, 0, 1], HELD: [1.75, 1.3, 0, .95], LEHNE: null, KURZ: null, 'BRÄUTIGAM': null, BRAUT: null, RAST: null },
  matte18: { OPA: [.35, .6, 0, 1], HELD: [2.45, 1.1, 0, .9], LEHNE: null, KURZ: null, 'BRÄUTIGAM': null, BRAUT: null, RAST: null },
  wagen11: { OPA: [.12, .45, 0, 1], HELD: [1.75, 1.3, 0, 1], LEHNE: null, KURZ: null, 'BRÄUTIGAM': null, BRAUT: null, RAST: null },
  zaun18: in18('zaun18', { RAST: [3.5, -.1, .84, .92], HELD: null, OPA: null, LEHNE: null, KURZ: null, 'BRÄUTIGAM': null, BRAUT: null }),
  /* she stands on something behind the fence and calls over it: so nobody in the procession hides her. The child comes last */
  zaun18b: in18('zaun18', { RAST: [3.3, -.5, 1.62, 1.06], HELD: [1.5, 1.2, .36, .84] }),
  schild18: in18('schild18', { HELD: [-.8, -.9, 3.0, .92], KURZ: null, 'BRÄUTIGAM': null, OPA: null, LEHNE: null, BRAUT: null, RAST: null }), // behind the sign, where its arm wants it (regie18.js)
  /* where the town ends: inside the child and Kurz, and later somebody who has travelled */
  ende18: in18('ende18', { HELD: [-3.45, .9, -.35, 1.28], KURZ: [2.45, .5, -.25, 1.3], 'BRÄUTIGAM': [-1.62, .7, -.3, 1.14], OPA: null, LEHNE: null, BRAUT: null, RAST: null }),
  /* she is back again before somebody else goes on a journey */ ende18b: in18('ende18', { KURZ: [.38, .55, -.25, 1.1] }),
  wissen18: in18('wissen18', { KURZ: [-2.35, .6, -1.5, 1.85], OPA: [.35, .1, .3, .84], LEHNE: [-4.5, .05, .2, .84], 'BRÄUTIGAM': [-.75, 0, .5, .74], HELD: [1.55, 1.3, -1.9, 1.3], BRAUT: null, RAST: null }),
  /* the same set as ruf18, near: she and the child */
  kurz18: in18('ruf18', { HELD: [-2.75, .9, .35, .73], KURZ: [-.95, .8, .3, .8], OPA: null, LEHNE: null, 'BRÄUTIGAM': null, BRAUT: null, RAST: null }),
  /* the row gives its voice and she counts; the row claps, and two of them clap in front. The child between them does not */
  stimm18: in18('ruf18', { KURZ: [-.2, 1.0, -.62, 1.06], HELD: null, OPA: null, LEHNE: null, 'BRÄUTIGAM': null, BRAUT: null, RAST: null }),
  jubel18: in18('ruf18', { OPA: [1.55, .8, -.25, .8], 'BRÄUTIGAM': [-.72, .9, -.2, .86], HELD: [.42, 1.0, .12, .78], LEHNE: null, KURZ: null, BRAUT: null, RAST: null }),
  /* they get out again, one after the other and each at his own car: from the front to the back (regie18.js says who is out already) */
  raus18: in18('ruf18', { HELD: [px18(262), .9, py18(614), .58], OPA: [px18(392), .8, py18(618), .6], LEHNE: [px18(548), .7, py18(604), .62], 'BRÄUTIGAM': [px18(509), .06, py18(228), .125], KURZ: [px18(456), .05, py18(212), .115], BRAUT: null }),
  /* near on the street: he and the one who always agrees with him */
  lehne18: { LEHNE: [-1.35, 1, 0], 'BRÄUTIGAM': [1.0, 1.1, 0], HELD: null, OPA: null, KURZ: null, BRAUT: null, RAST: null },
  /* the sign has just been put up: here stands the one who has always wanted to go there */
  schild18b: in18('schild18', { HELD: [-3.75, .6, .1, .92], OPA: [3.35, .5, .05, 1.0], KURZ: null, 'BRÄUTIGAM': null, LEHNE: null, BRAUT: null, RAST: null }),
  funk18: in18('funk18', { HELD: [-1.05, .9, .34, 1.12], RAST: [4.05, .3, .7, .84], OPA: [-4.05, .1, .7, .82], LEHNE: [-2.75, -.1, .9, .68], KURZ: [3.1, .1, .8, .8], 'BRÄUTIGAM': null, BRAUT: null }),
  /* nobody has gone away: Kurz where she was, and the child watches him, from behind */ wink18: in18('funk18', { LEHNE: [-.55, -.1, .6, .84], HELD: [4.3, 1.3, -1.55, 1.2], RAST: null, OPA: null, KURZ: [3.1, .1, .8, .8], 'BRÄUTIGAM': null, BRAUT: null }),
  /* as large as the others before their step, and it stays there */ zurueck18: in18('foto18', { HELD: [-.12, 1.3, .1, 1.12] })
};
/* puts a figure to its place, also turned by 90 degrees */
export function hin18(wer, p) { const f = B.fig[wer]; if (!f) return; if (!p) { f.g.visible = false; return; } f.sofort({ x: p[0], y: p[2] ?? 0 }); f.g.position.set(p[0], p[2] ?? 0, p[1]); const s = p[3] ?? 1; f.g.scale.set(s, s, FERN18.has(B.st.ort()?.dorf18?.schuss()) ? s * .4 : s); /* in a painted set everybody is a flat card: nobody reaches through his neighbour */ f.g.rotation.z = p[4] ?? 0; }

/* ---------- the lights of the sets ---------- */
const TON = {
  nachmittag: { himmel: ['#ffffff', '#e9e4cc', 3.0], warm: ['#ffe9b8', 9, 3.4, 4.6, 5.0], kalt: ['#e6f2ff', 5, -3.8, 4.4, 4.6], spot: ['#fff0c8', 8], bg: '#0d1a22' },
  /* the sun comes from the right and is orange, what is turned away from it is blue and violet */ gold: { himmel: ['#fff6ea', '#ae9cd4', 2.95], warm: ['#ff9434', 42, 5.4, 4.6, 4.3], kalt: ['#8490ff', 13, -5.0, 3.6, 4.2], spot: ['#ffe2b0', 4], bg: '#1a1420' },
  /* the same evening where the sign stands: the sun is almost down, so less of it, and more of the blue sky from the other side */ klar: { himmel: ['#fff4ea', '#9c94dc', 3.0], warm: ['#ffb46c', 20, 5.0, 4.6, 4.6], kalt: ['#8c98ff', 17, -4.6, 3.8, 4.4], spot: ['#ffe2b0', 5], bg: '#171424' },
  abend: { himmel: ['#ffe2cc', '#a86a78', 2.1], warm: ['#ff9a4a', 15, 1.8, 3.4, 4.4], kalt: ['#a8a0f0', 7, -4.2, 4.6, 4.6], spot: ['#ffcf90', 9], bg: '#120a1c' }
};
/* the same hours on the street: its tiles drink more light than the painted sets */
const GASSE = { nachmittag: { ...TON.nachmittag, himmel: ['#ffffff', '#efe6c8', 3.5], warm: ['#fff0c0', 11, 3.4, 5.2, 6] }, gold: { ...TON.gold, himmel: ['#fff6ea', '#ae9cd4', 3.45], warm: ['#ff9434', 44, 4.8, 4.4, 4.8], spot: ['#ffd88a', 10] }, abend: { ...TON.abend, himmel: ['#ffd2b8', '#b0607a', 2.7] } };
const SETZEIT = { gras18: 'nachmittag', pakete18: 'nachmittag', tuer18: 'nachmittag', elf18: 'nachmittag', zaun18: 'nachmittag', reihe18: 'nachmittag', huhn18: 'nachmittag', arm18: 'nachmittag', uhr18: 'nachmittag', elfauto18: 'nachmittag', rund18: 'nachmittag', funk18: 'abend' };
const O = { cast: false }, FLACH = { ...O, solid: true, px: 110 }, TAKT = 1 / 12, W = 16, H = 7.6, U = -.6; // a background: 16 wide, from y -.6 to 7

/* the row in depth: x, y of the wheels and width, in pixels of the picture at 1100x700. From the van in front to the last one on the hill */
const px = px18, py = py18;
export const REIHE18 = [[868, 612, 290], [648, 548, 196], [482, 510, 158], [352, 466, 134], [250, 424, 114], [164, 374, 97], [322, 334, 80], [418, 316, 69], [505, 300, 60], [582, 284, 52], [632, 264, 45], [594, 244, 39], [536, 226, 34], [480, 210, 30]].map(([x, y, w], i) => ({ n: i + 1, x: px(x), y: py(y), w: w / 105.6, art: i ? i === 1 ? 'laster' : 'auto' : 'eis' }));
/* the road: a ribbon, as wide as the cars, flat on the ground. Its width counts less where it runs sideways. Everybody who stands there keeps off it */
let BANDWEG = null; export function strasse18() {
  if (BANDWEG) return BANDWEG; const M = REIHE18.map(q => [q.x, q.y + .02, q.w * .62]), L = [], R2 = [], fein = []; M.unshift([3.9, -.5, 2.3]); for (let i = 0; i < M.length - 1; i++) { const [a, b, c, d] = [M[i - 1] ?? M[i], M[i], M[i + 1], M[i + 2] ?? M[i + 1]]; for (let t = 0; t < 1; t += .2) fein.push([0, 1, 2].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t))); } fein.push(M.at(-1));
  fein.forEach(([x, y, w], i) => { const [a, b] = [fein[Math.max(0, i - 1)], fein[Math.min(fein.length - 1, i + 1)]], dx = b[0] - a[0], dy = (b[1] - a[1]) * 2.6, l = Math.hypot(dx, dy) || 1, nx = -dy / l * w, ny = dx / l * w * .38; L.push([x + nx, y + ny]); R2.push([x - nx, y - ny]); }); return BANDWEG = [...L, ...R2.reverse()];
}
export function aufStrasse18(x, y) { const P = strasse18(); let in1 = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [c, e] = P[j]; if ((b > y) !== (e > y) && x < (c - a) * (y - b) / (e - b) + a) in1 = !in1; } return in1; }
/* the same paint as on the street, stronger: it has to be recognised in the dusk */ const SATT = LACK.map((c, i) => i ? kraeftig(c, 1.9) : c);
/* who sits in which car */
export const FAHRER18 = ['OPA', 'LEHNE', 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 'BRÄUTIGAM', 'KURZ'];

/* ---------- the sets. g: the group, its x 0 is the middle of the picture. Each returns what moves ---------- */
const grund = (g, f) => { const m = put(g, card(W, H, k => { k.g.save(); k.g.translate(0, -U); f(k); k.g.restore(); }, FLACH), 0, U, -1.2); m.material.emissive = new T.Color('#fff4e4'); m.material.emissiveMap = m.material.map; m.material.emissiveIntensity = .22; m.scale.set(1.1, 1.1, 1); m.position.y = U - .36; return m; };
const BAUEN = {
  /* through the telephone: dark frame, inside it 980 by 560 pixels */
  foto18(g) {
    const hinten = art => grund(g, k => { himmel18(k, 2.0, 7.0, art, [[-4.4, 5.3, 1.3], [1.9, 5.2, .9]]); huegel18(k, x => 2.9 + Math.sin(x * .5 + 1) * .3, '#c0b878'); huegel18(k, x => 2.45 + Math.sin(x * .7 + 2.6) * .2, '#93a04c'); for (const [x, s] of [[-7, 1], [6.9, .9], [7.7, 1.1]]) baum18(k, x, 2.4, s, '#6f8a36');
      wiese18(k, 2.55, 'gold', 110, 3); k.cut([[-8, 2.25], [8, 2.25], [8, 2.72], [-8, 2.72]], '#d6b98a', { edge: .04, shade: 0 }); k.line([[-8, 2.66], [8, 2.66]], '#f8ecd0', .05); van18(k, -4.15, 2.5, .62); ampel18(k, 4.1, 3.55, .78, 1.2); uhr18k(k, 4.1, 3.1, .22, art === 'gold' ? 'fuenf' : 'spaet'); fetzen18(k, -3.2, .72, .7, .3); fetzen18(k, 3.1, .5, .8, -.4); });
    /* the same place twice, only the sky is later */ const tag = hinten('gold'), spaet = hinten('spaet'), r = { stunde: q => { spaet.visible = q >= .5; tag.visible = !spaet.visible; }, rahmen: put(g, card(14, 9, k => { const G = k.g; G.translate(0, 1.2); rund(k, -6.95, -1.15, 13.9, 8.9, .5, '#23262e', { edge: 0, shade: .25 }); G.save(); G.globalCompositeOperation = 'destination-out'; const p = new Path2D(); p.roundRect(-3.98, 1.5, 7.96, 4.19, .22); G.fill(p); G.restore(); G.strokeStyle = '#0c0d12'; G.lineWidth = .1; G.stroke(p); G.strokeStyle = 'rgba(255,255,255,.2)'; G.lineWidth = .02; G.beginPath(); G.roundRect(-4.05, 1.43, 8.1, 4.33, .28); G.stroke(); for (const [x, y, a, b] of [[-3.82, 5.52, 1, -1], [3.82, 5.52, -1, -1], [-3.82, 1.67, 1, 1], [3.82, 1.67, -1, 1]]) k.line([[x, y + b * .4], [x, y], [x + a * .4, y]], 'rgba(255,255,255,.75)', .035); }, { ...O, px: 110 }), 0, 0, 1.75) };
    r.stunde(0); r.rahmen.position.y = -1.37; const blitz = r.blitz = put(g, card(9.4, 5.4, k => k.flat(-4.7, 0, 9.4, 5.4, '#ffffff'), { ...O, solid: true, px: 20 }), 0, .55, 1.7); hell(blitz); blitz.visible = false; const weiss = r.weiss = put(g, card(9, 5.6, k => { const G = k.g; k.flat(-4.25, .39, 8.5, 4.91, '#fffdf6'); G.clearRect(-3.8, 1.09, 7.6, 4.07); }, { ...O, px: 80 }), 0, .38, 1.76); hell(weiss); weiss.visible = false; return r;
  },
  /* the meadow from above: grass all over, empty jars. Who lies in it: leute18.js */
  gras18(g) {
    const m = put(g, card(W, H, k => { const l = k.g.createLinearGradient(-8, 7.6, 8, 0); l.addColorStop(0, '#8fcf4e'); l.addColorStop(.5, '#6fb83e'); l.addColorStop(1, '#4f9a34'); k.g.fillStyle = l; k.g.fillRect(-8, 0, 16, 7.6); for (let i = 0; i < 240; i++) { const x = streu(-7.8, 7.8), y = streu(.1, 7.4), s = streu(.5, 1.1), c = ['#a6dc62', '#5aa838', '#478c30'][i % 3]; for (const d of [-.09, 0, .09]) k.line([[x + d * s, y], [x + d * 1.9 * s, y + (.26 - Math.abs(d)) * s]], c, .035); } for (let i = 0; i < 44; i++) { const x = streu(-7.6, 7.6), y = streu(.2, 7.3); for (let j = 0; j < 6; j++) k.dot(x + Math.cos(j * 1.05) * .07, y + Math.sin(j * 1.05) * .07, .045, ['#fffdf4', '#ffd6e4', '#fff0a0'][i % 3]); k.dot(x, y, .04, '#f2b53a'); } }, FLACH), 0, U - .36, -1.2); m.scale.set(1.1, 1.1, 1); m.material.emissive = new T.Color('#ffffff'); m.material.emissiveMap = m.material.map; m.material.emissiveIntensity = .16; /* his cap, on his belly */ put(g, card(1.3, 1, k => { schattenei(k, -.05, .2, .5, .2, 'rgba(30,50,40,.35)'); k.kurve([[-.5, .2], [.3, .16], [.46, .5], [.2, .82], [-.3, .84], [-.56, .5]], '#f6e8c6', { edge: .045 }); for (const d of [-.26, 0, .24]) k.line([[d, .78], [-.02, .5]], '#d8c48e', .025); k.dot(-.04, .5, .05, '#e0cfa4'); k.kurve([[.26, .26], [.56, .3], [.6, .64], [.32, .74]], '#eadab2', { edge: .035 }); }, { ...O, px: 170 }), px18(138), py18(478) - .5, .6); return {};
  },
  /* the same meadow from the front, behind it the row of the cars. Who stands there is a parcel with legs */
  pakete18(g) {
    grund(g, k => { himmel18(k, 2, 7, 'nachmittag', [[-1.2, 5.4, 1.2], [4.9, 5.0, 1.0], [-5.6, 5.6, 1]]); huegel18(k, x => 3.0 + Math.sin(x * .5 + 1) * .3, '#a9cfae'); huegel18(k, x => 2.6 + Math.sin(x * .7 + 2.6) * .2, '#84b95c'); for (const [x, s] of [[-2.2, .9], [-1.2, .7], [6.6, 1]]) baum18(k, x, 2.6, s, '#4f9a4c'); wiese18(k, 2.5, 'nachmittag', 110, 7); k.cut([[-8, 2.1], [8, 2.1], [8, 2.62], [-8, 2.62]], '#cabfa8', { edge: .04, shade: 0 }); van18(k, -4.3, 2.36, .74); ampel18(k, 4.5, 3.9, .74, 1.6); for (const [x, c] of [[1.0, '#9fb18d'], [2.9, '#6f9cc8']]) { k.g.save(); k.g.translate(x, 2.38); k.g.scale(.42, .42); seite18(k, 0, 0, c); k.g.restore(); } }); return {};
  },
  /* two cars from the side, one behind the other: ten on the left, nine in front of it */
  tuer18(g) {
    grund(g, k => { himmel18(k, 2, 7, 'nachmittag', [[-3.4, 5.5, 1.1], [1.2, 5.3, .9], [5.4, 5.6, 1.1]]); huegel18(k, x => 3.5 + Math.sin(x * .5 + 1) * .3, '#a9cfae'); huegel18(k, x => 2.9 + Math.sin(x * .7 + 2.6) * .2, '#84b95c'); for (const [x, s] of [[-.5, 1.1], [.5, .8], [6.9, 1.2]]) baum18(k, x, 2.9, s, '#4f9a4c'); wiese18(k, 1.2, 'nachmittag', 80, 9); k.cut([[-8, .95], [8, .95], [8, 2.3], [-8, 2.3]], '#cabfa8', { edge: .05, shade: 0 }); k.line([[-8, 1.04], [8, 1.04]], '#f4efe0', .06); });
    const K = (f, z) => put(g, card(12, 6, k => { k.g.translate(0, -1); f(k); }, { ...O, px: 130 }), -.7, 1, z), r = {}; /* the child stands on the right, beside the last number it has painted, and both numbers are free */ K(k => { seite18(k, -2.75, 1.2, '#e7c35a'); seite18(k, 2.75, 1.2, '#7fa9d6'); k.line([[1.4, 4.1], [.84, 5.5]], '#4a525c', .07); for (const [x, c] of [[.72, 5.2], [1.08, 5.0]]) { const q = [x, c]; k.line([[.92, 5.3], [x, c]], '#5b6470', .025); k.g.save(); k.g.translate(x, c - .66); k.g.scale(.32, .32); sache18(k, 'socken', 0, 0, 1); k.g.restore(); } schleife18(k, .9, 5.32, .5, '#ef6f96'); }, 0);
    r.koepfe = [['zu', false], ['offen', true]].map(([m, an]) => { const q = K(k => { for (const [i, x] of [[7, -3.55], [6, 3.55]]) { k.g.save(); k.g.beginPath(); k.g.rect(x < 0 ? -4.1 : 3.0, 2.82, 1.42, 1.22); k.g.clip(); mensch18(k, i, x - (x < 0 ? -.05 : -.1), 2.82 + .3 - LEUTE[i].S * .72, .72, { mund: 'laechel', kopf: x < 0 ? 'r' : 'l' }); k.g.restore(); } }, .02); q.visible = !an; return q; });
    r.zahlen = K(k => { zahl18(k, 10, -2.74, 1.86, .8, .07); zahl18(k, 9, 2.8, 1.86, .84, -.06); }, .03); r.zahlen.visible = false; return r;
  },
  /* one door, as large as the picture, and behind it the horizon. Painted again for every number; rolled as a whole when Opa tilts his head */
  elf18(g) { const r = { karten: {}, k: gruppe(g, 0, 3, 0) }; return r; },
  /* the whole row in depth, all fourteen fronts free. The sun goes down behind the last one */
  ruf18(g) {
    grund(g, k => { himmel18(k, 3.2, 7.1, 'gold', [[-5.6, 6.2, .9], [3.6, 6.1, 1.2], [5.6, 5.2, .8]]); schein(k, -.66, 4.55, 2.9, '255,214,120', .95); k.dot(-.66, 4.72, .62, '#fff3c0'); huegel18(k, x => 4.34 - (x + .5) * (x + .5) * .012 + Math.sin(x * .9) * .06, '#dca45c'); for (const [x, y, s] of [[-4.4, 4.15, .5], [-3.9, 4.2, .4], [-2.6, 4.28, .36], [2.2, 4.25, .42], [3.1, 4.2, .6], [4.2, 4.1, .5]]) baum18(k, x, y, s, '#7f7f34', '#6a4a34'); huegel18(k, x => 3.7 + Math.sin(x * .55 + .6) * .22, '#b3b24a'); huegel18(k, x => 3.1 + Math.sin(x * .45 + 2.2) * .25, '#8fae42'); wiese18(k, 2.9, 'gold', 90, 5);
      k.cut(strasse18(), '#d8bd90', { jit: 0, edge: .05, shade: 0 });
      for (const q of REIHE18) schattenwurf(k, [[q.x - q.w * .5, q.y + .02], [q.x + q.w * .5, q.y + .02], [q.x + q.w * .1, q.y - q.w * .42], [q.x - q.w * 1.0, q.y - q.w * .42]], 'rgba(70,40,80,.36)'); fetzen18(k, -1.2, 1.5, .5, .4); fetzen18(k, .4, .7, .6, -.5); });
    const r = { autos: [], paare: [] }, dunkel = m => { (r.dunkel ??= []).push(m); return m; }, K = (f, z) => put(g, card(12, 7.2, k => { k.g.translate(0, .6); f(k); }, { ...O, px: 150 }), 0, -.6, z);
    dunkel(K(k => { for (const q of [...REIHE18].reverse()) front18(k, q.x, q.y, q.w, SATT[q.n - 1], q.n, q.art); }, 0)); dunkel(K(k => { for (const q of [REIHE18[1], REIHE18[0]]) front18(k, q.x, q.y, q.w, SATT[q.n - 1], q.n, q.art, { nurVorn: true }); }, .42));
    /* beside grandfather nobody sits */ dunkel(put(g, card(1, 1.5, k => { rund(k, -.3, 0, .6, .86, [.06, .06, .2, .2], '#ef7f9f', { edge: .05 }); rund(k, -.2, .9, .4, .26, .1, '#fff1cf', { edge: .04 }); k.line([[-.3, .3], [.3, .3]], '#c95a80', .04); }, { ...O, px: 150 }), px(806), py(612) + 1.66, .08));
    for (const q of REIHE18) { const [d, h, R] = LAMPE18[q.art], w = q.w * 2.4, H2 = q.w * 1.7, m = put(g, card(w, H2, k => { const y = H2 * .5; for (const s of [-1, 1]) { const x = s * d * q.w, a = R * q.w, G = k.g; /* on the road in front of it */ G.save(); G.translate(x * 1.1, y - (h + .1) * q.w); G.scale(1, .3); schein(k, 0, 0, q.w * .55, '255,196,96', .6); G.restore(); schein(k, x, y, Math.min(q.w * .6, H2 * .5), '255,206,96', .6); schein(k, x, y, a * 2.1, '255,226,140', .9); k.dot(x, y, a * .96, '#ffeebb'); } }, { ...O, px: Math.min(260, 190 / q.w) }), q.x, q.y + h * q.w - H2 * .5, q.n < 3 ? .46 + q.n * -.01 : .05 + (14 - q.n) * .002); const t = m.material.map; m.material.dispose(); m.material = new T.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false, blending: 2 }); m.geometry.translate(0, -H2 * .5, 0); m.position.y += H2 * .5; m.visible = false; m.renderOrder = 30 - q.n; /* above the dusk */ r.paare.push(m); }
    /* the sun itself does not get darker */ glanz18(put(g, card(6, 6, k => { schein(k, 0, 3, 2.9, '255,150,70', .55); k.dot(0, 3, .6, '#d9a860'); }, { ...O, px: 50 }), -.66, 4.72 - 3, -1.1), 11);
    /* so near the lamps are larger than what one sees of them */ r.bluete = glanz18(put(g, card(7, 5, k => { schein(k, -.3, 2.55, 1.9, '255,190,100', .26); schein(k, 1.52, 2.55, 1.6, '255,190,100', .22); }, { ...O, px: 50 }), 2.4, -1.05, 1.5), 32); r.bluete.visible = false;
    /* and the child stands in the light of number one */ r.kind = glanz18(put(g, card(2.6, 2.6, k => schein(k, 0, 1.3, 1.25, '255,176,92', .34), { ...O, px: 50 }), px(300), py(560) - 1.3, 1.0), 33); r.kind.visible = false;
    r.pfosten = put(g, card(.3, 1.6, k => k.rect(-.05, 0, .1, 1.5, '#b9824a', { edge: .025 }), O), px(98), py(612), .2); r.schild = schild18(ORT).instanz(g, 1.36, 260); r.schild.position.set(px(98), py(500), .22);
    r.ring = K(k => { for (let i = 0; i < 12; i++) { const a = Math.PI / 2 + (i + .5) / 12 * Math.PI * 2, x = px(392) + Math.cos(a) * 1.25, y = py(566) + Math.sin(a) * .36; (r.l ??= []).push([y, x, Math.sin(a) < 0]); } for (const [y, x, h] of r.l.sort((a, b) => b[0] - a[0])) { schattenei(k, x - .12, y, .2, .04); stuhl18(k, x, y, .26, h); } }, .1);
    return r;
  }
};
let ORT = null;

export function dorf18(ort) {
  if (ort.dorf18) return ort.dorf18; const r = { teile: new Set() }, EIGEN = new Set(), D = {}, LEER = () => ({ stufe: 0, lichter: 'weg', hof: 'ruehr', karte: false, blitz: false, ring: true, topf: false, huhn: false, lampe: 'aus', tuer: 11, roll: 0, daemmer: 0 }), Z = LEER(), LUFT = luft18(); let schuss = '', weg = null, zeit = ort.jetzt ?? 'nachmittag';
  const S = schild18(ort); ORT = ort;
  const gp = gruppe(ort.g); EIGEN.add(gp); gp.visible = false; let gasse = null;
  /* the real street: everything the village has put there so far */
  const strasse = () => { /* from so near horn and socks on the roof would stand out of Lehne's head like two ears */ const kopf = ['lehne18', 'wahl18'].includes(schuss); if (ort.wagen?.horn) ort.wagen.horn.visible = !kopf; if (FERN18.has(schuss)) { gp.visible = false; return; } (gasse ??= gasse18(gp, ort, S)).zeig({ ...Z, zeit, kopf, nah: ['duo18', 'lehne18'].includes(schuss), podest: schuss === 'wahl18' }); };
  /* the bows on the line over the meadow feel a shout */ r.weht = an => gasse?.weht(an);
  r.eigen = q => { EIGEN.add(q); return q; };
  /* a set: its group and what is in it. Built when it is needed */
  r.set = n => D[n] ??= (() => { const g = r.eigen(gruppe(ort.g, SET18[n], 0, 0)); g.visible = false; reseed(1800 + SETS.indexOf(n)); const t = (BAUENN18[n] ?? BAUEN[n] ?? BAUEN18[n] ?? (q => BAUENR[n]?.(q, { grund })))(g, ort, S) ?? {}; t.g = g; return t; })();
  r.licht = s => { const l = ort.licht && JSON.parse(JSON.stringify(FERN18.has(s) ? TON[zeit === 'gold' && Z.daemmer >= .5 && ['foto18', 'schild18', 'ende18'].includes(s) ? 'klar' : zeit === 'gold' && s !== 'rund18' /* the evening of the map is painted into it */ ? 'gold' : SETZEIT[s] ?? 'gold'] : GASSE[zeit] ?? ort.lichter[ort.jetzt])); if (l) Object.assign(ort.licht, l); };
  /* how late it is, see luft18: 0 the golden afternoon. weit: with the sky and the sun in it */ r.daemmer = (p, zack) => { Z.daemmer = p; D.foto18?.stunde(p); D.schild18?.stunde(p); LUFT.setz(p, zack); }; r.weit = (an, nah = false) => { LUFT.art(an ? 'weit' : ['foto18', 'schild18', 'ende18'].includes(schuss) ? 'klar' : 'nah'); r.nah = nah; if (D.ruf18) { D.ruf18.bluete.visible = nah && D.ruf18.paare[0].visible; D.ruf18.kind.visible = !!an && Z.lichter === 'an'; } };
  r.zeit = name => { zeit = name; ort.stunde(name === 'abend' ? 'abend' : name); r.licht(schuss); };
  r.zeig = n => {
    schuss = n?.name ?? n ?? ''; const fern = FERN18.has(schuss); if (fern && !weg) { weg = ort.g.children.filter(q => !EIGEN.has(q) && q.visible); weg.forEach(q => { q.visible = false; }); } else if (!fern && weg) { weg.forEach(q => { q.visible = true; }); weg = null; }
    if (fern) { const t = r.set(schuss); if (schuss === 'tuer18') t.zahlen.visible = Z.stufe >= 3; if (schuss === 'elf18') r.tuer(Z.tuer, Z.roll); t.stunde?.(Z.daemmer); } if (schuss !== 'elf18') { Z.tuer = 11; Z.roll = 0; } einschub = null; for (const q in D) { D[q].g.visible = q === schuss; D[q].g.position.set(SET18[q], 0, 0); D[q].g.scale.setScalar(1); } kleinkram(); strasse(); r.licht(schuss); r.weit(schuss === 'ruf18'); for (const t of r.teile) t.sicht?.(schuss); S.frisch();
  };
  /* everybody at the wheel: then the ring of chairs is on the lorry */
  const kleinkram = () => { if (D.ruf18) { D.ruf18.ring.visible = Z.ring && Z.stufe >= 4; D.ruf18.schild.visible = D.ruf18.pfosten.visible = Z.stufe >= 5; } if (D.zaun18) { D.zaun18.ruehr.visible = Z.hof !== 'funk'; D.zaun18.funk.visible = Z.hof === 'funk'; } if (D.funk18) D.funk18.lampe.visible = Z.lampe === 'waechst'; if (D.tuer18) D.tuer18.zahlen.visible = Z.stufe >= 3; if (D.rund18) { D.rund18.letzter.visible = Z.karte; for (const m of D.rund18.leute) { m.visible = Z.karte; m.position.y = .9; } D.rund18.lehne.visible = false; } };
  /* taken from the bonnet */ r.topf = an => { Z.topf = !!an; strasse(); }; r.ring = an => { Z.ring = !!an; kleinkram(); strasse(); }; r.huhn = an => { Z.huhn = !!an; strasse(); }; r.lampe = w => { Z.lampe = w; kleinkram(); }; r.hof = async w => { Z.hof = w; kleinkram(); };
  /* the door with its number. schief: how crooked the digits are. roll: how far the whole picture is turned. Same picture, other number */
  const TUER = { 1: ROSA, 9: '#7fa9d6', 10: '#e7c35a', 11: '#9a8fc8' };
  r.tuer = (n = 11, roll = 0) => { const t = r.set('elf18'); if (n === null) { if (einschub) r.zeig(schuss); return; } Z.tuer = n; Z.roll = roll; for (const k in t.karten) t.karten[k].visible = +k === n; (t.karten[n] ??= put(t.k, card(18, 13, k => { const G = k.g; G.translate(0, 3.5); himmel18(k, -3.6, 9.6, 'nachmittag', [[-5.6, 5.6, 1.5], [4.6, 5.9, 1.3], [-7.4, 2.9, 1]]); huegel18(k, x => 2.9 + Math.sin(x * .6) * .1, '#84b95c'); k.flat(-9, -3.5, 18, 5.7, '#6fb04a'); k.flat(-9, -.6, 18, 2.4, '#cabfa8'); k.line([[-9, 1.74], [9, 1.74]], '#f4efe0', .09);
    const c = TUER[n]; rund(k, -4.1, .1, 8.2, 3.5, [.4, .4, .3, .3], c, { edge: .1 }); k.cut([[-3.3, 3.5], [3.5, 3.5], [2.7, 6.1], [-2.7, 6.1]], c, { edge: .1 }); k.cut([[-2.7, 3.66], [2.8, 3.66], [2.24, 5.8], [-2.26, 5.8]], '#26424f', { edge: .06 }); k.cut([[-1.9, 3.72], [-1.3, 3.72], [-.5, 5.74], [-1.1, 5.74]], 'rgba(255,255,255,.14)', { edge: 0 }); rund(k, -3.0, .36, 6.0, 3.16, .2, c, { edge: .06 }); k.flat(-4.0, 3.24, 8, .09, 'rgba(255,255,255,.4)'); k.line([[1.8, 3.0], [2.6, 3.0]], '#f4efe0', .17); k.line([[1.8, 2.93], [2.6, 2.93]], 'rgba(60,50,40,.35)', .04);
    zahl18(k, n, 0, .92, 2.3, n === 11 ? .14 : 0); }, { ...O, solid: true, px: 75 }), 0, -6.5, 0)).visible = true; t.k.rotation.z = roll; /* asked for in the middle of another picture it lies in front of that one, until tuer(null) */ if (schuss !== 'elf18' && FERN18.has(schuss)) { einschub = n; t.g.position.set(SET18[schuss], 3 / 6, 2); t.g.scale.set(5 / 6, 5 / 6, 1); t.g.visible = true; D[schuss].g.visible = false; } };
  /* gerade: his head and the picture are turned, and the eleven stands upright */ r.kippt = gerade => { r.tuer(11, gerade ? -.14 : 0); };
  /* two white pictures, then the finished photograph with its white edge */
  r.blitz = async (an = true, zack) => { Z.blitz = !!an; const t = r.set('foto18'); if (an && !zack) { t.blitz.visible = true; await warte(2 * TAKT); } t.blitz.visible = false; t.weiss.visible = Z.blitz; };
  r.stufe = async q => { Z.stufe = q; kleinkram(); strasse(); S.frisch(); };
  /* ---------- the head lights. weg: a bright afternoon | an: one pair after the other from the front to the back | opa: only the first goes out | aus: all others follow. jeder(i) is called for every pair, i 0 to 13 ---------- */
  let einschub = null, knr = 0; let lnr = 0, lende = null, atem = 0; const bei = () => r.set('ruf18'), zeigPaare = p => { const t = bei(); t.paare.forEach((m, i) => { m.visible = !!p[i]; m.scale.setScalar(1); }); t.bluete.visible = !!p[0] && !!r.nah; t.kind.visible = !!p[0] && !r.nah; }, ZIEL = { weg: () => [], an: () => Array(14).fill(1), opa: () => [0, ...Array(13).fill(1)], aus: () => [] };
  /* with every pair that goes out it gets a little darker */ const SPAET = r.spaet = { weg: 0, an: .8, opa: .85, aus: .95 };
  /* schon: called as soon as the light of the lorry is out. Then he says so, and below his words and below what the child types the others follow in one steady beat. Only the last one hesitates. Who leaves the picture does not hear it click any more */
  r.lichter = async (wie = 'an', zack, jeder, schon) => {
    const ich = ++lnr, vor = Z.lichter; Z.lichter = wie; const P = ZIEL[wie](), ende = () => { zeigPaare(P); r.daemmer(SPAET[wie], zack); }; if (zack || wie === 'weg') return ende(); lende = ende; const fort = () => ich !== lnr;
    if (wie === 'an') { const A = []; zeigPaare(A); await warte(.1); for (let i = 0; i < 14; i++) { if (fort()) return; A[i] = 1; zeigPaare(A); bei().paare[i].scale.setScalar(1.35); jeder ? jeder(i) : TON18.klick(1 - i * .045, i); await warte(TAKT); if (fort()) return; bei().paare[i].scale.setScalar(1); await warte((i < 4 ? .25 : .11) - TAKT); } await warte(.3); if (fort()) return; for (const s of [1.14, 1.24, 1.1, 1]) { bei().paare.forEach(m => m.scale.setScalar(s)); await warte(TAKT); if (fort()) return; } }
    if (wie === 'opa') { zeigPaare(ZIEL.an()); ende(); jeder ? jeder(0) : TON18.klick(1.2, -12); await warte(.6); }
    if (wie === 'aus') { const A = ZIEL.opa(); if (vor === 'an') A[0] = 1; zeigPaare(A); Z.daemmer = SPAET.aus; if (A[0]) { await warte(.3); A[0] = 0; zeigPaare(A); TON18.klick(1.2, -12); } await warte(.2); for (let i = 1; i < 14; i++) { if (fort()) return; if (schuss !== 'ruf18') break; A[i] = 0; zeigPaare(A); LUFT.setz(SPAET.opa + (SPAET.aus - SPAET.opa) * i / 13); jeder ? jeder(i) : TON18.klick(1 - i * .04, 1 - i); if (i === 1) { nach(400, () => schon?.()); await warte(.66); } else await warte(i === 12 ? .8 : .22); } }
    if (!fort()) { ende(); lende = null; }
  };
  r.ruhig = () => { lnr++; lende?.(); lende = null; if (Z.karte) { knr++; kleinkram(); if (D.rund18?.fest) D.rund18.letzter.position.y = D.rund18.fest; } }; 
  /* Lehne puts the last chair into the map, and the ring is closed */
  r.karte = async zack => { const ich = ++knr, t = r.set('rund18'), l = t.lehne; Z.karte = true; if (zack) return kleinkram(); t.letzter.visible = false; for (const m of t.leute) m.visible = false; l.visible = true; for (let i = 1; i <= 5; i++) { l.position.y = -3.4 + (t.y + 3.4) * Math.min(1, i / 5) + (i === 5 ? .12 : 0); t.letzter.visible = true; t.letzter.position.y = l.position.y + 2.24; await warte(TAKT); if (ich !== knr) return; } t.letzter.position.y = t.fest ??= 2.55 - 1.2 - .3; fx.klack?.(-.2); /* the rest happens while he already talks */ kreis(ich, t, l); };
  const kreis = async (ich, t, l) => { await warte(.35); if (ich !== knr) return; for (let i = 1; i < 6; i++) { l.position.y = t.y - i * .8; await warte(TAKT); if (ich !== knr) return; } l.visible = false; /* and hardly does the last one stand, there is somebody on every chair */ for (const [i, m] of t.leute.entries()) { m.visible = true; for (const s of [.3, .1, -.03, 0]) { m.position.y = .9 + s; if (s === -.03 && schuss === 'rund18') fx.klack?.(.1 + i * .06); await warte(TAKT * .6); if (ich !== knr) return; } } };
  /* what no bubble may cover: [x0, x1, y0, y1, z, weight] */
  r.schutz = s => { const x = SET18[s]; return ({ schild18: [[x - 2.55, x + 2.55, 2.5, 5.75, -.4, 40]], ende18: [[x - .8, x + 2.3, 3.3, 5.3, -.24, 60]], wissen18: [[x + 2.6, x + 4.3, 1.7, 6.2, 0, 60]], foto18: [[x - 1, x + 1, 1, 6, -.4, 60]], elf18: [[x - 2.2, x + 2.2, 1, 4, 0, 200]], funk18: [[x + 1.1, x + 3, 3, 4.3, -.8, 20], [x + .8, x + 2.3, 1.5, 3.1, 0, 20]], uhr18: [[x + .9, x + 3.7, 2.7, 5.7, -.4, 30]], elfauto18: [[x - 2.2, x + .1, 1.4, 3.1, -.6, 30]], tuer18: Z.stufe >= 3 ? [[x - 4.1, x - 2.7, 1.8, 2.8, 0, 10], [x + 1.6, x + 2.6, 1.8, 2.8, 0, 10]] : [], rund18: [[x - 1.6, x + 2.7, 1.2, 4, 0, 10]], platz18: Z.stufe >= 5 ? [[.2, 2.5, 3.5, 5, .36, 20]] : [] })[s] ?? []; };
  /* who has his feet on the painted road, for the test */ r.aufStrasse = () => { if (schuss !== 'ruf18') return []; const X = SET18.ruf18, L = []; for (const n of ['HELD', 'OPA', 'LEHNE', 'KURZ', 'BRÄUTIGAM', 'BRAUT']) { const f = B.fig[n]; if (f?.g.visible && !(n === 'OPA' && f.g.position.z < .3) /* at the wheel */) L.push([n, f.g.position.x - X, f.g.position.y, .3 * f.g.scale.y]); } for (const t of r.teile) L.push(...t.fuesse?.() ?? []); return L.filter(([, x, y, b]) => aufStrasse18(x - b, y) || aufStrasse18(x + b, y)).map(q => q[0]); };
  r.x = s => SET18[s] ?? 0; r.schuss = () => schuss; r.zustand = () => ({ ...Z, zeit }); r.tick = q => { LUFT.tick(); for (const t of r.teile) t.tick?.(q); };
  const alt = ort.tick; ort.tick = q => { alt?.(q); r.tick(q); };
  r.zurueck = () => { lnr++; lende = null; if (D.ruf18) { Z.lichter = 'weg'; zeigPaare([]); } for (const t of r.teile) t.zurueck?.(); Object.assign(Z, LEER()); LUFT.setz(0, true); knr++; einschub = null; if (D.foto18) D.foto18.weiss.visible = D.foto18.blitz.visible = false; r.zeig(''); if (ort.wagen?.horn) ort.wagen.horn.visible = true; S.zurueck(); for (const k in B.fig) B.fig[k].g.rotation.z = 0; };
  return ort.dorf18 = r;
}
