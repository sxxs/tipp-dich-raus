// Episode 14: the hold of the lorry, cut open towards us. A set of its own on the street (x 210), measured from its own middle: the open hatch is on the left (x -4.4) with the ramp down to the meadow, the wall to the cab on the right.
// In front of it (z 2.2) one lane of meadow is free, there the obedient walk off to the right. Every setter is a state and takes zack last. The people: leute14.js, rain and puddles: regen14.js, things: dinge14.js.
import { card, put, gruppe, reseed, F } from './papier.js';
import { ZEIT, rund, innen, rad, boden, hell, klar, wolke, halme, blume, streu, HOLZ } from './pappe11.js';
import { vonVorn } from './kino12.js';
import { NAH_X, X13 } from './innen13.js';
import { warte } from './uhr.js';
import * as B from './buehne.js';

const TAKT = 1 / 12;
/* how far the first row in the hall is lifted by its belt (set by leute14.js): the real figures there go with it */
export const HUB = { h: 0, hoch: false }, hub14 = n => HUB.h * (HUB.hoch ? { OPA: .5, FRAU: .16, HELD: .36 }[n] ?? .52 : n === 'BRÄUTIGAM' ? .95 : .5); /* hoch: whoever is nearer to the roof has less far to go */
export const X14 = 210, SAAL = X14 + 40;
/* what the hall of faces shows of the sky: above the roof and at the open side */
const HIMMEL = { regen: ['#747a80', '#969b9e', '#5b7f5c'], nachher: ['#3fa9e6', '#a6dcec', '#4f9f35'] };
/* Local places, X14 has to be added to x. sitz: the real figures on their three chairs: y is where their feet hang (their legs dangle before the pile), z before the pile. steh: Lehne and Kurz. liegt: the bridegroom behind his fallen chairs: only head and chest are over the floor, his legs are painted on the card of `kippt`. unten(x): how high the ground is there, meadow, ramp or floor */
export const PLATZ14 = {
  kante: -4.4, wand: 5.2, boden: .62, dach: 6.3, sitzY: 2.95, bahn: 2.2, rampe: [[-4.4, .62], [-6.9, 0]],
  sitz: { HELD: { x: -3.3, y: 2.33, z: .3 }, FRAU: { x: -2.05, y: 2.95, z: .1 }, 'BRÄUTIGAM': { x: -.75, y: 2.15, z: .3 }, OPA: { x: .7, y: 1.55, z: .3 } },
  steh: { LEHNE: { x: 4.45, y: .62, z: .5 }, KURZ: { x: -5.1, y: .45, z: .6 } }, liegt: { x: -3.95, y: 1.35, z: 1.0, dreh: -1.5 }, funk: { x: -4.05, y: 2.75, z: .6 }, stuhl53: { x: -3.85, z: .55 },
  saal: { 'BRÄUTIGAM': { x: SAAL, y: 1.8, z: .3 }, HELD: { x: SAAL - 3.05, y: 2.0, z: .3 }, OPA: { x: SAAL + 1.75, y: .9, z: .3 }, FRAU: { x: SAAL - 1.55, y: 2.3, z: .1 } },
  unten: x => x > -4.4 ? .62 : x < -6.9 ? 0 : .62 * (x + 6.9) / 2.5
};
/* kreis14: the circle from above, on the left the cab, on the right light, glass and sign | rampe14: ramp and hatch from the meadow | kasten14: the whole hold | kante14: the child at the hatch with the radio, the bridegroom | saal14: all faces from the front, a set of its own | fuesse14: below the sign | theke14: the hatch of the van with room for somebody who squats under it */
export const SCHUSS14 = {
  kreis14: [-.6, 7.0, 18.2, -.6, 2.5, 1.5], rampe14: [X14 - 6.2, 3.7, 16.5, X14 - 6.2, 3.3, 0], kasten14: [X14 + .4, 3.8, 13.3, X14 + .4, 3.75, 0], kante14: [X14 - 2.1, 4.3, 11.6, X14 - 2.1, 4.72, 0],
  /* the ramp from nearer: whoever carries, whoever is carried */ trag14: [X14 - 4.7, 4.2, 11.4, X14 - 4.7, 3.86, 0],
  /* the seats, one after the other */ nass14: [-1.35, 4.2, 14.0, -1.35, 3.1, 1.7],
  saal14: [SAAL - .85, 4.75, 12.0, SAAL - .85, 4.75, 0], fuesse14: [2.35, 1.15, 5.8, 2.35, 1.0, 0], theke14: [-2.6, 3.1, 12.4, -2.6, 2.75, 0]
};
for (const n in SCHUSS14) SCHUSS14[n].name = n;
const RAUM = new Set(['rampe14', 'trag14', 'kasten14', 'kante14']);
const S14 = (n, saal) => () => { const p = saal ? PLATZ14.saal[n] : PLATZ14.sitz[n]; return { x: p.x + (saal ? 0 : X14), y: p.y + (saal ? hub14(n) : 0), z: p.z }; };
/* who is in the close pictures. Whatever is not in here stands where Q.platz says */
export const NUR14 = Q => ({
  saal14: Object.fromEntries(['HELD', 'OPA', 'BRÄUTIGAM'].map(n => [n, S14(n, true)])), fuesse14: {}, theke14: Object.fromEntries(['KURZ', 'LEHNE'].map(n => [n, () => Q().platz[n] ?? null]))
});
export const NAH14 = ['trag14', 'kante14', 'saal14', 'fuesse14', 'theke14', 'kasten14', 'nass14'];
/* x0, x1, y0, y1, z, weight, as in regie11.js */
export const schutz14 = Q => {
  const s = Q.schuss, L = [], X = X14; if (s === 'kreis14') L.push([2.6, 3.8, 4.7, 5.9, -.6, 12], [2.0, 2.75, 0, .9, .6, 10], [4.6, 6.6, 0, 2.6, -1, 8]);
  if (s === 'bank13' && Q.draussen && Q.luke !== 'zu') L.push([X13 + 1.75, X13 + 3.3, 1.9, 3.3, -1, 40]); if (s === 'rampe14') { if (Q.block) L.push([X - 13, X - 6.6, 2.2, 4.9, .8, 4]); if (Q.liegt14) L.push([X - 4.3, X - .2, .6, 3.9, 1, 60]); }
  if (['kasten14', 'kante14'].includes(s)) L.push([X - 4.1, X + 3.8, 4.1, 5.9, 0, 5]); if (s === 'kante14') { L.push([X - 3.0, X - 1.35, 4.1, 5.5, .1, 20], [X + .5, X + 1.7, 4.2, 5.7, .3, 30]); if (Q.wolke) L.push([X + .2, X + 2.4, 5.1, 7.0, 1.5, 60], [X - 5.5, X - 3.8, 4.8, 6.5, 1.5, 60]); }
  if (s === 'rampe14' && Q.hell) L.push([X - 11.1, X - 9.3, 1.2, 3.4, 5, 80]); if (s === 'trag14' && Q.dichtGetragen) L.push([X - 6.3, X - 4.3, 1.6, 5, .6, 50]);
  if (s === 'nass14') L.push([-2.2, .2, 1, 2.6, 1.8, 40]);
  if (s === 'saal14') L.push([SAAL - 3.8, SAAL + 3.8, 3.4, 5.6, .3, 8], [SAAL - .8, SAAL + .8, 3.2, 5.7, .3, 40]); if (s === 'saal14' && Q.wolke) L.push([SAAL + 1.4, SAAL + 3.6, 5.1, 7.0, 1.5, 60]);
  if (s === 'theke14' || s === 'klappe13') L.push([-4.8, -2.8, 2, 3.9, -1.1, 14]); if (Q.hockt14) L.push([-4.6, -2.3, 0, 2.5, .6, 90]);
  if (s === 'socken13') L.push([NAH_X - 1.4, NAH_X + 1.4, 0, 2.2, 0, 60]); if (s === 'fuesse14') L.push([1, 4.5, 0, 1.6, 0, 60]); return L;
};

/* ---------- the light of a picture, asked for after the shot. hell: after the rain ---------- */
const LICHT = {
  rampe: { himmel: ['#f2f6f8', '#bcc6b8', 2.7], warm: ['#ffe0b0', 5, 3.4, 3.4, 3.8], kalt: ['#dce9f5', 8, -4.4, 5, 3.6], spot: ['#e9f0f4', 20] },
  kasten: { himmel: ['#ecebe6', '#b8a288', 2.6], warm: ['#ffd9a6', 9, 1.4, 4.4, 4.6], kalt: ['#cfe2f6', 17, -5, 4.2, 3.2], spot: ['#f4ead8', 13] },
  kante: { himmel: ['#eeedea', '#b8a48c', 2.55], warm: ['#ffd9a6', 7, 2.2, 4.4, 4.2], kalt: ['#cfe2f6', 15, -3.4, 4.6, 3.0], spot: ['#f4ead8', 14] },
  saal: { himmel: ['#b9c4d2', '#77706f', 2.0], warm: ['#ffd9a6', 3, 1.4, 4.4, 4.6], kalt: ['#b7d0ee', 15, -5.4, 4.6, 3.2], spot: ['#d5e0ea', 8] },
  saalhell: { himmel: ['#fffaf0', '#e8c48c', 3.0], warm: ['#ffdf8a', 26, -4.8, 5.0, 4.2], kalt: ['#fff4dc', 9, 3, 5, 3.8], spot: ['#fff0c4', 28] },
  kastenhell: { himmel: ['#fff6e2', '#c9a878', 2.5], warm: ['#ffd58a', 22, -4.4, 4.0, 3.6], kalt: ['#fff0d0', 6, 3, 5, 3.6], spot: ['#ffe9b8', 22] },
  rampehell: { himmel: ['#ffffff', '#f2f0cc', 2.9], warm: ['#fff0b8', 13, -4.2, 4.6, 4.4], kalt: ['#e6f6ff', 5, 3, 5, 3.6], spot: ['#fff0c4', 28] },
  bank: { himmel: ['#eceff2', '#b09a92', 2.15], warm: ['#ffd9a6', 7, -1.6, 3.2, 3.8], kalt: ['#d6e6f6', 15, 2.4, 3.4, 2.8], spot: ['#f2ede4', 15] }, bankhell: { himmel: ['#fffaf0', '#e0c0a8', 2.6], warm: ['#ffe6b0', 14, 2.4, 3.4, 3.0], kalt: ['#e6f6ff', 5, -3, 4, 3.6], spot: ['#fff0c8', 22] },
  huhn: { himmel: ['#fffaf0', '#e0c8a8', 2.7], warm: ['#ffe6b0', 10, 2, 3.4, 4.2], kalt: ['#e6f6ff', 6, -3.8, 4, 3.6], spot: ['#fff0c8', 22] }
};
const FUER = { rampe14: 'rampe', trag14: 'rampe', kasten14: 'kasten', kante14: 'kante', saal14: 'saal', bank13: 'bank', socken13: 'kasten' };
export function licht14(schuss, an) { const o = B.st.ort(); if (!o?.licht) return; const n = FUER[schuss]; if (!n) return; Object.assign(o.licht, JSON.parse(JSON.stringify(LICHT[an ? { rampe: 'rampehell', bank: 'bankhell', saal: 'saalhell' }[n] ?? 'kastenhell' : n]))); }

/* a wooden wall of planks, cool from the left */
const bretter = (k, x, y, w, h, hellL = .2) => { k.flat(x, y, w, h, '#b98d5c'); for (let q = y, i = 0; q < y + h; q += .46, i++) { k.flat(x, q, w, Math.min(.44, y + h - q), ['#c39767', '#b78a58', '#be9262'][i % 3]); k.line([[x, q], [x + w, q]], '#8f6a42', .025); for (let j = 0; j < 3; j++) k.line([[x + w * ((i * .37 + j * .33) % 1), q + .2], [x + w * ((i * .37 + j * .33) % 1) + .7, q + .22]], 'rgba(110,74,40,.28)', .018); } const G = k.g, l = G.createLinearGradient(x, 0, x + w, 0); l.addColorStop(0, `rgba(226,240,250,${hellL})`); l.addColorStop(.35, 'rgba(60,40,30,.12)'); l.addColorStop(1, 'rgba(40,24,20,.42)'); G.fillStyle = l; G.fillRect(x, y, w, h); const o = G.createLinearGradient(0, y + h, 0, y + h * .55); o.addColorStop(0, 'rgba(40,24,20,.42)'); o.addColorStop(1, 'rgba(40,24,20,0)'); G.fillStyle = o; G.fillRect(x, y, w, h); };

export function laderaum14(ort) {
  if (ort.laderaum14) return ort.laderaum14; const r = {}, g = gruppe(ort.g, X14, 0, 0), Z = { wetter: ort.zeit === 'nachher' ? 'nachher' : 'regen', stuhl53: false, kippt: false, sonne: false, schuss: '' }; let nr = 0; g.visible = false;

  /* ---------- outside: one landscape for each weather, drawn when it is needed ---------- */
  const land = {}, draussen = w => { for (const n in land) land[n].visible = n === w; if (land[w]) return; const Q = ZEIT[w], G = land[w] = gruppe(g); reseed(2010);
    put(G, card(40, 13, k => { const c = k.g, l = c.createLinearGradient(0, 11, 0, 2); l.addColorStop(0, Q.himmel[0]); l.addColorStop(1, Q.himmel[1]); c.fillStyle = l; c.fillRect(-20, 0, 40, 13);
      if (w === 'regen') for (let i = 0; i < 16; i++) wolke(k, -19 + i * 2.4 + streu(-.4, .4), 8.4 + (i % 2) * .7, streu(1.7, 2.4), i % 3 ? Q.wolke : '#98a3ad'); else for (const [x, y, a] of [[-13.5, 7.9, 1.6], [-8.5, 9.4, 1.2], [-2.2, 8.2, 1.2], [6, 7.6, 1.5]]) wolke(k, x, y, a, Q.wolke);
      const h = (f, q) => { const P = [[-20, 0]]; for (let x = -20; x <= 20.1; x += .5) P.push([x, f(x)]); P.push([20, 0]); k.cut(P, q, { jit: 0, shade: 0, edge: .03 }); }; h(x => 3.6 + Math.sin(x * .4) * .5, Q.fern[0]); h(x => 2.8 + Math.sin(x * .33 + 2) * .4, Q.fern[1]); for (const x of w === 'regen' ? [-10.6, -9.7, -6.3, 7] : [-14.4, -13.5, 3, 7] /* nothing sticks up behind the helmet of Kurz */) { k.rect(x - .05, 2.6, .1, .9, '#8a7050', { edge: .015, shade: 0 }); k.ell(x, 3.7, .5, .56, Q.fern[2], { n: 14, edge: .03, shade: 0 }); } h(x => 2.0 + Math.sin(x * .7) * .13, Q.fern[2]); }, { cast: false, solid: true, px: 40 }), -4, -1.2, -6);
    boden(G, 40, 17, k => { const c = k.g, l = c.createLinearGradient(0, 17, 0, 0); l.addColorStop(0, Q.gras[1]); l.addColorStop(.4, Q.gras[0]); l.addColorStop(1, Q.gras[2]); c.fillStyle = l; c.fillRect(-20, 0, 40, 17); for (let i = 0; i < 290; i++) { const x = streu(-19, 19), y = streu(1, 15); k.kurve([[x - .16, y], [x + .16, y], [x + .1, y + .5], [x - .04, y + .34]], i % 2 ? Q.gras[2] : Q.gras[1], { edge: 0, shade: 0 }); if (Q.glitzer && i % 3 === 0) k.dot(x + .3, y, .06, '#ffffff', .16); if (i % 7 === 0) k.dot(x, y + .2, .055, ['#fffdf0', '#ffe27a', '#f6c8dc'][i % 3], .13); }
      if (Q.glitzer) { c.fillStyle = Q.schatten; c.beginPath(); c.moveTo(-4.6, 10.4); c.lineTo(9.6, 10.4); c.lineTo(9.6, 8.1); c.lineTo(-5.6, 8.1); c.fill(); } }, -4, 11, 0, { solid: true, px: 48 });
    put(G, card(18, .46, k => { for (let q = -8.8; q < 8.8; q += streu(.25, .7)) halme(k, q, streu(.07, .13), streu(.12, .34), i2++ % 2 ? Q.gras[2] : Q.gras[0]); for (let i = 0; i < 6; i++) blume(k, streu(-8, 8), streu(.14, .28), .055, '#fffdf0'); }, { cast: false, px: 80 }), -8, 0, 3.1); }; let i2 = 0;

  /* ---------- the box ---------- */
  reseed(2020); const K = gruppe(g), W = 9.6, MX = .4;
  put(K, card(10.6, 6.4, k => { bretter(k, -5.3, 0, 10.6, 6.4, .34); for (const x of [-3.2, 0, 3.2]) { k.rect(x - .09, 0, .18, 6.4, '#a67c4e', { edge: .02 }); } for (const y of [1.5, 3.9]) { k.flat(-5.3, y, 10.6, .1, '#8d9299'); for (let i = 0; i < 16; i++) k.dot(-4.6 + i * .61, y + .05, .028, '#4d5057'); } }, { cast: false, solid: true, px: 70 }), .5, .6, -1.9);
  boden(K, W, 3.1, k => { k.flat(-W / 2, 0, W, 3.1, '#a98a63'); for (let i = 0; i < 7; i++) k.line([[-W / 2, i * .46], [W / 2, i * .46]], '#7d6040', .03); const G = k.g, l = G.createLinearGradient(-W / 2, 0, 0, 0); l.addColorStop(0, 'rgba(232,244,252,.55)'); l.addColorStop(1, 'rgba(232,244,252,0)'); G.fillStyle = l; G.fillRect(-W / 2, 0, W, 3.1); }, MX, 1.15, .62, { solid: true });
  /* the edge of the cut: roof, floor, wall to the cab, rear light, wheels, and the dark below */
  put(K, card(12, 7.6, k => { const x = q => q - 1.2; k.flat(x(-4.4), 0, 9.9, .5, '#3c3f46');
    rund(k, x(-4.55), .3, 10.1, .34, .05, '#e6e0d0'); k.line([[x(-4.45), .47], [x(5.4), .47]], '#b9b2a0', .04); rund(k, x(-4.62), 6.3, 10.2, .4, [.04, .06, .12, .12], '#e6e0d0'); k.line([[x(-4.5), 6.5], [x(5.45), 6.5]], '#b9b2a0', .04); rund(k, x(5.2), .3, .38, 6.4, .05, '#e6e0d0');
    rund(k, x(5.6), .4, 1.6, 4.4, [.05, .1, .5, .05], '#8fa88f'); rund(k, x(5.9), 2.4, 1.2, 1.6, .1, '#24414d', { edge: .03 }); k.rect(x(5.62), 4.9, .12, 1.0, '#6b6f76', { edge: .02 });
    rund(k, x(-4.6), .72, .16, .5, .05, '#e2543f', { edge: .025 }); k.dot(x(-4.52), 1.0, .035, '#ffd0c0'); for (const q of [-2.5, 3.4]) { k.g.fillStyle = '#2c2a30'; k.g.beginPath(); k.g.arc(x(q), .32, .62, 0, Math.PI); k.g.fill(); rad(k, x(q), .42, .52, '#cfc9ba'); } }, { cast: false, px: 90 }), 1.2, 0, 1.2);
  /* the ramp lies on the edge: two planks with strips against slipping */
  put(K, card(3.4, 1.5, k => { k.cut([[1.45, .34], [1.45, .62], [-1.45, .1], [-1.45, .0]], '#8a6238', { edge: .035 }); k.cut([[1.5, .56], [1.5, 1.16], [-1.05, .58], [-1.5, .06]], HOLZ, { edge: .04 }); for (let i = 0; i < 6; i++) { const x = -1.12 + i * .47, y = .1 + (x + 1.45) * .19; k.line([[x, y + .04], [x + .36 - (x + 1.1) * .13, y + .5]], '#8a6238', .06); } }, { cast: false, px: 120 }), -5.72, -.02, .42);
  /* the hatch is rolled up under the roof: that is what the chairs do not fit under */
  const rolle = put(gruppe(K, -4.37, 6.3, 1.22), card(.8, .8, k => { rund(k, -.25, .06, .5, .62, .2, '#9fb0bd', { edge: .04 }); for (const y of [.24, .42]) k.line([[-.13, y], [.13, y]], '#6f8390', .03); }, { cast: false, px: 120 }), 0, -.64, 0).parent;
  r.zittert = async ruhe => { for (const y of [.09, -.06, .07, -.05, .06, -.04, .04, -.02, 0]) { K.position.y = y; if (!await ruhe(TAKT)) break; } K.position.y = 0; };
  r.wackelt = async ruhe => { for (const w of [.42, -.3, .24, -.16, .08, 0]) { rolle.rotation.z = w; if (!await ruhe(TAKT)) break; } rolle.rotation.z = 0; };
  /* from out in the sun it is dark in there */
  const dunkel = klar(put(K, card(9.6, 5.8, k => { const G = k.g, l = G.createLinearGradient(-4.8, 0, 1, 0); l.addColorStop(0, 'rgba(46,30,34,.22)'); l.addColorStop(.35, 'rgba(46,30,34,.46)'); l.addColorStop(1, 'rgba(40,24,30,.6)'); G.fillStyle = l; G.fillRect(-4.8, 0, 9.6, 5.8); }, { cast: false, px: 40 }), .55, .55, 1.12)); dunkel.visible = false;
  /* where the sun comes in */
  const keil = klar(put(K, card(6.6, 5.6, k => { const G = k.g, l = G.createLinearGradient(-3.3, 0, 3, 0); l.addColorStop(0, 'rgba(255,232,150,.78)'); l.addColorStop(.6, 'rgba(255,220,130,.34)'); l.addColorStop(1, 'rgba(255,214,120,0)'); G.fillStyle = l; G.beginPath(); G.moveTo(-3.3, 0); G.lineTo(-3.3, 5.4); G.lineTo(3.0, 1.0); G.lineTo(2.2, 0); G.fill(); }, { cast: false, px: 60 }), -1.1, .62, -1.84)); keil.visible = false;
  const keilB = klar(boden(K, 7, 2.6, k => { const G = k.g, l = G.createLinearGradient(-3.5, 0, 3, 0); l.addColorStop(0, 'rgba(255,238,160,.95)'); l.addColorStop(1, 'rgba(255,220,130,0)'); G.fillStyle = l; G.beginPath(); G.moveTo(-3.5, 0); G.lineTo(3, .5); G.lineTo(2.2, 2.4); G.lineTo(-3.5, 2.6); G.fill(); }, -.9, 1.1, .635)); keilB.visible = false;

  /* chair fifty-three, waiting by itself */
  const s53 = gruppe(g, PLATZ14.stuhl53.x, .62, PLATZ14.stuhl53.z); put(s53, card(1.5, 1.8, k => { vonVorn(k, 0, 0, 0, 1.05); k.rect(-.19, 1.2, .38, .22, F.creme, { edge: .018 }); k.text('53', 0, 1.24, .19, F.tusche); }, { px: 170, cast: false }));

  /* three chairs lie about, two legs stand up. Everything rolls, nothing bangs */
  const um = gruppe(g, -2.55, .77, 1.08), SOCKE = '#8fc6ea', umS = [[-1.0, .5, 1.75], [.15, .28, -1.5], [1.5, .55, 2.6]].map(([x, y, w], i) => { const q = gruppe(um, x, y, i * .03 - .1); put(q, card(1.3, 1.7, k => vonVorn(k, 0, .05, i, .95), { px: 130, cast: false }), 0, -.75, 0); q.rotation.z = w; q.userData.w = w; q.userData.x = x; return q; });
  const beine = gruppe(um, -.75, 0, .12); put(beine, card(1.9, 3.1, k => { for (const s of [-1, 1]) { const x = s * .34; k.cut([[x - .24, 0], [x + .24, 0], [x + .2, 1.75], [x - .2, 1.75]], '#6c58a0', { edge: .045 }); k.line([[x, .1], [x, 1.6]], '#5a4888', .026); k.kurve([[x - .19, 1.66], [x + .19, 1.66], [x + .2, 2.1], [x + s * .1 + .24, 2.5], [x + s * .14 + .1, 2.86], [x + s * .14 - .1, 2.86], [x + s * .06 - .24, 2.46], [x - .2, 2.1]], SOCKE, { edge: .042 }); for (const [a, b] of [[-.07, 1.86], [.1, 2.0], [-.06, 2.2], [.1, 2.36], [-.04, 2.54]]) k.dot(x + a + s * .05, b, .045, '#fff'); if (s > 0) k.ell(x + .2, 2.8, .1, .12, '#f0c3a0', { edge: .026, n: 12 }); } }, { px: 150, cast: false })); um.visible = false;

  /* ---------- all faces from the front: only the back wall, the roof and the floor ---------- */
  const A = gruppe(ort.g, SAAL, 0, 0); A.visible = false; reseed(2050);
  put(A, card(15, 8, k => { bretter(k, -7.5, 0, 15, 8, 0); for (const x of [-4.8, -1.6, 1.6, 4.8]) k.rect(x - .1, 0, .2, 8, '#a67c4e', { edge: .02 }); const G = k.g, l = G.createRadialGradient(0, 4, .5, 0, 4, 7); l.addColorStop(0, 'rgba(255,236,190,.28)'); l.addColorStop(1, 'rgba(40,24,20,.4)'); G.fillStyle = l; G.fillRect(-7.5, 0, 15, 8); }, { cast: false, solid: true, px: 60 }), 0, -.4, -2.6);
  put(A, card(15, .6, k => { rund(k, -7.6, .1, 15.2, .6, .05, '#e6e0d0'); for (let i = 0; i < 12; i++) k.dot(-6.9 + i * 1.25, .3, .05, '#b9b2a0'); }, { cast: false, px: 60 }), 0, 6.35, .9); put(A, card(15, 1.3, k => { k.flat(-7.5, 0, 15, .78, '#3c3f46'); rund(k, -7.6, .72, 15.2, .4, .05, '#e6e0d0'); k.line([[-7.4, .92], [7.4, .92]], '#b9b2a0', .04); }, { cast: false, px: 60 }), 0, -.55, .95); const strahl = klar(put(A, card(9, 7.4, k => { const G = k.g, l = G.createLinearGradient(-4.5, 7, 2, 0); l.addColorStop(0, 'rgba(255,240,170,.75)'); l.addColorStop(1, 'rgba(255,226,140,0)'); G.fillStyle = l; G.beginPath(); G.moveTo(-4.5, 7.4); G.lineTo(-1.6, 7.4); G.lineTo(4.4, 0); G.lineTo(-1.8, 0); G.fill(); }, { cast: false, px: 50 }), -1.2, -.2, -2.4)); strahl.visible = false;
  /* above the roof and beside the open side one sees the weather. Both skies are there, one of them is shown */
  const FEN = {}; for (const w of ['regen', 'nachher']) { const q = FEN[w] = gruppe(A), [a, b, c] = HIMMEL[w]; put(q, card(30, 3.2, k => { k.flat(-15, 0, 30, 3.2, a); if (w === 'nachher') for (const [x, y, s] of [[-7, .2, 1], [3.6, .35, .9]]) wolke(k, x, y, s, '#ffffff'); else for (let i = 0; i < 12; i++) wolke(k, -14 + i * 2.6, .5 + (i % 2) * .5, 1.5, i % 2 ? '#8f9ba8' : '#77848f'); }, { cast: false, solid: true, px: 40 }), 0, 6.72, .82); put(q, card(9, 9.5, k => { const G = k.g, l = G.createLinearGradient(0, 9.5, 0, 2); l.addColorStop(0, a); l.addColorStop(1, b); G.fillStyle = l; G.fillRect(-4.5, 0, 9, 9.5); k.cut([[-4.5, 0], [4.5, 0], [4.5, 2.5], [2, 2.9], [-1, 2.6], [-4.5, 3]], c, { edge: .03, shade: 0 }); if (w === 'nachher') wolke(k, 2.2, 6.2, 1, '#ffffff'); }, { cast: false, solid: true, px: 40 }), -9.86, -1.2, .8); }
  put(A, card(.5, 8, k => { rund(k, -.17, 0, .34, 7.6, .05, '#e6e0d0'); k.line([[.02, .2], [.02, 7.4]], '#b9b2a0', .04); }, { cast: false, px: 60 }), -5.3, -.6, 1.1);
  /* the sun comes in from the left, in four pictures */
  let sn = 0; const faellt = async () => { const ich = ++sn; for (const q of [.25, .7, 1.06, 1]) { if (ich !== sn) break; strahl.scale.set(q, q, 1); strahl.position.x = -1.2 - 4 * (1 - q); await warte(TAKT); } strahl.scale.set(1, 1, 1); strahl.position.x = -1.2; };

  /* ---------- the last picture: his socks hang from three chairs, behind them the wood of the hold ---------- */
  const N = gruppe(ort.g, NAH_X, 0, 0); N.visible = false; put(N, card(11, 7.5, k => { bretter(k, -5.5, 0, 11, 7.5, .1); for (const [y, s] of [[-.5, 2.1], [1.55, 2.1]]) { vonVorn(k, -.1, y, y > 0 ? 1 : 0, s); } k.flat(-5.5, 0, 11, .02, '#000'); }, { cast: false, solid: true, px: 70 }), 0, -2.4, -.92); put(N, card(4, 1, k => { k.rect(-1.5, .2, 3, .34, '#b9773a', { edge: .05 }); k.line([[-1.3, .38], [1.3, .38]], '#d9a066', .04); }, { cast: false, px: 120 }), 0, 3.05, .1);
  const wiese13 = () => { const I = ort.nacht13?.innen, q = I?.zehG?.parent?.parent; return q ? q.children.filter(m => m.isMesh) : []; }, KIPP = [];

  r.g = g;
  const auf = () => { const s = Z.schuss, da = RAUM.has(s), hell = Z.wetter === 'nachher'; g.visible = da; A.visible = s === 'saal14'; for (const w in FEN) FEN[w].visible = w === Z.wetter; N.visible = s === 'socken13' && !!ort.regen14; for (const m of wiese13()) m.visible = !N.visible; if (da) draussen(Z.wetter); dunkel.visible = hell && s === 'rampe14'; s53.visible = Z.stuhl53; keil.visible = keilB.visible = strahl.visible = Z.sonne; um.visible = Z.kippt; keineBeine(Z.kippt && !!B.fig['BRÄUTIGAM'].g.rotation.z); };
  /* while he lies there his legs are the ones on the card */
  let ohne = false; const keineBeine = an => { const f = B.fig['BRÄUTIGAM']; if (!f?.sitzbein || !an && !ohne) return; ohne = an; f.sitzbein.visible = !an && !!f.sitzend; for (const b of f.beine) b.visible = !an && !f.sitzend; };
  r.sicht = s => { Z.schuss = s; auf(); if (ort.schilder) ort.schilder.position.x = 7; /* no box today, the sign stands where it belongs */ };
  r.wetter = (w, zack) => { Z.wetter = w; auf(); };
  r.sonne = (an, zack) => { Z.sonne = !!an; auf(); if (an && !zack && A.visible) faellt(); };
  r.wippt = y => { K.position.y = y; }; // the springs of the lorry
  r.stuhl53 = an => { Z.stuhl53 = !!an; auf(); };
  /* he goes over to the left, wood on wood; about 1.1 s */
  const liegen = () => { umS.forEach(q => { q.position.x = q.userData.x; q.rotation.z = q.userData.w; }); beine.visible = true; beine.scale.y = 1; beine.rotation.z = 0; };
  r.kippt = (an, zack) => { const ich = ++nr; Z.kippt = !!an; auf(); liegen(); if (zack || !an) return; return (async () => { for (let i = 0; i < 13; i++) { if (ich !== nr) return; const p = Math.min(1, i / 8), e = 1 - (1 - p) * (1 - p); umS.forEach((q, j) => { q.position.x = q.userData.x + (1 - e) * 1.8; q.rotation.z = q.userData.w + (1 - e) * (j % 2 ? 2 : -2.4); }); /* his legs flip up out of the pile, about the hip */ beine.visible = i > 3; beine.scale.y = [.15, .6, 1.1, 1][i - 4] ?? 1; beine.rotation.z = i > 8 ? [.16, -.1, .05, 0][i - 9] ?? 0 : 0; await warte(TAKT); } liegen(); })(); };
  r.tick = n => { if (Z.kippt && Z.schuss !== '') { const f = B.fig['BRÄUTIGAM']; if (f.g.rotation.z) keineBeine(true); } };
  r.zustand = () => ({ wetter: Z.wetter, s53: +Z.stuhl53, kippt: +Z.kippt, sonne: +Z.sonne });
  r.zurueck = () => { nr++; Object.assign(Z, { wetter: ort.zeit === 'nachher' ? 'nachher' : 'regen', stuhl53: false, kippt: false, sonne: false, schuss: '' }); liegen(); auf(); };
  r.zurueck(); return ort.laderaum14 = r;
}
