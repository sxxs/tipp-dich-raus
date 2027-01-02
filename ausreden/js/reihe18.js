// Episode 18: the row, seen exactly from the side (hallo, ueben). Five large people with air between them, a sixth cut by the left edge, behind them cars in the shade with their numbers; and the picture in which Lehne has his arms around two of them.
// Everybody in the row is a card of his own, also those with a name, one card per posture. Only the child is the real figure and stands the other way. Several cameras look at this one set (KAM18).
// dorf18.js builds the sets and the shots, leute18.js passes the postures on.
import { card, put, gruppe } from './papier.js';
import { warte } from './uhr.js';
import { rund, streu } from './pappe11.js';
import { ROSA, VANILLE, himmel18, huegel18, baum18, wiese18, schattenwurf, schattenei, ampel18, zahl18, seite18, profil18, masse18, mensch18, fetzen18, glas18 } from './bild18.js';

const O = { cast: false }, TAKT = 1 / 12, SR = .86, BODEN = .78, ZR = .3;
/* set, middle of the picture in x and y, distance */
export const KAM18 = { hinten18: ['reihe18', .75, 3.5, 6.9], nase18: ['reihe18', .1, 3.42, 6.9], /* she is small, so the picture goes to her */ buch18: ['uhr18', -.95, 2.95, 7.7], zaehl18: ['elfauto18', 2.98, 2.8, 7.6], bremse18: ['reihe18', 1.85, 3.66, 8.5] };

/* ---------- the sets ---------- */
/* what stands behind the row lies in the shade of the hedge: quiet and dark, only the numbers shine */
const hinter = k => {
  himmel18(k, 3, 7.2, 'nachmittag', [[-3.6, 6.0, 1.1], [.6, 5.9, .9]]); for (const [x, s] of [[-7.4, 1.5], [-6, 1.3], [-4.7, 1.5], [-3.5, 1.2], [-2.3, 1.45], [-1.1, 1.3], [3.4, 1.3], [4.7, 1.5], [6, 1.4], [7.4, 1.5]]) baum18(k, x, 3.1, s, '#4b8f5a'); huegel18(k, x => 3.9 + Math.sin(x * 1.3) * .12, '#3f7f55');
  k.flat(-9, .9, 18, .9, '#9d978c'); seite18(k, -8.4, 1.28, '#6f9cc8'); seite18(k, -3.3, 1.28, '#7fb0a0'); k.g.save(); k.g.translate(-3.3, 1.28); k.g.restore();
  /* the lorry: one large plain wall */ for (const x of [.2, 2.7]) k.dot(x, 1.55, .46, '#2c2a33'); rund(k, -.55, 1.62, 3.9, 3.3, .06, '#7fae9c', { edge: .06 }); k.line([[-.5, 1.95], [3.3, 1.95]], '#5f8a78', .06); for (const x of [.42, 2.36]) k.line([[x, 2.1], [x, 4.84]], 'rgba(40,70,60,.28)', .03);
  /* and a piece of the van */ rund(k, 3.75, 1.5, 4, 2.9, .2, ROSA, { edge: .06 }); k.flat(3.8, 2.9, 4, 1.4, VANILLE);
  k.g.fillStyle = 'rgba(22,46,74,.46)'; k.g.fillRect(-9, .8, 18, 4.15); const l = k.g.createLinearGradient(0, 6.4, 0, 4.95); l.addColorStop(0, 'rgba(22,46,74,0)'); l.addColorStop(1, 'rgba(22,46,74,.46)'); k.g.fillStyle = l; k.g.fillRect(-9, 4.95, 18, 1.5);
  wiese18(k, 1.2, 'nachmittag', 70, 31); k.line([[-9, 1.19], [9, 1.19]], '#b9e07a', .05);
};
/* the traffic light with the watch that hangs from it. Its second hand goes on, tick by tick */
const uhrBild = k => { k.cut([[-.24, 2.1], [.24, 2.1], [.2, 1.5], [-.2, 1.5]], '#8a5430', { edge: .04 }); k.cut([[-.2, .7], [.2, .7], [.17, -.1], [-.17, -.1]], '#8a5430', { edge: .04 }); for (let i = 0; i < 4; i++) k.dot(0, .06 + i * .14, .035, '#4a2c18'); k.ell(0, 1.1, .56, .56, '#e0a93a', { edge: .05, n: 30 }); k.dot(0, 1.1, .45, '#fffdf2'); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; k.line([[Math.sin(a) * .34, 1.1 + Math.cos(a) * .34], [Math.sin(a) * .41, 1.1 + Math.cos(a) * .41]], '#3a2a22', i % 3 ? .025 : .05); } k.line([[0, 1.1], [.2, 1.1]], '#3a2a22', .065); k.line([[0, 1.1], [0, 1.4]], '#3a2a22', .045); k.rect(.53, 1.04, .1, .12, '#e0a93a', { edge: .02 }); };
const schild = (k, n, x, y, a) => { k.g.save(); k.g.translate(x, y); k.g.rotate(a); rund(k, -.46, 0, .92, .96, .1, '#fff3da', { edge: .045 }); zahl18(k, n, 0, .2, .66); k.g.restore(); };
export const BAUENR = {
  uhr18(g, { grund }) {
    grund(g, k => { himmel18(k, 2, 7.2, 'nachmittag', [[-3.9, 5.6, 1.2], [4.6, 5.7, 1]]); huegel18(k, x => 2.9 + Math.sin(x * .5 + 1) * .3, '#a9cfae'); huegel18(k, x => 2.3 + Math.sin(x * .7 + 2.6) * .2, '#6fae55'); for (const [x, s] of [[-4.9, 1.5], [-3.6, 1.1], [4.9, 1.3]]) baum18(k, x, 2.2, s, '#3f8f4c'); wiese18(k, 1.9, 'nachmittag', 90, 41); ampel18(k, 1.7, 2.75, 1.22, 2.4); schattenwurf(k, [[1.5, .4], [1.9, .4], [-.6, .05], [-1.2, .05]], 'rgba(24,60,30,.34)'); });
    const r = {}; r.uhr = put(g, card(1.6, 2.5, k => { k.g.translate(0, .2); uhrBild(k); }, { ...O, px: 190 }), 3.02, 2.9, -.3); put(g, card(1.9, .5, k => k.line([[-.9, .3], [.55, .38], [.58, .08]], '#5b6470', .07), { ...O, px: 130 }), 2.5, 4.98, -.35);
    r.zeiger = put(g, card(.3, 1, k => k.line([[0, .44], [0, .86]], '#e0301e', .03), { ...O, px: 200 }), 3.02, 4.2, -.28); r.zeiger.geometry.translate(0, -.5, 0); r.tick = n => { if (n % 12 === 0) r.zeiger.rotation.z = -Math.floor(n / 12) % 60 * Math.PI / 30; }; return r;
  },
  /* the eleventh car, and everybody who has an opinion about its number */
  elfauto18(g, { grund }) {
    grund(g, k => { himmel18(k, 2, 7, 'nachmittag', [[-4.4, 5.9, 1], [2.6, 5.8, 1.2]]); huegel18(k, x => 3.3 + Math.sin(x * .5 + 2) * .3, '#a9cfae'); huegel18(k, x => 2.8 + Math.sin(x * .7 + 1) * .2, '#6fae55'); for (const [x, s] of [[-4.6, 1.3], [3.3, 1], [4.5, 1.3]]) baum18(k, x, 2.8, s, '#3f8f4c'); k.cut([[-9, .95], [9, .95], [9, 2.3], [-9, 2.3]], '#cabfa8', { edge: .05, shade: 0 }); seite18(k, -6.9, 1.5, '#e7c35a'); seite18(k, 5.6, 1.5, '#d98a4a'); wiese18(k, 1.15, 'nachmittag', 80, 43); k.line([[-9, 1.14], [9, 1.14]], '#b9e07a', .05); });
    put(g, card(7, 5, k => { k.g.translate(0, .3); k.g.scale(1.16, 1.16); seite18(k, 0, 0, '#9a8fc8'); zahl18(k, 11, -.72, .42, 1.3, .14); }, { ...O, px: 150 }), -.55, 1.0, -.6); return {};
  },
  reihe18(g, { grund }) { grund(g, k => { hinter(k); ampel18(k, 2.98, 3.62, .74, 2.9); for (let i = 0; i < 7; i++) fetzen18(k, -4.6 + i * 1.5, .32 + (i % 2) * .16, .42, streu(-.5, .5)); }); /* each number on a plate at a door, always in the gap between two people and never at somebody's neck */ const r = { zahlen: [2, 3].map(n => { const m = put(g, card(1.3, 1.3, k => schild(k, n, 0, .1, n === 2 ? .05 : -.06), { ...O, px: 170 }), 0, 0, -.9); m.visible = false; return m; }) }; r.zahl = (...P) => r.zahlen.forEach((m, i) => { m.visible = !!P[i]; if (P[i]) m.position.set(P[i][0], P[i][1], -.9); }); return r; },
  /* the same place from the front: now everybody looks at us */
  arm18(g, { grund }) { grund(g, k => { hinter(k); }); const r = {}, K = (f, z) => put(g, card(12, 7.2, k => { k.g.translate(0, .6); f(k); }, { ...O, px: 130 }), 0, -.6, z), A = [[6, -3.5, 1.15, .96, 'r'], [5, 3.1, 1.12, .98, 'l'], [2, -1.0, 1.25, .98, 'l'], [7, 1.0, 1.25, .98, 'r']], V = [[0, -1.72, .3, 1.16, 'r'], [3, 1.86, .3, 1.16, 'l']];
    const reihe = (L, z) => { const t = {}; for (const w of ['redet', 'still']) { t[w] = K(k => { for (const [i, x, y, s, kopf] of L) { schattenei(k, x - .1, y + .03, .6 * s, .09, 'rgba(30,50,40,.35)'); mensch18(k, i, x, y, s, { arme: i === 0 ? 'bauch' : 'ab', mund: w === 'redet' ? (i % 2 ? 'laechel' : 'offen') : 'offen', kopf: w === 'redet' ? kopf : undefined }); if (i === 0) glas18(k, x + .1, y + 1.55 * s, 1.3 * s, 1, 0); } }, z); } return t; };
    const h = reihe(A, -.2), v = reihe(V, .0); r.still = an => { for (const t of [h, v]) { t.redet.visible = !an; t.still.visible = !!an; } }; r.still(false); return r; }
};

/* ---------- the row ---------- */
const WER = ['OPA', 'LEHNE', 0, 1, 2, 3], FAHR = .58;
/* where they stand: for the whole picture, and closer together for the near ones */
const WEIT = [1.8, .38, -1.04, -2.46, -3.88, -5.3], ENG = [1.42, .2, -1.3, -2.9, -4.3, -5.7];
/* nose to nose: two and two. Grandfather is left over */
const PAAR = { weit: [2.3, .95, -.62, -2.3, -3.88, -5.5], nah: [2.42, 1.16, -.52, -2.75, -4.3, -5.9], r: [-1, -1, 1, -1, 1, -1] };
export function reihe18(ort, D) {
  const r = {}; let leute = null, nr = 0, endlich = null, wie = 'reihe', kam = null, rolle = 'wink';
  const L = () => leute ??= WER.map((wer, i) => ({ wer, i, g: gruppe(D.set('reihe18').g, 0, BODEN, ZR - i * .012), karten: {}, o: {} }));
  const key = o => [o.arm ?? 'ab', o.gang ?? 0, o.mund ?? 'zu', o.zu ? 1 : 0, o.runter ?? 0].join('|');
  const zieh = (p, o = {}) => { p.o = o; const q = { ...o, mund: p.auf === undefined ? o.mund : p.auf ? 'offen' : 'zu' }, s = key(q), R = o.r ?? 1; for (const k in p.karten) p.karten[k].visible = k === s; if (!p.karten[s]) { const M = masse18(p.wer); p.karten[s] = put(p.g, card(3.4 * SR, (M.S + 2.1) * SR, k => { schattenwurf(k, [[-.34, .1], [.4, .1], [-.3, -.04], [-1.2, -.04]], 'rgba(24,50,30,.38)'); profil18(k, p.wer, 0, .07, SR, { ...q, lehnt: 0 }); }, { ...O, px: 190 }), 0, -.07, 0); } else p.karten[s].visible = true; p.g.position.x = o.x ?? p.g.position.x; p.g.position.y = BODEN + (o.y ?? 0); p.g.rotation.z = -(o.lehnt ?? 0) * R; p.g.scale.set(R * (o.schmal ?? 1), 1, 1); };
  const alle = f => L().forEach((p, i) => zieh(p, f(i, p))), X = i => (kam === 'hinten18' ? ENG : WEIT)[i], XP = i => PAAR[kam ? 'nah' : 'weit'][i];
  const zahlen = w => { const paar = w === 'zweite' || w === 'hallo'; D.set('reihe18').zahl(...kam === 'hinten18' ? [] : kam === 'nase18' ? [null, [-1.68, 2.1]] : kam === 'bremse18' || w === 'stau' ? [] : [paar ? [1.66, 1.5] : [1.1, 1.5], paar ? [-1.44, 1.5] : [-1.74, 1.5]]); };
  /* they wave one after the other and not in step: small, with a bent elbow */ const WINK = ['wink', 'wink2', 'wink', 'wink3'], winkt = (i, t) => WINK[(t + i * 3) % 4];
  const zeig = (w, t = 0) => { zahlen(w);
    if (w === 'reihe') return alle(i => rolle === 'wink' ? { x: X(i), arm: kam && i < 2 ? 'ab' : winkt(i, t), mund: i === 1 ? 'zu' : 'laechel' } : { x: X(i), arm: (t + i) % 2 ? 'rad2' : 'rad', mund: 'zu' });
    if (w === 'umdrehen') return alle(i => ({ x: X(i), r: -1, arm: kam && i < 2 ? 'ab' : winkt(i, t), mund: i === 1 ? 'zu' : 'laechel' }));
    if (w === 'zweite') return alle((i, p) => ({ x: XP(i), r: PAAR.r[i], arm: p.wer === 0 ? 'kompott' : 'ab', mund: 'zu', lehnt: i === 1 ? .1 : i === 0 ? .13 : 0, runter: p.wer === 'LEHNE' ? t ? 0 : 1 : 0 }));
    if (w === 'hallo') return alle((i, p) => ({ x: XP(i) + (i ? PAAR.r[i] * .12 : 0), r: PAAR.r[i], arm: p.wer === 0 ? 'kompott' : ['hand', 'hand', 'hand', 'wink', 'hand', 'wink'][i], mund: (i + (t >> 1)) % 2 ? 'offen' : 'laechel', lehnt: i === 1 ? .1 : 0, y: (i * 3 + t) % 5 ? 0 : .07 }));
    if (w === 'fahren') return alle(i => ({ x: WEIT[i] + FAHR, arm: 'rad', mund: 'zu' }));
    if (w === 'stau') return alle(i => ({ x: STAU(i), arm: 'bremse', mund: 'zu', lehnt: i ? .05 : -.1 }));
  };
  /* one runs gently into the other: afterwards there is no air between them */
  const STAU = i => WEIT[0] + FAHR - (i ? .24 : 0) - i * 1.02 + (i > 3 ? (i - 3) * -.12 : 0);
  const wechsel = async (zack, w, f) => { const ich = ++nr, ende = () => { zeig(w, 1); endlich = null; }; if (zack) return ende(); endlich = ende; const ok = async s => { await warte(s); return ich === nr; }; if (await f(ok) !== false && ich === nr) ende(); };
  const TUN = {
    reihe: z => wechsel(z, 'reihe', async () => { }),
    umdrehen: z => wechsel(z, 'umdrehen', async ok => { alle(i => ({ x: X(i), r: 1, schmal: .25, arm: 'ab' })); if (!await ok(TAKT)) return false; alle(i => ({ x: X(i), r: -1, schmal: .7, arm: 'ab' })); if (!await ok(TAKT)) return false; for (let t = 0; t < 5; t++) { zeig('umdrehen', t); if (!await ok(TAKT * 2)) return false; } }),
    /* every second one turns and is suddenly looking into a face. Silence; he looks at her nose, then at the number behind her */
    zweite: z => wechsel(z, 'zweite', async ok => { for (let n = 1; n <= 3; n++) { alle(i => ({ x: X(i) + (XP(i) - X(i)) * n / 3, r: n < 2 ? -1 : PAAR.r[i], schmal: n === 2 && PAAR.r[i] > 0 ? .4 : 1, arm: 'ab', y: n % 2 ? .1 : 0 })); if (!await ok(TAKT)) return false; } zeig('zweite', 0); if (!await ok(.5)) return false; }),
    hallo: z => wechsel(z, 'hallo', async ok => { for (let t = 0; t < 40; t++) { zeig('hallo', t); if (!await ok(TAKT * 2)) return false; } }),
    fahren: z => wechsel(z, 'fahren', async ok => { for (let n = 0; n < 8; n++) { alle(i => ({ x: WEIT[i] + FAHR * (n + 1) / 8, arm: (n + i) % 2 ? 'rad2' : 'rad', gang: n % 2 ? 1 : 2, y: n % 2 ? .1 : 0, mund: 'zu' })); if (!await ok(.15)) return false; } }),
    /* grandfather steps on a brake that is not there, and one after the other arrives */
    stau: z => wechsel(z, 'stau', async ok => { for (let n = 0; n < 10; n++) { alle(i => { const d = n - i * 1.5; return d < 0 ? { x: WEIT[i] + FAHR, arm: n % 2 ? 'rad2' : 'rad', gang: n % 2 ? 1 : 2, mund: 'zu' } : d < 1.5 ? { x: STAU(i) + (i ? .1 : 0), arm: 'bremse', lehnt: i ? .15 : -.24, mund: i ? 'offen' : 'zu', y: i ? .05 : 0 } : { x: STAU(i), arm: 'bremse', lehnt: i ? .05 : -.1, mund: 'zu' }; }); if (!await ok(.15)) return false; } })
  };
  r.kann = w => !!TUN[w]; r.stell = (w, zack) => { wie = w; return TUN[w](zack); };
  /* the picture has changed: the same posture, for this camera */
  r.sicht = (s, k, w, lenkrad) => { kam = k; rolle = lenkrad ? 'lenkrad' : 'wink'; if (s === 'reihe18') { if (TUN[w]) wie = w; zeig(wie, 1); } if (s === 'arm18') D.set('arm18').still(wie === 'still'); };
  r.still = () => { wie = 'still'; };
  const wo = wer => leute?.find(p => p.wer === wer), X0 = () => D.x('reihe18');
  r.kopf = wer => { const p = wo(wer); if (!p) return null; const h = (masse18(wer).S + .5) * SR, a = p.g.rotation.z; return { x: X0() + p.g.position.x + .2 * SR * (p.o.r ?? 1) - Math.sin(a) * h, y: p.g.position.y + Math.cos(a) * h, z: ZR }; };
  r.mund = (wer, auf) => { const p = wo(wer); if (!p || p.auf === auf) return; p.auf = auf || undefined; zieh(p, p.o); };
  r.schutz = s => { if (s === 'arm18') return [[-1.72, 3.1], [1.86, 2.9], [-3.5, 3.6], [3.1, 3.5]].map(([x, y]) => [D.x(s) + x - .7, D.x(s) + x + .7, y - .1, y + 1.4, .3, 40]); if (s !== 'reihe18' || !leute) return []; const x = X0(); return [...leute.map(p => { const k = r.kopf(p.wer); return [k.x - .62, k.x + .62, k.y - .6, k.y + .8, ZR, 40]; }), [x + 2.5, x + 3.5, 3.6, 5.5, -1.2, 20], ...leute.map(p => [x + p.g.position.x - .4, x + p.g.position.x + .45, BODEN, masse18(p.wer).S * SR + BODEN, ZR, 9])]; };
  r.tick = n => { if (D.schuss() === 'uhr18') D.set('uhr18').tick(n); /* as long as one sees them they go on waving */ if (D.schuss() === 'reihe18' && rolle === 'wink' && !endlich && n % 3 === 0 && ['reihe', 'umdrehen'].includes(wie)) zeig(wie, n / 3); }; r.ruhig = () => { nr++; endlich?.(); endlich = null; }; r.zurueck = () => { nr++; endlich = null; wie = 'reihe'; kam = null; leute?.forEach(p => { p.auf = undefined; }); }; r.zustand = () => wie; return r;
}
