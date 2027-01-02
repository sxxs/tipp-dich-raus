// Episode 18, things: the yellow sign of the place (world and writing surface share one drawing), the cap from inside, what the child holds, the butterfly, and TON18.
// Every setter is a state and takes zack last, a movement returns a promise. Everything is drawn when it is needed for the first time.
import * as T from 'three';
import { card, put, gruppe, paint, reseed, F } from './papier.js';
import { rund, innen, streu } from './pappe11.js';
import { fx } from './ton.js';
import { warte } from './uhr.js';
import { zeichen } from './eigen.js';
import { ROT, GELB, kopf18 } from './bild18.js';
import { muetzeVoll } from './bilder18.js';
import { dorf18 } from './dorf18.js';

const TAKT = 1 / 12, O = { cast: false };
export const TON18 = { ratsch: (v = 1, i = 0) => fx.ratsch18?.(v, i), kling: (v = 1, i = 0) => fx.kling18?.(v, i), klick: (v = 1, i = 0) => fx.klick18?.(v, i), hammer: (v = 1, i = 0) => fx.hammer18?.(v, i), tueren: (v = 1, i = 0) => fx.tueren18?.(v, i), brumm: (v = 1, i = 0) => fx.brumm18?.(v, i), tapp: (v = 1, i = 0) => fx.tapp18?.(v, i), wusch: (v = 1, i = 0) => fx.wusch18?.(v, i) };

/* ---------- the sign. x: middle, y: lower edge, b: width; its height is .63 b. Line 1 is what was left of the old name, line 2 what the child wrote with the brush ---------- */
const breite = (G, t) => { G.save(); G.font = '100px Bowlby'; const w = G.measureText(t).width / 100; G.restore(); return w; }; // small fonts are measured in whole pixels, so: large, and then divided
export function schildBild(k, x, y, b, name = '', { strich = 0, mehl = 1 } = {}) {
  const G = k.g, h = b * .63; reseed(181); G.save(); G.translate(x, y); G.scale(b, b); const H = .63;
  rund(k, -.5, 0, 1, H, .075, '#17161c', { edge: .018, jit: .003, shade: 0 }); const p = rund(k, -.482, .018, .964, H - .036, .062, GELB, { edge: 0, jit: .002, shade: .14, y0: 0, y1: H }); rund(k, -.462, .038, .924, H - .076, .05, '#17161c', { edge: 0, jit: .002, shade: 0 }); const q = rund(k, -.45, .05, .9, H - .1, .042, GELB, { edge: 0, jit: .002, shade: .1, y0: 0, y1: H });
  innen(k, q, () => { /* what the dough has left: a pale veil, and where the old letters were */ for (const [a, c, r, t] of [[-.33, .5, .13, .5], [.3, .53, .16, .42], [.38, .12, .12, .4], [-.36, .1, .1, .36], [.05, .08, .1, .25]]) { const l = G.createRadialGradient(a, c, 0, a, c, r); l.addColorStop(0, `rgba(255,253,244,${t * mehl})`); l.addColorStop(1, 'rgba(255,253,244,0)'); G.fillStyle = l; G.fillRect(-.5, 0, 1, H); } if (mehl) for (let i = 0; i < 60; i++) k.dot(streu(-.45, .45), streu(.05, .58), streu(.002, .006), 'rgba(255,253,244,.75)'); });
  k.text('Bad', 0, .415, .15, 'rgba(60,48,26,.62)', 'Bowlby'); if (mehl) for (const [a, c, r] of [[-.15, .47, .026], [.14, .43, .03], [.02, .5, .018]]) k.dot(a, c, r, 'rgba(255,240,190,.55)', r * .6);
  if (name) { /* as large as it fits, at most .3; two heights of a brush that was never quite wiped off */ const w = breite(G, name), s = Math.min(.29, .87 / w * (1.55 + Math.max(0, Math.min(.75, (w - 11) * .08)))), eng = Math.min(1, .87 / (w * s)), y1 = .215 - s * .36; G.save(); G.scale(eng, 1); /* a long name stands close together */ let a = -w * s / 2; const n = (v, i) => { const r = Math.sin((i + 1) * 12.9 + v * 3.7) * 43758.5; return r - Math.floor(r) - .5; };
    /* a family with a dog is many signs and one picture */ zeichen(name).forEach((c, i, Z) => { const cw = breite(G, Z.slice(0, i + 1).join('')) * s - (a + w * s / 2), m = a + cw / 2; G.save(); G.translate(m, y1 + n(c.charCodeAt(0), i) * s * .07); G.rotate(n(7, i) * .07); k.text(c, 0, 0, s, '#17161c', 'Bowlby'); G.restore(); a += cw; }); for (const d of [.18, .71]) { const X = (d - .5) * w * s; k.line([[X, y1 + s * .05], [X + .002, y1 - s * .2]], '#17161c', s * .05); k.dot(X + .002, y1 - s * .21, s * .036, '#17161c'); } G.restore(); }
  for (const a of [-.4, .4]) { k.dot(a, .585, .013, '#8d9299'); k.dot(a, .587, .006, '#e9edf0'); }
  if (strich > 0) { const u = [-.47, .035], v = [.47, H - .035], t = Math.min(1, strich), e = [u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t], d = .034, nx = -(v[1] - u[1]), ny = v[0] - u[0], L = Math.hypot(nx, ny), A = []; const N = Math.max(2, Math.round(16 * t)); for (let i = 0; i <= N; i++) { const z = i / N; A.push([u[0] + (e[0] - u[0]) * z + nx / L * (d + n2(i) * .006), u[1] + (e[1] - u[1]) * z + ny / L * (d + n2(i) * .006)]); } for (let i = N; i >= 0; i--) { const z = i / N; A.push([u[0] + (e[0] - u[0]) * z - nx / L * (d + n2(i + 9) * .006), u[1] + (e[1] - u[1]) * z - ny / L * (d + n2(i + 9) * .006)]); } k.cut(A, ROT, { edge: 0, jit: .004, shade: 0 }); k.dot(e[0], e[1], d, ROT); for (const z of [.3, .62]) if (t > z) { const X = u[0] + (v[0] - u[0]) * z, Y = u[1] + (v[1] - u[1]) * z; k.line([[X, Y], [X, Y - .07]], ROT, .014); k.dot(X, Y - .072, .01, ROT); } for (const o of [-.012, .01]) k.line([[u[0] + nx / L * o, u[1] + ny / L * o], [e[0] + nx / L * o, e[1] + ny / L * o]], 'rgba(255,170,140,.35)', .005); }
  G.restore(); return h;
}
const n2 = i => { const r = Math.sin(i * 78.233) * 43758.5; return (r - Math.floor(r)) * 2 - 1; };

/* every sign in every picture: one name, one stroke. instanz(parent, b) hangs one up; its origin is the middle of its lower edge. It is painted again only while it can be seen */
export function schild18(ort) {
  if (ort.schild18) return ort.schild18; const Z = { name: 'Irgendwo', strich: 0 }, alle = []; let nr = 0;
  const male = q => { const s = Z.name + '|' + Z.strich.toFixed(3); if (q.ist === s) return; q.ist = s; const m = q.m, c = paint(q.w, q.h, k => schildBild(k, 0, .06 * q.b, q.b, Z.name, Z), q.px); m.material.map.image = c; m.material.map.needsUpdate = true; };
  const sichtbar = m => { for (let q = m; q; q = q.parent) if (!q.visible) return false; return true; };
  const r = {
    instanz(parent, b, px = 150) { const w = b * 1.1, h = b * .75, m = put(parent, card(w, h, k => schildBild(k, 0, .06 * b, b, Z.name, Z), { ...O, px })); m.geometry.translate(0, -.06 * b, 0); const q = { m, b, w, h, px, ist: Z.name + '|' + Z.strich.toFixed(3) }; alle.push(q); m.userData.schild18 = () => male(q); return m; },
    name(t) { Z.name = zeichen(String(t ?? '').replace(/^Bad\s+/, '').trim()).slice(0, 18).join('') || 'Irgendwo'; r.frisch(); },
    /* p 0 to 1. It grows with every letter; at once with zack, otherwise in three pictures */
    async strich(p, zack) { const ich = ++nr, von = Z.strich; p = Math.max(0, Math.min(1, p)); if (zack || Math.abs(p - von) < .04) { Z.strich = p; r.frisch(); return; } for (const t of [.5, .85, 1]) { if (ich !== nr) return; Z.strich = von + (p - von) * t; r.frisch(); await warte(TAKT); } },
    frisch() { for (const q of alle) if (sichtbar(q.m)) male(q); }, zustand: () => ({ ...Z }), zurueck() { nr++; Z.name = 'Irgendwo'; Z.strich = 0; }
  };
  return ort.schild18 = r;
}

/* ---------- the cap from inside. herum(zack, jeder): Lehne, the one with the three, the bridal pair; then only hands; a pause; and last of all Kurz. jeder(i) with every key ---------- */
export function muetze18(ort) {
  if (ort.muetze18) return ort.muetze18; const D = dorf18(ort), r = {}; let nr = 0, ende = null; const S = () => D.set('muetze18'), WER = { LEHNE: ['LEHNE', 0, 2.55, 2.0], drei: [0, 0, 2.3, 2.0], BRÄUTIGAM: ['BRÄUTIGAM', 0, 2.3, 2.0], KURZ: ['KURZ', 0, 2.1, 1.9], KURZ2: ['KURZ', 0, 2.1, 1.9] }, KLEID = { LEHNE: '#a8b2b4', drei: '#6f9a5c', BRÄUTIGAM: '#8f79c4', KURZ: '#9aa3a8', KURZ2: '#9aa3a8' }, HAENDE = [['#dcb48e', '#a8b2b4'], ['#a86f48', '#3f6ea0'], ['#f0c3a0', '#c98f3a'], ['#8a5635', '#6d7f99'], ['#e9b48a', '#5f9a5a']];
  const wer = n => { const t = S(); for (const k in t.wer) t.wer[k].visible = k === n; if (n) (t.wer[n] ??= put(t.g, card(7, 6.8, k => { const [w, x, y, s] = WER[n]; k.kurve([[x - .7 * s, y - 1.6], [x + .7 * s, y - 1.6], [x + .62 * s, y + .02], [x - .62 * s, y + .02]], KLEID[n], { edge: .06 }); kopf18(k, w, x, y, s, { mund: n === 'KURZ2' ? 'laechel' : 'zu', blick: n === 'KURZ' ? .6 : 0 }); }, { ...O, px: 100 }), 0, 0, 0)).visible = true; };
  /* the numbers that lie in the cap: 0 is Opa's, he has laid it there himself */
  const lage = (i, x, y, s, a) => { const m = S().keys[i], [X, Y] = S().liegt[i]; m.visible = true; m.position.x = X + x; m.position.y = Y + y; m.scale.setScalar(s); m.rotation.z = a; }, haufen = n => S().keys.forEach((m, i) => { m.visible = i < n; if (i < n) lage(i, 0, 0, 1, 0); });
  const ORTE = [[.9, 3.6], [-1.0, 3.3], [1.3, 2.9], [-.3, 3.9], [.5, 3.1]], hand = (i, an) => { const t = S(), j = i % 5; t.haende ??= []; t.haende.forEach((m, q) => { m.visible = an && q === j; }); if (an) { const m = t.haende[j] ??= t.hand(HAENDE[j]); m.visible = true; m.position.set(...ORTE[j], .56); m.rotation.z = [0, .5, -.3, .2, -.5][j]; } };
  r.ruhig = () => { nr++; ende?.(); ende = null; };
  r.herum = async (zack, jeder) => { const ich = ++nr, fertig = () => { wer('KURZ2'); hand(0, false); haufen(14); ende = null; }; if (zack) return fertig(); ende = fertig; const ok = async s => { await warte(s); return ich === nr; }; haufen(1); hand(0, false); wer(null);
    /* each falls from the hand that held it to the place where it stays: nobody waits for the one before */
    const faellt = async (i, [hx, hy]) => { const [X, Y] = S().liegt[i]; for (const [t, s] of [[1, .6], [.62, .8], [.24, 1.12], [-.04, 1.08], [0, 1]]) { lage(i, (hx - X) * Math.max(0, t), (hy - Y) * t, s, t * 2.4); if (t === -.04) jeder ? jeder(i) : TON18.kling(1, i); if (!await ok(TAKT * .8)) return; } };
    let i = 1; for (const w of ['LEHNE', 'drei']) { wer(w); if (!await ok(.34)) return; faellt(i++, [.3, 2.6]); if (!await ok(.36)) return; } wer(null);
    for (; i < 12; i++) { hand(i, true); faellt(i, ORTE[i % 5]); if (!await ok(.17)) return; } hand(0, false); wer('BRÄUTIGAM'); if (!await ok(.22)) return; faellt(i++, [-.3, 2.5]); if (!await ok(.5)) return; /* and who else */ wer('KURZ'); if (!await ok(.55)) return; wer('KURZ2'); if (!await ok(.2)) return; await faellt(13, [.1, 2.3]); if (!await ok(.4)) return; fertig(); };
  r.sicht = s => { if (s === 'muetze18') { haufen(1); wer(null); hand(0, false); } }; r.zurueck = () => { nr++; ende = null; }; D.teile.add(r); return ort.muetze18 = r;
}

/* ---------- what somebody holds. null | pinsel: a brush and a pot of red | schluessel: the cap in front of the belly, for Opa with one key in it, for the child with all fourteen ---------- */
const HALT = { HELD: { muetze: [0, .1, .5, 1.05], pinsel: [.04, .62, .12, .8] }, OPA: { muetze: [0, 1.18, .5, .95], pinsel: [.06, .55, .12, .95] } };
export const hat18 = async (f, was = null, zack) => { void zack; const H = f.hat18 ??= {}, M = HALT[f.name] ?? HALT.OPA; if (was && !H[was]) { const g = H[was] = gruppe(was === 'pinsel' ? f.handR : f.body); if (was === 'pinsel') { const [x, y, z, s] = M.pinsel; put(g, card(1.5, 2.4, k => { k.line([[-.2, 1.0], [.36, 1.9]], '#7d5a35', .13); k.line([[-.2, 1.0], [.36, 1.9]], '#e0b070', .085); k.line([[.3, 1.8], [.4, 1.97]], '#b9bfc4', .15); k.kurve([[.28, 1.94], [.46, 1.86], [.62, 2.16], [.56, 2.26]], ROT, { edge: .035 }); k.g.strokeStyle = '#8d9299'; k.g.lineWidth = .04; k.g.beginPath(); k.g.arc(0, .78, .36, 0, Math.PI); k.g.stroke(); k.cut([[-.36, .1], [.36, .1], [.4, .8], [-.4, .8]], '#dfe5e8', { edge: .045 }); k.ell(0, .8, .4, .1, ROT, { edge: .035, n: 22 }); k.cut([[-.32, .78], [-.14, .78], [-.18, .4], [-.24, .36], [-.28, .5]], ROT, { edge: 0 }); k.dot(-.23, .34, .05, ROT); }, { ...O, px: 190 }), x, y - 1.25, z).scale.setScalar(s * .8); } else { const [x, y, z, s] = M.muetze; put(g, card(2.6, 1.4, k => muetzeVoll(k, 0, .1, 1, f.name === 'HELD'), { ...O, px: 200 }), x, y, z).scale.setScalar(s); } } for (const k in H) H[k].visible = k === was; };

/* ---------- a butterfly. It sits somewhere in every picture, and the only one who moves it is the child with a wrong key ---------- */
const FLUG = { gras18: [1.7, 3.35, .9], 'gras18/nase': [-3.22, 3.66, .9], pakete18: [-.95, .96, .9], tuer18: [3.9, .75, .9], zaun18: [-3.2, 3.2, .3], rund18: [-3.5, 3.1, .3], ruf18: [-3.0, 2.0, .5], schild18: [-2.0, 4.4, .1], ende18: [1.8, 5.3, .1], funk18: [-3.9, 1.9, 1.0] }, STRASSE = { ampel11: [-1.5, .3, 2.4], platz18: [-1.1, .3, 2.6], duo18: [1.5, .4, 2.2], reihe18: [-.4, .25, 2.2], wagen11: [-5.4, .3, 2.2] };
export function falter18(ort) {
  if (ort.falter18) return ort.falter18; const D = dorf18(ort), r = {}; let m = null, ziel = null, oben = false, lauf = 0, n0 = 0, schuss = '';
  const bau = () => m ??= (() => { const g = gruppe(ort.g); D.eigen(g); const t = { g }; t.paare = [[1, '#ffb13c'], [.35, '#f59022']].map(([b, c]) => put(g, card(.8, .7, k => { for (const s of [-1, 1]) { k.kurve([[s * .03, .3], [s * .34 * b, .58], [s * .36 * b, .36], [s * .05, .24]], c, { edge: .03 }); k.kurve([[s * .03, .28], [s * .28 * b, .2], [s * .2 * b, .08], [s * .03, .18]], '#ffd76a', { edge: .025 }); k.dot(s * .25 * b, .44, .035, '#fff7e0'); } k.line([[0, .12], [0, .4]], '#4a2c20', .055); for (const s of [-1, 1]) k.line([[0, .4], [s * .08, .52]], '#4a2c20', .018); }, { ...O, px: 240 }))); return t; })();
  const zeig = () => { const q = bau(); q.g.visible = !!ziel; if (ziel) { q.g.position.set(...ziel); q.g.rotation.z = oben ? 0 : .3; } };
  r.setz = (s, wo) => { schuss = s; const e = FLUG[wo ? `${s}/${wo}` : s], w = STRASSE[s]; ziel = e ? [D.x(s) + e[0], e[1], e[2]] : w ? [...w] : null; oben = false; lauf = 0; zeig(); };
  r.auf = an => { if (!ziel || an === oben) return; oben = an; lauf = 0; if (!an) zeig(); };
  r.tick = () => { if (!m || !ziel) return; n0++; const t = m.paare, f = oben ? n0 % 2 : n0 % 40 < 3 ? 1 : 0; t[0].visible = !f; t[1].visible = !!f; if (oben) { lauf++; const q = Math.min(1, lauf / 8); m.g.position.set(ziel[0] + Math.sin(lauf * .5) * .5 * q, ziel[1] + q * 1.1 + Math.sin(lauf * .9) * .16, ziel[2] + .2); } };
  r.sicht = s => { if (m) m.g.visible = !!ziel && s === schuss; }; r.zustand = () => ({ oben }); r.zurueck = () => { ziel = null; oben = false; if (m) m.g.visible = false; }; D.teile.add(r); return ort.falter18 = r;
}
