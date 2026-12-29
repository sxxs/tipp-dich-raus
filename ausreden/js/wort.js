// A word as a witness in court: cut out of paper, with eyes, legs and three plasters. Rules and sentences: gericht.js
import * as B from './buehne.js';
import { card, put, gruppe, F, reseed, dispose } from './papier.js';

const FARBEN = ['#f2c14e', '#8fc1b5', '#e58f7b', '#b9a3d0', '#a9c777'];
let zuletzt = 0;
export function wortfigur(wort, x) {
  reseed(500 + wort.length); const n = wort.length, w = Math.min(4.1, Math.max(2, n * .27 + .5)), h = 1.05, px = w / 2, farbe = FARBEN[zuletzt++ % FARBEN.length], g = gruppe(B.st.ort().g, 11, 0, 2.1), leib = gruppe(g, 0, .62, 0);
  for (const s of [-1, 1]) put(g, card(.7, .8, k => { k.line([[0, .75], [s * .03, .1]], F.tusche, .075); k.ell(s * .12, .08, .2, .075, F.tusche, { edge: .02 }); }), s * w * .24, 0, -.02);
  put(leib, card(w + .3, h + .3, k => { k.cut([[-px, .06], [px - .04, .02], [px, h - .05], [-px + .05, h]], farbe, { edge: .06 }); k.text(wort, 0, h * .36, Math.min(.42, (w - .35) / n * 1.45), F.tusche); }, { px: 190, glow: '#ffffff', glowI: .22 }), 0, 0, 0);
  const auge = zu => card(1.1, .62, k => { for (const s of [-1, 1]) if (zu) { k.ell(s * .25, .28, .2, .23, zu === 'aua' ? '#fffdf6' : '#fff1c4', { edge: .03 }); k.line(zu === 'aua' ? [[s * .35, .4], [s * .17, .28], [s * .35, .16]] : [[s * .25 - .13, .24], [s * .25, .36], [s * .25 + .13, .24]], F.tusche, .055); } else { k.ell(s * .25, .28, .2, .23, '#fffdf6', { edge: .03 }); k.dot(s * .25 - .06, .27, .085, F.tusche); } });
  const augen = { auf: auge(''), froh: auge('froh'), aua: auge('aua') }; for (const k in augen) { put(leib, augen[k], 0, h - .12, .03); augen[k].visible = k === 'auf'; }
  const mund = [0, 1].map(o => put(leib, card(.6, .32, k => o ? k.ell(0, .15, .13, .1, '#7c1f1c', { edge: .02 }) : k.line([[-.13, .17], [0, .12], [.13, .17]], F.tusche, .045)), 0, .02, .04)); mund[1].visible = false;
  const pflaster = [[-px * .93, h * .72, .75], [px * .93, h * .76, -.7], [px * .5, -.17, .2]].map(([a, b, r]) => { const m = put(leib, card(.75, .4, k => { k.kurve([[-.3, .09], [.3, .09], [.33, .19], [.3, .29], [-.3, .29], [-.33, .19]], '#e9b98f', { edge: .018 }); k.rect(-.1, .1, .2, .18, '#f8e3c8', { edge: 0 }); for (const i of [-.23, -.17, .17, .23]) for (const j of [.15, .23]) k.dot(i, j, .013, '#a9744a'); }), a, b, .05); m.rotation.z = r; return m; });
  let ziel = x, lage = 'auf', t = 0, offen = 0, sprung = 0, faellt = null, blinzelt = 2, vor = 0, zittert = false;
  const miene = m => { lage = m; for (const k in augen) augen[k].visible = k === m; };
  const halt = B.proBild(dt => { t += dt; if (t - vor < 1 / 12) return; const d = Math.min(.2, t - vor); vor = t; // twelve pictures a second, like everybody here
    g.position.x += (ziel - g.position.x) * Math.min(1, d * 6); offen = Math.max(0, offen - d); mund[1].visible = offen > 0 && Math.floor(t * 9) % 2 === 0; mund[0].visible = !mund[1].visible; sprung = Math.max(0, sprung - d);
    leib.position.y = .62 + Math.abs(Math.sin(sprung * 9)) * (sprung ? .28 : 0) + Math.sin(t * 2.4) * .012; leib.rotation.z = lage === 'aua' && zittert ? Math.sin(t * 22) * .035 : Math.sin(t * 1.7) * .014; blinzelt -= d; if (lage === 'auf' && blinzelt < 0) { const zu = blinzelt > -.12; augen.auf.visible = !zu; if (!zu) blinzelt = 2 + Math.random() * 3; }
    if (faellt) { faellt.v += d * 9; faellt.m.position.y -= faellt.v * d; faellt.m.position.x += d * .5; faellt.m.rotation.z += d * 5; if (faellt.m.position.y < -1.2) { faellt.m.visible = false; faellt = null; } } });
  return {
    redet() { if (lage !== 'auf') miene('auf'); offen = .35; }, zu() { offen = 0; }, aua(still) { miene('aua'); zittert = !still; }, freut() { miene('froh'); sprung = 1.4; },
    pflasterAb() { const m = pflaster.shift(); if (m) { if (faellt) faellt.m.visible = false; faellt = { m, v: -1.6 }; } miene('froh'); sprung = .35; }, geht() { ziel = 13; setTimeout(() => { halt(); g.removeFromParent(); dispose(g); }, 1600); }, rest: () => pflaster.length
  };
}
