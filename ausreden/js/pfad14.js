// Episode 14: the footpath up the hill and whoever walks on it. The dinosaur, the old duck and later the hen, seen from the side, one behind the other. Between two pictures they always have come further and got smaller, and as long as they are looked at they walk on.
// 1: near the road (kreis14) | 2: a bend higher (ampel11) | 3: up on the ridge against the sky (kreis14). Also what dries between lorry and van after the rain, and the sign for people on foot, bigger than in the other episodes.
import { card, put, gruppe, reseed } from './papier.js';
import { innen } from './pappe11.js';
import { fx } from './ton.js';
import * as B from './buehne.js';

const O = { cast: false }, WEG = '#b08a56', RAND = '#8a6c3e', Z0 = -2.95;
/* x0 to x1: where the first one is when the picture begins and where it is heading for without ever getting there, y: height of the path there, s: how big. ab: how far the others are behind, es: how big they are */
const STUFE = [null,
  { x0: 1.0, x1: 2.2, y: [.86, 1.0], s: .52, ab: [1.8, 3], es: [.58, .54] },
  { x0: 1.3, x1: 1.95, y: [1.78, 1.9], s: .39, ab: [1.36, 2.12], es: [.5, .46] },
  { x0: 1.75, x1: 2.2, y: [2.98, 3.0], s: .32, ab: [1.2, 1.95], es: [.46, .42] }];

/* the hen from the side: two feet that take turns, a head of its own that can look back */
function laufhuhn(p) {
  const g = gruppe(p), px = { ...O, px: 150 }, b = [0, 1].map(i => put(g, card(1.1, .6, k => { for (const [x, y] of i ? [[-.16, 0], [.12, .1]] : [[.14, 0], [-.1, .1]]) for (const [c, w] of [['#7d5a35', .1], ['#eda12c', .065]]) { k.line([[x * .5, .55], [x, y + .08]], c, w); k.line([[x - .08, y + .05], [x + .16, y + .05]], c, w); } }, px), 0, 0, -.02));
  put(g, card(1.7, 1.5, k => { k.kurve([[-.78, 1.12], [-.62, .56], [-.1, .36], [.38, .5], [.5, .88], [.3, 1.16], [-.2, .96], [-.6, 1.2]], '#fdfaf0', { edge: .05 }); k.kurve([[-.36, .9], [-.3, .62], [.06, .58], [.2, .8], [-.04, .9]], '#e9e2cd', { edge: .03 }); }, px));
  const kopf = gruppe(g, .3, 1.1, .02); put(kopf, card(1, 1.1, k => { k.kurve([[-.2, .0], [.16, .0], [.22, .34], [.18, .62], [-.04, .7], [-.22, .56], [-.24, .3]], '#fdfaf0', { edge: .045 }); k.kurve([[-.2, .62], [-.16, .86], [-.05, .76], [.02, .92], [.1, .76], [.2, .8], [.16, .6]], '#d8352a', { edge: .032 }); k.cut([[.18, .5], [.42, .4], [.18, .32]], '#eda12c', { edge: .025 }); k.kurve([[.1, .3], [.22, .28], [.2, .1], [.1, .14]], '#d8352a', { edge: .02 }); k.dot(.07, .48, .06, '#17161c'); }, px), 0, -.12, 0);
  return { g, kopf, schritt: i => { b[0].visible = !(i % 2); b[1].visible = !!(i % 2); } };
}

export function pfad14(ort, laufente) {
  if (ort.pfad14) return ort.pfad14; const r = {}, g = gruppe(ort.g, 0, 0, Z0), Z = { wie: 0, zahl: 0, t: 0, rum: 0, nick: 0 }; let wer = null, weg = null, nr = 0; /* the hill with the path that winds up, narrower with every bend. Its ridge stands against the sky */
  const HUEGEL = () => { if (weg) return; reseed(2400); weg = put(ort.g, card(13, 3.6, k => { const c = k.g, l = c.createLinearGradient(0, 3, 0, 0); l.addColorStop(0, '#5fae54'); l.addColorStop(1, '#4f9f48'); const P = []; for (let q = -6.4; q <= 6.41; q += .4) P.push([q, 2.96 - Math.max(0, -.6 - q) ** 2 * .055 - Math.max(0, q - 4.4) ** 2 * .08 + Math.sin(q * 1.7) * .015]); innen(k, k.cut([[-6.4, 0], ...P, [6.4, 0]], '#5fae54', { edge: .05, shade: 0, jit: 0 }), () => { c.fillStyle = l; c.fillRect(-6.5, 0, 13, 2.9);
      const zug = (Q, w) => { for (const [col, d] of [[RAND, .07], [WEG, 0]]) for (let i = 0; i < Q.length - 1; i++) { const n = 14; for (let j = 0; j < n; j++) { const p = j / n, [x, y] = Q[i], [u, v] = Q[i + 1]; k.line([[x + (u - x) * p, y + (v - y) * p], [x + (u - x) * (p + 1 / n), y + (v - y) * (p + 1 / n)]], col, w(i + p) + d); } } };
      zug([[-6, .5], [5.2, 1.04], [-3, 1.66], [4.8, 2.04], [-1.6, 2.62], [3.6, 2.93]], t => .24 - t * .036) /* wet earth, darker than bones and feathers */; for (let i = 0; i < 26; i++) { const x = -5.5 + (i * .618 % 1) * 11, y = .5 + (i * .37 % 1) * 2; k.dot(x, y, .035, i % 2 ? '#fffdf0' : '#ffe27a'); } }); }, { ...O, px: 80 }), 0, 0, Z0 - .05); };
  const bau = () => { if (wer) return;
    HUEGEL();
    const e = laufente(); g.add(e); const h = laufhuhn(g); wer = [{ g: e, schritt: e.schritt }, h]; };
  const D = () => B.fig.DINO, tief = n => { const s = STUFE[Z.wie], z = D(), k = 1 - Math.exp(-Z.t / 70), x = s.x0 + (s.x1 - s.x0) * k, y = q => { const p = (q - s.x0 + 4) / (s.x1 - s.x0 + 4); return s.y[0] + (s.y[1] - s.y[0]) * (s.x1 === s.x0 ? 1 : (q - s.x0) / (s.x1 - s.x0) * .5 + .5); }, geht = !Z.rum;
    const p2 = Z.t / 15; z.g.position.set(x, y(x) + (geht ? Math.abs(Math.cos(p2 * 6.283)) * .1 * s.s : 0), Z0); z.fuss.forEach((q, j) => { const p = ((p2 + j * .5) % 1 + 1) % 1, S = .45; if (!geht) { q.x = j ? -.1 : .1; q.y = 0; return; } if (p < .6) { q.x = S - p / .6 * 2 * S; q.y = 0; } else { const v = (p - .6) / .4; q.x = -S + v * 2 * S; q.y = Math.sin(v * Math.PI) * .4; } });
    wer.forEach((w, i) => { const a = x - s.ab[i], i2 = Math.floor(Z.t / 3) + i; w.g.visible = i < Z.zahl - 1; w.g.scale.setScalar(s.es[i]); w.g.position.set(a, y(a) + (geht && i2 % 2 ? .1 * s.es[i] : 0), .06 + i * .04); w.g.rotation.z = geht ? (i2 % 2 ? .05 : -.05) : 0; w.schritt(geht ? i2 : 0); }); const h = wer[1].kopf; h.scale.x = Z.rum ? -1 : 1; h.position.y = 1.1 - .16 * Z.nick; };
  /* the real figure, on a small scale: its own steps are too long for that, so its feet are led from here. Silent, it is far away */
  const an = () => { const d = D(); d.k14 = true; d.g.visible = true; d.frisch(); d.vorn(false); d.hinten.visible = false; d.koffer.visible = true; d.gestellt = true; d.g.scale.setScalar(STUFE[Z.wie].s); d.sofort({ x: STUFE[Z.wie].x1, y: 0, lookX: 1, lookY: .05, lid: .1 }); d.tick = n => { Object.getPrototypeOf(d).tick.call(d, n); if (Z.wie) tief(n); }; tief(0); };
  const aus = () => { const d = D(); if (Z.wie === 0 || !d) return; delete d.tick; d.frisch(); d.g.visible = false; d.k14 = false; d.g.scale.setScalar(1); d.koffer.visible = false; };
  /* n: how many, stufe: which bend. zack: they are on their way there already */
  r.zeig = (stufe, n, zack) => { nr++; aus(); Z.wie = stufe; Z.zahl = n; Z.rum = Z.nick = 0; Z.t = zack ? 40 : 0; if (stufe) { bau(); an(); } g.visible = !!stufe; };
  /* the first and the last one look back over their shoulders, nod twice, and on they go */
  r.nickt = async lauf => { if (!Z.wie) return; const ich = ++nr, halt = () => ich !== nr; Z.rum = 1; D().zurueckblick(true); D().setz({ lookX: -1 }); await lauf(18, i => { const v = [0, 0, 0, 0, 0, .6, 1, .4, 0, .6, 1, .4, 0, 0, 0, 0, 0, 0][i]; Z.nick = v; D().sofort({ kopf: -.42 * v }); if (i === 6) fx.tapp?.(.2); }, halt); if (halt()) return; Z.nick = Z.rum = 0; D().zurueckblick(false); D().setz({ lookX: 1, kopf: 0 }); };
  r.weg = () => { r.zeig(0, 0, true); };
  r.sicht = s => { const da = !!Z.wie && (s === 'kreis14' || s === 'ampel11'); g.visible = da; if (Z.wie && D()) D().g.visible = da; };
  r.da = () => Z.wie; r.tick = () => { if (Z.wie && !Z.rum) Z.t++; };

  /* ---------- after the rain: the hill, and the quilt that hangs between the lorry and the van to dry. Below it one sees only feet ---------- */
  let decke = null, lx = null; r.waesche = an => { if (an && !decke) { decke = gruppe(ort.g, -6.88, 0, -1.34); reseed(2410); put(decke, card(2.9, 3.7, k => { k.line([[-1.3, 3.3], [-.7, 3.16], [.7, 3.16], [1.3, 3.3]], '#7d5a35', .06); const P = k.kurve([[-.74, 3.2], [.74, 3.2], [.78, 2], [.72, 1.02], [.36, .94], [0, 1.02], [-.38, .93], [-.74, 1.0], [-.78, 2]], '#4b3a78', { edge: .045 }); innen(k, P, () => { for (let i = 0; i < 5; i++) for (let j = 0; j < 7; j++) if ((i + j) % 2) k.flat(-.8 + i * .33, .9 + j * .33, .33, .33, '#5d4a90'); k.flat(-.8, 2.92, 1.6, .3, '#efe7da'); }); for (const x of [-.5, .1, .55]) k.rect(x - .04, 3.08, .08, .24, '#e8c88f', { edge: .016 }); for (const [x, y] of [[-.38, .74], [.37, .78]]) k.kurve([[x - .05, y], [x + .05, y], [x + .015, y + .16], [x - .015, y + .16]], '#a9dff7', { edge: .014, shade: 0 }); }, { ...O, px: 120 })); }
    if (an) HUEGEL(); if (weg) weg.visible = !!an; if (decke) decke.visible = !!an; const L = ort.laster?.g; if (L) { lx ??= L.position.x; L.position.x = lx - (an ? 1.25 : 0); } };
  /* ---------- the blue sign, a good third bigger. It covers the painted one ---------- */
  let schild = null; r.schild = an => { if (an && !schild) { schild = put(ort.g, card(2.1, 2.2, k => { const w = '#fffdf4', y0 = 1.32; k.ell(0, y0, .62, .62, '#2f6fb4', { n: 28, edge: .05 }); k.g.strokeStyle = w; k.g.lineWidth = .04; k.g.beginPath(); k.g.arc(0, y0, .53, 0, 7); k.g.stroke(); const q = (x, y) => [x * 1.44, y0 + (y - 2.6) * 1.44]; k.dot(...q(.02, 2.83), .1, w); for (const [l, b] of [[[[0, 2.7], [-.02, 2.52]], .16], [[[-.02, 2.5], [-.15, 2.31]], .086], [[[0, 2.5], [.1, 2.4], [.13, 2.3]], .086], [[[.02, 2.7], [.17, 2.58]], .065], [[[-.02, 2.7], [-.15, 2.55]], .065]]) k.line(l.map(p => q(...p)), w, b); k.rect(-.88, .06, 1.76, .56, '#fffdf4', { edge: .04 }); k.text('Fußgänger frei', 0, .255, .212, '#2b2430'); }, { ...O, px: 190 }), 6.4, 1.28, -.7); } if (schild) schild.visible = !!an; };
  r.zurueck = () => { r.weg(); r.waesche(false); r.schild(false); }; r.zurueck(); return ort.pfad14 = r;
}
