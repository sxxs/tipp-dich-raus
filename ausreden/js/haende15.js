// Episode 15: small things on hands and bodies. A pointing finger and an open palm, so that four gestures are four different ones; the nut as a ring; drops from wet hair; the hand that runs along the board while he reads.
// Drawn when needed for the first time. Everything is a state; `haende15(f)` alone takes everything away again.
import { card, put, gruppe, reseed } from './papier.js';

const O = { cast: false, px: 200 }, HAUT = { HELD: '#d99f6e', 'BRÄUTIGAM': '#f0c3a0' }, HAUT2 = { HELD: '#b97a4c', 'BRÄUTIGAM': '#d99f7a' };
/* both point away from the arm, that is downwards on the card */
const BILD = {
  finger: (h, h2) => k => { k.kurve([[-.075, .02], [.075, .02], [.085, .42], [-.085, .42]], h, { edge: .032 }); k.kurve([[-.17, .4], [.02, .34], [.19, .42], [.2, .68], [-.18, .68]], h, { edge: .034 }); for (const x of [-.02, .08]) k.line([[x, .44], [x, .54]], h2, .022); k.line([[-.04, .1], [.04, .1]], h2, .018); },
  flach: (h, h2) => k => { for (const [x, y, w] of [[-.17, .16, -.05], [-.06, .06, -.02], [.06, .07, .02], [.17, .18, .05]]) k.kurve([[x + w - .055, y], [x + w + .055, y], [x + .062, .46], [x - .062, .46]], h, { edge: .028 }); k.kurve([[-.34, .3], [-.25, .26], [-.12, .5], [-.16, .62]], h, { edge: .028 }); k.kurve([[-.22, .4], [.22, .4], [.2, .74], [-.18, .74]], h, { edge: .028 }); k.line([[-.12, .54], [.1, .58]], h2, .02); }
};
export function hand15(f, seite, art) {
  const n = f.name, H = f.hand15 ??= {}; for (const q in H) H[q].visible = false; if (!art || !HAUT[n]) return;
  (H[seite + art] ??= (() => { reseed(4300); const u = f['arm' + seite].userData; return put(u.E, card(1, .9, BILD[art](HAUT[n], HAUT2[n]), O), 0, u.hand.position.y - .62, .06); })()).visible = true;
}
/* the nut on his finger, with a small flash */
export function ring15(f, an) {
  if (!an && !f.ring15) return; f.ring15 ??= (() => { reseed(4310); const u = f.armL.userData; return put(u.E, card(.4, .4, k => { k.g.strokeStyle = '#7d5a35'; k.g.lineWidth = .1; k.g.beginPath(); k.g.arc(0, .2, .075, 0, 7); k.g.stroke(); k.g.strokeStyle = '#f2b632'; k.g.lineWidth = .06; k.g.beginPath(); k.g.arc(0, .2, .075, 0, 7); k.g.stroke(); k.line([[.02, .3], [.12, .3]], '#ffffff', .025); k.line([[.07, .25], [.07, .35]], '#ffffff', .025); }, O), .06, u.hand.position.y - .2, .09); })(); f.ring15.visible = !!an;
}
/* water runs out of his hair */
export function tropft15(f, an) { if (!an && !f.tropf15) return; f.tropf15 ??= (() => { reseed(4320); const G = gruppe(f.head, 0, 0, .2); G.T = [[-.4, 0], [.36, 5], [.02, 9]].map(([x, t]) => { const m = put(G, card(.3, .36, k => k.kurve([[0, .34], [.085, .13], [0, .03], [-.085, .13]], '#7fcdf0', { edge: .02, shade: 0 }), O)); m.userData.v15 = [x, t]; return m; }); return G; })(); f.tropf15.visible = !!an; }
export const tropfTick15 = (f, n) => { const G = f.tropf15; if (!G?.visible) return; for (const m of G.T) { const [x, t] = m.userData.v15, p = ((n + t) % 13) / 12; m.position.set(x, .95 - p * p * 1.5, 0); } };
/* shyly at himself */
export function ich15(f, an) { if (!an && !f.ich15) return; f.ich15 ??= (() => { reseed(4330); const G = gruppe(f.body, .34, 1.98, .34); G.rotation.z = -1.2; put(G, card(1, .9, BILD.finger(HAUT[f.name], HAUT2[f.name]), O), 0, -.3, 0); put(G, card(.6, .9, k => { k.kurve([[-.15, .1], [.15, .1], [.2, .8], [-.2, .8]], '#8f79c4', { edge: .035 }); k.rect(-.17, .06, .34, .08, '#fffaf0', { edge: .016 }); }, O), 0, .3, -.01); return G; })(); f.ich15.visible = !!an; }
/* eyes closed with laughing, not with sleep: the same line of lashes, upside down. The card is drawn at the first blink, so this looks again with every step */
export function lachend15(f, an = f.lacht15) { f.lacht15 = !!an; for (const e of f.eyes) if (e.zu) { const s = an ? -1 : 1; e.zu.scale.y = s; e.zu.position.y = -s * e.r * 1.5; } }
/* while he sits the flowers hang lower in his hand: beside him sits somebody with a face */
export const tief15 = (f, y) => { const s = f.strauss; if (s) s.position.y = (s.userData.y15 ??= s.position.y) - y; };
export function haende15(f) { tief15(f, 0); lachend15(f, false); hand15(f); ring15(f, false); tropft15(f, false); ich15(f, false); }
