// Background music: one loop in two layers. `ruhig` plays all the time, `voll` fades in while the player types fluently.
import { ac, bus, MEDIEN } from './ton.js';
import { lesen, schreiben } from './speicher.js';
const RAND = .1; // seconds of the loop repeated before and after it in the file, so that mp3 padding is never heard
export const STUECKE = { gassenhauer: { name: 'Ich war’s nicht!' }, schleicher: { name: 'Der Schleicher' }, bergkoenig: { name: 'Bergkönig auf Socken' }, habanera: { name: 'Habanera' },
  funk: { name: 'Bitte kommen', akt: 2 }, rotphase: { name: 'Rotphase', akt: 2 }, nachtfunk: { name: 'Nachtfunk', akt: 2 }, stillepost: { name: 'Stille Post', akt: 2 } };
const SZENE = { titel: 'gassenhauer', traum: 'schleicher', schleich: 'schleicher', tango: 'habanera', polka: 'gassenhauer', verhoer: 'bergkoenig', funk: 'funk', rotphase: 'rotphase', nachtfunk: 'nachtfunk', stillepost: 'stillepost' }; // mood in the script -> piece
const SZENE2 = { titel: 'funk', traum: 'funk' }; // act 2 has music of its own, also while knocking, in the menu and on the staff card
export const fluss = { v: 0, ziel: 0, min: .25 };
/* Every act has its own pieces and keeps the one the player has fixed for it; no music means no music anywhere. Until 0.25.0 there was one choice for everything: it stays with the act it comes from */
const ORT = { 1: 'ausreden:musik', 2: 'ausreden:musik2' }, aktDavon = n => STUECKE[n].akt ?? 1, gueltig = (n, a) => n === 'aus' || n in STUECKE && aktDavon(n) === a ? n : 'wechsel', alt = lesen(ORT[1]) ?? '';
const wahl = { 1: gueltig(alt, 1), 2: gueltig(lesen(ORT[2]) ?? alt, 2) }; let akt = 1;
/* called before anything of that act sounds; what is playing changes with the next `spiele` */
export const musikAkt = a => { akt = a > 1 ? 2 : 1; }, imAngebot = () => Object.entries(STUECKE).filter(([n]) => aktDavon(n) === akt); // the pause menu gives nothing away about a later act
let stimmung = 'titel', spielt = null, soll = false, uhr = 0, nr = 0, fehl = 0; const puffer = {};
export const welche = () => wahl[akt];
const stueck = () => wahl[akt] !== 'wechsel' ? wahl[akt] : (akt > 1 && SZENE2[stimmung]) || (SZENE[stimmung] ?? 'schleicher');
const lade = n => puffer[n] ??= Promise.all([fetch(`musik/dauer.json?v=${MEDIEN}-${Object.keys(STUECKE).length}`).then(r => r.json()), ...['ruhig', 'voll'].map(s => fetch(`musik/${n}-${s}.mp3?v=${MEDIEN}`).then(r => r.arrayBuffer()).then(b => ac.decodeAudioData(b)))]).catch(() => { delete puffer[n]; return null; });
function weg(zeit) { if (!spielt) return; const s = spielt; spielt = null; s.aus.gain.setTargetAtTime(0, ac.currentTime, zeit / 3); s.q.forEach(q => q.stop(ac.currentTime + zeit * 1.5)); }
async function an() {
  const n = stueck(); if (!ac || !soll || !(n in STUECKE)) return; if (spielt?.n === n) { nr++; return; } const ich = ++nr, geht = setTimeout(() => { if (ich === nr) weg(1); }, 1500) /* a slow network: rather silence than the piece of the scene before */, p = await lade(n); clearTimeout(geht); if (!p && ich === nr) weg(1); if (!p && ich === nr && soll) setTimeout(() => { if (ich === nr) an(); }, Math.min(60, 3 * 2 ** fehl++) * 1000); else if (p) fehl = 0; /* the network was away for a moment: again after 3, 6, 12 … seconds */ if (!p || ich !== nr || !soll || stueck() !== n) return; weg(.8);
  const [dauer, ...b] = p, L = dauer[n], aus = ac.createGain(), t = ac.currentTime + .05; aus.gain.setValueAtTime(0, t); aus.gain.linearRampToValueAtTime(1, t + 1.2); aus.connect(bus.musik);
  const q = [], g = b.map((buf, i) => { const s = ac.createBufferSource(), v = ac.createGain(); s.buffer = buf; s.loop = true; s.loopStart = RAND / 2; s.loopEnd = RAND / 2 + L; v.gain.value = i ? 0 : 1; s.connect(v).connect(aus); s.start(t, RAND); q.push(s); return v; });
  spielt = { n, q, aus, voll: g[1], b, L, t }; uhr ||= setInterval(() => { fluss.v += (Math.max(fluss.min, fluss.ziel) - fluss.v) * .05; if (spielt) spielt.voll.gain.setTargetAtTime(Math.min(1, Math.max(0, (fluss.v - .3) / .45)), ac.currentTime, .6); }, 100);
}
/* the script names a mood; the player may fix one piece for everything or switch the music off */
export function spiele(name, sofort) { soll = !!name; if (name) stimmung = name; if (!soll) { nr++; if (ac) weg(sofort ? .25 : 1.5); } else an(); }
/* Somebody bumps into the record player: the music sticks for a moment, one short scratch, then nothing. */
const HAENGT = .038, WIE_OFT = 3, RATSCH = [[0, -3], [.045, -7], [.05, 5], [.13, 9]], ENDE = HAENGT * WIE_OFT + RATSCH.at(-1)[0]; // scratch: time, speed of the record
export function kratzer() {
  const s = spielt; soll = false; nr++; if (!ac) return; const t = ac.currentTime + .01, sr = ac.sampleRate, n = ENDE * sr | 0, h = HAENGT * sr | 0, B = ac.createBuffer(2, n, sr), weich = sr * .002;
  let q0 = s ? (RAND / 2 + (Math.max(0, t - s.t) + RAND / 2) % s.L) * sr : 0, rausch = 0; const voll = s ? s.voll.gain.value : 0, X = s ? s.b.map(x => [x.getChannelData(0), x.getChannelData(x.numberOfChannels - 1)]) : [], a = [B.getChannelData(0), B.getChannelData(1)]; let q = q0;
  for (let i = 0; i < n; i++) {
    let v = 1; if (i < h * WIE_OFT) q = q0 + i % h; else { const z = i / sr - HAENGT * WIE_OFT; let k = 0; while (k < RATSCH.length - 2 && z > RATSCH[k + 1][0]) k++; const [x, u] = RATSCH[k], [y, w] = RATSCH[k + 1]; v = u + (w - u) * Math.min(1, (z - x) / (y - x)); q += v; rausch += (Math.random() * 2 - 1 - rausch) * .5; }
    const kante = i < h * WIE_OFT ? Math.min(1, (i % h) / weich, (h - i % h) / weich) : Math.min(1, (n - i) / weich), nadel = i < h * WIE_OFT ? 0 : rausch * .3;
    for (let c = 0; c < 2; c++) { let y = nadel; X.forEach((x, e) => { const d = x[c], j = Math.min(d.length - 2, Math.max(0, q | 0)), f = q - Math.floor(q); y += (d[j] + (d[j + 1] - d[j]) * f) * (e ? voll : 1) * 2; }); a[c][i] = y * kante; }
  }
  const g = ac.createBufferSource(); g.buffer = B; g.connect(bus.musik); g.start(t); // without reverb, so that it ends dead
  if (s) { spielt = null; s.aus.gain.cancelScheduledValues(t); s.aus.gain.setValueAtTime(1, t); s.aus.gain.linearRampToValueAtTime(0, t + .004); s.q.forEach(x => x.stop(t + .03)); }
}
export function vorbereiten() { an(); }
export function waehleStueck(n) {
  n = gueltig(n, akt); const war = wahl[akt], anderer = 3 - akt; wahl[akt] = n; if (n === 'aus' || war === 'aus') wahl[anderer] = n === 'aus' ? 'aus' : 'wechsel'; for (const a in ORT) schreiben(ORT[a], wahl[a]);
  if (n === 'aus') { nr++; if (ac) weg(.5); } else an(); }
