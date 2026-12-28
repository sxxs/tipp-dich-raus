// Episode 16: what stands still in the wide pictures is one card instead of many: van, lorry and cars, traffic light with everything that hangs on it, the hen on its chair. The cards are painted from the ones that are there, so they look the same, and as soon as one of them moves or changes, the real ones are back.
// Nothing but drawing: no state of the play, nothing stays after the episode.
import { card, put } from './papier.js';

const WEIT = new Set(['abend16', 'nacht16', 'ankunft16', 'ring16', 'kreis16', 'tanz16', 'paar16', 'ampel11', 'fenster16']);
/* only plain paper: whatever shines, is transparent or tinted stays where it is, in front of the sheet */
const papier = m => m.isMesh && m.geometry.type === 'PlaneGeometry' && m.material.type === 'MeshStandardMaterial' && !m.material.transparent && !m.material.emissive.getHex() && m.material.color.getHex() === 0xffffff && m.material.map?.image?.width;
export function fern16(ort) {
  if (ort.fern16) return ort.fern16; const r = {}, g = ort.g; let schuss = '';
  const oberst = m => { while (m?.parent && m.parent !== g) m = m.parent; return m; };
  const TEIL = [{ q: () => [ort.wagen?.g ?? ort.wagen] }, { q: () => [ort.laster?.g ?? ort.laster, ...(ort.autos ?? []).slice(0, 5).map(a => a.g)] }, { q: () => [oberst(ort.kasten?.g ?? ort.kasten), ort.tafel?.g ?? ort.tafel] }, /* the hen, while it sits still */ { q: () => [ort.huhn11?.g, ort.huhn11?.kissen], /* so far away nobody sees it breathe */ grob: () => ['ring16', 'nacht16'].includes(schuss) && [ort.huhn11?.g] }, /* the crowd, as long as nobody moves. Its cards shine a little by themselves, so does the sheet */ { q: () => [ort.leute16?.g], darf: m => m.isMesh && m.parent.position.z < .6 /* who dances in front stays there */ && m.material.emissiveMap && m.material.map?.image?.width, wie: b => { const m = b.material; m.bumpScale = 0; b.receiveShadow = false; m.emissive.set('#fff0e4'); m.emissiveMap = m.map; m.emissiveIntensity = .2; } }];
  const karten = t => { const L = []; for (const q of t.q()) if (q?.isObject3D && q.visible) q.traverseVisible(m => { if ((t.darf ?? papier)(m)) L.push(m); }); return L; };
  const zeichen = L => L.map(m => { const e = m.matrixWorld.elements; return m.id + ':' + [e[0], e[1], e[12], e[13]].map(x => Math.round(x * 200)).join(); }).join(';');
  const male = L => {
    let hinten = 1e9, x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const m of L) { const e = m.matrixWorld.elements; m.geometry.computeBoundingBox(); const { min, max } = m.geometry.boundingBox; hinten = Math.min(hinten, e[14]); for (const u of [min.x, max.x]) for (const w of [min.y, max.y]) { const x = e[0] * u + e[4] * w + e[12], y = e[1] * u + e[5] * w + e[13]; x0 = Math.min(x0, x - .1); x1 = Math.max(x1, x + .1); y0 = Math.min(y0, y - .05); y1 = Math.max(y1, y + .05); } } const w = x1 - x0, h = y1 - y0;
    const S = [...L].sort((a, b) => a.matrixWorld.elements[14] - b.matrixWorld.elements[14] || a.id - b.id), b = card(w, h, k => { for (const m of S) { const e = m.matrixWorld.elements; const B = m.geometry.boundingBox, G = k.g; G.save(); G.transform(e[0], e[1], e[4], e[5], e[12] - (x0 + x1) / 2, e[13] - y0); G.translate(B.min.x, B.max.y); G.scale(1, -1); G.drawImage(m.material.map.image, 0, 0, B.max.x - B.min.x, B.max.y - B.min.y); G.restore(); } }, { px: Math.min(110, 2000 / w), cast: S.some(m => m.castShadow) });
    b.matrixAutoUpdate = true; return put(g, b, (x0 + x1) / 2, y0, hinten + .001);
  };
  const echt = t => { for (const m of t.weg ?? []) m.layers.set(0); t.weg = null; if (t.blatt) t.blatt.visible = false; };
  const seh = (t, gleich) => {
    if (!WEIT.has(schuss)) return echt(t); const L = karten(t); if (L.length < 2) return echt(t); L.forEach(m => m.updateWorldMatrix(true, false)); const s = zeichen(t.grob?.() || L); if (t.weg && s === t.gilt) return; echt(t); if (s !== t.gilt) { if (!gleich && s !== t.vorhin) { t.vorhin = s; return; } if (t.blatt) { g.remove(t.blatt); const a = t.blatt.material; a.map.dispose(); a.bumpMap?.dispose(); a.dispose(); t.blatt.geometry.dispose(); } t.blatt = male(L); t.wie?.(t.blatt); t.gilt = s; }
    t.blatt.visible = true; t.weg = L; for (const m of L) m.layers.set(1);
  };
  /* sicht: a new picture, the real ones are there. deck: everything has its place, now the sheets */ r.sicht = s => { schuss = s; TEIL.forEach(echt); }; r.deck = () => { for (const t of TEIL) seh(t, true); }; r.tick = () => { for (const t of TEIL) seh(t, false); }; r.zurueck = () => { schuss = ''; TEIL.forEach(echt); };
  return ort.fern16 = r;
}
