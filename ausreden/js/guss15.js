// Episode 15: the run through the water. The aisle of the wedding once more from the front, but from low in the grass: the sun stands at its end, the people left and right tip the chairs over their heads, and the water falls in wide arches over the aisle, large in front and small behind. He comes out of the light, jumps once in the middle and runs past us out of the picture.
// Real depth: every arch is a card at the place of its chair, so he runs through under them. The people are the flanks of leute15.js, drawn for this eye (AUGE15).
import * as T from 'three';
import { card, put, gruppe, reseed } from './papier.js';
import { boden, klar, wolke, halme, blume, streu } from './pappe11.js';
import { vonVorn } from './kino12.js';

const LOW = new URLSearchParams(location.search).has('low'), O = { cast: false };
/* the eye of this picture: y and z. The flanks need it to be drawn in the right perspective */
export const AUGE15 = [1.75, 11];
/* where each chair is held: s side, j from near to far */
export const HOCH15 = (s, j) => ({ x: s * (3.3 - j * .14), y: 4.18, z: -.05 - j * 1.3 - (s > 0 ? .35 : 0) });
const REIHE = [[-1, 5], [1, 4]].flatMap(([s, n]) => Array.from({ length: n }, (_, j) => ({ s, j, ...HOCH15(s, j) }))).sort((a, b) => a.z - b.z);
const weich = p => p * p * (3 - 2 * p), schein = (m, a = 1) => { const t = m.material.map; m.material.dispose(); m.material = new T.MeshBasicMaterial({ map: t, transparent: true, opacity: a, depthWrite: false, side: T.DoubleSide }); m.castShadow = m.receiveShadow = false; return m; }, matt = m => { m.material.bumpScale = 0; m.receiveShadow = false; return m; };
/* a flash of the sun, as in gasse15.js */
const blitz = (k, x, y, a, c = '#ffffff') => { const P = []; for (let i = 0; i < 8; i++) { const w = i * Math.PI / 4, q = i % 2 ? a * .18 : a; P.push([x + Math.cos(w) * q, y + Math.sin(w) * q * 1.25]); } k.cut(P, c, { edge: 0, shade: 0, jit: 0 }); };

/* one arch in three drawings: it shoots up | the whole arch, twice, so that it runs. From the chair at the left it rises and falls down beyond the middle */
const BW = 6.4, BH = 6.3, bahn = t => [.35 + t * 5.3, 4.12 + 4.9 * t - 8.55 * t * t];
const bogenBild = k => { const G = k.g; for (let f = 0; f < 3; f++) { const x0 = -BW * 1.5 + f * BW, e = f ? .985 : .46, dick = t => (.16 + .34 * Math.sin(Math.min(1, t * 1.25) * Math.PI * .62)) * Math.min(1, (e - t) * 7 + .25), P = t => { const [x, y] = bahn(t), [u, v] = bahn(t + .01), l = Math.hypot(u - x, v - y); return [x0 + x, y, -(v - y) / l, (u - x) / l]; }; G.save(); G.beginPath(); G.rect(x0, 0, BW, BH); G.clip();
  const band = (q0, q1, c) => { const A = [], B = []; for (let t = 0; t <= e; t += .025) { const [x, y, n, m] = P(t), w = dick(t) * (1 + .1 * Math.sin(t * 34 + f * 2)); A.push([x + n * w * q1, y + m * w * q1]); B.unshift([x + n * w * q0, y + m * w * q0]); } k.cut([...A, ...B], c, { edge: 0, shade: 0, jit: 0 }); };
  band(-1.08, 1.08, 'rgba(255,255,255,.96)'); band(-.92, .9, '#69c6f2'); band(-.92, -.35, '#3ba6e0'); band(.2, .9, '#a9e4fb');
  /* the threads the water is made of */
  for (let i = 0; i < 22; i++) { const q = -.85 + i * .083, a = streu(0, .5) * e, b = Math.min(e, a + streu(.18, .6)), L = []; for (let t = a; t <= b; t += .03) { const [x, y, n, m] = P(t), w = dick(t); L.push([x + n * w * q, y + m * w * q]); } if (L.length > 1) k.line(L, ['#ffffff', '#ffffff', '#d9f5ff', '#2f97d4', '#8fdaf8'][i % 5], streu(.022, .05)); }
  /* drops that let go of it, along the outside and at the end */
  for (let i = 0; i < (f ? 46 : 24); i++) { const t = f ? streu(.12, 1) : streu(.2, .55), [x, y, n, m] = P(t), w = dick(Math.min(t, e)) + streu(.05, .42) * (.4 + t), s = i % 3 ? -1 : 1, R = streu(.03, .075), X = x + n * w * s, Y = y + m * w * s; k.kurve([[X - R, Y], [X + R, Y], [X + R * .3, Y + R * 2.7], [X - R * .3, Y + R * 2.7]], i % 2 ? '#ffffff' : '#a9e4fb', { edge: 0, shade: 0, jit: 0 }); if (i % 9 === 0) blitz(k, X, Y, .16); }
  if (f) for (let i = 0; i < 11; i++) { const w = .35 + i * .24, R = streu(.35, .8); k.line([[x0 + 5.45, .06], [x0 + 5.45 + Math.cos(w) * R, .06 + Math.sin(w) * R]], i % 2 ? '#ffffff' : '#a9e4fb', .05); }
  G.restore(); } };

export function guss15(ort) {
  if (ort.guss15) return ort.guss15; const r = {}, Z = { schuss: '', p: 0, bogen: false, rest: 0 /* how much of the arches still stands after he is gone */ }; let X = 0, G = null, W = {};
  const bau = () => { if (G) return; G = gruppe(ort.g, X, 0, 0); reseed(4100); const HY = 1.75; /* the horizon is as high as the eye */
    /* a strong sky that gets golden around the sun, hills against the light */
    const him = matt(put(G, card(27, 17, k => { const l = k.g.createLinearGradient(0, 17, 0, 4); l.addColorStop(0, '#1583d6'); l.addColorStop(.42, '#41adee'); l.addColorStop(.78, '#a9e0f6'); l.addColorStop(1, '#fff3c4'); k.g.fillStyle = l; k.g.fillRect(-13.5, 0, 27, 17); const S = k.g.createRadialGradient(0, 6.5, .3, 0, 6.5, 7.4); S.addColorStop(0, 'rgba(255,250,214,1)'); S.addColorStop(.3, 'rgba(255,240,176,.75)'); S.addColorStop(1, 'rgba(255,240,176,0)'); k.g.fillStyle = S; k.g.fillRect(-13.5, 0, 27, 17);
      /* rays, wide and calm */ for (let i = 0; i < 13; i++) { const w = .12 + i * .243, b = .045 + (i % 3) * .018, R = 17; k.g.fillStyle = 'rgba(255,253,232,.3)'; k.g.beginPath(); k.g.moveTo(0, 6.5); k.g.lineTo(Math.cos(w - b) * R, 6.5 + Math.sin(w - b) * R); k.g.lineTo(Math.cos(w + b) * R, 6.5 + Math.sin(w + b) * R); k.g.fill(); }
      for (const [x, y, a] of [[-8.0, 10.3, 1.6], [7.4, 11.4, 1.5], [9.3, 7.6, 1.0], [-10.2, 7.3, 1.0]]) wolke(k, x, y, a, '#ffffff'); k.dot(0, 6.5, 1.5, '#fffdf0'); k.dot(0, 6.5, 1.28, '#fff3b0');
      const h = (f, c) => { const P = [[-13.5, 0]]; for (let x = -13.5; x <= 13.6; x += .5) P.push([x, f(x)]); P.push([13.5, 0]); k.cut(P, c, { jit: 0, shade: 0, edge: .04 }); }; h(x => 4.75 + Math.sin(x * .34 + 1) * .45, '#8fd3bd'); h(x => 4.3 + Math.sin(x * .3 + 3.4) * .3, '#7ecb72'); /* the meadow behind the end of the floor, up to the horizon, with the sun on it */ const M = k.g.createLinearGradient(0, 4.15, 0, 2.2); M.addColorStop(0, '#9edb74'); M.addColorStop(1, '#eef09c'); k.g.fillStyle = M; k.g.fillRect(-13.5, 0, 27, 4.15); for (let i = 0; i < 26; i++) { const y = 4.05 - i * .1, w = .3 + i * .035; k.line([[streu(-w, 0), y], [streu(0, w), y]], 'rgba(255,253,226,.8)', .05); } }, { ...O, solid: true, px: 44 }), 0, -2.3, -12)); him.renderOrder = -9;
    const wi = matt(boden(G, 27, 21, k => { const l = k.g.createLinearGradient(0, 21, 0, 0); l.addColorStop(0, '#f3f3a0'); l.addColorStop(.25, '#a8e264'); l.addColorStop(.6, '#5fc146'); l.addColorStop(1, '#2f8f3a'); k.g.fillStyle = l; k.g.fillRect(-13.5, 0, 27, 21);
      /* long shadows come towards us, away from the sun */ k.g.fillStyle = 'rgba(16,80,52,.3)'; for (const { s, x, z } of REIHE) { const y = 9 - z, a = s * (Math.abs(x) + .35), q = 1.75; k.g.beginPath(); k.g.moveTo(a - .4, y); k.g.lineTo(a + .4, y); k.g.lineTo(a * q + .9, y - 6); k.g.lineTo(a * q - .7, y - 6); k.g.fill(); }
      /* the sun lies on the wet aisle */ for (let i = 0; i < 70; i++) { const y = 20.6 - i * .27, w = .25 + i * .021; k.line([[streu(-w, 0), y], [streu(0, w), y + streu(-.03, .03)]], i % 3 ? 'rgba(255,253,226,.85)' : 'rgba(186,234,252,.9)', streu(.05, .13)); }
      for (let i = 0; i < 240; i++) { const x = streu(-13, 13), y = streu(.2, 18); if (Math.abs(x) < 1.9) continue; k.kurve([[x - .13, y], [x + .13, y], [x + .1, y + .6], [x - .04, y + .42]], i % 2 ? '#3f9f3c' : '#c4f07c', { edge: 0, shade: 0 }); if (i % 7 === 0) k.dot(x, y + .3, .07, ['#fffdf0', '#ffe27a', '#f6c8dc'][i % 3], .17); } }, 0, 9, 0, { solid: true, px: 40 })); wi.renderOrder = -8; wi.material.depthWrite = false; // the near ones stand below this plane, it may not cut off their legs
    /* the rainbow stands round the sun, behind everybody */
    W.rb = schein(put(G, card(20, 12.6, k => { ['#f2705c', '#f7a54a', '#fbe06a', '#7ed36c', '#4fb9ec', '#7f8de6', '#bd86da'].forEach((c, i) => { k.g.strokeStyle = c; k.g.lineWidth = .32; k.g.beginPath(); k.g.ellipse(0, 3.6, 8.9 - i * .3, 8.3 - i * .3, 0, 0, Math.PI); k.g.stroke(); }); k.g.strokeStyle = '#ffffff'; k.g.lineWidth = .08; for (const d of [.19, -1.99]) { k.g.beginPath(); k.g.ellipse(0, 3.6, 8.9 + d, 8.3 + d, 0, 0, Math.PI); k.g.stroke(); } }, { ...O, px: 50 }), 0, -1.6, -11.4), .86); W.rb.visible = false;
    /* chairs over the heads, one by one: with their water, and tipped towards the aisle */
    reseed(4120); const voll = card(1.3, 1.5, k => { vonVorn(k, 0, 0, 0, .86); k.ell(0, .7, .37, .11, '#8fd8f6', { n: 16, edge: .014, shade: 0 }); k.line([[-.2, .72], [.1, .75]], '#ffffff', .04); }, { ...O, px: 120 }), leer = card(1.3, 1.5, k => vonVorn(k, 0, 0, 0, .86), { ...O, px: 120 });
    const at = card(BW * 3, BH, bogenBild, { ...O, px: LOW ? 62 : 92 }).material.map, mats = [0, 1, 2].map(f => { const t = at.clone(); t.repeat.x = 1 / 3; t.offset.x = f / 3; t.needsUpdate = true; return new T.MeshBasicMaterial({ map: t, transparent: true, opacity: .95, depthWrite: false, side: T.DoubleSide }); }), geo = new T.PlaneGeometry(BW, BH); geo.translate(BW / 2 - .35, BH / 2, 0);
    W.stuehle = REIHE.map((q, i) => { const g = gruppe(G, q.x + q.s * .1, q.y + (i % 2) * .08, q.z - .02), a = new T.Mesh(voll.geometry, voll.material), b = new T.Mesh(leer.geometry, leer.material); put(g, a, 0, -.6, 0); put(g, b, 0, -.6, 0); const w = put(G, new T.Mesh(geo, mats[0])); w.position.set(q.x - q.s * .35, 0, q.z + .06); { const a = 1 - q.j * .035; w.scale.set(-q.s * a, 1 - q.j * .02, 1); } const hoch = w.scale.y; w.renderOrder = 20 + i; w.visible = false; return { ...q, g, a, b, w, mats, hoch }; });
    /* the grass right in front of us */
    const gr = put(G, card(12, 1.5, k => { let i = 0; for (let q = -5.9; q < 5.9; q += streu(.12, .3)) halme(k, q, streu(.0, .1), streu(.25, .5) + Math.abs(q) * .09, ['#1f7a3a', '#2f8f3a', '#49a83f'][i++ % 3]); for (let j = 0; j < 9; j++) blume(k, (j % 2 ? 1 : -1) * streu(1.6, 5), streu(.3, .7), .08, j % 3 ? '#fffdf0' : '#ffe27a'); }, { ...O, px: 90 }), 0, -.5, 3.6); gr.renderOrder = 500; };
  /* where he is: out of the light, a jump that hangs in the air for a moment, and past us on the right */
  r.weg = p => { const A = .36, B = .66; if (p < A) { const q = p / A; return { x: X + Math.sin(q * 5) * .12, y: 0, z: -7.4 + 6.6 * q }; } if (p < B) { const q = (p - A) / (B - A); return { x: X + .1 * q, y: 1.15 * Math.sin(Math.PI * q) ** .7, z: -.8 + 1.5 * q, sprung: true }; } const q = (p - B) / (1 - B); return { x: X + .1 + 3.6 * q ** 1.35, y: 0, z: .7 + 6.6 * q }; };
  const stell = () => { if (!G) return; const w = r.weg(Z.p); W.stuehle.forEach((q, i) => { const d = Z.p >= 1 ? 9 : (w.z - q.z + (q.j > 2 ? .9 : .1)) / 1.1, k = Z.p <= 0 ? 0 : Math.max(0, Math.min(1, d + .5)); q.g.rotation.z = q.s * (.05 + weich(k) * 1.75) * 1; q.a.visible = k < .5; q.b.visible = k >= .5; q.w.visible = Z.p > 0 && d > 0 && (Z.p < 1 || Z.rest > 0); q.w.scale.y = q.hoch * (Z.p < 1 ? 1 : Z.rest); q.w.material = q.mats[d < .5 ? 0 : 1 + (W.n + i & 1)]; }); W.rb.visible = Z.bogen; };
  /* he is gone: the arches fall down, only the rainbow stays */
  r.faellt = rest => { Z.rest = rest; stell(); };
  r.lauf = p => { Z.p = p; Z.rest = 0; stell(); return r.weg(p); };
  r.bogen = an => { Z.bogen = !!an; stell(); };
  r.sicht = (s, x) => { Z.schuss = s; X = x ?? X; const an = s === 'guss15'; if (an) { bau(); stell(); } if (G) G.visible = an; };
  W.n = 0; r.tick = n => { if (!G?.visible || Z.p <= 0) return; if (n % 2 === 0) { W.n++; stell(); } };
  r.zustand = () => [Z.p, Z.bogen]; r.zurueck = () => { Z.p = 0; Z.bogen = false; r.sicht(''); }; return ort.guss15 = r;
}
