// Episode 17: Frau Rast. Small, round, an apron with a large pocket, a white bun like a roll on a tray. She walks slowly and never stops; standing, she wipes, tugs and straightens. Twice in the episode she does something else: she runs, and she stands quite still.
// And umstecken: the one movement at the one socket, always the same three beats. Out, the loop onto the nail, in.
// Every setter is a state and takes zack last. Drawn when she is needed for the first time: in episode 16 she is only a voice.
import { Figur } from './figuren.js';
import { card, put, gruppe, reseed } from './papier.js';
import { rund, innen } from './pappe11.js';
import { gesicht, mienen, miene, aufrecht, handgruppen, bogen } from './figuren11.js';
import { fx } from './ton.js';
import { warte } from './uhr.js';
import * as B from './buehne.js';
import { HOF17 } from './mass17.js';
import { FARBE17, TAKT17, TON17, griff17, geraet17, steckerSeite, haube17Bild, teller17, wanneBild, stift17Bild, KABEL17 } from './dinge17.js';
import { arm17 } from './bilder17.js';
import { wand17 } from './nah17.js';

const O = { cast: false }, TAKT = TAKT17, HAUT = FARBE17.haut, HAUT2 = FARBE17.haut2, KLEID = '#2f9150', KLEID2 = '#1d6635', AERMEL = '#3c9c5a', WEISS = '#fffdf3', WEISS2 = '#dfe3c6', HAAR = '#fffaf0', HAAR2 = '#dcd3bd', GOLD = '#c9963c', BRAUE = '#cbbfa6';
/* shoulder x, y and length of her arms */
const SCHULTER = [.5, 1.36, .52], klemme = (v, a, b) => Math.max(a, Math.min(b, v));
function greif(s, x, y, aussen) { const [sx, sy, len] = SCHULTER, l1 = len - .05, l2 = len + .12, dx = x - s * sx, dy = y - sy, d = klemme(Math.hypot(dx, dy), .22, l1 + l2 - .002); aussen ??= dy > -.2 && dx * s > 0 ? -1 : 1; const a = Math.atan2(dx, -dy), auf = Math.acos(klemme((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)), knick = Math.PI - Math.acos(klemme((l1 * l1 + l2 * l2 - d * d) / (2 * l1 * l2), -1, 1)), q = s < 0 ? 'L' : 'R'; return { ['arm' + q]: a + s * aussen * auf, ['fore' + q]: -s * aussen * knick }; }

const rock = k => { const p = k.kurve([[-.84, .13], [-.5, .08], [0, .06], [.5, .08], [.84, .13], [.98, .42], [.86, .9], [.56, 1.3], [-.56, 1.3], [-.86, .9], [-.98, .42]], KLEID, { edge: .045 }); innen(k, p, () => { for (const x of [-.74, -.46, .46, .74]) k.line(bogen([[x * 1.1, .08], [x * 1.05, .5], [x * .62, 1.25]]), KLEID2, .03); k.line(bogen([[-1, .26], [0, .17], [1, .26]]), '#8fd08a', .05); }); };
const mieder = k => { const p = k.kurve([[-.5, .02], [.5, .02], [.6, .34], [.44, .62], [.16, .7], [-.16, .7], [-.44, .62], [-.6, .34]], KLEID, { edge: .04 }); innen(k, p, () => { for (let i = 0; i < 18; i++) k.dot(-.5 + (i * .37 % 1), .08 + (i * .23 % .6), .02, '#d9e8c8'); }); for (const s of [-1, 1]) k.kurve([[s * .02, .6], [s * .3, .68], [s * .28, .5], [s * .08, .46]], WEISS, { edge: .024 }); k.ell(0, .56, .05, .05, GOLD, { edge: .016, n: 12 }); };
/* the apron. Its pocket covers half her belly */
const schuerze = k => { const p = k.kurve([[-.5, .1], [0, .02], [.5, .1], [.64, .5], [.52, 1.0], [.3, 1.1], [-.3, 1.1], [-.52, 1.0], [-.64, .5]], WEISS, { edge: .038 }); innen(k, p, () => { k.line(bogen([[-.56, .2], [0, .11], [.56, .2]]), '#3c9c5a', .035); k.line([[-.6, .98], [.6, .98]], '#3c9c5a', .05); }); };
const tasche = k => { const p = k.kurve([[-.36, .05], [.36, .05], [.41, .3], [.38, .5], [-.38, .5], [-.41, .3]], '#f6f1da', { edge: .032 }); innen(k, p, () => k.line([[-.5, .42], [.5, .42]], '#3c9c5a', .04)); };
const schleife = k => { for (const s of [-1, 1]) { k.kurve([[s * .04, .5], [s * .16, .02], [s * .34, .04], [s * .2, .52]], WEISS, { edge: .032 }); k.kurve([[s * .03, .56], [s * .4, .82], [s * .5, .56], [s * .36, .38]], WEISS, { edge: .036 }); k.line([[s * .12, .58], [s * .36, .62]], WEISS2, .03); } k.ell(0, .57, .1, .1, WEISS, { edge: .03, n: 12 }); };
const schuh = k => { k.kurve([[-.2, .04], [.2, .04], [.23, .15], [.1, .24], [-.1, .24], [-.23, .15]], '#8a5a3a', { edge: .03 }); k.line([[-.1, .17], [.1, .17]], '#c99a63', .025); };
const dutt = (k, x, y) => { const p = k.kurve([[x - .24, y + .02], [x + .24, y + .02], [x + .33, y + .2], [x + .2, y + .4], [x - .2, y + .4], [x - .33, y + .2]], HAAR, { edge: .036 }); innen(k, p, () => { k.line(bogen([[x - .22, y + .12], [x, y + .3], [x + .2, y + .2], [x + .04, y + .14]]), HAAR2, .028); k.line(bogen([[x - .28, y + .26], [x, y + .4], [x + .26, y + .28]]), HAAR2, .022); }); };

export const TRAURIG = { lid: .06, browA: .5, browY: .1, tilt: .06, lean: .03, lookY: -.4 };
export function rast(parent) {
  const f = new Figur(parent, 'RAST', { x: 0, z: 1 }), Z = { tu: 'steht', traegt: null, stift: 'Tasche', rueck: false, starr: false }; let da = false, D = {}, tn = 0, ziel = null, holt = null, rennt = false, tempo = 3.2, punkt = null, streck = 0, weit = 1;
  /* sorry, never cross: eyes open, the brows high above the glasses and up in the middle. The mouth belongs to it, see extra */ f.launen = { traurig: TRAURIG, prueft: { lid: .04, browA: .06, browY: .12, tilt: -.08, lean: -.03, lookY: -.05 } }; // she never examines anybody, she wants to know whether it tastes
  const masse = an => Object.assign(f, an ? { headY: 1.66, kopfH: 2.45, scheitel: 3.05 } : { headY: undefined, kopfH: 3, scheitel: undefined });
  const bau = () => {
    masse(true); if (da) return; da = true; reseed(7500); const P = f.body; f.gang = gruppe(P); const G = f.gang;
    f.schuhe = [-1, 1].map(s => put(P, card(.6, .32, schuh, { ...O, px: 150 }), s * .24, 0, .01)); put(G, card(2.3, 1.45, rock, { px: 130 }), 0, 0, 0); put(G, card(1.5, .85, mieder, { px: 150 }), 0, 1.02, .015);
    f.vorn = gruppe(G); f.hinten = gruppe(G); put(f.vorn, card(1.5, 1.2, schuerze, { ...O, px: 160 }), 0, .2, .03);
    D.blockTasche = put(f.vorn, card(.4, .5, k => { rund(k, -.15, .02, .3, .42, .03, '#fffbe6', { edge: .026 }); k.flat(-.13, .33, .26, .07, '#9cbf87'); }, { ...O, px: 200 }), -.1, .72, .034); D.stiftTasche = put(f.vorn, card(.25, .6, k => stift17Bild(k, 0, .02, .52), { ...O, px: 200 }), .16, .7, .035); D.stiftTasche.rotation.z = -.16; put(f.vorn, card(1, .6, tasche, { ...O, px: 180 }), 0, .46, .04);
    put(f.hinten, card(1.3, .2, k => k.rect(-.56, .03, 1.12, .12, WEISS, { edge: .03 }), { ...O, px: 150 }), 0, .98, .03); put(f.hinten, card(1.2, 1.0, schleife, { ...O, px: 170 }), 0, .5, .05); f.hinten.visible = false;
    f.arm('armL', -SCHULTER[0], SCHULTER[1], .1, SCHULTER[2], AERMEL, { w: .135, haut: HAUT }); f.arm('armR', SCHULTER[0], SCHULTER[1], .22, SCHULTER[2], AERMEL, { w: .135, haut: HAUT });
    const H = f.head; H.position.set(0, 1.66, .16);
    /* hair behind the face, and the bun */ put(H, card(2.0, 1.75, k => { k.kurve([[-.5, .14], [-.3, .02], [.3, .02], [.5, .14], [.72, .5], [.62, 1.0], [.3, 1.25], [-.3, 1.25], [-.62, 1.0], [-.72, .5]], HAAR, { edge: .042 }); }, { px: 150 }), 0, 0, -.02); f.duttG = gruppe(H, 0, 1.2, -.025); put(f.duttG, card(1.0, .7, k => dutt(k, 0, .06), { px: 150 }), 0, -.09, 0);
    gesicht(f, q => {
      put(q, card(1.6, 1.35, k => { for (const s of [-1, 1]) k.ell(s * .6, .5, .09, .13, HAUT2, { edge: .024, n: 12 }); k.kurve([[-.36, .05], [0, -.05], [.36, .05], [.62, .36], [.58, .84], [.26, 1.1], [-.26, 1.1], [-.58, .84], [-.62, .36]], HAUT, { edge: .04 }); for (const s of [-1, 1]) { k.ell(s * .38, .32, .15, .12, 'rgba(240,120,96,.62)', { edge: 0, n: 16, shade: 0 }); k.dot(s * .41, .36, .035, 'rgba(255,255,255,.55)'); } k.line(bogen([[-.14, .1], [0, .06], [.14, .1]]), HAUT2, .022); }, { px: 170 }));
      f.auge(-.235, .6, .165, '#eab793', '#fffdf6'); f.auge(.235, .6, .165, '#eab793', '#fffdf6'); f.braue(-.25, .9, .22, BRAUE, .06); f.braue(.25, .9, .22, BRAUE, .06); f.muender(0, .2, .62, .09); mienen(f, .2, .22, .09, true);
      put(q, card(.34, .3, k => k.kurve([[-.09, .05], [.09, .05], [.1, .15], [0, .22], [-.1, .15]], '#f0a58a', { edge: .02 }), { ...O, px: 180 }), 0, .34, .13);
      /* round glasses */ put(q, card(1.3, .62, k => { for (const s of [-1, 1]) { for (const [c, w] of [['#7d5a22', .052], [GOLD, .032]]) { k.g.strokeStyle = c; k.g.lineWidth = w; k.g.beginPath(); k.g.arc(s * .235, .3, .215, 0, 7); k.g.stroke(); } k.line([[s * .45, .33], [s * .6, .36]], GOLD, .028); } k.line(bogen([[-.03, .33], [0, .36], [.03, .33]]), GOLD, .034); }, { ...O, px: 190 }), 0, .3, .115); f.sagMund('zu');
    });
    /* hair over the forehead, parted */ f.pony = put(H, card(1.7, .9, k => { for (const s of [-1, 1]) { const p = k.kurve([[s * -.02, .62], [s * .3, .56], [s * .56, .3], [s * .64, .02], [s * .72, .14], [s * .68, .5], [s * .4, .76], [s * .05, .8]], HAAR, { edge: .032 }); innen(k, p, () => { k.line(bogen([[s * .06, .72], [s * .4, .6], [s * .66, .2]]), HAAR2, .024); }); } }, { ...O, px: 160 }), 0, .47, .07);
    /* seen from behind */ f.kopfHinten = put(H, card(1.7, 1.5, k => { const p = k.kurve([[-.34, .06], [.34, .06], [.64, .42], [.6, .94], [.28, 1.2], [-.28, 1.2], [-.6, .94], [-.64, .42]], HAAR, { edge: .04 }); innen(k, p, () => { for (const x of [-.5, -.26, 0, .26, .5]) k.line(bogen([[x * .8, .06], [x * 1.1, .6], [x * .3, 1.2]]), HAAR2, .026); }); k.kurve([[-.16, .0], [.16, .0], [.18, .12], [-.18, .12]], HAUT, { edge: .02 }); }, { ...O, px: 150 }), 0, 0, .09); f.kopfHinten.visible = false;
    D.stiftDutt = put(H, card(1.05, .3, k => { k.g.save(); k.g.translate(-.5, .15); k.g.rotate(-Math.PI / 2); stift17Bild(k, 0, .02, .96); k.g.restore(); }, { ...O, px: 180 }), .02, 1.24, .1); D.stiftDutt.rotation.z = .3;
    handgruppen(f); f.beiHand = { L: gruppe(f.armL.userData.E, 0, -SCHULTER[2] - .1, .05), R: gruppe(f.armR.userData.E, 0, -SCHULTER[2] - .1, .05) };
    D.stiftHand = put(f.beiHand.R, card(.25, .6, k => stift17Bild(k, 0, .02, .52), { ...O, px: 200 }), .04, -.1, .05); D.blockHand = put(f.beiHand.L, card(.6, .7, k => { rund(k, -.23, .03, .46, .6, .03, '#fffbe6', { edge: .03 }); k.flat(-.2, .52, .4, .08, '#9cbf87'); for (let i = 0; i < 5; i++) k.line([[-.16, .44 - i * .075], [.05 + (i * .37 % .12), .44 - i * .075]], '#8a8468', .016); }, { ...O, px: 190 }), .06, -.14, .07);
  };
  /* things she carries. Where: a hand, or her body */
  const DING = {
    haube: () => put(gruppe(f.beiHand.R), card(1.5, 1.1, k => haube17Bild(k, 0, .1, .6), { ...O, px: 170 }), .04, -.02, .1), teller: () => put(gruppe(f.beiHand.R), card(1.0, .5, k => teller17(k, 0, .22, .42), { ...O, px: 170 }), .08, -.14, .1),
    kessel: () => { const m = geraet17('kessel'); m.scale.setScalar(.82); return put(f.body, m, -.72, .72, .16); }, waermer: () => { const m = geraet17('waermer'); m.scale.setScalar(.85); return put(f.body, m, -.72, .72, .16); },
    wanne: () => { const q = gruppe(f.body, -.62, .5, .17); put(q, card(1.7, .95, k => wanneBild(k, 0, .03, .8, true), { ...O, px: 150 })); const m = geraet17('ruehr', 220); m.scale.setScalar(.72); q.userData.mit = put(f.beiHand.R, m, .0, -.3, .08); return q; },
    kelle: () => { const m = put(f.beiHand.R, card(.5, 1.3, k => { k.line([[0, .08], [0, .88]], '#8a5a30', .1); k.line([[0, .08], [0, .88]], '#c98f4f', .062); k.ell(0, 1.02, .17, .2, '#c98f4f', { edge: .035, n: 18 }); k.ell(0, 1.02, .1, .12, '#9a6836', { edge: 0, n: 14 }); }, { ...O, px: 150 }), 0, .02, .03); m.rotation.z = Math.PI; return m; },
    loeffel: () => { const m = put(f.beiHand.R, card(.4, 1.4, k => { k.line([[0, .1], [0, 1.3]], '#8a5a30', .1); k.line([[0, .1], [0, 1.3]], '#c98f4f', .062); }, { ...O, px: 140 }), 0, -.62, .02); return m; }
  }, ding = n => D['t_' + n] ??= DING[n]();
  for (const was in KABEL17) DING['stecker:' + was] = () => { const m = steckerSeite(was); m.rotation.z = -Math.PI / 2 + .2; m.scale.setScalar(.8); return put(f.beiHand.R, m, .04, -.06, .09); };
  const zeig = () => { if (!da) return; const { traegt: t, stift, rueck } = Z, block = ['schreibt', 'liest'].includes(Z.tu) && t !== 'wanne'; f.vorn.visible = !rueck; f.hinten.visible = rueck; f.gesicht.visible = f.pony.visible = !rueck; f.kopfHinten.visible = rueck; f.armL.position.z = rueck ? -.06 : .1; f.armR.position.z = rueck ? -.05 : .22; D.stiftTasche.visible = stift === 'Tasche'; D.stiftHand.visible = stift === 'Hand' && !rueck && t !== 'kelle'; D.stiftDutt.visible = stift === 'Dutt'; D.blockHand.visible = block; D.blockTasche.visible = !block; for (const n of Object.keys(DING)) { const an = t === n; if (an) ding(n); const m = D['t_' + n]; if (m) { m.visible = an; if (m.userData.mit) m.userData.mit.visible = an; } } };

  /* ---------- postures: where her hands are, in the measures of her body. Nothing of it stands still */
  const welt = (x, y) => [x - f.P.x, y - f.P.y], arme = () => {
    const t = Z.traegt, w = Z.starr ? 0 : Math.sin(tn * .5), wisch = !Z.starr && tn % 64 < 22; let L = [-.2, .92], R = [.2, .92];
    if (wisch && !t) { L = [-.24 + w * .1, .9]; R = [.16 + w * .1, .96]; }
    if (t === 'kessel' || t === 'waermer') L = [-.62, .92]; if (t === 'wanne') { L = [-.7, .66]; R = [.62, 1.12]; } if (t === 'haube') { R = [1.18, 1.62]; L = [-.62, 1.1 + w * .12]; } if (t === 'teller') R = [.62, 1.2]; if (t?.startsWith('stecker')) R = [.66, 1.3];
    switch (Z.tu) {
      case 'schreibt': L = t === 'kessel' || t === 'waermer' ? [-.26, 1.0] : [-.24, 1.06]; R = [.02 + (Z.starr ? 0 : ((tn * 5) % 9) * .012), 1.13 + (tn % 2) * .022]; if (Z.stift === 'Dutt') R = [.2, .95]; break;
      case 'haelt17': L = [-.34, .98]; R = [.3, 1.0]; break;
      case 'liest': if (t !== 'wanne') { L = [-.3, 1.2]; R = [.1, 1.16 + (tn % 14 < 4 ? .06 : 0)]; } break;
      case 'traegt': if (!t) { L = [-.36, 1.02]; R = [.5 + w * .18, .88]; } break;
      case 'streicht': L = [-.52, 1.2]; break;
      case 'hebt': { const h = B.st.ort()?.haube17, z = h?.zustand?.(); if (z?.da) { const [x, y] = h.knauf(); R = welt(x, y); } else R = [.7 + w * .1, 1.5]; L = [-.3, .96]; break; }
      case 'steckt': if (punkt) { R = welt(...punkt); L = [-.1, 1.3]; } break;
      case 'winkt': R = [.72 + Math.sin(tn * 1.1) * .2, 2.06]; L = [-.5, 1.0]; break;
      case 'ruehrt': R = [.34 + Math.sin(tn * .28) * .045, 1.24 + Math.cos(tn * .28) * .02]; L = [-.5, 1.02]; break;
    }
    /* what lies a little too far away: the sleeve is longer then, nobody has ever noticed */ weit = klemme(Math.hypot(R[0] - SCHULTER[0], R[1] - SCHULTER[1]) / (2 * SCHULTER[2] + .05), 1, 1.38); return { ...greif(-1, ...L), ...greif(1, SCHULTER[0] + (R[0] - SCHULTER[0]) / weit, SCHULTER[1] + (R[1] - SCHULTER[1]) / weit) };
  };
  const steh = z => { zeig(); const a = arme(); Object.assign(f.Z, a); if (z) Object.assign(f.P, a); };
  f.tu = (p = 'steht', z) => { bau(); Z.tu = p; if (p === 'steckt') Z.rueck = true; steh(z); };
  f.traegt = (was = null, z) => { bau(); Z.traegt = was === 'stecker' ? 'stecker:funk' : was; steh(z); };
  f.stift = (wo = 'Tasche', z) => { bau(); if (Z.stift === wo) return; Z.stift = wo; steh(z); if (!z && wo === 'Dutt') { f.impuls({ nod: -.06, tilt: .1 }); fx.stoff?.(-.3); } };
  f.rueck = (an = true, z) => { bau(); const neu = Z.rueck !== !!an; Z.rueck = !!an; if (!an && Z.tu === 'steckt') Z.tu = 'steht'; steh(z); if (neu && !z) { f.body.scale.x = .3; f.P.sq += .04; } };
  /* not a blink. (A function is there in any case, so figuren.js leaves the blinking to extra) */
  const starrt = an => { bau(); Z.starr = !!an; f.atem = an ? 0 : 1; if (an) f.blink = 1e9; else f.blink = 8; };
  Object.defineProperty(f, 'starr', { get: () => starrt, set() { } }); // older episodes set `starr` to false on every figure, that must not take the function away
  /* slowly, without bobbing, only the shoes patter. The promise comes when she is there */
  f.geh = (x, { rennt: r = false, zack = false, v = 3.2 } = {}) => { bau(); holt?.(true); holt = null; rennt = !!r; tempo = v; if (zack) { ziel = null; f.P.x = f.Z.x = x; return Promise.resolve(true); } ziel = x; if (Math.abs(f.P.x - x) < .01) { ziel = null; f.Z.x = x; /* pulled aside a moment ago, by the socket */ return Promise.resolve(true); } return new Promise(ok => { holt = ok; }); };
  f.punkt = p => { punkt = p; }; // steckt: where her hand is, x and y of the courtyard
  f.ruhig = () => { if (ziel !== null) { f.P.x = f.Z.x = ziel; ziel = null; } holt?.(true); holt = null; rennt = false; if (da) { const t = tn; tn = 30; f.P.x = f.Z.x; f.P.y = f.Z.y; steh(true); tn = t; /* her hands never rest: always the same moment */ f.g.position.x = f.P.x; } };
  f.zustand = () => da ? { ...Z } : 0; f.zurueck = () => { if (!da) return; holt?.(false); holt = null; ziel = null; rennt = false; punkt = null; amRand = schreibHand = null; for (const s in BAND) BAND[s].visible = false; streck = 0; Object.assign(Z, { tu: 'steht', traegt: null, stift: 'Tasche', rueck: false, starr: false }); f.atem = 1; f.blink = 20; zeig(); masse(false); };
  const alt = f.sofort.bind(f); f.sofort = o => { alt(o); if (da && 'x' in (o ?? {}) && ziel !== null && !rennt) { ziel = null; holt?.(true); holt = null; } if (da) { f.g.position.x = f.P.x; f.g.position.y = f.P.y; } };
  f.extra = () => {
    if (!da) return; tn++; if (f.blink < 1.5 && !Z.starr && !Z.rueck && f.P.lid < 1.4) for (const e of f.eyes) f.schliesst(e, true); const P = f.P; let los = false; if (ziel !== null) { const v = (rennt ? tempo : .9) / 12, d = ziel - P.x; los = true; if (Math.abs(d) <= v) { P.x = f.Z.x = ziel; ziel = null; holt?.(true); holt = null; } else { P.x += Math.sign(d) * v; f.Z.x = P.x; } f.g.position.x = P.x; }
    f.g.rotation.z = los && rennt ? -.24 * Math.sign((ziel ?? P.x) - P.x || 1) : 0; /* everything that is fastened to her loosely comes later */ f.duttG.rotation.z = los && rennt ? .5 + (tn % 2) * .16 : 0; f.duttG.scale.set(1, los && rennt ? 1.2 : 1, 1); if (los && rennt && tn % 2) fx.tapp?.(-.2); const q = los ? (rennt ? tn : tn) % 2 : Z.starr ? -1 : tn % 50 < 4 ? tn % 2 : -1; f.schuhe.forEach((m, i) => { m.position.y = q === i ? (rennt && los ? .24 : .06) : 0; m.position.x = (i ? .24 : -.24) + (los && q === i ? (rennt ? .3 : .08) : los && rennt ? -.26 : 0); m.rotation.z = los && rennt ? (q === i ? .4 : -.45) : 0; });
    const s = rennt && los ? .16 : .035; f.gang.rotation.z = los ? (tn % 2 ? 1 : -1) * s * .5 : 0; D.stiftDutt.rotation.z = .3 + (los && rennt ? Math.sin(tn * 2) * .2 : 0); if (f.body.scale.x < .9) f.body.scale.x = Math.min(1, f.body.scale.x + .35); f.kopfHinten.rotation.z = f.gang.rotation.z;
    { const b = baender(); f.armL.visible = !b?.includes('L'); f.armR.visible = !b?.includes('R'); } f.armR.scale.y = weit; f.armR.position.z = Z.tu === 'hebt' && B.st.ort()?.haube17?.zustand().da ? 1.12 : Z.rueck ? -.05 : .22; if (Z.starr) f.head.rotation.z = P.tilt; Object.assign(f.Z, arme()); if (Z.tu === 'ruehrt' || Z.tu === 'schreibt' || Z.tu === 'steckt' || Z.tu === 'winkt') { const a = arme(); for (const n in a) P[n] += (a[n] - P[n]) * .5; } miene(f); if (f.mund === 'zu' && P.browA > .34 && P.lid < .2) { f.m.zu.visible = f.m.froh.visible = f.m.oh.visible = false; f.m.klein.visible = true; } else f.m.klein.visible = f.mund === 'klein'; aufrecht(f);
  };
  /* from close by an arm that holds something is one piece, from the shoulder to the hand. hebt: the cover, streicht: whatever `f.streicht` names in the courtyard [x, y, z] */
  const BAND = {}; let amRand = null, schreibHand = null; f.streicht = p => { amRand = p; }; /* schreib17: her right arm, from the shoulder to the pencil on the pad [x, y, z] */ f.schreibHand = p => { schreibHand = p; };
  const baender = () => { const A = B.st.ort(), H = A?.hof17; for (const s in BAND) BAND[s].visible = false; if (!H || !da || !f.g.visible || Z.rueck) return null; const s = H.schuss(), h = Z.tu === 'hebt' && s === 'haube17' && A.haube17?.zustand().da, t = amRand && (Z.tu === 'streicht' && ['still17', 'kuehl17'].includes(s) || h), z = f.g.position.z + .28; const w = s === 'schreib17' && schreibHand; if (w) { const m = BAND.R ??= arm17(H.g, .42); m.visible = true; m.zieh([f.P.x + .46, f.P.y + 1.22, z], w, .42, -.5); return 'R'; } if (!h && !t) return null;
    if (h) { const m = BAND.R ??= arm17(H.g, .42), [x, y] = A.haube17.knauf(); m.visible = true; m.zieh([f.P.x + .5, f.P.y + 1.32, z], [x, y + .03, 2.06], .5 - .62 * A.haube17.hoehe(), -.3); }
    if (t) { const m = BAND.L ??= arm17(H.g, .36); m.visible = true; m.hand(h ? 'finger' : 'flach'); m.zieh([f.P.x - .5 + (h ? .3 : 0), f.P.y + 1.34 - (h ? .2 : 0), z], amRand, h ? -.2 : .3, h ? .1 : .35); } return (h ? 'R' : '') + (t ? 'L' : ''); };
  B.beimSchuss.add(() => { if (BAND.L || BAND.R) baender(); });
  f.strecktSich = v => { streck = v; f.Z.y = v; }; return f;
}

/* ---------- the one movement at the one hole ---------- */
/* seen from close by there are only her hands: the right one pulls, the left one plugs in */
function haende(H) {
  return H.haende17 ??= (() => { const g = gruppe(H.g), h = { g }; for (const [n, s] of [['R', 1], ['L', -1]]) { const q = h[n] = gruppe(g); q.userData.hand = put(q, card(1.1, 2.9, k => griff17(k, .05 * s, 2.6, .6, .0, s, 5), { cast: false, px: 300 }), 0, -2.6, 0); q.userData.st = {}; q.visible = false; } h.stecker = (n, was) => { const q = h[n], S = q.userData.st; for (const w in S) S[w].visible = false; if (was) { const m = S[was] ??= (() => { const a = steckerSeite(was); a.rotation.z = Math.PI / 2; a.scale.setScalar(.95); return put(q, a, 0, .2, -.02); })(); m.visible = true; } }; h.weg = () => { h.R.visible = h.L.visible = false; h.stecker('R', null); h.stecker('L', null); }; H.teile.add({ zurueck: () => { H.steckt17 = (H.steckt17 ?? 0) + 1; h.weg(); }, sicht: s => { if (s !== 'dose17') h.weg(); } }); return h; })();
}
/* out, nail, in. langsam: nearly twice as long; ab 'nagel': the plug is already in her hand; bis 'nagel': she takes the cable from the nail and holds the plug before the hole, and there it stays. Without a change of place nothing is drawn twice */
export async function umstecken(ort, was, { langsam, schnell, bis, ab, raus, zack } = {}) {
  const H = ort.hof17, f = B.fig.RAST, ich = H.steckt17 = (H.steckt17 ?? 0) + 1, W = wand17(ort), gilt = () => ich === H.steckt17, [dx, dy] = HOF17.dose, [nx, ny] = HOF17.nagel, DZ = -.55, alt = H.zustand().dose, hand = haende(H), nah = () => H.schuss() === 'dose17', DOSE = [dx, dy], NAGEL = [nx, ny - .12];
  const fertig = () => { hand.weg(); f.strecktSich(0); f.punkt(null); f.traegt(null, true); if (f.zustand().tu === 'steckt') f.tu('steht', false); };
  if (zack) { hand.weg(); if (bis) { H.stecker('frei', true); H.inHand([dx - .2, dy - .4, DZ + .05]); f.punkt([dx - .22, dy - .3]); f.traegt('stecker:funk', true); f.tu('steckt', true); } else { H.stecker(was, true); H.schlaufe(was === 'funk' ? 'dose' : 'nagel', true); f.punkt(null); f.strecktSich(0); f.traegt(null, true); } return true; }
  const T0 = TAKT * (langsam ? 1.4 : schnell ? .55 : was === 'ruehr' ? .62 /* light and small, and half the table is waiting */ : 1), x0 = f.P.x, lage = (n, p, w) => { const q = hand[n], [x, y] = p; q.position.set(x, y, DZ); q.rotation.z = (n === 'R' ? 1 : -1) * .42; q.visible = nah(); hand.stecker(n, w); if (!nah()) { f.punkt([x, y]); const fehlt = x - .95 - f.P.x; if (Math.abs(fehlt) > .02 && Math.abs(fehlt) < 2.2) { f.Z.x += klemme(x > dx + .4 ? HOF17.steckt.x + .55 - f.Z.x : HOF17.steckt.x - f.Z.x, -.3, .3); } f.strecktSich(Math.max(0, Math.min(.42, (y - 2.3) * .9))); } if (w === 'funk') H.inHand([x + .02, y - .1, DZ + .05]); };
  /* a hand on its way from a to b in n frames */ const fahr = async (n, a, b, w, i0) => { for (let i = 1; i <= i0; i++) { if (!gilt()) return false; const p = 1 - (1 - i / i0) ** 2; lage(n, [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p], w); await warte(T0); } return gilt(); };
  const R0 = [dx + .7, dy - 1.5], L0 = [dx - .85, dy - 1.5], RAUS = [dx + .34, dy - .34], VOR = [dx - .22, dy - .3]; f.tu('steckt', false); f.traegt(null, true);
  if (ab === 'nagel') { if (!await fahr('L', VOR, DOSE, 'funk', 3)) return false; }
  else {
    const lose = H.zustand().kabel === 'schlaff';
    if (lose) { if (!await fahr('R', R0, [dx + .8, dy - .7], null, 2)) return false; if (!await fahr('R', [dx + .8, dy - .7], NAGEL, 'funk', 3)) return false; H.schlaufe('nagel'); TON17.klack(); await warte(T0 * 2); hand.R.visible = false; }
    else if (alt !== 'frei') {
      /* seen from close by: for a moment nothing but the lamp, and its plug in the hole */ if (alt === 'funk' && nah()) { await warte(.4); if (!gilt()) return false; } if (!await fahr('R', R0, [dx + .03, dy - .06], null, 3)) return false; TON17.plopp(); H.stecker('frei', false); raus?.(); if (alt !== 'funk' && nah()) W.faellt(alt); if (!await fahr('R', DOSE, RAUS, alt === 'funk' ? alt : nah() ? null : alt, 2)) return false;
      if (alt === 'funk') { if (!await fahr('R', RAUS, NAGEL, 'funk', 4)) return false; H.schlaufe('nagel', false); TON17.klack(); hand.stecker('R', null); if (!await fahr('R', NAGEL, [nx + .3, ny - 2.1], null, 3)) return false; } else if (!await fahr('R', RAUS, [dx + .8, dy - 1.7], nah() ? null : alt, 3)) return false; hand.R.visible = false;
    }
    if (was === 'frei') { fertig(); return true; }
    /* the hole is empty. One looks at it */ await warte(alt === 'frei' && !lose ? TAKT : .3); if (!gilt()) return false;
    if (was === 'funk') { const hin = [nx - .05, ny - .3]; if (!await fahr('L', L0, hin, null, 4)) return false; fx.stoff?.(-.2); if (!await fahr('L', hin, VOR, 'funk', 4)) return false; if (bis) { f.traegt('stecker:funk', true); return true; } if (!await fahr('L', VOR, DOSE, 'funk', 2)) return false; }
    else { H.geraet(was); if (!await fahr('L', L0, VOR, was, 4)) return false; if (!await fahr('L', VOR, DOSE, was, 2)) return false; }
  }
  H.stecker(was, false); if (was === 'funk') H.schlaufe('dose', false); TON17.klick(); hand.stecker('L', null); if (was === 'waermer') TON17.summ(); if (!await fahr('L', DOSE, L0, null, 3)) return false; fertig(); return true;
}
/* the plug of the mixer comes to the hole, and the curly cable is in it. It stops, and goes away again */
export async function zoegert(ort, zack) {
  const H = ort.hof17, hand = haende(H); if (zack) return hand.weg(); const ich = H.steckt17 = (H.steckt17 ?? 0) + 1, [dx, dy] = HOF17.dose, q = hand.L, lage = (x, y) => { q.position.set(x, y, -.55); q.rotation.z = -.42; q.visible = H.schuss() === 'dose17'; hand.stecker('L', 'ruehr'); }, A = [dx - .85, dy - 1.5], V = [dx - .3, dy - .32];
  for (const p of [.3, .6, .85, 1, 1, .97, 1, 1, .9, .6, .25]) { if (ich !== H.steckt17) return; lage(A[0] + (V[0] - A[0]) * p, A[1] + (V[1] - A[1]) * p); await warte(TAKT); } if (ich === H.steckt17) hand.weg();
}
