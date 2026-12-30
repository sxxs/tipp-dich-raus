// Behind the scenes (draft): the same paper as in the play, but one may walk around it and take the characters apart.
import * as T from 'three';
import './buehne.js'; // first, as in the play: the modules of the later episodes know each other
import { ORTE } from './orte.js';
import { held, broemmel, schacht, kowalke, statue, guide, mundFuer, LAUNE } from './figuren.js';
import { card, F } from './papier.js';
import { kennung } from './skript.js';
import { FUNDE } from './kulissenfunde.js';
import { WEG, VERHOERT, BESTELLT, TECHNIK } from './kulissenwerk.js';

const VORN = 0, HINTEN = 1; // three's own names are not in the small build of the play
const $ = s => document.querySelector(s), RUHIG = matchMedia('(prefers-reduced-motion: reduce)').matches;
await Promise.all([document.fonts.load('20px Bowlby'), document.fonts.load('700 20px Atkinson')]);
const canvas = $('#welt'), R = new T.WebGLRenderer({ canvas, antialias: true }); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.localClippingEnabled = true;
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
const besetzung = [broemmel(S), held(S)]; besetzung[0].setz({ armR: .9, foreR: .5 });
besetzung.forEach((f, i) => { const z = bleistift(['BRÖMMEL', 'HELD'][i]); z.position.set(0, i ? 1.05 : 1.6, i ? -.115 : -.02); f.body.add(z); });
rueckseiten(ort.g); besetzung.forEach(f => rueckseiten(f.g));
const schichten = [...ort.g.children, ...besetzung.map(f => f.g)].map(o => ({ o, z: o.position.z, flach: Math.abs(o.rotation.x) > 1 }));

/* The house: rows of empty seats, seen only by somebody who stands behind the stage. One seat is taken */
const saal = new T.Group(); S.add(saal);
const sitz = i => card(1.5, 1.8, k => { k.kurve([[-.6, .1], [.6, .1], [.64, 1.3], [.4, 1.66], [-.4, 1.66], [-.64, 1.3]], i % 2 ? '#a81f27' : '#94202a'); k.rect(-.7, .1, .16, .8, '#5a2a1a'); k.rect(.54, .1, .16, .8, '#5a2a1a'); k.dot(0, 1.2, .07, F.gold); }, { cast: false });
for (let r = 0; r < 4; r++) for (let i = 0; i < 11; i++) { const m = sitz(i + r); m.position.set((i - 5) * 1.75 + (r % 2) * .8, r * .55 - .2, 11.5 + r * 2.1); m.rotation.y = Math.PI; saal.add(m); }
const ente = card(1.9, 1.7, k => { k.kurve([[-.7, .7], [-.5, .2], [.3, .12], [.68, .5], [.5, .8], [.1, .7]], F.gelb); k.ell(-.38, 1.05, .36, .36, F.gelb); k.kurve([[-.68, 1.06], [-1, .98], [-.98, .86], [-.66, .92]], '#e8792b', { edge: .02 }); k.dot(-.46, 1.14, .05, F.tusche); }, { cast: false }); ente.position.set(4.35, 1.15, 13.4); ente.rotation.y = Math.PI; saal.add(ente);
const boden = card(44, 40, k => { for (let i = 0; i < 44; i++) k.flat(i - 22, 0, .97, 40, ['#2a1a16', '#2f1e18', '#261713'][i * 7 % 3]); }, { px: 24, solid: true, cast: false }); boden.rotation.x = -Math.PI / 2; boden.position.set(0, -.03, 22); S.add(boden);
const saallicht = new T.PointLight('#ffb070', 40, 24, 1.1); saallicht.position.set(0, 6, 9); S.add(saallicht);

/* ---------- one character on the workbench ---------- */
const tisch = new T.Group(); S.add(tisch); let puppe = null, teile = [], muender = [], offen = 0, offenZiel = 0;
function nimm(key) {
  if (puppe) { tisch.remove(puppe.g); puppe.g.traverse(m => { if (m.isMesh) { m.geometry.dispose(); m.material.map?.dispose(); m.material.dispose(); } }); }
  puppe = NAMEN[key][1](tisch); puppe.setz({ x: 0, armR: .25, armL: -.25 }); puppe.sofort({ x: 0 }); puppe.g.position.z = 0; puppe.tick(1);
  const M = puppe.m ? Object.values(puppe.m) : []; muender = M; teile = []; puppe.g.updateWorldMatrix(true, true);
  const sichtbar = o => { for (let p = o; p && p !== tisch; p = p.parent) if (!p.visible && !M.includes(p) && !puppe.eyes.some(e => e.lid === p)) return false; return true; };
  puppe.g.traverse(m => { if (m.isMesh && sichtbar(m)) { const p = new T.Vector3(); m.getWorldPosition(p); m.geometry.computeBoundingBox(); p.y += m.geometry.boundingBox.max.y / 2; teile.push({ m, p, weg: new T.Vector3() }); } });
  teile.sort((a, b) => a.p.z - b.p.z || a.m.id - b.m.id); const n = teile.length;
  teile.forEach((t, i) => { const s = puppe.g.scale.x, k = M.indexOf(t.m); t.ziel = k < 0 ? new T.Vector3(t.p.x * .55, (t.p.y - 2.4) * .28, (i - n / 2) * 4.6 / n) : new T.Vector3((k - (M.length - 1) / 2) * .95, -.75, 3.1); t.ziel.divideScalar(s); });
  rueckseiten(puppe.g); drehbuch(key); $('#zahl').textContent = `${n} Stücke Papier` + (M.length ? `, davon ${M.length} Münder` : ''); document.querySelectorAll('[data-figur]').forEach(b => b.setAttribute('aria-pressed', b.dataset.figur === key));
}
const versetz = v => { for (const t of teile) { if (v) t.weg.copy(t.ziel).multiplyScalar(offen); t.m.position[v ? 'add' : 'sub'](t.weg); if (!v) t.weg.set(0, 0, 0); } };

/* ---------- walking around ---------- */
const LESEN = ['papierkorb', 'werkstatt']; let ansicht = 'buehne', tiefe = 0, tiefeZiel = 0; const cam = { a: 0, h: .06, d: 14, y: 2.5 }, will = { ...cam };
const SICHT = { buehne: { a: 0, h: .04, d: 15, y: 2.6 }, seite: { a: 1.38, h: .1, d: 17, y: 2.4 }, weit: { a: 1.02, h: .16, d: 19, y: 2.2 }, hinten: { a: 2.72, h: .1, d: 15, y: 2.4 }, figur: { a: .1, h: .03, d: 13, y: 2.1 }, zerlegt: { a: .72, h: .12, d: 14.5, y: 2.3 } };
const geh = (s, sofort) => { Object.assign(will, SICHT[s]); if (sofort || RUHIG) Object.assign(cam, will); };
const finger = new Map(); let spreiz = 0;
canvas.addEventListener('pointerdown', e => { canvas.setPointerCapture(e.pointerId); finger.set(e.pointerId, [e.clientX, e.clientY]); $('#wink').classList.add('weg'); });
for (const n of ['pointerup', 'pointercancel']) canvas.addEventListener(n, e => { finger.delete(e.pointerId); spreiz = 0; });
canvas.addEventListener('pointermove', e => { const v = finger.get(e.pointerId); if (!v) return; const dx = e.clientX - v[0], dy = e.clientY - v[1]; finger.set(e.pointerId, [e.clientX, e.clientY]);
  if (finger.size === 2) { const [a, b] = [...finger.values()], s = Math.hypot(a[0] - b[0], a[1] - b[1]); if (spreiz) zoom(spreiz / s); spreiz = s; return; } will.a -= dx * .008; will.h = Math.max(-.02, Math.min(1.2, will.h + dy * .006)); });
const zoom = k => { will.d = Math.max(5, Math.min(26, will.d * k)); }; canvas.addEventListener('wheel', e => { e.preventDefault(); zoom(1 + Math.sign(e.deltaY) * .06); }, { passive: false });

function zeige(was) {
  ansicht = was; still(); ton?.a.pause(); ton?.b.classList.remove('an'); document.body.dataset.raum = was; document.body.classList.toggle('liest', LESEN.includes(was)); const B = was === 'buehne'; ort.g.visible = B; saal.visible = B; besetzung.forEach(f => { f.g.visible = B; }); tisch.visible = was === 'figur';
  document.querySelectorAll('[data-raum-knopf]').forEach(b => b.setAttribute('aria-current', b.dataset.raumKnopf === was)); if (was === 'figur') { if (!puppe) nimm('broemmel'); geh(offenZiel ? 'zerlegt' : 'figur', true); } if (B) geh('buehne', true); history.replaceState(null, '', '#' + was);
}
for (const b of document.querySelectorAll('[data-raum-knopf]')) b.onclick = () => zeige(b.dataset.raumKnopf);
for (const b of document.querySelectorAll('[data-sicht]')) b.onclick = () => { will.a = cam.a % 6.2832; cam.a = will.a; geh(b.dataset.sicht); };
$('#tiefe').oninput = e => { tiefeZiel = +e.target.value; if (tiefeZiel > .2 && Math.abs(will.a) < .3) geh('weit'); };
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

/* ---------- the waste-paper basket ---------- */
let ton = null; const el = (t, c, x) => Object.assign(document.createElement(t), { className: c ?? '', textContent: x ?? '' });
const knoepfe = liste => { const r = el('div', 'toene'); for (const [n, src] of liste) { const b = el('button', '', n); b.type = 'button'; r.append(b);
  b.onclick = () => { const an = ton?.b === b && !ton.a.paused; ton?.a.pause(); ton?.b.classList.remove('an'); if (an) return; ton = { a: new Audio(src), b }; b.classList.add('an'); ton.a.onended = () => b.classList.remove('an'); ton.a.play().catch(() => b.classList.remove('an')); }; } return r; };
for (const f of FUNDE) { const z = el('article'); if (f.bild) { const i = new Image(); i.src = f.bild; i.alt = f.alt ?? ''; i.loading = 'lazy'; z.append(i); }
  z.prepend(el('b', 'stempel', f.stempel)); z.append(el('h3', '', f.titel), el('p', '', f.text)); if (f.code) z.append(el('code', '', f.code)); if (f.toene) z.append(knoepfe(f.toene)); if (f.statt) { const p = el('p', 'statt'); p.append(el('b', '', 'Im Stück: '), f.statt); z.append(p); } $('#korb .blaetter').append(z); }

/* ---------- the workshop ---------- */
for (const [titel, text, o = {}] of WEG) { const li = el('li'); li.append(el('h3', '', titel), el('p', '', text)); if (o.code) li.append(el('code', '', o.code)); if (o.toene) li.append(knoepfe(o.toene)); if (o.raum) { const b = el('button', '', o.raum[1]); b.type = 'button'; b.onclick = () => zeige(o.raum[0]); li.append(b); } $('#weg').append(li); }
for (const [soll, ist, src] of VERHOERT) { const z = el('article'), r = knoepfe([['Anhören', src]]), b = el('button', 'loes', 'Was schrieb Whisper?'), p = el('p', 'ist'); b.type = 'button'; p.setAttribute('aria-live', 'polite'); b.onclick = () => { p.textContent = `Whisper: „${ist}“`; b.remove(); }; r.append(b); z.append(el('p', '', `Drehbuch: „${soll}“`), r, p); $('#verhoert').append(z); }
for (const [wer, code, src, mehr] of BESTELLT) { const z = el('article'); z.append(el('h3', '', wer), el('code', '', code), knoepfe([['Geliefert wurde das', src]])); if (mehr) z.append(el('p', '', mehr)); $('#bestellt').append(z); }
for (const [t, x] of TECHNIK) { const z = el('article'); z.append(el('h3', '', t), el('p', '', x)); $('#technik').append(z); }

function groesse() { R.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); R.setSize(innerWidth, innerHeight, false); C.aspect = innerWidth / innerHeight; C.updateProjectionMatrix(); } addEventListener('resize', groesse); groesse();
let last = performance.now(), acc = 0, n = 0;
function bild(now) {
  requestAnimationFrame(bild); const dt = Math.min(.1, (now - last) / 1000); last = now; if (LESEN.includes(ansicht) || document.hidden) return; const e = 1 - Math.exp(-dt * 5);
  for (const k in cam) cam[k] += (will[k] - cam[k]) * e; tiefe += (tiefeZiel - tiefe) * e; offen += (offenZiel - offen) * e;
  if (ansicht === 'figur') versetz(false); acc += dt; if (acc > 1 / 12) { acc %= 1 / 12; n++; if (ansicht === 'buehne') { ort.tick?.(n); besetzung.forEach(f => f.tick(n)); } else { lippen(); puppe.tick(n); } }
  if (ansicht === 'figur') { muender.forEach(m => { m.visible = offen > .3 || m === puppe.m[puppe.mund]; }); versetz(true); }
  for (const s of schichten) if (!s.flach) s.o.position.z = s.z * (1 + tiefe * 1.6) - (s.z < -2.8 ? tiefe * 1.5 : 0);
  const hoch = Math.max(1, (ansicht === 'buehne' ? 1.5 : .95) / C.aspect), d = cam.d * hoch, z0 = ansicht === 'buehne' ? -.6 - tiefe * 1.5 : 0;
  C.position.set(Math.sin(cam.a) * Math.cos(cam.h) * d, Math.max(.3, cam.y + Math.sin(cam.h) * d), z0 + Math.cos(cam.a) * Math.cos(cam.h) * d); C.lookAt(0, cam.y - (C.aspect < .8 ? ansicht === 'figur' ? 1.7 : .9 : ansicht === 'figur' ? .15 : .45), z0);
  saallicht.intensity = C.position.z < 0 && ansicht === 'buehne' ? 40 : 0; saal.visible = C.position.z < 6 && ansicht === 'buehne';
  wand.visible = C.position.z > wandZ - tiefe * 8; werk.intensity = C.position.z < 0 || ansicht === 'figur' ? 34 : 8; werk.position.z = ansicht === 'figur' ? 5 : -7; R.render(S, C);
}
const HIN = ['buehne', 'figur', ...LESEN]; zeige(HIN.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'buehne'); requestAnimationFrame(bild); document.body.classList.add('da'); window.kulissen = { cam, will, geh, info: () => R.info.render };
