// The sound of the hall: a quiet bed, and now and then builders, a trumpet, a violin. Everything starts with the first touch, no browser allows it earlier.
import { lesen, schreiben } from './speicher.js';
const P = 'kulissen/halle/klang/', LAGE = { trompete: [16, 26], violine: [-20, 30], hammer: [-28, -28], schrauber: [28, 36], stange: [-10, -20], kiste: [22, -24], ruf: [4, -18], traverse: [12, 6], wumms: [-24, 22] }; // where it stands: x, z
const zufall = (a, b) => a + Math.random() * (b - a);
export function klang(knopf, C) {
  let ac = null, aus, raum, tuer, laut = lesen('ausreden:stumm') !== '1' && lesen('kulissen:stumm') !== '1', still = 0, uhr = 0, bau = 0, krach = 0, probt = null, beimKrach = () => { }; const puffer = {}, zuletzt = {}, lage = {};
  const lade = n => puffer[n] ??= fetch(P + n + '.mp3').then(r => { if (!r.ok) throw r.status; return r.arrayBuffer(); }).then(b => ac.decodeAudioData(b)).catch(() => { delete puffer[n]; return null; });
  const zeig = () => { knopf.setAttribute('aria-pressed', laut); knopf.classList.toggle('aus', !laut); knopf.title = laut ? 'Hallenklang ausschalten' : 'Hallenklang einschalten'; };
  const regel = () => { if (ac) { raum.gain.setTargetAtTime(still ? .16 : 1, ac.currentTime, still ? .08 : .7); aus.gain.setTargetAtTime(laut ? .5 : 0, ac.currentTime, .15); } };
  async function an() {
    if (ac || !laut) { if (ac?.state !== 'running' && laut) ac?.resume(); return; } const K = window.AudioContext ?? window.webkitAudioContext; if (!K) return; ac = new K(); ac.resume(); aus = ac.createGain(); aus.gain.value = 0; raum = ac.createGain(); tuer = ac.createBiquadFilter(); tuer.type = 'lowpass'; tuer.frequency.value = 9000; raum.connect(tuer).connect(aus).connect(ac.destination); regel();
    const b = await lade('bett'); if (b) { const q = ac.createBufferSource(), g = ac.createGain(); q.buffer = b; q.loop = true; q.loopStart = .1; q.loopEnd = 44.1; g.gain.value = .3; q.connect(g).connect(raum); q.start(0, .1 + Math.random() * 40); }
    uhr = ac.currentTime + 9; bau = ac.currentTime + 3; krach = ac.currentTime + zufall(16, 30); setInterval(takt, 500);
  }
  /* one event, heard from its place in the hall; on the way through the hall it wanders with the camera: left and right, louder and softer, duller when it is behind */
  async function spiel(n, v) { const b = await lade(n); if (!b || !laut || document.hidden) return 0; const q = ac.createBufferSource(), g = ac.createGain(), h = ac.createBiquadFilter(), p = ac.createStereoPanner?.() ?? null, art = n.split('-')[0], [x, z] = LAGE[art], probe = art === 'trompete' || art === 'violine'; /* so quiet that they would be lost in the far corners */ q.buffer = b; const folge = () => { const dx = x - C.position.x, dz = z - C.position.z, d = Math.hypot(dx, dz), e = C.matrixWorld.elements, r = (dx * e[0] + dz * e[2]) / (d || 1); const g_ = Math.max(probe ? .7 : 0, Math.min(1.25, 26 / (d + 10))); g.gain.setTargetAtTime(v * g_, ac.currentTime, .12); p?.pan.setTargetAtTime(r * .85, ac.currentTime, .12); const hinten = Math.max(0, (dx * e[8] + dz * e[10]) / (d || 1)); h.frequency.setTargetAtTime(9000 * (1 - .7 * hinten), ac.currentTime, .12); lage[n] = { pan: +(r * .85).toFixed(2), laut: +(20 * Math.log10(g_)).toFixed(1), hinten: +hinten.toFixed(2) }; }; h.type = 'lowpass';
    g.gain.value = 0; folge(); const w = setInterval(folge, 150); q.onended = () => clearInterval(w); p ? q.connect(h).connect(g).connect(p).connect(raum) : q.connect(h).connect(g).connect(raum); q.start(); return b.duration; }
  /* a shuffled pile for each kind: everything is heard once before anything comes again */
  const stapel = {}, wahl = (art, n) => { let L = stapel[art]; if (!L?.length) { L = stapel[art] = Array.from({ length: n }, (_, i) => i + 1).sort(() => Math.random() - .5); if (n > 1 && L.at(-1) === zuletzt[art]) L.unshift(L.pop()); } return `${art}-${zuletzt[art] = L.pop()}`; };
  async function takt() {
    if (!laut || document.hidden || ac.state !== 'running') return; const t = ac.currentTime;
    if (t > bau) { bau = t + zufall(7, 19); spiel(['hammer', 'schrauber', 'stange', 'kiste'][+wahl('bau', 4).slice(4) - 1], zufall(.16, .32)); }
    if (t > krach && !still) { krach = t + zufall(40, 95); const n = wahl(Math.random() < .5 ? 'traverse' : 'wumms', 2), d = await spiel(n, .95); if (d) beimKrach(n); }
    if (t > uhr && !probt && !still) { uhr = t + zufall(28, 60); probt = zuletzt.wer === 'trompete' ? 'violine' : 'trompete'; zuletzt.wer = probt; const d = await spiel(wahl(probt, 5), .2); probt = null; uhr = ac.currentTime + d + zufall(18, 42); if (d && Math.random() < .4) setTimeout(() => { if (!still) spiel(wahl('ruf', 2), .4); }, (d - 1.6) * 1000); }
  }
  knopf.onclick = e => { e.stopPropagation(); laut = !laut; schreiben('kulissen:stumm', laut ? '0' : '1'); zeig(); an(); regel(); }; zeig();
  for (const n of ['pointerup', 'touchend', 'keyup']) addEventListener(n, an, { passive: true });
  document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : laut && ac.resume(); });
  /* recordings of the exhibition come first: while one plays, the hall steps back */
  const spielt = new Set(), start = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { const a = this, weg = () => { spielt.delete(a); still = spielt.size; regel(); }; if (!a.hallt) { a.hallt = true; for (const n of ['pause', 'ended', 'error']) a.addEventListener(n, weg); } spielt.add(a); still = 1; regel(); const p = start.call(a); p?.catch(weg); return p; };
  return { spiel: (n, v = .42) => spiel(n, v), beiKrach(f) { beimKrach = f; }, lage, get zustand() { return { an: !!ac, laut, still, geladen: Object.keys(puffer), t: ac?.currentTime, ctx: ac?.state }; } };
}
