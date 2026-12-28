// Episode 16: the ten people from the cars as a crowd that is glad without a sound, eight faces full of cream, and the bride. She is seen for the first time and never says a word.
// A person is one card per posture, drawn when it is needed for the first time. Nothing moves in this crowd by itself but the dance and the snoring. Setters are states, zack last, a movement returns a promise.
// braut is called while buehne.js is loading: nothing of fest16.js, voegel16.js or dinge16.js may be used outside of functions here.
import * as T from 'three';
import { card, put, gruppe, reseed, F } from './papier.js';
import { Figur } from './figuren.js';
import { greift, gesicht, mienen, miene, bogen, handgruppen, aufrecht } from './figuren11.js';
import { rund, innen } from './pappe11.js';
import { LEUTE, rumpfBild, kopfOhne, gesichtBild, armBild, kopfBild } from './leute11.js';
import { fx } from './ton.js';
import { warte } from './uhr.js';
import * as B from './buehne.js';
import { PLATZ16, SET16, TANZ16, TAKT16, TON16, glanz16, matt16 } from './fest16.js';
import { offen16, platte16, sahne16, kirsche16, torte16 } from './dinge16.js';

/* ---------- the bride ---------- */
const WEISS = '#fffaf2', WEISS2 = '#d9cfe6', BRAUN = '#cf9063', BRAUN2 = '#ab6d45', HAAR = '#4a2f36', STIEFEL = '#f2bd22', STIEFEL2 = '#b98516';
export function braut(parent) {
  const f = new Figur(parent, 'BRAUT', { x: 0, z: 1 }); f.headY = 2.36; f.kopfH = 3.7; f.scheitel = 3.78; const B0 = f.body, Z = { torte: 'weg', finger: false, lacht: false, dreht: false }; let zeit = 0;
  const greif = (l, r) => ({ ...greift('BRAUT', 'L', ...l), ...greift('BRAUT', 'R', ...r) }), RUHE = greif([-.62, 1.02], [.62, 1.02]);
  /* rubber boots, one card each: she trips along beside him */
  f.beine = [-1, 1].map(s => put(B0, card(1.1, 1.1, k => { k.cut([[s * .1, .4], [s * .27, .4], [s * .28, .95], [s * .08, .95]], BRAUN, { edge: .03 }); k.kurve([[s * .03, .02], [s * .5, .02], [s * .52, .17], [s * .36, .27], [s * .35, .56], [s * .05, .56], [s * .06, .26]], STIEFEL, { edge: .035 }); k.line([[s * .06, .06], [s * .48, .06]], STIEFEL2, .05); k.line([[s * .07, .49], [s * .34, .49]], STIEFEL2, .035); k.line([[s * .27, .3], [s * .27, .44]], '#ffe58a', .035); }, { px: 150 }), 0, 0, -.02));
  const schleier = put(B0, card(2.2, 3.1, k => { const p = k.kurve([[-.3, 2.95], [.3, 2.95], [.62, 2.2], [.74, 1.1], [.86, .12], [.4, .2], [0, .08], [-.4, .2], [-.86, .12], [-.74, 1.1], [-.62, 2.2]], '#f3ecff', { edge: .025 }); innen(k, p, () => { for (const x of [-.5, -.25, .25, .5]) k.line([[x * .5, 2.8], [x * 1.4, .2]], '#d8cbee', .025); }); }, { px: 90 }), 0, .74, -.08);
  /* the dress: three tiers like the cake, and it ends where the boots begin */
  f.rock = put(B0, card(2.2, 1.5, k => { for (const [y, w, h] of [[.02, .84, .5], [.38, .66, .5], [.74, .48, .5]]) { const p = k.kurve([[-w, y + .05], [-w * .6, y], [-w * .2, y + .05], [w * .2, y], [w * .6, y + .05], [w, y], [w * .8, y + h], [-w * .8, y + h]], WEISS, { edge: .032 }); innen(k, p, () => { for (let i = -3; i < 4; i++) k.line([[i * w * .25, y + h], [i * w * .31, y]], WEISS2, .022); }); k.line(bogen([[-w * .95, y + .1], [-w * .4, y + .07], [w * .3, y + .1], [w * .95, y + .07]]), WEISS2, .03); } }, { px: 160 }), 0, .46, .01);
  put(B0, card(1.2, 1.1, k => { const p = k.kurve([[-.3, .04], [.3, .04], [.4, .5], [.38, .74], [.22, .82], [0, .7], [-.22, .82], [-.38, .74], [-.4, .5]], WEISS); innen(k, p, () => { for (const y of [.2, .36, .52]) k.line(bogen([[-.4, y], [0, y - .06], [.4, y]]), WEISS2, .022); }); for (const y of [.18, .32, .46]) k.dot(0, y, .028, '#e6c36a'); k.rect(-.31, .02, .62, .09, '#e8dcf6', { edge: .02 }); }, { px: 170 }), 0, 1.6, .03);
  put(B0, card(.5, .5, k => k.kurve([[-.13, .02], [.13, .02], [.12, .36], [-.12, .36]], BRAUN, { edge: .028 })), 0, 2.16, .032);
  f.arm('armL', -.4, 1.94, .15, .5, WEISS, { w: .118, haut: BRAUN }); f.arm('armR', .4, 1.94, .21, .5, WEISS, { w: .118, haut: BRAUN });
  /* no ring: a nut, as large as it was on the wheel */ { const u = f.armR.userData; put(u.E, card(.4, .4, k => { const s = r => Array.from({ length: 6 }, (_, i) => [Math.cos(i * 1.047) * r, .2 + Math.sin(i * 1.047) * r]); k.cut(s(.095), '#c7d0d8', { edge: .02, shade: 0 }); k.dot(0, .2, .04, '#6d5560'); k.line([[-.05, .25], [.03, .27]], '#fff', .018); }, { cast: false, px: 220 }), .05, u.hand.position.y - .16, .05); }
  const H = f.head; H.position.set(0, 2.36, .14);
  gesicht(f, G => {
    put(G, card(1.7, 1.5, k => { for (const s of [-1, 1]) { k.ell(s * .46, .5, .085, .13, BRAUN2, { edge: .025, n: 12 }); k.dot(s * .49, .36, .05, '#fff6d8'); } k.kurve([[-.26, .05], [0, -.04], [.26, .05], [.46, .46], [.42, .92], [0, 1.16], [-.42, .92], [-.46, .46]], BRAUN); for (const s of [-1, 1]) k.dot(s * .29, .34, .09, 'rgba(236,96,90,.34)'); for (const [x, y] of [[-.13, .46], [.12, .47], [-.2, .42], [.2, .41]]) k.dot(x, y, .014, BRAUN2); }, { px: 160 }));
    for (const s of [-1, 1]) f.auge(s * .2, .62, .165, BRAUN2); f.braue(-.21, .87, .19, HAAR, .05); f.braue(.21, .87, .19, HAAR, .05); f.muender(0, .2, .6, .09); mienen(f, .2, .22, .09, true); put(G, card(.3, .3, k => k.kurve([[-.06, .05], [.06, .05], [.05, .15], [0, .24], [-.05, .15]], BRAUN2, { edge: .018 })), 0, .33, .12); f.sagMund('zu');
  });
  put(H, card(1.5, 1.3, k => { k.ell(.02, .86, .27, .24, HAAR, { edge: .032, n: 18 }); k.line(bogen([[-.14, .92], [.04, .98], [.2, .84]]), '#6d4a50', .03); k.kurve([[-.5, .12], [-.4, .3], [-.12, .42], [.2, .36], [.42, .28], [.5, .1], [.52, .42], [.3, .68], [0, .74], [-.32, .68], [-.53, .42]], HAAR, { edge: .032 }); k.line(bogen([[-.34, .5], [-.05, .6], [.3, .5]]), '#6d4a50', .03); /* daisies from the verge */ for (const [x, y] of [[-.34, .58], [-.12, .69], [.12, .7], [.35, .57]]) { for (let i = 0; i < 6; i++) k.dot(x + Math.cos(i * 1.047) * .058, y + Math.sin(i * 1.047) * .058, .038, '#ffffff'); k.dot(x, y, .034, '#ffd23f'); } }, { px: 170 }), 0, .5, .06);
  handgruppen(f);
  let TO = null, FI = null; const torte = () => TO ??= matt16(put(B0, card(1.7, 1.6, k => torte16(k, 0, .06, .95), { px: 200, cast: false }), 0, 1.3, .3));
  const finger = () => FI ??= (() => { const u = f.armR.userData, g = put(u.E, card(.5, .7, k => { k.line([[0, .1], [0, .44]], '#7d5a35', .13); k.line([[0, .1], [0, .44]], BRAUN, .09); }, { cast: false, px: 200 }), 0, u.hand.position.y - .02, .02); g.rotation.z = Math.PI; return g; })();
  const basis = () => ({ ...Z.torte === 'arm' ? greif([-.36, 1.36], [.36, 1.36]) : Z.torte === 'hoch' ? greif([-.5, 3.0], [.5, 3.0]) : Z.finger ? greif([-.62, 1.02], [.1, 2.22]) : Z.lacht ? { ...greif([-.2, 1.5], [.02, 2.3]) } : RUHE, ...Z.lacht ? { lid: 2, browY: .1 } : {} });
  const arme = o => ({ armL: o.armL, armR: o.armR, foreL: o.foreL, foreR: o.foreR }), zieht = () => { const b = basis(); if (Z.torte !== 'weg' || Z.finger) { Object.assign(f.Z, arme(b)); if (Z.finger) for (const q in f.hand16) f.hand16[q].visible = false; } else if (!f.fest) Object.assign(f.Z, b); };
  const steh = z => { if (Z.torte !== 'weg') torte(); if (TO) { TO.visible = Z.torte !== 'weg'; TO.position.y = Z.torte === 'hoch' ? 3.02 : 1.3; } if (Z.finger) finger(); if (FI) FI.visible = Z.finger; zieht(); if (z) for (const q of ['armL', 'armR', 'foreL', 'foreR', ...Z.lacht ? ['lid'] : []]) f.P[q] = f.Z[q]; };
  f.torte = (w = 'weg', z) => { Z.torte = w; steh(z); if (!z && w === 'hoch') f.impuls({ sq: -.08, y: .06 }); }; f.finger = (an = true, z) => { Z.finger = !!an; steh(z); }; f.lacht = (an = true, z) => { Z.lacht = !!an; if (!an && f.Z.lid >= 2 && !f.fest) f.Z.lid = .12; steh(z); }; f.dreht = (an = true, z) => { Z.dreht = !!an; if (!an) zeit = 0; steh(z); };
  const alt = f.sofort.bind(f); f.sofort = o => { alt(o); steh(true); }; f.tritt = false; let ax = 0; const RUCK = [.75, .36, -.36, -.8, -1, -.75, -.36, .36, .8, 1.05];
  f.extra = n => {
    zieht(); const P = f.P, v = Math.abs(P.x - ax); ax = P.x; const los = f.tritt || v > .02 && v < 2; f.beine.forEach((b, i) => { b.position.y = los && (n % 3 ? n % 2 : 1) === i ? .14 : 0; }); f.rock.rotation.z = Math.sin(n * .5) * (Z.dreht || los ? .06 : 0);
    /* she bends down to the child, but not behind its hair */ if (Z.finger) B0.rotation.z = P.lean * .3; schleier.rotation.z = -P.lean * .4 + Math.sin(n * .3) * (los || Z.dreht ? .03 : .006); B0.position.y = Z.lacht ? (n >> 1) % 2 ? .035 : 0 : 0; /* one turn every four seconds */ if (Z.dreht) { const q = ++zeit % 48; if (q < RUCK.length) B0.scale.x *= RUCK[q]; } if (FI) FI.visible = Z.finger; miene(f); aufrecht(f);
  };
  f.leer = () => { f.fest = null; f.tritt = false; Object.assign(Z, { torte: 'weg', finger: false, lacht: false, dreht: false }); B0.position.y = 0; for (const h of [f.handL, f.handR]) for (const m of h.children) m.visible = false; f.sofort({ lean: 0, tilt: 0, nod: 0, sq: 0, y: 0, lid: .12, ...RUHE }); };
  f.zustand = () => ({ ...Z }); f.sofort(RUHE); return f;
}

/* ---------- one person on one card. wie: posture, p: 0 to 3 of the way from holding to letting go, m: face ---------- */
const HAUT16 = { LEHNE: '#c4946c', OPA: '#e5a486', KURZ: '#8c5230' }, JA = new Set(['haende', 'freut']);
function person(k, i, wie, schritt, m, p) {
  const L = LEUTE[i], S = L.S, G = k.g, tanzt = ['toene', 'tanzen', 'starr'].includes(wie), bein = schritt && ['tanzen', 'starr'].includes(wie), hem = (L.rock ? .62 : 1) - .02;
  const arm = (q, z, offen) => { G.save(); G.scale(q, 1); armBild(k, i, 0, S, z); if (offen) offen16(k, z[0] + .01, S + z[1] - .06, offen, 1, L.h, L.h2); G.restore(); };
  G.save(); if (bein) { G.translate(0, .04); /* one leg is in the air */ const s = schritt === 1 ? 1 : -1; G.save(); G.translate(s * .18, hem + .1); G.rotate(s * (wie === 'starr' ? .75 : .42)); k.cut([[-.13, -hem + .16], [.11, -hem + .16], [.14, .1], [-.14, .1]], L.t, { edge: .035 }); k.kurve([[-.14, -hem + .02], [.28 * 1, -hem + .02], [.14, -hem + .24], [-.12, -hem + .23]], '#54463a', { edge: .032 }); G.restore(); G.save(); G.beginPath(); G.rect(-2, hem, 4, 5); G.rect(s > 0 ? -2 : 0, -.2, 2, hem + .21); G.clip(); rumpfBild(k, i, 0, S, 0, { armlos: true }); G.restore(); } else rumpfBild(k, i, 0, S, 0, { armlos: true });
  const zu = m === 'schlaf' ? true : m === 'froh' && !tanzt ? 'lacht' : false, mund = m === 'schlaf' ? schritt ? 'offen' : 'zu' : m === 'oh' ? 'offen' : m === 'froh' ? 'laechel' : m === 'ernst' ? 'zu' : 'laechel';
  const blick = wie === 'schlange' ? 'l' : m === 'oh' ? 'hoch' : ['l', 'r', 'vorn'][i % 3];
  /* the head: asleep it has sunk to one side */ G.save(); G.translate(0, S + .04); if (m === 'schlaf') { G.translate((i % 2 ? 1 : -1) * .1, schritt ? .06 : -.08); G.rotate((i % 2 ? -1 : 1) * .34); } else if (wie === 'herz') G.rotate((i % 2 ? -1 : 1) * .16); else if (wie === 'starr') G.rotate((i % 2 ? -1 : 1) * .06); kopfOhne(k, i, 0, 0); gesichtBild(k, i, 0, 0, blick, zu, mund); G.restore();
  const b = L.b, hoch = [b + .1, .93];
  if (JA.has(wie)) for (const q of [-1, 1]) arm(q, hoch, .92); else if (wie === 'ausholen') for (const q of [-1, 1]) arm(q, [b + .62, .22], .8); else if (tanzt) {
    const seite = TANZ16.hand[i], t = p / 3, misch = z => [z[0] + (hoch[0] - z[0]) * t, z[1] + (hoch[1] - z[1]) * t], auf = p ? .62 + p * .1 : 0; const A = seite === 0 ? [[.2, -1.0], [.2, -.42]] : seite > 0 ? [[.02, -.56], [.52, -.86]] : [[.52, -.86], [.02, -.56]]; arm(-1, misch(A[0]), auf); arm(1, misch(A[1]), auf);
  } else if (wie === 'prost') { arm(-1, [L.B + .06, -1.12]); arm(1, [b + .12, -.12]); glas(k, b + .12, S - .1); } else if (wie === 'herz') { arm(-1, [L.B + .06, -1.12]); arm(1, [-.04, -.5]); } else if (wie === 'schlange' && TANZ16.reihe.indexOf(i) < 3) { arm(-1, [L.B + .06, -1.12]); const n = TANZ16.reihe.indexOf(i); G.save(); G.translate(-.36, S - .06); G.rotate(.1); platte16(k, 0, 0, .36, .86, n + 1, true); sahne16(k, [[-.05, .3, 1], [.08, .14, .8]], .08); G.restore(); /* like ice on a stick */ k.line([[-.06, S + .17], [-.2, S + .17]], '#a63a52', .13); k.line([[-.06, S + .17], [-.2, S + .18]], '#ff8fa8', .09); arm(1, [-.3, -.52]); } else for (const q of [-1, 1]) arm(q, [L.B + .06, -1.12]);
  G.restore();
}
const glas = (k, x, y) => { k.cut([[x - .11, y], [x + .11, y], [x + .15, y + .42], [x - .15, y + .42]], '#eaf4ff', { edge: .025 }); k.cut([[x - .095, y + .03], [x + .095, y + .03], [x + .125, y + .3], [x - .125, y + .3]], '#d23046', { edge: 0 }); };

/* what face goes with what posture */
const MIENE = { ring: 'nett', ausholen: 'oh', haende: 'froh', prost: 'nett', herz: 'froh', schlange: 'nett', schnarchen: 'schlaf', toene: 'nett', tanzen: 'nett', starr: 'oh', freut: 'froh', weg: 'ernst' };
const VOLK = new Set(['abend16', 'ring16', 'tanz16', 'schlange16', 'chor16']);
export function leute16(ort) {
  if (ort.leute16) return ort.leute16; const r = {}, Z = { wie: 'ring', oben: 0, miene: null, schuss: '' }; let nr = 0, tn = 0, geht = 0; const G = gruppe(ort.g), P = LEUTE.map(() => { const g = gruppe(G); g.karten = {}; return g; });
  const TANZT = new Set(['toene', 'tanzen', 'starr', 'freut']);
  /* in the gaps between the main figures, so that every head is seen. In the dance everybody has a place */
  const platz = () => {
    if (TANZT.has(Z.wie)) return P.map((_, i) => TANZ16.leute[i]); if (Z.wie === 'schlange') return P.map((_, i) => { const n = TANZ16.reihe.indexOf(i); return n < 0 ? null : [PLATZ16.tisch.x + 1.95 + n * 1.12, 1.3 + (n % 2) * .16]; });
    const M = B.figSchirm?.() ?? Object.values(B.fig).filter(f => f?.g?.visible).map(f => f.Z.x), REIHE = [6, 0, 3, 1, 4, 2, 7, 5, 8, 9], X = Array.from({ length: 10 }, (_, i) => -5.2 + i * 1.34); for (let t = 0; t < 14; t++) X.forEach((x, i) => { let d = 0; for (const m of M) { const q = x - m, a = Math.abs(q); if (a < .72) d += (q < 0 ? -1 : 1) * (.72 - a) * .5; } for (const j of [i - 1, i + 1]) if (X[j] !== undefined) { const q = x - X[j], a = Math.abs(q); if (a < .86) d += (q < 0 ? -1 : 1) * (.86 - a) * .5; } X[i] = Math.max(-5.7, Math.min(7.1, x + d)); });
    const L = []; REIHE.forEach((p, i) => { L[p] = [X[i], .3 + (i % 2) * .14]; }); return L;
  };
  r.platz = i => ({ x: P[i].position.x, z: P[i].position.z });
  const karte = (i, schritt) => {
    const w = Z.wie === 'weg' ? 'ring' : Z.wie, gl = Z.miene ?? MIENE[Z.wie], p = TANZT.has(w) && w !== 'freut' ? Math.round(Z.oben * 3) : 0, wie = p === 3 || w === 'freut' ? 'haende' : w, s = ['tanzen', 'starr', 'schnarchen'].includes(wie) ? schritt : 0, key = [wie, s, gl, p === 3 ? 0 : p].join();
    const K = P[i].karten; for (const q in K) K[q].visible = q === key; if (!K[key]) { reseed(5500 + i); K[key] = matt16(put(P[i], card(3.1, 4.7, k => person(k, i, wie, s, gl, p === 3 ? 0 : p), { cast: false, px: 104 }))); const m = K[key].material; m.emissive = new T.Color('#fff0e4'); m.emissiveMap = m.map; m.emissiveIntensity = .2; } K[key].visible = true;
  };
  const auf = () => {
    const da = VOLK.has(Z.schuss) && !(Z.wie === 'weg' && !geht) && !['sahne', 'lecken'].includes(Z.wie); G.visible = da; if (da && !(Z.wie === 'weg')) { const L = platz(); P.forEach((g, i) => { g.visible = !!L[i] && !(Z.schuss === 'chor16' && i === 9); if (L[i]) { g.position.set(L[i][0], 0, L[i][1]); g.rotation.z = 0; if (Z.wie === 'starr') g.rotation.z = (i % 2 ? 1 : -1) * .05; karte(i, Z.wie === 'starr' ? 1 + i % 2 : Z.wie === 'tanzen' ? 1 + (i + (tn / 6 | 0)) % 2 : i % 2); } }); } gesichter();
  };
  r.stell = async (w = 'ring', zack) => {
    const ich = ++nr; if (Z.wie !== w) Z.miene = null; Z.wie = w; Z.oben = 0; geht = 0; if (w === 'sahne' || w === 'lecken') return sahne(w, zack, ich); if (zack || !G.visible && !VOLK.has(Z.schuss)) return auf();
    if (w === 'weg') { geht = 1; auf(); P.forEach(g => { g.von = g.position.x; }); for (let i = 1; i <= 30; i++) { P.forEach((g, j) => { const q = Math.max(0, i - j % 4); g.position.x = g.von - q * .33; g.position.y = Math.abs(Math.sin((i + j) * 1.1)) * .07; }); await warte(TAKT16); if (ich !== nr) return; } geht = 0; return auf(); }
    auf(); const hub = ['haende', 'ausholen', 'prost', 'freut'].includes(w) ? .12 : .05; for (const y of [hub, hub * .4, 0]) { P.forEach((g, i) => { g.position.y = i % 2 ? y : y * .6; }); await warte(TAKT16); if (ich !== nr) { P.forEach(g => { g.position.y = 0; }); return; } }
  };
  r.oben = p => { Z.oben = Math.max(0, Math.min(1, p)); if (TANZT.has(Z.wie)) { Z.miene = p > 0 ? 'froh' : null; auf(); } };
  r.gesicht = w => { Z.miene = w ?? null; auf(); };

  /* ---------- gesichter16: eight faces in a row, and every one has been hit somewhere else ---------- */
  let S = null; const VORN = [['LEHNE'], [2], ['OPA'], [6], [3], ['KURZ'], [8], [0]]; /* two rows of four, the front one in the gaps */ const ORT = j => j % 2 ? [-1.95 + (j >> 1) * 1.52, .72, .3] : [-2.62 + (j >> 1) * 1.52, 2.12, 0];
  /* where the cream lands on a head that is one high, chin at 0. m: around the mouth, gets licked off; b: stays. y of the mouth */
  const TREFF = [{ y: .2, b: [[-.16, 1.02, 1.3], [.02, 1.08, 1.2], [.2, 1.0, 1]], m: [[-.2, .18, .9], [.2, .16, .8]], k: [0, .5, .1] }, { y: .16, b: [[-.19, .6, 1.5], [.2, .57, 1.5]], m: [[.12, .1, .8]] }, { y: .16, b: [[-.34, 1.02, 1.3], [-.1, 1.14, 1.4], [.12, 1.05, 1.1]], m: [[-.42, .26, 1.2], [-.2, .32, 1.3], [.2, .32, 1.3], [.42, .26, 1.2]] }, { y: .16, b: [[-.32, .26, 1.1], [.33, .26, 1.1]], m: [[-.3, .02, 1.3], [-.1, -.1, 1.4], [.14, -.1, 1.4], [.32, .04, 1.2], [0, .05, 1]] }, { y: .16, b: [[-.2, .62, 1.7], [-.3, .42, 1]], m: [[.1, .05, 1]] }, { y: .2, b: [[-.12, 1.02, 1.2], [.1, 1.05, 1.3], [0, .92, 1.1]], m: [[-.12, .4, .9], [.08, .42, 1], [.2, .1, .9]] }, { y: .16, b: [[-.32, .98, 1.2], [-.08, .92, 1.2], [.18, .94, 1.3], [.4, .9, 1.1], [.32, .72, .7], [-.2, .74, .7]], m: [[-.14, .06, .9], [.1, .02, .9]] }, { y: .16, b: [[-.05, 1.2, 1.3], [.12, 1.32, 1], [.06, 1.08, 1.2]], m: [[-.24, .16, 1.2], [.24, .16, 1.2], [0, .0, 1.1]] }];
  const bauSet = () => S ??= (() => {
    const g = gruppe(ort.g, SET16.gesichter, 0, 0); reseed(5560); put(g, card(16, 9, k => { const Q = k.g, l = Q.createLinearGradient(0, 9, 0, 0); l.addColorStop(0, '#22124a'); l.addColorStop(1, '#6a4494'); Q.fillStyle = l; Q.fillRect(-8, 0, 16, 9); for (let i = 0; i < 7; i++) glanz16(k, -4.8 + i * 1.6, 6.6 - Math.abs(i - 3) * .16, 1.0, ['255,214,90', '255,170,90', '110,226,214'][i % 3], .6); }, { cast: false, px: 40, solid: true }), 0, -2.6, -2);
    g.hin = []; g.k = VORN.map(([w], j) => { const q = gruppe(g, ...ORT(j)), s = .86; q.scale.setScalar(1.22); q.g0 = gruppe(q); if (typeof w === 'number') { const L = LEUTE[w]; q.kopf = ['zu', 'offen'].map(m => matt16(put(q.g0, card(1.8, 2.7, k => { const y = 1.15; k.kurve([[-L.b - .1, 0], [L.b + .1, 0], [L.b * .9, y - .36], [L.b * .5, y - .08], [-L.b * .5, y - .08], [-L.b * .9, y - .36]], L.c); k.rect(-.14, y - .16, .28, .24, L.h2, { edge: .02 }); kopfOhne(k, w, 0, y); gesichtBild(k, w, 0, y, 'vorn', false, m); }, { cast: false, px: 190 }), 0, -1.15 * s, 0))); q.kopf.forEach(m => m.scale.setScalar(s)); } else { const [c, c2, b] = { LEHNE: ['#a9b4b8', '#8b9698', .62], OPA: ['#a5d6c0', '#7fb8a0', .6], KURZ: ['#c5ccd0', '#9ea8ad', .52] }[w]; matt16(put(q.g0, card(1.8, 1.5, k => { k.kurve([[-b - .1, 0], [b + .1, 0], [b * .9, .84], [b * .5, 1.08], [-b * .5, 1.08], [-b * .9, .84]], c); k.rect(-.13, 1.0, .26, .26, HAUT16[w], { edge: .02 }); k.line([[-b * .5, 1.05], [0, .82], [b * .5, 1.05]], c2, .05); }, { cast: false, px: 150 }), 0, -1.15 * s, -.02)); }
      const T0 = TREFF[j], a = (L, z) => matt16(put(q, card(1.6, 2.2, k => { sahne16(k, L.map(([x, y, r]) => [x * s, y * s + .5, r]), .115); for (const [x, y, r] of L) if (r > 1.15) k.line([[x * s, y * s + .44], [x * s + .02, y * s + .33]], '#fffaf0', .06); }, { cast: false, px: 190 }), 0, -.5, z)); q.b = a(T0.b, .2); q.m = a(T0.m, .21); if (T0.k) q.kir = matt16(put(q, card(.6, .7, k => kirsche16(k, 0, .2, .115), { cast: false, px: 260 }), 0, .32, .26));
      q.zunge = matt16(put(q, card(.5, .5, k => { k.kurve([[-.09, .4], [.09, .4], [.1, .2], [0, .08], [-.1, .2]], '#ff8fa8', { edge: .028 }); k.line([[0, .36], [0, .2]], '#d6607c', .02); }, { cast: false, px: 220 }), 0, 0, .24)); q.zunge.geometry.translate(0, -.36, 0); q.zunge.visible = false; q.my = T0.y * s; return q; }); return g;
  })();
  /* the three main figures lend their heads: the same cards, a little smaller, in the state they are in */
  const leihen = mund => VORN.forEach(([w], j) => { if (typeof w === 'number') return; const f = B.fig[w], q = S.k[j]; if (q.leih) q.leih.removeFromParent(); const a = [], b = [], c = f.head.clone(true); f.head.traverse(o => a.push(o)); c.traverse(o => b.push(o)); for (const n in f.m) { const o = b[a.indexOf(f.m[n])]; if (o) o.visible = n === mund; } f.eyes.forEach(e => { for (const [o, v] of [[e.lid, false], [e.zu, false]]) { const x = o && b[a.indexOf(o)]; if (x) x.visible = v; } const x = b[a.indexOf(e.p)]; if (x) x.position.set(0, -e.r, x.position.z); }); c.position.set(0, 0, 0); c.rotation.z = 0; const s = { LEHNE: 1.0, OPA: .78, KURZ: .74 }[w]; c.scale.set(s, s, .3); c.position.y = { LEHNE: .04, OPA: 0, KURZ: .02 }[w]; q.g0.add(c); q.leih = c; });
  const T1 = { offen: false, stufe: 'sahne' }; const mund = an => { T1.offen = an; S.k.forEach(q => { if (q.kopf) { q.kopf[0].visible = !an; q.kopf[1].visible = an; } }); leihen(an ? 'o' : 'zu'); };
  const zunge = (q, a) => { q.zunge.visible = a !== null; if (a === null) return; q.zunge.position.set(Math.cos(a) * .045, q.my + Math.sin(a) * .03, .24); q.zunge.rotation.z = a + Math.PI / 2; };
  const gesichter = () => { const an = Z.schuss === 'gesichter16'; if (an) { bauSet(); if (!S.visible || !S.neu) { S.neu = true; mund(T1.offen); } } if (S) { S.visible = an; if (!an) S.neu = false; } };
  const sahne = async (w, zack, ich) => {
    T1.stufe = w; bauSet(); auf(); const voll = w === 'sahne'; S.k.forEach(q => { q.b.visible = true; if (q.kir) q.kir.visible = true; q.m.visible = voll; q.m.scale.setScalar(1); q.b.scale.setScalar(1); zunge(q, null); }); if (zack) return mund(voll);
    if (voll) { mund(false); S.k.forEach(q => { q.b.visible = q.m.visible = false; if (q.kir) q.kir.visible = false; }); await warte(TAKT16); if (ich !== nr) return; for (const s of [1.35, 1.1, 1]) { S.k.forEach((q, j) => { q.b.visible = q.m.visible = true; if (q.kir) q.kir.visible = true; q.b.scale.setScalar(s); q.m.scale.setScalar(s); q.g0.rotation.z = (s - 1) * (j % 2 ? .3 : -.3); }); await warte(TAKT16); if (ich !== nr) return; } S.k.forEach(q => { q.g0.rotation.z = 0; }); await warte(1.1); if (ich !== nr) return; mund(true); return; }
    mund(true); S.k.forEach(q => { q.m.visible = true; }); fx.schlurf?.(); for (let i = 0; i < 20; i++) { S.k.forEach((q, j) => { const p = i - j; if (p < 0 || p > 11) return zunge(q, null); zunge(q, Math.PI - p * .5712); if (p > 6) q.m.visible = false; }); await warte(TAKT16); if (ich !== nr) return; } S.k.forEach(q => zunge(q, null)); mund(false);
  };

  r.sicht = s => { Z.schuss = s; auf(); };
  r.tick = () => {
    tn++; if (!G.visible) return; if (Z.wie === 'tanzen' && !Z.oben) { const s = tn / 6 | 0, L = TANZ16.leute; P.forEach((g, i) => { g.position.x = L[i][0] + (s % 2 ? .1 : -.1); g.position.y = tn % 6 < 2 ? .06 : 0; if (tn % 6 === 0) karte(i, 1 + (i + s) % 2); }); }
    if (Z.wie === 'schnarchen' && tn % 15 === 0) P.forEach((g, i) => { if (g.visible) karte(i, (i + (tn / 15 | 0)) % 2); }); if (Z.wie === 'schlange' && tn % 10 === 0) P.forEach((g, i) => { g.rotation.z = ((tn / 10 + i) % 2 ? 1 : -1) * .012; });
  };
  r.zustand = () => ({ wie: Z.wie, oben: Z.oben, miene: Z.miene });
  r.zurueck = () => { nr++; geht = 0; T1.offen = false; Object.assign(Z, { wie: 'ring', oben: 0, miene: null, schuss: '' }); P.forEach(g => { g.position.y = 0; g.rotation.z = 0; }); auf(); }; r.zurueck(); return ort.leute16 = r;
}
