// Episode 14: rain, and what it leaves behind. It costs little: two or three cards of painted strokes whose picture jumps on twelve times a second (as the rain at the entrance in orte.js), puddles, a jar, six splashes.
// Every shot says where it rains: in the van and in the lorry only in front of the opening. aus: everything is gone in the same picture. Setters are states and take zack last.
import * as T from 'three';
import { card, put, gruppe, reseed } from './papier.js';
import { boden, rund, klar } from './pappe11.js';
import { SCHUSS11 } from './regie11.js';
import { X14, SAAL, SCHUSS14 } from './laderaum14.js';
import { X13 } from './innen13.js';
import { fx } from './ton.js';

const LOW = new URLSearchParams(location.search).has('low'), KW = 16, KH = 9;
export const ZEIT14 = ['regen', 'nachher'];
/* one picture of rain, 16 x 9: it can be continued on all sides */
let bilder = null;
const strichbild = (n, s, hell, dick = 1) => card(KW, KH, k => { for (let i = 0; i < n; i++) { const x = .3 + ((i * .618) % 1) * (KW - .9) - KW / 2, y = ((i * .414 + .07) % 1) * KH, L = s * (.6 + ((i * .73) % 1) * .7); for (const d of [0, -KH]) k.line([[x, y + d], [x + L * .13, y + d + L]], i % 3 ? hell[0] : hell[1], (.02 + s * .015) * dick); } }, { px: 60, cast: false }).material.map;
const flaeche = (map, a) => { const t = map.clone(); t.wrapS = t.wrapT = T.RepeatWrapping; t.needsUpdate = true; const m = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: t, transparent: true, opacity: a, depthWrite: false })); m.castShadow = m.receiveShadow = false; return m; };
/* where it rains in a picture: [x0, x1, y0, y1, z, front (1) or behind (0)]. Everything not in here gets one sheet in front and one behind */
const KANTE = [[X14 - 17, X14 - 4.74, -1, 9.5, 2.75, 1], [X14 - 17, X14 - 4.62, -1, 9.5, -1.7, 0]];
const WO = { rampe14: KANTE, trag14: KANTE, kasten14: KANTE, kante14: KANTE, saal14: [[SAAL - 15, SAAL - 5.32, -2, 9.5, 1.06, 1], [SAAL - 15, SAAL + 15, 6.86, 9.8, .86, 0]], socken13: [], huhn11: [], fuesse14: [], bank13: [[X13 + .0, X13 + 2.7, 1.2, 4.0, -1.95, 0], [X13 + .2, X13 + 2.4, 1.7, 3.65, -1.0, 1]] };
const sonst = (s, von) => { const [cx, , cz, lx, ly, lz] = von ?? SCHUSS11[s] ?? SCHUSS14[s] ?? [0, 3, 16, 0, 3, 0], d = cz - lz, v = d * .3, h = d * .62; return [[cx - v * 1.5, cx + v * 1.5, ly - v, ly + v * 1.1, lz + d * .42, 1], [lx - h * 1.6, lx + h * 1.6, ly - h, ly + h, Math.min(-1.75, lz - 1.8), 0]]; };

export function regen14(ort) {
  if (ort.regen14) return ort.regen14; const r = {}, g = gruppe(ort.g), Z = { wie: 'aus', glas: null, schuss: '', punkte: null, tropft: null };
  bilder ??= [strichbild(56, .95, ['#e6eef4', '#ffffff'], 1.35), strichbild(90, .5, ['#d3dde4', '#eef4f8'], 1.2), strichbild(230, .8, ['#dfeaf2', '#ffffff'], 1.5)];
  const L = [flaeche(bilder[0], .74), flaeche(bilder[1], .7), flaeche(bilder[2], .7)]; L.forEach((m, i) => { g.add(m); m.renderOrder = i === 1 ? 0 : 5; m.userData.v = [1.9, 1.25, 2.3][i]; });

  /* ---------- the ground: three puddles. The red of the light lies in them, afterwards the sky ---------- */
  reseed(2300); const P = gruppe(g), pf = [[3.3, 1.7, 2.5, 1.0], [1.7, 5.7, 3.4, 1.15], [5.7, 3.0, 1.7, .8]].map(([x, z, w, t], i) => { const m = klar(boden(P, w + .5, t + .4, k => { const f = (a, c, o) => k.kurve([[-w / 2 * a, t * .5], [-w * .34 * a, t * (.5 - .38 * a)], [w * .06, t * (.5 - .46 * a)], [w * .4 * a, t * (.5 - .3 * a)], [w / 2 * a, t * .55], [w * .3 * a, t * (.5 + .42 * a)], [-w * .1, t * (.5 + .36 * a)], [-w * .38 * a, t * (.5 + .44 * a)]].map(([p, q]) => [p, q + .2]), c, o); f(1.02, 'rgba(40,70,60,.5)', { edge: 0, shade: 0 }); f(.95, '#ffffff', { edge: 0, shade: 0 }); for (const [a, b, l] of [[-.2, .72, .5], [.12, .5, .7], [-.05, .34, .4]]) k.line([[a * w - l / 2, b * t + .2], [a * w + l / 2, b * t + .21]], '#dfe8ee', .035); }, x, z + t / 2 + .2, .02 + i * .002, { px: 90 }), .92); m.receiveShadow = false; m.userData.i = i; return m; });
  const rot = [[3.3, 1.7, .5, .95], [2.05, 5.7, .6, 1.0], [5.5, 3.0, .32, .7]].map(([x, z, w, t], i) => klar(boden(P, w + .3, t + .3, k => { for (let j = 0; j < 6; j++) { const y = .1 + j * t / 6, b = w * (.55 + .45 * Math.sin(j * 2.1 + i)); k.flat(-b / 2 + Math.sin(j * 1.7) * .05, y, b, t / 6 * .72, 'rgba(255,58,36,.9)'); } }, x, z + t / 2 + .1, .034, { px: 90 }), .85));
  rot.forEach(m => { m.renderOrder = 1; });
  /* rings in the puddles, as long as it rains */
  const ringe = LOW ? [] : [[2.9, 1.8], [.9, 5.9], [2.8, 6.2], [5.9, 3.0]].map(([x, z], i) => { const m = klar(boden(P, .8, .4, k => { k.g.strokeStyle = '#ffffff'; k.g.lineWidth = .03; k.g.beginPath(); k.g.ellipse(0, .2, .3, .13, 0, 0, 7); k.g.stroke(); }, x, z + .2, .04, { px: 90 }), .8); m.renderOrder = 2; m.userData.i = i; return m; });

  /* ---------- the glass of stewed fruit below the light ---------- */
  const GL = gruppe(g, 2.25, 0, 1.35), glas = {}, glasBild = voll => card(1, 1.2, k => { rund(k, -.33, .04, .66, .86, .12, 'rgba(228,240,244,.9)', { edge: .035 }); if (voll) { rund(k, -.29, .07, .58, .8, .1, '#6fb6e2', { edge: 0 }); k.kurve([[-.32, .84], [.32, .84], [.26, .96], [0, 1.0], [-.26, .96]], '#a9dcf4', { edge: .02 }); k.line([[-.18, .2], [-.19, .7]], '#e8f8ff', .05); } else { k.ell(0, .11, .24, .045, '#8cc4e2', { edge: 0 }); k.line([[-.2, .24], [-.21, .74]], '#ffffff', .045); } k.rect(-.23, .3, .46, .22, '#fffdf4', { edge: .016 }); k.text('Kompott', 0, .365, .108, '#2c4a8c'); if (!voll) k.ell(0, .9, .33, .045, 'rgba(190,214,224,.9)', { edge: .025, n: 18 }); }, { px: 180, cast: false });
  const plitsch = put(GL, card(.8, .5, k => { for (const [x, y] of [[-.22, .2], [0, .34], [.22, .2]]) { k.line([[x * .5, .04], [x, y]], '#e8f6ff', .035); k.dot(x * 1.15, y + .06, .035, '#ffffff'); } }, { cast: false, px: 120 }), 0, .95, .06); plitsch.visible = false;

  /* ---------- where heavy drops burst ---------- */
  const SPR = Array.from({ length: LOW ? 2 : 6 }, (_, i) => { const m = put(g, card(.6, .42, k => { for (const q of [-.2, -.07, .08, .21]) k.line([[q * .4, .04], [q, .3 - Math.abs(q) * .6]], '#ffffff', .032); for (const q of [-.24, .25]) k.dot(q, .2, .026, '#eaf4fb'); }, { cast: false, px: 120 }), 0, 0, 0); m.renderOrder = 4; m.visible = false; return m; });
  /* along the edge of a roof: a trembling line */
  const DACH = [0, 1].map(j => { const m = put(g, card(10.4, .5, k => { for (let i = 0; i < 26; i++) { const x = -5 + i * .39 + ((i * (j ? .73 : .41)) % 1) * .2, h = .12 + ((i * (j ? .31 : .57)) % 1) * .24; for (const q of [-.6, 0, .6]) k.line([[x + q * .06, .03], [x + q * .2, h * (1 - Math.abs(q) * .35)]], '#ffffff', .04); } }, { cast: false, px: 90 }), X14 + .5, 6.68, 1.25); m.visible = false; return m; });

  /* and the same from below: the roof hums. Only where somebody cannot hear for it */
  const BRUMM = DACH.map(m => { const q = new T.Mesh(m.geometry, m.material); q.castShadow = false; g.add(q); q.position.set(X14 + .5, 6.3, 1.3); q.scale.set(1, -1, 1); q.renderOrder = 3; q.visible = false; return q; });

  /* ---------- it drips after the rain: from the hatch and from the edge of the roof ---------- */
  const TR = [[-4.75, 5.7, .3], [-4.95, 6.2, 0], [5.5, 6.3, 0]].map(([x, y, u], i) => { const m = put(g, card(.2, .34, k => k.kurve([[-.06, .07], [.06, .07], [.02, .28], [-.02, .28]], '#c4ecff', { edge: .016 }), { px: 150, cast: false }), X14 + x, y, 1.45); m.userData = { y, u, i }; m.visible = false; return m; });

  const NAH = [.34, .9, .26], WEIT = [.74, .7, .7]; // over the two faces at the counter it rains thinly in front and densely behind
  const auf = () => {
    const nass = Z.wie !== 'aus', s = Z.schuss, W = WO[s] ?? sonst(s, Z.von); L.forEach((m, i) => { m.material.opacity = (Z.von && s === 'theke14' ? NAH : WEIT)[i]; const q = W[i === 1 ? 1 : 0]; m.visible = nass && !!q && (i < 2 || Z.wie === 'laut' || s === 'bank13') && !(LOW && i === 1); if (!m.visible) return; const [a, b, c, d, z] = q, e = s === 'bank13' ? 1.5 : s === 'kante14' ? 1.5 : s === 'trag14' ? 1.35 : i === 1 ? 1.0 : s in WO ? 1 : 1.5; m.position.set((a + b) / 2, (c + d) / 2, z + (i === 2 ? .12 : 0)); m.scale.set(b - a, d - c, 1); m.material.map.repeat.set((b - a) / KW * e, (d - c) / KH * e); });
    P.visible = !/14$/.test(s) || s === 'kreis14' || s === 'theke14' || s === 'nass14'; const hell = ort.zeit === 'nachher' || ort.zeit === undefined; pf.forEach(m => m.material.color.set(hell ? '#8fd2f2' : '#aab6c0')); rot.forEach(m => { m.material.opacity = hell ? .4 : .85; }); ringe.forEach(m => { m.visible = nass; });
    if (Z.glas) glas[Z.glas] ??= put(GL, glasBild(Z.glas === 'voll')); GL.visible = !!Z.glas && s !== 'fuesse14'; if (s === 'kreis14') GL.position.set(3.75, 0, 6.1); else if (s === 'schild11') GL.position.set(5.0, 0, 1.0); /* out of the way of his feet */ else GL.position.set(2.25, 0, 1.35); /* from above the circle would hide it */ for (const n in glas) glas[n].visible = n === Z.glas; for (const m of SPR) m.visible = false; for (const m of [...DACH, ...BRUMM]) m.visible = false; for (const m of TR) m.visible = false;
  };
  r.sicht = (s, von) => { Z.schuss = s; Z.von = von ?? null; auf(); }; // von: another camera at the same place
  r.setz = (w, zack) => { Z.wie = w; auf(); };
  r.prasselt = p => { Z.punkte = p ?? null; for (const m of SPR) m.visible = false; };
  /* three heavy drops burst on the edge of the roof, as loud as it is up there */
  const GROSS = [-5.2, -3.4, -1.5].map(x => { const m = put(g, card(1.9, 1.5, k => { for (const q of [-.8, -.5, -.18, .18, .5, .8]) { k.line([[q * .35, .05], [q, 1.1 - Math.abs(q) * .75]], '#6f8390', .13); k.line([[q * .35, .05], [q, 1.1 - Math.abs(q) * .75]], '#ffffff', .085); k.dot(q * 1.08, 1.24 - Math.abs(q) * .75, .07, '#ffffff'); } }, { cast: false, px: 110 }), X14 + x, 6.55, 1.34); m.renderOrder = 6; m.visible = false; return m; });
  r.schlaegt = async ruhe => { for (let i = 0; i < 8; i++) { GROSS.forEach((m, j) => { const p = i - j * 2; m.visible = Z.schuss === 'kante14' && p >= 0 && p < 3; m.scale.setScalar([.7, 1.15, .95][p] ?? 1); }); if (i % 2 === 0 && i < 6) fx.klatsch(); if (!await ruhe(1 / 12)) break; } for (const m of GROSS) m.visible = false; };
  r.tropft = an => { Z.tropft = an ?? null; for (const m of TR) m.visible = false; };
  r.glas = w => { Z.glas = w ?? null; auf(); };
  r.tick = n => {
    const nass = Z.wie !== 'aus', laut = Z.wie === 'laut', saal = Z.schuss === 'saal14'; for (const m of L) if (m.visible) { const t = m.material.map; t.offset.y = (n * m.userData.v * .085) % 1; }
    if (nass) for (const m of ringe) { const q = (n + m.userData.i * 5) % 13 / 13; m.scale.set(.3 + q, 1, .3 + q); m.material.opacity = .85 * (1 - q); }
    plitsch.visible = nass && GL.visible && n % 26 < 2; const dach = laut && (saal || ['rampe14', 'kasten14', 'kante14'].includes(Z.schuss)); DACH.forEach((m, j) => { m.visible = dach && (n >> 1) % 2 === j; BRUMM[1 - j].visible = m.visible && Z.schuss === 'kante14'; if (!m.visible) return; if (saal) { m.position.set(SAAL, 6.93, 1.12); m.scale.set(1.45, 1.5, 1); } else { m.position.set(X14 + .5, 6.68, 1.25); m.scale.set(1, Z.schuss === 'kante14' ? [3.2, 2.5, 1.7][n % 3] : 1.5, 1); } });
    const p = Z.punkte; SPR.forEach((m, i) => { m.visible = nass && !!p?.length && (n + i * 3) % 7 < 2; if (m.visible) { const q = p[i % p.length]; m.position.set(q[0] + (i >= p.length ? .14 : 0), q[1], q[2]); m.scale.setScalar(i % 2 ? 1.05 : 1.45); } });
    const tr = Z.tropft ?? (!nass && ort.zeit === 'nachher' && ['rampe14', 'kasten14'].includes(Z.schuss)); for (const m of TR) { const u = m.userData, k = ((n + u.i * 11) % 34) / 12; m.visible = tr && k < 1.25; m.scale.set(1.9, (k < .5 ? .4 + k : 1.2) * 1.9, 1); const f = Math.max(0, k - .5); m.position.y = u.y - f * f * 9.5; if (m.position.y < u.u) m.visible = false; if (tr && (n + u.i * 11) % 34 === 15 && u.i < 2) fx.tropf?.(-.4 + u.i * .1); }
  };
  r.zustand = () => ({ wie: Z.wie, glas: Z.glas }); r.zurueck = () => { Object.assign(Z, { wie: 'aus', glas: null, schuss: '', punkte: null, tropft: null }); auf(); P.visible = false; }; r.zurueck(); return ort.regen14 = r;
}
