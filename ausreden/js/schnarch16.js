// Episode 16: snoring that can be seen. Whoever sleeps breathes a small paper word out of the mouth: it is born with the breath, rises, grows and is gone, one after the other. Everybody has a sound of his own.
// One card per snorer, drawn when it is needed for the first time. `wer` is a state, `tick` moves it.
import { card, put, gruppe, reseed } from './papier.js';
import { matt16 } from './fest16.js';

const WORT = [['chrrrr', '#ffe9a8', '#5b2f4e', 1.15], ['schnorch', '#cfe9ff', '#2d3f6e', .8], ['pfiii', '#ffd3e2', '#7a2c50', .74], ['rrrch', '#d9f2dc', '#27564a', .82], ['hüüü', '#e6dcff', '#4a3480', .74], ['chr, chr', '#ffe0bd', '#6b3a24', .78]];
export const ATEM16 = 30;
/* L: who, at most six: x, y of the mouth, z, i: which word, t: when in the breath, nach: -1 to the left, 1 to the right, with the edge at the mouth; anything between: which way it drifts */
export function schnarch16(ort) {
  if (ort.schnarch16) return ort.schnarch16; const r = {}, G = gruppe(ort.g), K = []; let L = [], n = 0;
  const bild = i => K[i] ??= (() => { const [t, c, d, s] = WORT[i], w = (t.length * .42 + .5) * s; reseed(5600 + i); const m = matt16(put(G, card(w + .3, 1.1 * s + .2, k => { k.cut([[-w / 2, .12], [w / 2 - .06, .06], [w / 2, .82 * s + .04], [-w / 2 + .08, .86 * s + .1]], c, { edge: .04 }); k.text(t, 0, .26 * s + .08, .56 * s, d, 'Bowlby', 'center', -.03); }, { cast: false, px: 130 }))); m.material.emissive.set('#ffffff'); m.material.emissiveMap = m.material.map; m.material.emissiveIntensity = .35; return m; })();
  const auf = () => { K.forEach(m => { if (m) m.visible = false; }); for (const q of L) { const p = ((n - q.t) % ATEM16 + ATEM16) % ATEM16, m = bild(q.i); /* breathed in: nothing. Then it comes */ if (p < 12 || p > 27) continue; const v = (p - 12) / 15; m.visible = true; /* Lehne's has its edge at his mouth and grows away from his face */ const s = Math.min(1, .35 + v * 1.5) * (q.nach === 1 ? .56 : .72), seit = Math.abs(q.nach) === 1, s0 = Math.sign(q.nach); m.scale.setScalar(s); m.position.set(q.x + (seit ? s0 * (.42 + v * (s0 > 0 ? .08 : .3) + s * m.geometry.parameters.width / 2) : q.nach * (.45 + v * .85)), q.y + v * (seit ? .3 : .55), q.z); m.rotation.z = -.08 + Math.sin(v * 5) * .05; } };
  r.wer = l => { L = l ?? []; auf(); }; r.takt = t => { n = t; auf(); }; r.zustand = () => L.length; r.zurueck = () => { L = []; auf(); };
  return ort.schnarch16 = r;
}
