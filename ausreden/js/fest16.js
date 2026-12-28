// Episode 16: the evening party on the meadow of act 2. The ring of chairs, two strings of paper lanterns that drip, the shoes nobody sees, the house with somebody behind the curtain, the lights in the cars, the watch at the lamp; and shots, light and places for all pictures of the episode.
// Every setter is a state and takes zack last, a movement returns a promise. Birds: voegel16.js, people: leute16.js, glockenspiel, bars and pictures from close by: dinge16.js.
import * as T from 'three';
import { card, put, gruppe, reseed } from './papier.js';
import { boden, hell, hof, streu } from './pappe11.js';
import { vonVorn, vonHinten } from './kino12.js';
import { stuhl } from './wiese11.js';
import { fx } from './ton.js';
import { warte } from './uhr.js';
import * as B from './buehne.js';

export const TAKT16 = 1 / 12, LOW16 = new URLSearchParams(location.search).has('low');
const TAKT = TAKT16, O = { cast: false };
/* sets of their own, far to the right of everything the street has had before */
export const X16 = 430, SET16 = { auto: X16, schuhe: X16 + 32, gesichter: X16 + 60, hand: X16 + 90, himmel: X16 + 122, seite: X16 + 154 };
/* bars and lanterns: never red, never green, those belong to the traffic light */
export const TON16 = ['#ffd83d', '#ff9f43', '#ff8fb4', '#8ed0ff', '#3fd0c4', '#c2a2f5', '#fff0c4', '#e6b04a'];
/* cream shoes: brighter than anything else on the ground */
export const SCHUH16 = '#fff3d6', SCHUH16B = '#cdb98e';

/* where things are. sitze: the eight chairs a bar can land on, x and z; the first four stand in front, seats towards us. huhn: beside whoever holds chair 53 */
export const PLATZ16 = {
  mitte: { x: .8, z: 3.0 }, tisch: { x: -3.9, z: 2.0, h: 1.06 }, schuhe: { x: 3.18, z: 5.12 }, kopfloch: { x: .74, z: 5.25 },
  sitze: [[-1.5, 5.0], [.06, 5.0], [1.62, 5.0], [3.18, 5.0], [-4.35, 3.5], [-3.1, 4.3], [7.0, 3.3], [6.2, 4.35]],
  fenster: { x: 6.87, y: 3.62, z: -2.6 }, trittbrett: { x: -2.6, z: 1.1, y: .32 }, uhr: { x: 3.42, y: 2.35, z: -.5 }, huhn: x => ({ x: x + 1.35, z: 1.5 }), stuhl53: { x: 4.7, z: 4.9 }
};
const TI = PLATZ16.tisch;
/* the dance: everybody in one row, so that all eight bars are seen. leute: x, z | hand: on which side the bar is, 0 for whoever has one alone | reihe: the queue */
export const TANZ16 = {
  haupt: { HELD: [-5.12, 1.7], OPA: [-3.5, 1.2], LEHNE: [5.55, 1.1], KURZ: [7.05, 1.2] }, leute: [[-2.5, 1.0], [-1.65, .35], [-.8, .35], [3.95, .35], [4.8, .35], [7.35, .35], [-4.5, .0], [.05, .0], [3.1, .0], [8.2, .35]],
  hand: [-1, 1, -1, 1, -1, 1, 0, 0, 0, -1], reihe: [3, 7, 1, 2, 5, 6, 0]
};
export const SCHUSS16 = {
  /* abend16: everything from the side | tisch16: glockenspiel and whoever is busy with it | chor16: the same from further away, with the edge of the van and the birds on it | funk16, weiss16: child and radio | weg16: the couple comes out of the dark | ring16: all faces | opa16 | tanz16: low, everybody | hammer16: only the little hammers */
  abend16: [-3.0, 4.4, 23.6, -3.0, 3.9, 0], tisch16: [TI.x + .55, 2.95, 8.9, TI.x + .55, 2.5, 1.5], chor16: [TI.x + 1.5, 3.3, 12.4, TI.x + 1.5, 3.0, 1.5], funk16: [.4, 2.5, 8.0, .4, 2.3, 1.2], weiss16: [.1, 2.5, 7.4, .1, 2.35, 1.2], weg16: [3.3, 3.0, 12.6, 3.3, 2.85, 1],
  ring16: [1.0, 4.8, 18.8, 1.0, 2.7, 1], opa16: [-.8, 3.0, 6.4, -.8, 2.95, 1], tanz16: [1.1, 2.1, 19.3, 1.1, 3.4, 1.5], stuhl16: [PLATZ16.stuhl53.x - .2, 2.6, 11.8, PLATZ16.stuhl53.x - .2, 2.15, 4.6], hammer16: [TI.x, 2.05, 4.9, TI.x, 1.95, 2.0],
  schlange16: [-.75, 3.2, 14.6, -.75, 2.55, 1], nah16: [.6, 2.35, 5.4, .6, 2.2, 1.2], bank16: [-2.6, 2.5, 8.0, -2.6, 2.3, 1.2], fenster16: [2.2, 3.4, 17.2, 2.2, 3.05, 0],
  auto16: [SET16.auto, 3.1, 11.5, SET16.auto, 2.9, 0], schuhe16: [SET16.schuhe, 1.55, 6.6, SET16.schuhe, 1.35, 0], gesichter16: [SET16.gesichter, 2.45, 9.1, SET16.gesichter, 2.45, 0], hand16: [SET16.hand, 2.0, 7.0, SET16.hand, 2.0, 0], himmel16: [SET16.himmel, 4.2, 13, SET16.himmel, 4.2, 0], seite16: [SET16.seite, 2.22, 8.3, SET16.seite, 2.22, 0]
};
for (const n in SCHUSS16) SCHUSS16[n].name = n;
export const FERN16 = new Set(['auto16', 'schuhe16', 'gesichter16', 'hand16', 'himmel16', 'seite16']);
export const NAH16 = [...FERN16, 'tisch16', 'chor16', 'funk16', 'weiss16', 'opa16', 'stuhl16', 'hammer16', 'nah16', 'bank16', 'fenster16'];
/* who is in which picture, and where; Q: the state of the scene. A picture that is not in here shows everybody where he stands */
export const NUR16 = Q => {
  const wo = n => Q().platz?.[n] ?? null, da = n => () => wo(n), fest = (n, x, z, y = 0) => () => wo(n) ? { x, y, z } : null, S = () => Q().szene16 ?? Q().szene, vorn = n => { const p = wo(n); return p ? { x: p.x, y: 0, z: 3.2 } : null; }, leer = {};
  const tisch = { OPA: fest('OPA', TI.x - 1.5, 1.35), HELD: fest('HELD', TI.x + 1.75, 1.9), KURZ: fest('KURZ', TI.x + 2.95, 1.3), LEHNE: fest('LEHNE', TI.x + 4.0, .9), 'BRÄUTIGAM': () => null, BRAUT: () => null };
  const tanzt = () => ['toene', 'tanzen', 'starr', 'freut'].includes(Q().leute16) || Q().toene16 === 'verteilt', T = n => () => { const p = wo(n), h = TANZ16.haupt[n]; return p && h && tanzt() ? { x: h[0], y: 0, z: h[1] } : p; }, alle = { HELD: T('HELD'), OPA: T('OPA'), LEHNE: T('LEHNE'), KURZ: T('KURZ'), 'BRÄUTIGAM': da('BRÄUTIGAM'), BRAUT: da('BRAUT') };
  return {
    ring16: alle, tanz16: { ...alle, /* the two dance in front of the others */ 'BRÄUTIGAM': () => vorn('BRÄUTIGAM'), BRAUT: () => vorn('BRAUT') }, schlange16: { OPA: fest('OPA', TI.x - 1.15, 1.35) },
    tisch16: tisch, chor16: { ...tisch, 'BRÄUTIGAM': fest('BRÄUTIGAM', TI.x + 5.6, .9), BRAUT: () => null }, hammer16: leer,
    funk16: { HELD: da('HELD'), OPA: da('OPA'), KURZ: () => { const p = wo('KURZ'); return p && p.x < 2.6 ? p : null; } }, weiss16: { HELD: da('HELD'), OPA: da('OPA') },
    weg16: { HELD: fest('HELD', 1.2, 1.5), OPA: fest('OPA', -.35, 1.1), 'BRÄUTIGAM': da('BRÄUTIGAM'), BRAUT: da('BRAUT'), KURZ: () => { const p = wo('KURZ'); return p ? { x: 2.55, y: 0, z: 1.0 } : null; } },
    opa16: { OPA: da('OPA') }, stuhl16: { LEHNE: () => wo('LEHNE') && !Q().waechter16 ? { x: PLATZ16.stuhl53.x - 1.75, y: 0, z: 4.3 } : wo('LEHNE') ? { x: PLATZ16.stuhl53.x - 1.25, y: 0, z: 4.4 } : null }, nah16: { HELD: fest('HELD', .6, 1.2) },
    bank16: { HELD: da('HELD'), OPA: da('OPA') }, fenster16: { HELD: da('HELD'), OPA: da('OPA') },
    auto16: leer, schuhe16: leer, gesichter16: leer, hand16: leer, himmel16: leer, seite16: leer
  };
};
/* what no strip and no bubble may cover, in the measures of regie11.js: x0, x1, y0, y1, z, weight */
export const schutz16 = Q => {
  const s = Q.schuss, L = [], TK = [TI.x - .95, TI.x + 1.05, 1.0, 2.5, TI.z, 50]; if (['tisch16', 'chor16'].includes(s)) L.push(TK); if (s === 'hammer16') L.push([...TK.slice(0, 5), 90]);
  if (s === 'ring16') { L.push([PLATZ16.schuhe.x - .4, PLATZ16.schuhe.x + .4, 0, .5, PLATZ16.schuhe.z, 6]); if (['ausholen', 'haende', 'prost', 'herz', 'freut'].includes(Q.leute16)) L.push([-3.6, 5.2, 2.3, 4.7, .4, 16]); }
  if (s === 'ampel11') L.push([3.9, 6.1, 4.6, 5.65, -.5, 14]); if (s === 'weg16') L.push([-1.4, 1.2, 4.3, 5.3, -1, 14]); if (s === 'tanz16') L.push([-3.5, 5, .6, 4.4, 1, 30]); if (s === 'opa16') L.push([-1.9, .3, 1.4, 3.0, 1.3, 40]); if (s === 'stuhl16') L.push([PLATZ16.stuhl53.x - .7, PLATZ16.stuhl53.x + .7, .6, 2.5, 4.9, 60]);
  if (s === 'bank16') L.push([-2.95, -2.3, .3, 1.3, 1.3, 60], [-4.4, -2.8, 2.3, 4.1, 1, 40]); if (s === 'fenster16') L.push([6.2, 7.5, 2.8, 4.7, -2.6, 90], [-3.8, -1.2, .4, 3.6, 1.2, 30]); if (s === 'abend16') L.push([-16, -.5, 3.0, 5.3, -1, 8], [PLATZ16.schuhe.x - .5, PLATZ16.schuhe.x + .5, 0, .6, 5, 6]);
  const X = { auto16: ['auto', -4.6, 4.6, 1.8, 4.9], schuhe16: ['schuhe', -2.4, 2.4, .1, 2.5], gesichter16: ['gesichter', -5, 5, .8, 3.3], hand16: ['hand', -2.6, 2.6, .9, 3.6], seite16: ['seite', -2.7, .45, .2, 2.6] }[s]; if (X) L.push([SET16[X[0]] + X[1], SET16[X[0]] + X[2], X[3], X[4], 0, 60]); return L;
};

/* ---------- light: one warm lamp for all lanterns, the red one of the traffic light, and that is all. What is dark is painted dark ---------- */
const LICHT = {
  fest: { himmel: ['#d6c6ff', '#6d4f96', 1.62], warm: ['#ffc98a', 24, .2, 3.8, 5.0], kalt: ['#ff5a48', 3.4, 2.6, 5.6, 3.6], spot: ['#f0dcff', 16] },
  abend: { himmel: ['#d6c6ff', '#6d4f96', 1.6], warm: ['#ffc98a', 46, 5.4, 4.6, 6.4], kalt: ['#ff5a48', 4, 8.4, 5.6, 2.6], spot: ['#f0dcff', 14] },
  ring: { himmel: ['#dccdff', '#76559c', 1.85], warm: ['#ffc98a', 44, -.4, 4.6, 7.0], kalt: ['#ffb878', 26, 6.2, 4.4, 6.2], spot: ['#f3e2ff', 22] },
  nah: { himmel: ['#dccdff', '#7d5a9c', 1.75], warm: ['#ffc98a', 13, 1.8, 3.6, 4.0], kalt: ['#ff7a5e', 2.4, 3.6, 4.6, 2.6], spot: ['#f3e2ff', 16] },
  /* the lamp shines on one cheek, the face keeps its own colour */ rot: { himmel: ['#e8dcf6', '#8a6286', 1.85], warm: ['#ff3d28', 10, 3.3, 4.0, 1.7], kalt: ['#d8c6ff', 4, -3, 3, 3.6], spot: ['#fff0e2', 13] },
  spaet: { himmel: ['#c3b4f4', '#54397c', 1.35], warm: ['#ffc98a', 9, .2, 3.8, 5.0], kalt: ['#ff5a48', 4, 4.6, 5.6, 2.6], spot: ['#e6d6ff', 12] },
  fenster: { himmel: ['#cdbff6', '#66488c', 1.6], warm: ['#ffcf74', 26, 1.6, 3.4, 2.6], kalt: ['#ffb870', 6, -2.4, 3.8, 5.0], spot: ['#ffe6bc', 16] },
  set: { himmel: ['#f0e6ff', '#a588c4', 2.0], warm: ['#ffd9a0', 12, 1.8, 3.6, 4.2], kalt: ['#c9b4ff', 5, -3.4, 3.4, 3.6], spot: ['#fff0e0', 14] }
};
const FUER = { abend16: 'abend', tisch16: 'fest', chor16: 'fest', funk16: 'nah', weiss16: 'nah', weg16: 'fest', ring16: 'ring', schlange16: 'ring', opa16: 'nah', tanz16: 'ring', stuhl16: 'fest', hammer16: 'nah', nah16: 'rot', bank16: 'nah', fenster16: 'fenster', ampel11: 'fest', auto16: 'set', schuhe16: 'set', gesichter16: 'set', hand16: 'set', himmel16: 'set', seite16: 'set' };
/* spaet: in the last scene most lanterns have less left to shine at */
export function licht16(name, spaet) { const o = B.st.ort(); if (!o?.licht || !FUER[name]) return; let n = FUER[name]; if (spaet && ['fest', 'ring', 'abend'].includes(n)) n = 'spaet'; Object.assign(o.licht, JSON.parse(JSON.stringify(LICHT[n]))); o.licht16 = n; }

/* ---------- drawings the other files need too ---------- */
/* a card that shines by itself and has soft edges */
export const leucht16 = (m, a = 1) => { const t = m.material.map; m.material.dispose(); m.material = new T.MeshBasicMaterial({ map: t, transparent: true, opacity: a, depthWrite: false, side: T.DoubleSide }); m.castShadow = m.receiveShadow = false; return m; };
export const matt16 = m => { m.material.bumpScale = 0; m.receiveShadow = false; return m; };
export const glanz16 = (k, x, y, r, farbe, a) => { const l = k.g.createRadialGradient(x, y, r * .05, x, y, r); l.addColorStop(0, `rgba(${farbe},${a})`); l.addColorStop(.4, `rgba(${farbe},${a * .38})`); l.addColorStop(1, `rgba(${farbe},0)`); k.g.fillStyle = l; k.g.fillRect(x - r, y - r, 2 * r, 2 * r); };
const LAMPE = [['#ffd23f', '255,214,90'], ['#ffa24a', '255,170,90'], ['#ff94b8', '255,150,190'], ['#55d6cc', '110,226,214'], ['#fff0c0', '255,240,190']];
/* a round paper lantern, x and y its middle */
export function lampion16(k, x, y, r, i, licht = true) {
  const [c, h] = LAMPE[i % 5], G = k.g; if (licht) glanz16(k, x, y, r * 2.7, h, .55); k.line([[x, y + r * 1.02], [x, y + r * 1.3]], '#c9b4e0', r * .07);
  k.ell(x, y, r, r * .94, c, { edge: r * .06, n: 26, shade: 0 }); G.save(); G.beginPath(); G.ellipse(x, y, r * .96, r * .9, 0, 0, 7); G.clip(); const l = G.createRadialGradient(x, y - r * .1, 0, x, y, r); l.addColorStop(0, 'rgba(255,255,236,.95)'); l.addColorStop(.45, 'rgba(255,250,214,.42)'); l.addColorStop(1, 'rgba(120,50,60,.2)'); G.fillStyle = l; G.fillRect(x - r, y - r, 2 * r, 2 * r);
  G.strokeStyle = 'rgba(120,60,60,.3)'; G.lineWidth = r * .045; for (const q of [-.62, -.32, 0, .32, .62]) { G.beginPath(); G.ellipse(x, y + q * r, r * Math.sqrt(1 - q * q), r * .12, 0, Math.PI, 0); G.stroke(); } G.restore();
  for (const s of [-1, 1]) k.rect(x - r * .3, y + s * r * .93 - r * .07, r * .6, r * .14, '#5a3a63', { edge: 0 });
}
/* where the lanterns of a string hang: from left to right with a sag */
export const schnur16 = (x0, y0, x1, y1, n, tief) => Array.from({ length: n }, (_, i) => { const p = (i + .5) / n; return [x0 + (x1 - x0) * p, y0 + (y1 - y0) * p - Math.sin(p * Math.PI) * tief]; });
export const SCHUHE16 = (k, x, y, s, innenraum = true) => { const q = P => P.map(([a, b]) => [x + a * s, y + b * s]); for (const d of [-.52, .5]) { const e = P => q(P.map(([a, b]) => [a + d, b])); k.kurve(e([[-.42, 0], [.42, 0], [.5, .12], [.4, .3], [.08, .4], [-.02, .62], [-.42, .64], [-.46, .3]]), SCHUH16, { edge: .035 * s }); k.kurve(e([[-.45, -.02], [.46, -.02], [.5, .1], [-.46, .1]]), SCHUH16B, { edge: 0, shade: 0 }); if (innenraum) k.kurve(e([[-.4, .55], [-.02, .53], [-.05, .66], [-.4, .68]]), '#6d5566', { edge: 0, shade: 0 }); for (let i = 0; i < 3; i++) k.line(e([[-.02 + i * .11, .47 - i * .06], [.1 + i * .11, .36 - i * .045]]), '#9a7bb8', .045 * s); } };

export function fest16(ort) {
  if (ort.fest16) return ort.fest16; const g = ort.g, r = {}, Z = { lampions: 'still', haus: 'dunkel', uhr: false, auto: 5, weg: false, schuss: '' }; let hn = 0, an = 0, un = 0, tn = 0; reseed(5100);
  /* what the street has to put away tonight: the old folding table, its chair with the vest, the flower tub with the radio, the pile */
  const F = gruppe(g);

  /* ---------- the strings: from the roof of the van to the traffic light, one behind the people and one in front. Two cards each, for swinging ---------- */
  const REIHE = [[-1.2, 5.3, 2.6, 5.85, 5, .5, .35, .29], [-4.4, 6.0, 6.2, 6.1, 5, .75, 3.4, .33]], SCHNUR = [], TROPF = [];
  REIHE.forEach(([x0, y0, x1, y1, n, tief, z, rad], j) => {
    const L = schnur16(x0, y0, x1, y1, n, tief), mx = (x0 + x1) / 2, w = x1 - x0 + 1.6; SCHNUR.push([0, 1].map(s => { reseed(5110 + j); return leucht16(put(F, card(w, 3, k => { const P = []; for (let i = 0; i <= 24; i++) { const p = i / 24; P.push([x0 + (x1 - x0) * p - mx, y0 + (y1 - y0) * p - Math.sin(p * Math.PI) * tief - 3.9 + .02]); } k.line(P, '#8f78b8', .035); L.forEach(([x, y], i) => { const d = s ? (i % 2 ? .13 : -.13) : 0; k.g.save(); k.g.translate(x - mx, y - 3.9); k.g.rotate(d); lampion16(k, 0, -rad * 1.3, rad, i + j * 2); k.g.restore(); }); }, { ...O, px: 100 }), mx, 3.9, z)); }));
    L.forEach(([x, y], i) => { if (j || i % 2 === 0) TROPF.push([x, y - rad * 2.35, z + .02]); });
  });
  /* the drops: three of them take turns through all lanterns */
  const tropf = Array.from({ length: LOW16 ? 1 : 3 }, (_, i) => { const m = hell(put(F, card(.16, .5, k => { k.kurve([[0, .48], [.05, .16], [0, .04], [-.05, .16]], '#e2f2ff', { edge: 0, shade: 0 }); }, { ...O, px: 140 }))); m.visible = false; m.userData.t = i * 9; return m; });
  /* light on the grass, below the lanterns */
  const flecken = leucht16(boden(F, 14, 7, k => { const G = k.g; for (const [x, z, a, i, s] of [[-1.5, 5.2, 1.4, 0, .34], [3.18, 1.9, 1.5, 4, .62], [3.4, 4.8, 1.3, 1, .3], [-3.6, 4.4, 1.4, 2, .26], [.5, 3.6, 2.2, 0, .3], [4.9, 3.0, 1.4, 3, .26], [-1.2, 1.8, 1.3, 4, .24], [1.3, 5.7, 1.2, 1, .26]]) { G.save(); G.translate(x, 0); G.scale(1, .5); glanz16(k, 0, z / .5, a, LAMPE[i][1], s); G.restore(); } }, .8, 7.2, .03, { px: 44 })); flecken.renderOrder = 1;

  /* ---------- the ring of chairs. Eight of them stand alone, because later something falls on them ---------- */
  /* in the dance it stands behind the people, so that one sees legs and bars and not backs of chairs */ const HINTEN = matt16(put(F, card(9.4, 1.7, k => { for (let i = 0; i < 7; i++) if (i !== 3) vonHinten(k, -3.9 + i * 1.3, i); }, { ...O, px: 84 }), 1.1, 0, .54));
  const RECHTS = matt16(put(F, card(1.6, 2.2, k => { k.g.save(); k.g.scale(-1, 1); stuhl(k, 0, 0, .8); k.g.restore(); }, { ...O, px: 100 }), 6.35, 0, 2.0));
  const SI = r.sitze = PLATZ16.sitze.map(([x, z], i) => { reseed(5140 + i); const q = gruppe(F, x, 0, z); matt16(put(q, card(1.6, 2.0, k => { if (i < 4) vonVorn(k, 0, 0, i, 1.0); else { k.g.save(); if (i > 5) k.g.scale(1, 1); else k.g.scale(-1, 1); stuhl(k, 0, 0, .82); k.g.restore(); } }, { ...O, px: 120 }))); q.h = i < 4 ? .8 : .88; return q; });
  const schuhe = put(F, card(1.1, .5, k => SCHUHE16(k, 0, .03, .5), { px: 220, cast: false }), PLATZ16.schuhe.x, 0, PLATZ16.schuhe.z); matt16(schuhe); schuhe.material.emissive?.set('#6a5c48'); schuhe.material.emissiveMap = schuhe.material.map; schuhe.material.emissiveIntensity = 1;
  let wa = []; r.wackel = i => { if (SI[i]) wa.push([SI[i], 0]); };

  /* ---------- far away everything is an outline ---------- */
  const schleier = leucht16(put(F, card(31.4, 6.4, k => { k.g.fillStyle = 'rgba(24,10,44,.58)'; k.g.fillRect(-15.7, 0, 31.4, 6.4); const l = k.g.createLinearGradient(12.6, 0, 15.7, 0); k.g.globalCompositeOperation = 'destination-out'; l.addColorStop(0, 'rgba(0,0,0,0)'); l.addColorStop(1, 'rgba(0,0,0,1)'); k.g.fillStyle = l; k.g.fillRect(12.6, 0, 3.2, 6.4); const m = k.g.createLinearGradient(0, 5, 0, 6.4); m.addColorStop(0, 'rgba(0,0,0,0)'); m.addColorStop(1, 'rgba(0,0,0,1)'); k.g.fillStyle = m; k.g.fillRect(-15.7, 5, 31.4, 1.4); }, { ...O, px: 24 }), -21.9, 0, -.98)); schleier.renderOrder = -1;
  /* five lights, from right to left: van, lorry, three cars */
  const AL = [[-1.35, 2.55, .6], [-6.95, 2.6, .55], [-12.0, 1.62, .62], [-14.2, 1.62, .62], [-16.4, 1.62, .62]].map(([x, y, s]) => { const q = gruppe(F, x, y, -.94); const m = put(q, hof(s * 2.2, '255,206,120', .55), 0, 0, 0); put(q, leucht16(card(s * 1.7, s * 1.1, k => { k.kurve([[-s * .7, .06], [s * .7, .06], [s * .56, s], [-s * .56, s]], '#ffd98a', { edge: 0, shade: 0 }); }, { ...O, px: 100 })), 0, -s * .5, .01); m.renderOrder = 1; return q; });
  const autos = n => AL.forEach((m, i) => { m.visible = Z.schein && i >= 5 - n; });
  /* shown only while the last scene plays; 5: all on, 0: everybody sleeps */
  r.autolicht = async (n, zack) => { const ich = ++an; Z.schein = n !== null; const von = Z.auto; Z.auto = n ?? 5; if (zack || n === null || von <= n) return autos(Z.auto); for (let i = von; i >= n; i--) { autos(i); if (i < von) fx.klack?.(-.1 - (5 - i) * .12); await warte(.42); if (ich !== an) return; } };

  /* ---------- the house. Behind the curtain somebody sways to a dance nobody can hear ---------- */
  const FX = PLATZ16.fenster, H = gruppe(F, 6.87, 3.06, -2.6), W = .92, HH = 1.38, HB = {};
  const umriss = (k, x, y, s, c) => { k.kurve([[-.5, 0], [.5, 0], [.44, .34], [.2, .56], [-.2, .56], [-.44, .34]].map(([a, b]) => [x + a * s, y + b * s]), c, { edge: 0, shade: 0 }); k.ell(x, y + .82 * s, .32 * s, .33 * s, c, { n: 22, edge: 0, shade: 0 }); k.ell(x + .03 * s, y + 1.2 * s, .16 * s, .14 * s, c, { n: 16, edge: 0, shade: 0 }); };
  const flaeche = (n, draw, w = W + .14, h = HH + .1, z = 0) => { reseed(5170); const m = HB[n] = leucht16(put(H, card(w, h, draw, { ...O, px: 130 }), 0, 0, z)); return m; };
  flaeche('dunkel', k => { k.flat(-W / 2, .02, W, HH, '#1b1236'); for (const s of [-1, 1]) { k.g.fillStyle = 'rgba(150,126,196,.34)'; k.g.fillRect(s < 0 ? -W / 2 : .08, .02, W / 2 - .08, HH); } k.line([[0, .02], [0, HH]], '#4a3a6c', .05); k.line([[-W / 2, .78], [W / 2, .78]], '#4a3a6c', .05); });
  flaeche('schatten', k => { k.flat(-W / 2, .02, W, HH, '#e9b468'); const l = k.g.createLinearGradient(0, 0, 0, HH); l.addColorStop(0, 'rgba(120,60,60,.5)'); l.addColorStop(.6, 'rgba(255,230,170,.35)'); k.g.fillStyle = l; k.g.fillRect(-W / 2, .02, W, HH); });
  const tanzt = HB.tanzt = leucht16(put(H, card(1, 1.4, k => umriss(k, 0, 0, .74, 'rgba(92,46,66,.8)'), { ...O, px: 130 }), 0, .04, .006)); tanzt.renderOrder = 1;
  const falten = HB.falten = leucht16(put(H, card(W + .14, HH + .1, k => { for (let i = 0; i < 7; i++) { k.g.fillStyle = `rgba(${i % 2 ? '255,240,206' : '150,90,80'},.2)`; k.g.fillRect(-W / 2 + i * W / 7, .02, W / 7 * .7, HH); } k.line([[0, .02], [0, HH]], '#7a4a4a', .045); }, { ...O, px: 100 }), 0, 0, .012)); falten.renderOrder = 2;
  flaeche('licht', k => { k.flat(-W / 2, .02, W, HH, '#ffd667'); glanz16(k, 0, .75, .8, '255,250,214', .95); k.line([[0, .02], [0, HH]], '#a5713a', .05); k.line([[-W / 2, .78], [W / 2, .78]], '#a5713a', .05); });
  /* open: two wings to the sides, lamp light, and only the outline of a round old lady with a bun */
  flaeche('fenster', k => { for (const s of [-1, 1]) { k.cut([[s * W / 2, .02], [s * (W / 2 + .5), -.0 + .12], [s * (W / 2 + .5), HH + .1], [s * W / 2, HH]].map(([a, b]) => [a, b + .02]), '#efe0c4', { edge: .02 }); k.cut([[s * (W / 2 + .06), .14], [s * (W / 2 + .43), .22], [s * (W / 2 + .43), HH - .02], [s * (W / 2 + .06), HH - .1]], '#ffe9a6', { edge: 0 }); } k.flat(-W / 2, .02, W, HH, '#ffdc70'); glanz16(k, 0, .9, .85, '255,252,224', 1); umriss(k, .02, .02, 1.0, '#5e3148'); }, W + 1.3, HH + .3, .02);
  const hofK = put(H, hof(2.3, '255,206,110', .62), 0, .75, -.02), schein = leucht16(boden(F, 12, 4.6, k => { const G = k.g; G.beginPath(); G.moveTo(3.3, 4.6); G.lineTo(4.7, 4.6); G.lineTo(3.0, .2); G.lineTo(-5.8, .2); G.closePath(); const l = G.createLinearGradient(4, 4.4, -2.4, .4); l.addColorStop(0, 'rgba(255,214,120,.6)'); l.addColorStop(.55, 'rgba(255,200,110,.3)'); l.addColorStop(1, 'rgba(255,190,110,.06)'); G.fillStyle = l; G.filter = 'blur(3px)'; G.fill(); G.filter = 'none'; }, 2.8, 2.6, .035, { px: 40 })); schein.renderOrder = 1;
  const hausAuf = () => { const w = Z.haus; for (const n in HB) HB[n].visible = n === w || w === 'schatten' && ['tanzt', 'falten'].includes(n); hofK.visible = w === 'licht' || w === 'fenster'; schein.visible = hofK.visible; ort.vorhang.visible = false; };
  r.haus = async (w = 'dunkel', zack) => { const ich = ++hn, vor = Z.haus; Z.haus = w; if (zack || vor === w) return hausAuf(); if (w === 'licht') { fx.klick?.(.4); for (const an of [true, false, true]) { Z.haus = an ? 'licht' : 'dunkel'; hausAuf(); await warte(an ? .12 : .08); if (ich !== hn) return; } Z.haus = 'licht'; return hausAuf(); } if (w === 'fenster') { fx.knarz?.(.4); HB.fenster.scale.x = .72; hausAuf(); await warte(TAKT * 2); if (ich === hn) HB.fenster.scale.x = .9; await warte(TAKT); HB.fenster.scale.x = 1; return; } hausAuf(); };
  r.mund = () => [FX.x, FX.y + .5, FX.z];

  /* ---------- the watch of Kurz at the pole of the lamp ---------- */
  const U = gruppe(F, PLATZ16.uhr.x, PLATZ16.uhr.y, PLATZ16.uhr.z); put(U, card(.7, 1.3, k => { k.rect(-.1, .02, .2, 1.2, '#7a5a3c', { edge: .025 }); for (const y of [.12, .24, 1.0]) k.dot(0, y, .022, '#3b2a20'); k.ell(0, .62, .27, .27, '#d8dee2', { edge: .035, n: 24 }); k.dot(0, .62, .2, '#fffdf2'); for (let i = 0; i < 12; i++) k.dot(Math.sin(i * .5236) * .165, .62 + Math.cos(i * .5236) * .165, .012, '#3a3340'); k.line([[0, .62], [-.075, .72]], '#2a2230', .035); k.line([[0, .62], [.02, .77]], '#2a2230', .024); }, { ...O, px: 240 }), 0, -1.2, 0); U.position.y += 1.1;
  r.uhr = async (an, zack) => { const ich = ++un; Z.uhr = !!an; U.visible = Z.uhr; U.rotation.z = 0; if (zack || !an) return; fx.klick?.(.2); for (const a of [.3, -.22, .15, -.09, .05, 0]) { U.rotation.z = a; await warte(TAKT * 1.5); if (ich !== un) return; } };

  /* ---------- the wind of all the wings, and a sneeze that has to be waited for ---------- */
  r.lampions = w => { Z.lampions = w; };
  ort.wagen.glockenspiel.visible = false; // it stands on the folding table tonight
  /* the signs of the road works step aside, or nobody would ever see the window. They go back where they were */
  let schildX = null; const schilder = an => { const q = ort.schilder?.position; if (!q) return; if (an) { if (q.x !== 10.3) { schildX = q.x; q.x = 10.3; } } else if (schildX !== null) { q.x = schildX; schildX = null; } };
  r.sicht = s => { Z.schuss = s; schilder(!!s); const nah = ['funk16', 'weiss16', 'opa16', 'nah16', 'hammer16'].includes(s); /* near, a chair in front would be a wall */ SI.forEach((m, i) => { m.visible = !(nah || ['tisch16', 'chor16', 'stuhl16', 'bank16', 'weg16', 'fenster16', 'ampel11'].includes(s) || s === 'tanz16'); }); RECHTS.visible = s !== 'tanz16'; schuhe.visible = SI[2].visible; SCHNUR[1].forEach(m => { m.userData.da = !(nah || ['tisch16', 'bank16', 'stuhl16'].includes(s)); if (!m.userData.da) m.visible = false; }); if (SCHNUR[1][0].userData.da) SCHNUR[1][0].visible = true; /* at once, not with the next beat */ flecken.material.color.setScalar(s === 'tanz16' ? 2.2 : 1); schleier.visible = !/^(kabine|huhn)11$/.test(s); };
  r.tick = n => { tn++; HINTEN.position.z = ['toene', 'tanzen', 'starr', 'freut'].includes(ort.leute16?.zustand().wie) ? -.2 : .54; const w = Z.lampions, bild = w === 'schaukeln' ? tn >> 1 & 1 : w === 'halt' ? 0 : (tn / 14 | 0) & 1 && !LOW16 ? 0 : 0; SCHNUR.forEach((p, j) => { p.forEach((m, i) => { m.visible = i === bild && m.userData.da !== false; m.rotation.z = w === 'schaukeln' ? Math.sin(tn * .9 + j) * .035 : 0; m.position.y = 3.9 + (w === 'still' ? Math.round(Math.sin(tn * .08 + j) * 2) * .012 : 0); }); });
    if (w !== 'halt') tropf.forEach((m, i) => { const t = m.userData.t++ % 27, p = TROPF[(m.userData.t / 27 * 5 + i * 3 | 0) % TROPF.length]; if (t === 0 || !m.p) m.p = p; m.visible = t < 9 && (m.p[2] < 3 || SCHNUR[1][0].userData.da !== false); const y = m.p[1] - (t < 3 ? 0 : (t - 3) ** 2 * .13); m.scale.y = t < 3 ? .5 + t * .15 : 1; m.position.set(m.p[0], Math.max(.05, y - .3), m.p[2]); if (y < .3) m.visible = false; });
    if (Z.haus === 'schatten') { tanzt.position.x = Math.sin(tn * .26) * .13; tanzt.rotation.z = -Math.sin(tn * .26) * .12; }
    wa = wa.filter(q => { const [m, i] = q; m.rotation.z = [.16, -.13, .09, -.06, .03, 0][i] ?? 0; return ++q[1] < 7; }); };
  r.zustand = () => ({ haus: Z.haus, uhr: Z.uhr, auto: Z.schein ? Z.auto : null, lampions: Z.lampions });
  r.zurueck = () => { schilder(false); hn++; an++; un++; wa = []; HINTEN.position.z = .54; SI.forEach(m => { m.rotation.z = 0; }); Object.assign(Z, { lampions: 'still', haus: 'dunkel', uhr: false, auto: 5, schein: false }); autos(5); U.visible = false; HB.fenster.scale.x = 1; hausAuf(); r.sicht(''); };
  r.zurueck(); return ort.fest16 = r;
}
