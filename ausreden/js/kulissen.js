// Behind the scenes (draft): the same paper as in the play, but one may walk around it and take the characters apart.
import * as T from 'three';
import './buehne.js'; // first, as in the play: the modules of the later episodes know each other
import { ORTE } from './orte.js';
import { held, broemmel, schacht, kowalke, statue, guide, mundFuer, LAUNE } from './figuren.js';
import { card, F, probe, reseed } from './papier.js';
import { kennung } from './skript.js';
import { FUNDE } from './kulissenfunde.js';
import { MODELLE, WEG, VERHOERT, BESTELLT, TECHNIK, LAMPEN, TONBILD } from './kulissenwerk.js';
import { baum } from './kulissenbaum.js';
import { halle, STATIONEN } from './kulissenhalle.js';
import { klang } from './kulissenklang.js';
import { statistik, losung } from './kulissenarchiv.js';

const VORN = 0, HINTEN = 1; // three's own names are not in the small build of the play
const $ = s => document.querySelector(s), RUHIG = matchMedia('(prefers-reduced-motion: reduce)').matches;
await Promise.all([document.fonts.load('20px Bowlby'), document.fonts.load('700 20px Atkinson')]);
const canvas = $('#welt'), R = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.localClippingEnabled = true;
const S = new T.Scene(), C = new T.PerspectiveCamera(32, 1, .1, 90); S.background = new T.Color('#150d12');
const himmel = new T.HemisphereLight('#8fb6c4', '#4a2a3a', 1.5), warm = new T.PointLight('#ff9d5c', 14, 14, 1.4), kalt = new T.PointLight('#9fc8ee', 16, 14, 1.4), spot = new T.SpotLight('#ffe2a0', 150, 40, .5, .5, 1.55), werk = new T.PointLight('#ffd9a0', 0, 22, 1.2);
warm.position.set(-3.4, 3, 2.6); kalt.position.set(3.2, 4.4, -.6); spot.position.set(-1.6, 4.3, 9.6); spot.target.position.set(0, 1.8, 0); spot.castShadow = true; spot.shadow.mapSize.set(2048, 2048); spot.shadow.bias = -.0016; werk.position.set(0, 5.5, -7); S.add(himmel, warm, kalt, spot, spot.target, werk);

/* The back of every card: bare cardboard. In the play nobody ever gets there, so the paper engine paints the front only */
function rueckseiten(root) {
  const alle = []; root.traverse(m => { if (m.isMesh && m.material.map && m.material.isMeshStandardMaterial && !m.userData.hinten) alle.push(m); });
  for (const m of alle) { m.material.side = VORN; const b = m.material.clone(); b.side = HINTEN; b.emissive?.set('#000'); b.emissiveMap = null;
    b.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n float korn = diffuseColor.r * .06; diffuseColor.rgb = vec3(.52, .33, .17) * (.93 + .07 * sin(vMapUv.x * 420.)) + korn;'); };
    const h = new T.Mesh(m.geometry, b); h.userData.hinten = true; h.receiveShadow = true; h.castShadow = false; m.add(h); }
}
const bleistift = (text, w = 1.6) => { const m = card(w, .5, k => k.text(text, 0, .16, .24, '#3a2415', 'Atkinson'), { cast: false }); m.rotation.y = Math.PI; m.userData.hinten = true; return m; };

/* ---------- the stage ---------- */
const ort = ORTE.saal(), wand = ort.g.children[0]; S.add(ort.g); const wandZ = wand.position.z;
const NAMEN = { broemmel: ['Brömmel', broemmel], held: ['Der Held', held], schacht: ['Frau Dr. Schacht', schacht], kowalke: ['Kowalke', kowalke], statue: ['Die Statue', statue], guide: ['Der Audioguide', guide] };
probe.fein = 2.5; const besetzung = [broemmel(S), held(S)]; probe.fein = 1; besetzung[0].setz({ armR: .9, foreR: .5 });
besetzung.forEach((f, i) => { const z = bleistift(['BRÖMMEL', 'HELD'][i]); z.position.set(0, i ? 1.05 : 1.6, i ? -.115 : -.02); f.body.add(z); });
rueckseiten(ort.g); besetzung.forEach(f => rueckseiten(f.g));
const schichten = [...ort.g.children, ...besetzung.map(f => f.g)].map(o => ({ o, z: o.position.z, flach: Math.abs(o.rotation.x) > 1 }));

/* The same scene as a computer would draw it without paper: built when somebody asks for it */
let glatt = null, papier = true;
function ohnePapier() { if (!glatt) { probe.ohne = true; probe.fein = 2.5; const f = [broemmel(S), held(S)]; probe.fein = 1; const o = ORTE.saal(); probe.ohne = false; S.add(o.g); f[0].setz({ armR: .9, foreR: .5 }); f.forEach((x, i) => { x.sofort({ x: besetzung[i].g.position.x }); x.g.position.copy(besetzung[i].g.position); }); glatt = { f, ort: o }; } }
const zeigPapier = B => { ort.g.visible = B && papier; besetzung.forEach(f => { f.g.visible = B && papier; }); if (glatt) { glatt.ort.g.visible = B && !papier; glatt.f.forEach(f => { f.g.visible = B && !papier; }); } };

/* The house: rows of empty seats, seen only by somebody who stands behind the stage. One seat is taken */
const saal = new T.Group(); S.add(saal);
const sitz = i => card(1.5, 1.8, k => { k.kurve([[-.6, .1], [.6, .1], [.64, 1.3], [.4, 1.66], [-.4, 1.66], [-.64, 1.3]], i % 2 ? '#a81f27' : '#94202a'); k.rect(-.7, .1, .16, .8, '#5a2a1a'); k.rect(.54, .1, .16, .8, '#5a2a1a'); k.dot(0, 1.2, .07, F.gold); }, { cast: false });
for (let r = 0; r < 4; r++) for (let i = 0; i < 11; i++) { const m = sitz(i + r); m.position.set((i - 5) * 1.75 + (r % 2) * .8, r * .2 - 1, 11.5 + r * 2.1); m.rotation.y = Math.PI; saal.add(m); }
const ente = card(1.9, 1.7, k => { k.kurve([[-.7, .7], [-.5, .2], [.3, .12], [.68, .5], [.5, .8], [.1, .7]], F.gelb); k.ell(-.38, 1.05, .36, .36, F.gelb); k.kurve([[-.68, 1.06], [-1, .98], [-.98, .86], [-.66, .92]], '#e8792b', { edge: .02 }); k.dot(-.46, 1.14, .05, F.tusche); }, { cast: false }); ente.position.set(4.35, -.15, 13.4); ente.rotation.y = Math.PI; saal.add(ente); for (const m of saal.children) m.material.side = 2;
const saallicht = new T.PointLight('#ffb070', 40, 24, 1.1); saallicht.position.set(0, 6, 9); S.add(saallicht);

/* ---------- one character on the workbench ---------- */
const tisch = new T.Group(); S.add(tisch); let puppe = null, teile = [], muender = [], offen = 0, offenZiel = 0;
function nimm(key) {
  if (puppe) { tisch.remove(puppe.g); puppe.g.traverse(m => { if (m.isMesh) { m.geometry.dispose(); m.material.map?.dispose(); m.material.dispose(); } }); }
  puppe = NAMEN[key][1](tisch); puppe.setz({ x: 0, armR: .25, armL: -.25 }); puppe.sofort({ x: 0 }); puppe.g.position.z = 0; puppe.tick(1);
  const M = puppe.m ? Object.values(puppe.m) : []; muender = M; teile = []; puppe.g.updateWorldMatrix(true, true);
  const sichtbar = o => { for (let p = o; p && p !== tisch; p = p.parent) if (!p.visible && !M.includes(p) && !puppe.eyes.some(e => e.lid === p)) return false; return true; };
  puppe.g.traverse(m => { if (m.isMesh && sichtbar(m)) { const p = new T.Vector3(); m.getWorldPosition(p); p.sub(tisch.position); m.geometry.computeBoundingBox(); p.y += m.geometry.boundingBox.max.y / 2; teile.push({ m, p, weg: new T.Vector3() }); } });
  teile.sort((a, b) => a.p.z - b.p.z || a.m.id - b.m.id); const n = teile.length;
  teile.forEach((t, i) => { const s = puppe.g.scale.x, k = M.indexOf(t.m); t.ziel = k < 0 ? new T.Vector3(t.p.x * .55, (t.p.y - 2.4) * .28, (i - n / 2) * 4.6 / n) : new T.Vector3((k - (M.length - 1) / 2) * .95, -.75, 3.1); t.ziel.divideScalar(s); });
  rueckseiten(puppe.g); drehbuch(key); $('#zahl').textContent = `${n} Stücke Papier` + (M.length ? `, davon ${M.length} Münder` : ''); document.querySelectorAll('[data-figur]').forEach(b => b.setAttribute('aria-pressed', b.dataset.figur === key));
}
const versetz = v => { for (const t of teile) { if (v) t.weg.copy(t.ziel).multiplyScalar(offen); t.m.position[v ? 'add' : 'sub'](t.weg); if (!v) t.weg.set(0, 0, 0); } };

/* ---------- walking around ---------- */
const LESEN = ['papierkorb', 'werkstatt', 'archiv']; let ansicht = 'halle', tiefe = 0, tiefeZiel = 0; const cam = { a: 0, h: .06, d: 14, y: 2.5, z: 0, x: 0 }, will = { ...cam };
const SICHT = { buehne: { a: 0, h: .04, d: 15, y: 2.6 }, seite: { a: 1.38, h: .1, d: 17, y: 2.4 }, weit: { a: 1.02, h: .16, d: 19, y: 2.2 }, hinten: { a: 2.72, h: .1, d: 15, y: 2.4 }, figur: { a: .1, h: .03, d: 13, y: 2.1 }, zerlegt: { a: .72, h: .12, d: 14.5, y: 2.3 }, licht: { a: 0, h: .04, d: 15, y: 2.6 }, nah: { a: .16, h: .02, d: 3.4, y: 3.05, x: -2.6, z: .7 }, lampen: { a: .84, h: .13, d: 19, y: 2.3, z: 3.6 } };
const geh = (s, sofort) => { Object.assign(will, { z: 0, x: 0 }, SICHT[s]); if (sofort || RUHIG) Object.assign(cam, will); };
const finger = new Map(); let spreiz = 0;
canvas.addEventListener('pointerdown', e => { canvas.setPointerCapture(e.pointerId); finger.set(e.pointerId, [e.clientX, e.clientY]); leuchte(e); $('#wink').classList.add('weg'); });
for (const n of ['pointerup', 'pointercancel']) canvas.addEventListener(n, e => { finger.delete(e.pointerId); spreiz = 0; });
canvas.addEventListener('pointermove', e => { const v = finger.get(e.pointerId); if (!v) return; const dx = e.clientX - v[0], dy = e.clientY - v[1]; finger.set(e.pointerId, [e.clientX, e.clientY]);
  if (finger.size === 2) { const [a, b] = [...finger.values()], s = Math.hypot(a[0] - b[0], a[1] - b[1]); if (spreiz) zoom(spreiz / s); spreiz = s; return; } if (ansicht === 'licht') return leuchte(e); will.a -= dx * .008; will.h = Math.max(-.02, Math.min(1.2, will.h + dy * .006)); });
const zoom = k => { will.d = Math.max(1.8, Math.min(26, will.d * k)); }; canvas.addEventListener('wheel', e => { e.preventDefault(); zoom(1 + Math.sign(e.deltaY) * .06); }, { passive: false });

/* ---------- the hall: from the wall with the signs the camera flies to the exhibits ---------- */
const H = await halle(R, S, rueckseiten), FOLGE = STATIONEN.map(s => s[0]), ECKE = { werkstatt: 1, archiv: 1, papierkorb: 1, figur: 1 }, ORT = H.D.station; let flug = null, unterwegs = false, ruhe = 0, gestell = 'buehne'; tisch.position.set(...ORT.figur);
{ const g = H.G.archiv, s = g.children[0]; for (const [x, z] of [[-3.3, -.1], [2.7, -.25]]) { const k = s.clone(); k.position.x = x; k.position.z += z; g.add(k); } }
const V3 = (x, y, z) => new T.Vector3(x, y, z);
/* where the camera stands and looks: at the signs, before a corner to read, or on its way around the stage or a character */
const T16 = Math.tan(16 * Math.PI / 180), KASTEN = { buehne: [-19.5, 19.5, -19.5, 26], figur: [8, 32, -31, 7.4], werkstatt: [-33, -8, -31, 9] }; KASTEN.licht = KASTEN.buehne;
/* on a narrow screen the camera would have to stand behind walls or other exhibits: it stays in front of them and takes a wider lens */
const eng = (was, q) => { const B = KASTEN[was]; q.f = 32; if (!B) return q; const d = q.p.clone().sub(q.z); let k = 1; for (const [a, lo, hi] of [['x', B[0], B[1]], ['z', B[2], B[3]]]) if (q.p[a] > hi) k = Math.min(k, (hi - q.z[a]) / d[a]); else if (q.p[a] < lo) k = Math.min(k, (lo - q.z[a]) / d[a]); if (k < 1) { q.p.copy(q.z).addScaledVector(d, k); q.f = Math.min(66, Math.atan(T16 / k) * 360 / Math.PI); } return q; };
const pose = (was, c) => eng(was, stelle(was, c));
function stelle(was, c = cam) {
  const A = C.aspect, t = T16; if (was === 'halle') { const [x, y, z] = ORT.wand; if (A < .95) { const h = Math.max(6 / A, 10.2); return { p: V3(0, y + 4.1, z + h / 2 / t), z: V3(0, y + 4.1 + h * .015, z), b: 1.5, s: .6 }; } const h = Math.max(10.4, 12.8 / A), W = h * A, m = Math.max(0, W / 2 - 6.7); return { p: V3(x + m * .5, y + 4, z + h / 2 / t), z: V3(x + m, y + 4.45, z), b: 1.6, s: .6 }; }
  if (LESEN.includes(was)) { const [x, y, z] = ORT[was], weit = innerWidth >= 1100, h = weit ? 9.4 : Math.max(7.6, 7.4 / A), breit = weit ? h * A * .33 : 0; return { p: V3(x + breit * .9, y + 4.3, z + h / 2 / t), z: V3(x + breit, y + (A < .95 ? 2.6 : 3.3), z), b: 2, s: 1.6 }; }
  const F = was === 'figur', schmal = A < .8, vorn = !F && Math.abs(c.a) < .5, hoch = Math.max(1, (c.x < -.1 ? 1.15 : vorn && schmal ? 1.02 : !F ? 1.5 : .95) / A), d = c.d * hoch - (was === 'licht' ? verdacht * .9 : 0), z0 = (F ? 0 : -.6 - tiefe * 1.5) + c.z, [ox, oy, oz] = F ? ORT.figur : [0, 0, 0];
  return { p: V3(ox + c.x + Math.sin(c.a) * Math.cos(c.h) * d, Math.max(.3, oy + c.y + Math.sin(c.h) * d), oz + z0 + Math.cos(c.a) * Math.cos(c.h) * d), z: V3(ox + c.x, oy + c.y - (c.x < -.1 ? schmal ? .55 : .3 : schmal ? F ? 1.7 : vorn ? 2.1 : 2.6 : F ? .15 : .45), oz + z0), b: 1.5, s: c.x < -.1 ? .7 : F ? 3.2 : 5 + tiefe * 5 };
}
const kurve = (P, t) => { const n = P.length - 1, i = Math.min(n - 1, t * n | 0), u = t * n - i, [a, b, c, d] = [P[Math.max(0, i - 1)], P[i], P[i + 1], P[Math.min(n, i + 2)]], q = k => .5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u); return V3(q('x'), q('y'), q('z')); };
function weg(A, B, von, nach) { // round the wall, past the stage, never through it, and round the edge of the curtain that hangs between the characters and the archive
  const P = pfad(A, B, von, nach), kante = V3(13.2, 4.8, 10.6); if (von !== 'figur' && nach !== 'figur') return P; const q = von === 'figur' ? B.p : A.p; if (q.x > 13 && q.z < 9) return [A.p, B.p]; P.splice(von === 'figur' ? 1 : P.length - 1, 0, kante); return P; }
function pfad(A, B, von, nach) {
  const W = ORT.wand[2], um = (q, seite) => [V3(seite * 9.6, 4.4, W + 3), V3(seite * (Math.abs(q.p.x) > 14 ? 12 : 7), 6, W - 7)], seite = q => q.p.x < -8 ? -1 : 1;
  if (von === 'halle') return [A.p, ...um(B, seite(B)), B.p]; if (nach === 'halle') return [A.p, ...um(A, seite(A)).reverse(), B.p];
  const P = [A.p], ende = [], raus = p => V3(Math.sign(p.x) * 14, 5.5, 25); if (Math.abs(A.p.x) < 13 && A.p.z < 5) P.push(V3((A.p.x < 0 ? -1 : 1) * 18, 5.5, 2)); const l = P[P.length - 1], quer = l.x * B.p.x <= 80; if (quer && A.p.z > 24 && Math.abs(A.p.x) > 14) P.push(raus(A.p)); if (quer && B.p.z > 24 && Math.abs(B.p.x) > 14) ende.push(raus(B.p));
  if (!quer) P.push(V3((l.x + B.p.x) / 2 * .82, 5.6, (l.z + B.p.z) / 2 + 3)); else P.push(V3((l.x + B.p.x) * .3, 7, 23)); P.push(...ende, B.p); return P; }
async function gehZu(was, sicht) { if (unterwegs || was === ansicht) return; unterwegs = true; const v = $('#vorhang'), her = ansicht, A = flug ? null : pose(her); try { document.body.classList.add('fliegt'); history.pushState(null, '', was === 'halle' ? location.pathname + location.search : '#' + was); if (RUHIG) { v.classList.add('zu'); await new Promise(ok => setTimeout(ok, 260)); zeige(was, sicht); } else { zeige(was, sicht); const B = pose(was, will); flug = { P: weg(A, B, her, was), A, B, t: 0, dauer: Math.min(3.6, 1.7 + A.p.distanceTo(B.p) / 28), von: her, nach: was }; await new Promise(ok => { flug.fertig = ok; }); if (LESEN.includes(was)) await new Promise(ok => setTimeout(ok, 450)); } } finally { unterwegs = false; v.classList.remove('zu'); document.body.classList.remove('fliegt'); const h = location.hash.slice(1) || 'halle'; if (h !== ansicht && HIN.includes(h)) zeige(h); } }
addEventListener('popstate', () => { const h = location.hash.slice(1) || 'halle'; if (!unterwegs && h !== ansicht && HIN.includes(h)) zeige(h); });
canvas.addEventListener('pointerdown', () => { if (flug) flug.eilig = true; });
function zeige(was, sicht) {
  ansicht = was; { const i = FOLGE.indexOf(was), nachbar = d => STATIONEN[(i + d + 6) % 6]; if (i >= 0) for (const [k, d] of [['#davor', -1], ['#danach', 1]]) { $(k).textContent = nachbar(d)[1]; $(k).dataset.raumKnopf = nachbar(d)[0]; } }
  still(); ton?.a.pause(); ton?.b.classList.remove('an'); document.body.dataset.raum = was; document.body.classList.toggle('liest', LESEN.includes(was)); const B = was === 'buehne' || was === 'licht'; $('#wink').textContent = was === 'licht' ? 'Zieh den Scheinwerfer über die Bühne' : 'Zieh am Bild und geh herum'; lichtraum(was === 'licht'); if (was !== 'buehne' && !papier) papierAn(true); zeigPapier(true); ruhe = 6; if (B) tiefeZiel = +$('#tiefe').value; else tiefeZiel = .62;
  document.querySelectorAll('[data-raum-knopf]').forEach(b => b.removeAttribute('aria-current')); if (was === 'figur') { geh(offenZiel ? 'zerlegt' : 'figur', true); } if (B) geh(sicht ?? was, true); if (!unterwegs) history.replaceState(null, '', was === 'halle' ? location.pathname + location.search : '#' + was);
}
for (const b of document.querySelectorAll('[data-raum-knopf]')) b.onclick = () => gehZu(b.dataset.raumKnopf);
for (const z of H.zeichen) { const [id, name, bitte] = STATIONEN.find(s => s[0] === z.id), b = document.createElement('button'); b.type = 'button'; b.className = 'schild'; b.dataset.raumKnopf = id; b.setAttribute('aria-label', `${name}. ${bitte}`); b.onclick = () => gehZu(id); $('#schilder').append(b); z.b = b; }
for (const b of document.querySelectorAll('[data-sicht]')) b.onclick = () => { will.a = cam.a % 6.2832; cam.a = will.a; geh(b.dataset.sicht); };
const papierAn = an => { papier = an; if (!an) { ohnePapier(); $('#tiefe').value = tiefeZiel = 0; if (Math.abs(will.a) > .6) geh('buehne'); } $('#papier').setAttribute('aria-pressed', an); $('#papier').textContent = an ? 'Papier: an' : 'Papier: aus'; zeigPapier(true); };
$('#papier').onclick = () => papierAn(!papier);
$('#tiefe').oninput = e => { if (!papier) papierAn(true); tiefeZiel = +e.target.value; if (tiefeZiel > .2 && Math.abs(will.a) < .3) geh('weit'); };
$('#zerlegen').onclick = () => { offenZiel = offenZiel ? 0 : 1; $('#zerlegen').textContent = offenZiel ? 'Wieder zusammensetzen' : 'Auseinandernehmen'; geh(offenZiel ? 'zerlegt' : 'figur'); };
for (const [k, [n]] of Object.entries(NAMEN)) { const b = document.createElement('button'); b.type = 'button'; b.dataset.figur = k; b.textContent = n; b.onclick = () => nimm(k); $('#figuren').append(b); }
let zu = 0; const sag = ch => { if (ansicht !== 'figur' || !puppe?.m) return; still(); const m = mundFuer(ch); puppe.sagMund(m); clearTimeout(zu); zu = setTimeout(() => puppe.sagMund('zu'), 420); $('#laut').textContent = ch.toUpperCase(); document.querySelectorAll('[data-laut]').forEach(b => b.classList.toggle('an', mundFuer(b.dataset.laut) === m)); };
for (const b of document.querySelectorAll('[data-laut]')) b.onclick = () => sag(b.dataset.laut);
for (const n of ['keydown']) addEventListener(n, e => { if (e.key.length === 1 && e.key !== ' ' && !e.metaKey && !e.ctrlKey && !e.altKey) sag(e.key); });

/* One line of the script: who (which face): what is said. Real lines of episode 1 with their real recordings */
const ZEILEN = { broemmel: ['BRÖMMEL', ['streng', 'Halt! Wer ist da?'], ['stutzt', 'Niemand? Und wer hat das gesagt?'], ['froh', 'Süß. Aber nicht füttern, sonst bleibt sie.'], ['traurig', 'Meine nicht. Meine ist von meiner Mutter.']],
  schacht: ['SCHACHT', ['streng', 'Nein! Nein! Auf keinen Fall!'], ['stutzt', 'Krank? Was hat sie denn?'], ['froh', 'Zwei Mitarbeiter zum Preis von einem!'], ['traurig', 'Zweitausend Jahre. Und nicht ein einziger Stuhl.']],
  kowalke: ['KOWALKE', ['muede', 'Na. Neu hier?'], ['streng', 'Warum tropft das Rohr?'], ['froh', 'Nie! Weil ich die drei Sätze kann. Satz eins.']],
  statue: ['STATUE', ['muede', 'Entschuldigung. Ich war krank.'], ['prueft', 'Und wer sind Sie?'], ['glaubt', 'Jetzt geht es mir wieder besser. Ich bin die echte Statue.']], guide: ['AUDIOGUIDE', ['', 'Hier sehen Sie einen Menschen, der gerade lügt.']], held: ['HELD'] };
const GESICHT = { muede: 'müde', prueft: 'prüft' }; let stimme = null; const still = () => { stimme?.a.pause(); stimme = null; };
function drehbuch(key) {
  still(); const [wer, ...z] = ZEILEN[key], k = $('#launen'), t = $('#zeile'); k.replaceChildren(); t.textContent = key === 'held' ? 'Der Held hat keine Stimme. Seinen Text tippst du.' : key === 'guide' ? 'Ein Gerät hat nur ein Gesicht.' : 'Such dir ein Gesicht aus:';
  for (const [l, text] of z) { const b = document.createElement('button'); b.type = 'button'; b.textContent = l ? GESICHT[l] ?? l : 'spricht'; k.append(b); b.onclick = () => { still(); puppe.setz({ ...(puppe.launen?.[l] ?? LAUNE[l] ?? LAUNE.neutral) }); for (const x of k.children) x.setAttribute('aria-pressed', x === b);
    t.textContent = `${wer}${l ? ` (${GESICHT[l] ?? l})` : ''}: ${text}`; const a = new Audio(`stimmen/${kennung(wer, text)}.mp3`); stimme = { a, text }; a.onended = () => { if (stimme?.a === a) { stimme = null; puppe.sagMund('zu'); } }; a.play().catch(() => { if (stimme?.a === a) stimme = null; }); }; }
}
function lippen() { if (!stimme || !stimme.a.duration) return; const p = stimme.a.currentTime / stimme.a.duration, c = stimme.text[Math.min(stimme.text.length - 1, p * 1.04 * stimme.text.length | 0)]; puppe.sagMund(/[a-zäöüß]/i.test(c) ? mundFuer(c) : 'zu'); if (/[a-zäöüß]/i.test(c)) $('#laut').textContent = c.toUpperCase(); }

/* ---------- the light: the same lamps, numbers and rules as in the play (buehne.js) ---------- */
const L = ort.licht, an = { spot: 1, warm: 1, kalt: 1, himmel: 1, strahl: 1 }, ist = { ...an }; let verdacht = 0, alarm = 0, lichtT = 0; const ziel = [1.4, 2];
const buehnenlampe = (x, y, z, farbe) => { const g = new T.Group(), k = card(1.7, 1.1, k => { k.cut([[-.62, .22], [.3, .22], [.6, .05], [.6, .95], [.3, .78], [-.62, .78]], '#2b2a33'); k.rect(.56, .08, .09, .84, farbe, { edge: 0 }); }, { cast: false }); k.rotation.y = -Math.PI / 2; k.position.y = -.5; k.material.side = 2; g.add(k); const st = card(.16, 6, c => c.rect(-.05, 0, .1, 6, '#2b2a33'), { cast: false }); st.position.set(x, y - 6, z); st.rotation.y = Math.PI / 2; st.material.side = 2; g.position.set(x, y, z); S.add(g, st); return { g, st }; };
const lampen = { spot: buehnenlampe(-1.6, 3.3, 8.6, '#ffe2a0'), warm: buehnenlampe(L.warm[2], L.warm[3], L.warm[4], L.warm[0]), kalt: buehnenlampe(L.kalt[2], L.kalt[3], L.kalt[4], L.kalt[0]) }; lampen.warm.g.scale.setScalar(.6); lampen.kalt.g.scale.setScalar(.6);
const RING = 48, kegel = (() => { const g = new T.BufferGeometry(), c = [], i = []; g.setAttribute('position', new T.BufferAttribute(new Float32Array((RING + 1) * 6), 3)); for (let k = 0; k <= RING; k++) c.push(.085, .07, .042, .02, .016, .01); for (let k = 0; k < RING; k++) i.push(k * 2, k * 2 + 1, k * 2 + 2, k * 2 + 1, k * 2 + 3, k * 2 + 2); g.setAttribute('color', new T.BufferAttribute(new Float32Array(c), 3)); g.setIndex(i); const m = new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: 2, depthWrite: false, side: 2 })); m.frustumCulled = false; S.add(m); return m; })();
/* Brömmel's torch gives no light at all: the beam is a strip with a painted gradient */
const strahl = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 128; const g = c.getContext('2d'), d = g.createImageData(256, 128); for (let y = 0; y < 128; y++) for (let x = 0; x < 256; x++) { const u = x / 255, w = .07 + u * .93, e = Math.max(0, 1 - Math.abs(y / 127 - .5) * 2 / w); d.data.set([255, 232, 175, 255 * (Math.pow(e, .8) * (1 - u) * .75 + e * .06 * (1 - u))], (y * 256 + x) * 4); } g.putImageData(d, 0, 0); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; const p = new T.PlaneGeometry(1, 1); p.translate(.5, 0, 0); const m = new T.Mesh(p, new T.MeshBasicMaterial({ map: t, transparent: true, opacity: .8, depthWrite: false, blending: 2, side: 2 })); S.add(m); return m; })();
function leuchte(e) { if (ansicht !== 'licht') return; const b = canvas.getBoundingClientRect(), v = new T.Vector3((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2, .5).unproject(C).sub(C.position), t = -C.position.z / v.z; if (t > 0) { ziel[0] = Math.max(-4.6, Math.min(4.6, C.position.x + v.x * t)); ziel[1] = Math.max(.2, Math.min(4.6, C.position.y + v.y * t)); } }
function lichtraum(da) { for (const o of [kegel, strahl, ...Object.values(lampen).flatMap(l => [l.g, l.st])]) o.visible = da; const h = besetzung[1]; if (!da) { h.angst = 0; h.rutschZ = 0; alarm = 0; $('#alarm').setAttribute('aria-pressed', false); himmel.color.set('#8fb6c4'); himmel.groundColor.set('#4a2a3a'); himmel.intensity = 1.5; warm.color.set('#ff9d5c'); warm.intensity = 14; kalt.color.set('#9fc8ee'); kalt.intensity = 16; spot.intensity = 150; spot.angle = .5; spot.position.set(-1.6, 4.3, 9.6); spot.target.position.set(0, 1.8, 0); return; }
  himmel.color.set(L.himmel[0]); himmel.groundColor.set(L.himmel[1]); kalt.color.set(L.kalt[0]); spot.color.set(L.spot[0]); }
function beleuchte(dt) {
  lichtT += dt; const k = 1 - Math.exp(-dt * 6), P = spot.target.position, q = spot.position; for (const n in an) ist[n] += (an[n] - ist[n]) * k; P.x += (ziel[0] - P.x) * k; P.y += (ziel[1] - P.y) * k; q.set(P.x * .25 - 1.6, 3.3, 8.6);
  spot.angle = .42 * (1 - verdacht * .42); spot.intensity = L.spot[1] * ist.spot; himmel.intensity = L.himmel[2] * ist.himmel; kalt.intensity = L.kalt[1] * ist.kalt; warm.color.set(L.warm[0]); warm.intensity = L.warm[1] * ist.warm;
  if (alarm) { const r = Math.pow(Math.max(0, Math.sin(lichtT * 9.5)), 1.5); warm.color.set('#ff2a14'); warm.intensity = L.warm[1] * (RUHIG ? 1 : .25 + 2.2 * r); himmel.intensity *= .55; }
  const seitlich = Math.abs(cam.a) > .5, h = besetzung[1]; h.angst = h.rutschZ = verdacht; for (const l of Object.values(lampen)) l.g.visible = l.st.visible = seitlich; lampen.spot.g.position.copy(q); lampen.spot.st.position.x = q.x; lampen.spot.g.lookAt(P); lampen.warm.g.lookAt(0, 1.8, 0); lampen.kalt.g.lookAt(0, 1.8, 0);
  kegel.visible = seitlich && ist.spot > .03; if (kegel.visible) { const a = kegel.geometry.attributes.position, r = new T.Vector3().subVectors(P, q), len = r.length(), x = new T.Vector3(0, 1, 0).cross(r).normalize(), y = new T.Vector3().crossVectors(r, x).normalize(), R1 = Math.tan(spot.angle) * len; for (let i = 0; i <= RING; i++) { const w = i / RING * 6.2832, c = Math.cos(w), s = Math.sin(w); for (const [o, z, rad] of [[0, q, .2], [1, P, R1]]) a.setXYZ(i * 2 + o, z.x + (x.x * c + y.x * s) * rad, z.y + (x.y * c + y.y * s) * rad, z.z + (x.z * c + y.z * s) * rad); } a.needsUpdate = true; kegel.material.opacity = ist.spot; }
  const b = besetzung[0], v = b.lampe.localToWorld(new T.Vector3(.45, .34, .1)), dx = P.x - v.x, dy = P.y - v.y; strahl.visible = ist.strahl > .03; strahl.position.set(v.x, v.y, 1.25); strahl.rotation.z = Math.atan2(dy, dx); strahl.scale.set(Math.hypot(dx, dy) + 2.4, 2.4 + .42 * 4 * (1 - verdacht * .5), 1); strahl.material.opacity = .8 * ist.strahl;
}
for (const [k, name, text] of LAMPEN) { const b = document.createElement('button'); b.type = 'button'; b.textContent = name; b.setAttribute('aria-pressed', true); b.onclick = () => { an[k] = an[k] ? 0 : 1; b.setAttribute('aria-pressed', !!an[k]); $('#lichttext').textContent = text; }; $('#lampen').append(b); }
$('#verdacht').oninput = e => { verdacht = +e.target.value; $('#lichttext').textContent = 'Wer beim Tippen stockt, macht sich verdächtig: Der Lichtkegel wird enger, die Kamera rückt näher, und der Held schwitzt.'; };
$('#alarm').onclick = () => { alarm = alarm ? 0 : 1; lichtT = 0; $('#alarm').setAttribute('aria-pressed', !!alarm); $('#lichttext').textContent = 'Für den Alarm gibt es keine eigene Lampe. Die warme Lampe wird rot und blinkt, etwa anderthalbmal in der Sekunde.'; };

/* ---------- the waste-paper basket ---------- */
let ton = null; const el = (t, c, x) => Object.assign(document.createElement(t), { className: c ?? '', textContent: x ?? '' });
const knoepfe = liste => { const r = el('div', 'toene'); for (const [n, src] of liste) { const b = el('button', '', n); b.type = 'button'; r.append(b);
  b.onclick = () => { const an = ton?.b === b && !ton.a.paused; ton?.a.pause(); ton?.b.classList.remove('an'); if (an) return; ton = { a: new Audio(src), b }; b.classList.add('an'); ton.a.onended = () => b.classList.remove('an'); ton.a.play().catch(() => b.classList.remove('an')); }; } return r; };
for (const f of FUNDE) { const z = el('article'); if (f.bild) { const i = new Image(); i.src = f.bild; i.alt = f.alt ?? ''; i.loading = 'lazy'; z.append(i); }
  z.prepend(el('b', 'stempel', f.stempel)); z.append(el('h3', '', f.titel), el('p', '', f.text)); if (f.code) z.append(el('code', '', f.code)); if (f.toene) z.append(knoepfe(f.toene)); if (f.statt) { const p = el('p', 'statt'); p.append(el('b', '', 'Im Stück: '), f.statt); z.append(p); } $('#korb .blaetter').append(z); }

/* ---------- the workshop ---------- */
MODELLE.forEach(([n, was, tut], i) => { const z = el('li'); z.append(el('h3', '', n), el('b', '', was), el('p', '', tut)); $('#modelle').append(z); });
/* A picture of sound: both recordings of one word, with a line that runs along while they play */
{ let lauf = null; const alle = []; for (const t of TONBILD.aufnahmen) { const f = el('figure'), feld = el('div', 'spek'), i = new Image(), nadel = el('i', 'nadel'), b = el('button', '', t.knopf); i.src = t.bild; i.alt = t.alt; i.width = 1300; i.height = 340; feld.append(i, nadel); const pos = (e, a, z) => { e.style.left = a / TONBILD.dauer * 100 + '%'; e.style.width = (z - a) / TONBILD.dauer * 100 + '%'; return e; };
  for (const [a, z, x, c] of t.marken) feld.append(pos(el('span', 'marke ' + c, ''), a, z)); const s = el('div', 'laute2'); for (const [a, z, x] of t.laute) s.append(pos(el('span', '', x), a, z)); b.type = 'button'; const kopf = el('figcaption'); kopf.append(b, el('span', '', t.text)); f.append(kopf, feld, s); $('#tonbild').append(f); alle.push(nadel);
  b.onclick = () => { const war = ton?.b === b && !ton.a.paused; ton?.a.pause(); ton?.b.classList.remove('an'); if (war) return; const a = new Audio(t.ton); a.playbackRate = $('#langsam').checked ? .5 : 1; ton = { a, b }; b.classList.add('an'); a.onpause = a.onended = () => { b.classList.remove('an'); nadel.style.opacity = 0; }; a.play().catch(() => b.classList.remove('an')); const geht = () => { if (a.paused) return; const p = a.currentTime / TONBILD.dauer; nadel.style.opacity = p < 1 ? 1 : 0; nadel.style.left = p * 100 + '%'; if (a.currentTime > TONBILD.ende) a.pause(); requestAnimationFrame(geht); }; requestAnimationFrame(geht); }; } }
baum($('#baum'), RUHIG); statistik(); losung();
for (const [titel, text, o = {}] of WEG) { const li = el('li'); li.append(el('h3', '', titel), el('p', '', text)); if (o.code) li.append(el('code', '', o.code)); if (o.toene) li.append(knoepfe(o.toene)); if (o.raum) { const b = el('button', '', o.raum[1]); b.type = 'button'; b.onclick = () => gehZu(o.raum[0]); li.append(b); } $('#weg').append(li); }
for (const [soll, ist, src] of VERHOERT) { const z = el('article'), r = knoepfe([['Anhören', src]]), b = el('button', 'loes', 'Was schrieb Whisper?'), p = el('p', 'ist'); b.type = 'button'; p.setAttribute('aria-live', 'polite'); b.onclick = () => { p.textContent = `Whisper: „${ist}“`; b.remove(); }; r.append(b); z.append(el('p', '', `Drehbuch: „${soll}“`), r, p); $('#verhoert').append(z); }
for (const [wer, code, src, mehr] of BESTELLT) { const z = el('article'); z.append(el('h3', '', wer), el('code', '', code), knoepfe([['Geliefert wurde das', src]])); if (mehr) z.append(el('p', '', mehr)); $('#bestellt').append(z); }
for (const [t, x, raum] of TECHNIK) { const z = el('article'); z.append(el('h3', '', t), el('p', '', x)); if (raum) { const b = el('button', 'hin', raum[1]); b.type = 'button'; b.onclick = () => gehZu(raum[0], raum[2]); z.append(b); } $('#technik').append(z); }

function groesse() { ruhe = 6; C.aspect = innerWidth / innerHeight; C.updateProjectionMatrix(); H.groesse(innerWidth, innerHeight); } addEventListener('resize', groesse); groesse();
let last = performance.now(), acc = 0, n = 0;
function bild(now) {
  requestAnimationFrame(bild); const dt = Math.min(.1, (now - last) / 1000); last = now; if (document.hidden) return; const steht = LESEN.includes(ansicht) || (ansicht === 'halle' && RUHIG); if (steht && !flug && ruhe-- < 0) return; const e = 1 - Math.exp(-dt * 5);
  for (const k in cam) cam[k] += (will[k] - cam[k]) * e; tiefe += (tiefeZiel - tiefe) * e; offen += (offenZiel - offen) * e;
  if (ansicht === 'figur') versetz(false); acc += dt; if (acc > 1 / 12) { acc %= 1 / 12; n++; if (ansicht !== 'figur') { ort.tick?.(n); besetzung.forEach(f => f.tick(n)); if (!papier) glatt.f.forEach(f => f.tick(n)); } else { lippen(); puppe.tick(n); } }
  if (ansicht === 'figur') { muender.forEach(m => { m.visible = offen > .3 || m === puppe.m[puppe.mund]; }); versetz(true); }
  for (const s of schichten) if (!s.flach) s.o.position.z = s.z * (1 + tiefe * 1.6) - (s.z < -2.8 ? tiefe * 1.5 : 0);
  let q = pose(ansicht), fokus; if (flug) { flug.t = Math.min(1, flug.t + dt / flug.dauer * (flug.eilig ? 3 : 1)); const t = flug.t, u = t * t * t * (t * (t * 6 - 15) + 10), w = Math.min(1, u * 1.25); q = { p: kurve(flug.P, u), z: kurve([flug.A.z, flug.A.z.clone().lerp(flug.B.z, .55).setY(3), flug.B.z], w), b: (flug.A.b + (q.b - flug.A.b) * u) * (1 - .7 * Math.sin(u * Math.PI)), s: flug.A.s + (q.s - flug.A.s) * u, f: flug.A.f + (q.f - flug.A.f) * u }; if (t >= 1) { const f = flug; flug = null; ruhe = 6; f.fertig(); } }
  if (Math.abs(C.fov - q.f) > .01) { C.fov = q.f; C.updateProjectionMatrix(); } C.position.copy(q.p); C.lookAt(q.z); fokus = q.p.distanceTo(flug && flug.t > .22 ? flug.B.z : q.z);
  /* one spotlight for the whole hall: it goes out at one place and on at the next, half way */
  const wo = ansicht === 'halle' ? 'buehne' : ansicht, B = !ECKE[wo], blendet = flug && ECKE[flug.von] + ECKE[flug.nach] !== 0 ? Math.min(1, Math.abs(flug.t - .5) * 4) : 1; if (!flug || flug.t > .5) gestell = wo;
  if (gestell === 'licht' && B) beleuchte(dt); else if (!ECKE[gestell]) { spot.angle = .5; spot.position.set(-1.6, 4.3, 9.6); spot.target.position.set(0, 1.8, 0); spot.intensity = (150 + cam.x * 36) * blendet; } else { const [x, y, z] = ORT[gestell], s = x > 0 ? 1 : -1; spot.angle = .42; spot.position.set(x - s * 3.4, 12.6, z + 11); spot.target.position.set(x, y + 2, z); spot.intensity = 300 * blendet; }
  saallicht.intensity = C.position.z < 0 && ansicht === 'buehne' ? 40 : 6; wand.visible = !B || C.position.z > wandZ - tiefe * 8; if (glatt) glatt.ort.g.children[0].visible = wand.visible;
  const amTisch = gestell === 'figur'; werk.position.set(amTisch ? ORT.figur[0] : 0, 5.5, amTisch ? ORT.figur[2] + 5 : -7); werk.intensity = ansicht === 'licht' || cam.x < -.1 ? 0 : amTisch ? 30 : C.position.z < 0 ? 34 : 8;
  H.dimm((1 - dunkel) * flackern(jetzt()), flug || ansicht === 'halle' ? 1 : .4); dunkel += ((ansicht === 'licht' ? .62 : 0) - dunkel) * e; if (!flug) for (const z of H.zeichen) if (ansicht === 'halle') { C.updateMatrixWorld(); const [l, o, r, u] = H.rahmen(C, z); Object.assign(z.b.style, { left: l + 'px', top: o + 'px', width: r - l + 'px', height: u - o + 'px' }); }
  H.male(C, fokus, q.b, q.s, dt);
}
let dunkel = 0; const K = klang($('#halle-ton'), C), jetzt = () => performance.now() / 1000;
/* The old light of the hall flickers now and then, and a moment after something heavy has fallen. Two or three soft dips, slower than three a second, never dark; not at all for whoever wants less motion */
const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches; let naechstes = jetzt() + 14, dips = [];
const wackelkontakt = (verzug = 0) => { const n = jetzt() + verzug; dips = Array.from({ length: 2 + Math.round(Math.random()) }, (_, i) => [n + i * (.42 + Math.random() * .25), .16 + Math.random() * .2, .07 + Math.random() * .09]); naechstes = n + 22 + Math.random() * 38; };
function flackern(t) { if (ruhig) return 1; if (t > naechstes) wackelkontakt(); let k = 1; for (const [a, tief, lang] of dips) if (t > a) k = Math.min(k, 1 - tief * (t < a + lang ? Math.min(1, (t - a) / .03) : Math.exp(-(t - a - lang) / .09))); return k; }
K.beiKrach(n => wackelkontakt(n === 'wumms-2' ? 1 : .15));
const HIN = ['halle', 'buehne', 'licht', 'figur', ...LESEN]; nimm('broemmel'); zeige(HIN.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'halle'); requestAnimationFrame(bild); document.body.classList.add('da'); window.kulissen = { H, K, wackelkontakt, flackern, gehZu, cam, will, geh, info: () => H.zahl, sofort: (was, sicht) => { flug = null; zeige(was, sicht); }, moment: (a, b, t) => { zeige(a); const A = pose(a); zeige(b); const B = pose(b, will); flug = { P: weg(A, B, a, b), A, B, t, dauer: 1e9, von: a, nach: b, fertig() {} }; document.body.classList.add('fliegt'); } };
