// Episode 16: why nobody hears a screw on the way „stopfen“, from close by and without a word (schraube16, a set of its own). It squeaks and a bird opens its eye, a dollop of cream lands on it, it turns without a sound and the bird sleeps on.
// Setters are states and take zack last, a movement returns a promise.
import { card, put, gruppe, reseed } from './papier.js';
import { rund } from './pappe11.js';
import { fx } from './ton.js';
import { warte } from './uhr.js';
import { SET16, TAKT16 as TAKT, TON16, matt16, leucht16, glanz16 } from './fest16.js';
import { sahne16 } from './dinge16.js';
import { schlaeft16, kopf16 } from './voegel16.js';

const O = { cast: false }, EDGE = '#7d5a35', HAUT = '#e9b48f', HAUT2 = '#c98b67';
const glimmt = (m, a = .3) => { m.material.emissive.set('#ffffff'); m.material.emissiveMap = m.material.map; m.material.emissiveIntensity = a; return matt16(m); };
export function schraube16(ort) {
  if (ort.schraube16) return ort.schraube16; const r = {}, Z = { schuss: '', stufe: 0 }; let S = null, nr = 0;
  const X = -.35, Y = 1.75;
  const bau = () => S ??= (() => {
    const g = gruppe(ort.g, SET16.schraube, 0, 0); reseed(5600); put(g, card(15, 9, k => { const G = k.g, l = G.createLinearGradient(0, 9, 0, 0); l.addColorStop(0, '#20123f'); l.addColorStop(1, '#5c3c86'); G.fillStyle = l; G.fillRect(-7.5, 0, 15, 9); glanz16(k, 2.6, 5.6, 2.4, '255,200,130', .3); glanz16(k, -3.4, 5.9, 2.0, '120,220,214', .22); }, { ...O, px: 36, solid: true }), 0, -2, -2);
    /* a corner of the box and three bars, so large that one sees the slot of the screw */
    glimmt(put(g, card(10, 4.6, k => { rund(k, -4.9, .1, 9.8, 3.0, .2, '#7a5a96', { edge: .07 }); k.flat(-4.7, .3, 9.4, 2.6, '#3a2a52'); [[-3.3, 0], [-.35, 4], [2.6, 3]].forEach(([x, i]) => { rund(k, x - 1.28, .42, 2.56, 2.34, .22, TON16[i], { edge: .07, shade: 0 }); k.line([[x - 1.08, .62], [x - 1.08, 2.56]], 'rgba(255,255,255,.8)', .08); k.dot(x, 1.55, .5, 'rgba(60,40,70,.35)'); if (i !== 4) { k.ell(x, 1.55, .4, .4, '#c7d0d8', { edge: .05, n: 26 }); k.line([[x - .26, 1.42], [x + .26, 1.68]], '#5b6470', .09); } }); }, { ...O, px: 100 }), 0, .2, 0), .22);
    const s = g.s = gruppe(g, X, Y, .1); matt16(put(s, card(1.2, 1.2, k => { k.ell(0, .6, .42, .42, '#dbe3e9', { edge: .05, n: 28 }); k.line([[-.3, .6], [.3, .6]], '#4c5560', .12); k.line([[-.2, .82], [.06, .92]], '#ffffff', .05); }, { ...O, px: 190 }), 0, -.6, 0));
    g.sahne = glimmt(put(g, card(2, 2, k => sahne16(k, [[-.34, .86, 1.2], [.34, .84, 1.2], [-.2, 1.2, 1.1], [.24, 1.18, 1.2], [0, .98, 1.7], [.02, 1.34, .9], [-.3, .56, .6], [.36, .5, .5]], .33), { ...O, px: 190 })), .5); g.sahne.geometry.translate(0, -1, 0); g.sahne.position.set(X, Y, .3); g.ring = matt16(put(g, card(2, 2, k => { k.g.lineCap = 'round'; const P = []; for (let i = 0; i <= 26; i++) { const a = i / 26 * 9.4; P.push([Math.cos(a) * (.1 + i * .017), 1 + Math.sin(a) * (.1 + i * .015)]); } k.line(P, '#e2bfae', .06); }, { ...O, px: 160 }))); g.ring.geometry.translate(0, -1, 0); g.ring.position.set(X, Y, .34);
    /* the screwdriver comes from the front at an angle: yellow handle, his fist around it */
    const d = g.d = gruppe(g, X, Y, .5); matt16(put(d, card(5, 3.4, k => { k.line([[.06, .06], [1.5, 1.2]], EDGE, .22); k.line([[.06, .06], [1.5, 1.2]], '#d7dfe4', .14); k.line([[1.35, 1.08], [2.5, 1.98]], EDGE, .52); k.line([[1.35, 1.08], [2.5, 1.98]], '#ffd23f', .42); k.line([[1.44, 1.24], [2.3, 1.92]], '#fff0a0', .07); }, { ...O, px: 130 })));
    matt16(put(g, card(5, 4, k => { k.g.translate(-.3, 0); for (const [c, w] of [[EDGE, 1.06], ['#a5d6c0', .94]]) k.line([[1.2, 1.7], [3.0, 3.2]], c, w); k.ell(.95, 1.45, .56, .52, HAUT, { edge: .055, n: 24 }); for (let i = 0; i < 4; i++) { const a = .44 + i * .24; for (const [c, w] of [[EDGE, .3], [HAUT, .22]]) k.line([[.72 + i * .1, 1.72 - i * .22], [.38 + i * .1, 1.56 - i * .22]], c, w); void a; } k.line([[.95, 1.72], [1.2, 1.6]], HAUT2, .04); }, { ...O, px: 120 }), X + 1.35, Y + .1, .56));
    g.zisch = leucht16(put(g, card(3.6, 3, k => { for (const [a, b, c, e] of [[.62, 1.5, 1.45, 1.5], [.5, 2.0, 1.1, 2.6], [-.5, 2.0, -1.1, 2.6], [-.62, 1.5, -1.5, 1.5], [-.5, 1.0, -1.1, .4], [.5, 1.0, 1.1, .4]]) { const l = Math.hypot(c - a, e - b), u = (c - a) / l, v = (e - b) / l, q = (p, s) => [a + (c - a) * p - v * s, b + (e - b) * p + u * s]; k.line([[a, b], q(.55, .17), q(.45, -.17), [c, e]], '#fff3a8', .1); } }, { ...O, px: 110 }), X, Y - 1.5, .28)); 
    g.loeffel = glimmt(put(g, card(3.4, 2.2, k => { for (const [c, w] of [[EDGE, .24], ['#cfd6da', .15]]) k.line([[-1.6, 1.5], [.4, .7]], c, w); k.ell(.7, .62, .56, .26, '#cfd6da', { edge: .05, n: 24 }); }, { ...O, px: 120 })), .2);
    /* the one that has to sleep on sits on the edge of the box */ const v = g.v = gruppe(g, -2.35, 3.24, .12), F = 0; reseed(5610); g.schlaf = glimmt(put(v, card(2.9, 2.2, k => { k.g.translate(0, .2); schlaeft16(k, 0, 0, 1.3, F); }, { ...O, px: 130 }), 0, -.2, 0), .3); g.wach = glimmt(put(v, card(2.9, 2.4, k => { k.g.translate(0, .2); schlaeft16(k, 0, 0, 1.3, F, undefined, { wach: true }); kopf16(k, 0, 0, 1.3, F); }, { ...O, px: 130 }), 0, -.2, .01), .3); return g;
  })();
  const auf = () => { if (Z.schuss !== 'schraube16') { if (S) S.visible = false; return; } bau(); S.visible = true; const an = Z.stufe > 0; S.sahne.visible = S.ring.visible = an; S.zisch.visible = S.loeffel.visible = S.wach.visible = false; S.schlaf.visible = true; S.sahne.scale.setScalar(1); S.v.rotation.z = 0; S.s.rotation.z = .4; S.d.rotation.z = 0; };
  r.probe = async zack => {
    const ich = ++nr, los = async n => { await warte(TAKT * n); return ich !== nr; }; Z.stufe = zack ? 1 : 0; auf(); if (zack) return; bau(); if (await los(2)) return;
    fx.quietsch(1); S.wach.visible = true; S.schlaf.visible = false; for (let i = 0; i < 6; i++) { S.zisch.visible = i % 3 !== 2; S.zisch.scale.setScalar(.92 + (i % 2) * .12); S.s.rotation.z = .4 - i * .07; S.d.position.x = X + (i % 2 ? .05 : -.05); S.v.rotation.z = i % 2 ? .05 : -.05; if (await los(1)) return; } S.zisch.visible = false; S.d.position.x = X; S.v.rotation.z = 0; if (await los(2)) return;
    /* the spoon tips over */ S.loeffel.visible = true; for (const [y, a] of [[2.5, 0], [1.6, 0], [1.3, -.25], [1.3, -.6]]) { S.loeffel.position.set(X - .75, Y + y - .5, .7); S.loeffel.rotation.z = a; if (await los(1)) return; } S.sahne.visible = true; fx.splat?.(); Z.stufe = 1; for (const s of [1.35, .86, 1.08, 1]) { S.sahne.scale.set(s, 2 - s, 1); if (await los(1)) return; } S.loeffel.visible = false; if (await los(1)) return;
    /* nothing. Not a sound */ S.ring.visible = true; for (let i = 0; i < 9; i++) { S.ring.rotation.z = S.sahne.rotation.z = -i * .42; S.s.rotation.z = -i * .42; if (i === 4) { S.wach.visible = false; S.schlaf.visible = true; } if (await los(1)) return; } S.sahne.rotation.z = 0; await los(1);
  };
  r.zuck = an => { if (Z.schuss !== 'schraube16' || !S) return false; S.wach.visible = !!an; S.schlaf.visible = !an; return true; };
  r.sicht = s => { if (Z.schuss === 'schraube16' && s !== 'schraube16') nr++; Z.schuss = s; auf(); }; r.tick = () => { }; r.zustand = () => Z.stufe; r.zurueck = () => { nr++; Z.schuss = ''; Z.stufe = 0; auf(); }; r.zurueck(); return ort.schraube16 = r;
}
