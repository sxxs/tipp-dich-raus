// Renders every picture from the running game: node ausreden/werkzeug/bilder.mjs [folge-3 verhoer vorschau icons ...]
// Output: ../bilder/ (stills, link preview, icons). Needs Playwright with Chromium, starts its own server. About a minute.
// blick-*: how the play looks with speech bubbles and typed lines, for erwachsene.html and the phone poster. kost-*: the taster on the phone poster.
// film-*.webp are not rendered here, they are single frames of the two films (trailer/LIESMICH.md).
// The link preview is numbered: raise VORSCHAU when it changes (and the address in the head of index.html and erwachsene.html), messengers keep the old one.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { createRequire } from 'node:module';
import { ZEILEN, SPRUCH } from '../js/titel.js';
const VORSCHAU = 1, BREIT = 800, HOCH = 500;
const WURZEL = fileURLToPath(new URL('..', import.meta.url)), ZIEL = path.join(WURZEL, 'bilder'); fs.mkdirSync(ZIEL, { recursive: true });
let chromium; try { ({ chromium } = await import('playwright')); } catch { ({ chromium } = createRequire('/opt/node22/lib/node_modules/')('playwright')); }

/* folge, szene, ab: line from which the game is played on, sek: for how long, kamera: position and look-at in place of the shot, stell: last touches to the figures (runs in the page) */
const BILDER = {
  'folge-1': { folge: 1, szene: 'nase', ab: /Und was haben Sie da/, sek: 3, kamera: [-.15, 2.5, 10.3, -.15, 2.4, 0], stell: ({ fig }) => { fig['BRÖMMEL'].setz({ armR: 1.3, foreR: .1, lookX: 1 }); } },
  'folge-2': { folge: 2, szene: 'fuehrung', ab: /Einer fehlt/, sek: 3, kamera: [.75, 2.1, 7.6, .75, 1.95, 0], stell: ({ fig }) => { fig.HELD.setz({ lookX: -1, lookY: -.5 }); fig.IDA.setz({ lookX: 1 }); } },
  'folge-3': { folge: 3, szene: 'zwoelf', ab: /Und Nummer zwölf/, sek: 1, kamera: [.35, 2.4, 9.7, .35, 2.1, -.3], stell: ({ fig }) => { for (const k of ['SCHACHT', 'MAMA']) fig[k].setz({ lookX: 1, lookY: -.6 }); fig.HELD.setz({ lookX: 1, lookY: .4, sweat: 1 }); } },
  'folge-4': { folge: 4, szene: 'empfang', ab: /./, sek: 3, kamera: [-.15, 2.7, 12.6, -.15, 2.15, 0] },
  'folge-5': { folge: 5, szene: 'doch', ab: /Und wer hat mich nass/, sek: 3, kamera: [-.3, 2.6, 10.8, -.3, 2.4, 0] },
  'folge-6': { folge: 6, szene: 'dran', ab: /Der ist noch gar nicht dran/, sek: 3, kamera: [-.7, 2.9, 12, -.7, 2.75, -.6] },
  'folge-7': { folge: 7, szene: 'fuss', ab: /Vogelfuß. Vogelfuß/, sek: 1, kamera: [-.1, 2.85, 12.8, -.1, 2.6, 0] },
  'folge-9': { folge: 9, szene: 'zimmer', ab: /Halt! Bitte nicht berühren/, sek: 1.2 },
  'folge-10': { folge: 10, szene: 'besetzt', ab: /Seit|Ich liege! Zum ersten/, sek: 1.2, kamera: [3.1, 2.6, 9.4, 3.1, 2.35, -.8] },
  'folge-8': { folge: 8, szene: 'kissen', ab: /Über mir steht niemand/, sek: 3, kamera: [-1.2, 4, 12, -1.2, 4.15, 0] },
  'folge-12': { folge: 12, szene: 'kino', ab: /Und\? Geht sie gut aus/, sek: 1.2 },
  'folge-11': { folge: 11, szene: 'gerecht', ab: /Hier ist immer noch Rot/, sek: 1.2 },
  'folge-13': { folge: 13, szene: 'kommen', ab: /Ihnen fällt doch bestimmt/, sek: 1.2 },
  'folge-15': { folge: 15, szene: 'schleifen', ab: /^@schuss guss15/, sek: 1.35 /* in the middle of the jump */ },
  'folge-16': { folge: 16, szene: 'tanz', ab: /^@leute tanzen/, sek: 1.6 },
  'folge-17': { folge: 17, szene: 'gasthof', ab: /^@rast haube/, sek: 1.45, stell: async ({ B }) => { B.st.ort().hof17.zeit('klar'); (await import(new URL('js/hof17.js', document.baseURI).href)).licht17('haube17'); } } /* the cover is up, and it still steams. A little later in the morning than in the play: small, the picture needs the light */,
  'folge-18': { folge: 18, szene: 'ortsschild', ab: /^In der Mitte ist/, sek: 1.4 } /* the gap in the photo */,
  'folge-14': { folge: 14, szene: 'schirme', ab: /Halt\. Zu hoch/, sek: 1.2 },
  'kost-1': { folge: 1, szene: 'prolog', ab: /Halt! Wer ist da/, sek: 2.2, kamera: [-.3, 2.7, 9.6, -.3, 2.55, 0] },
  verhoer: { sek: 5, kamera: [.15, 2.6, 11.2, .15, 2.4, 0] }
};
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.txt': 'text/plain; charset=utf-8', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.png': 'image/png' };
const server = http.createServer((q, a) => {
  const p = decodeURIComponent(new URL(q.url, 'http://x').pathname), datei = path.join(WURZEL, p === '/' ? 'index.html' : p); if (!datei.startsWith(WURZEL) || !fs.existsSync(datei) || fs.statSync(datei).isDirectory()) { a.writeHead(404); return a.end(); }
  let d = fs.readFileSync(datei); if (p === '/js/buehne.js') d += '\nglobalThis.__schritt = () => ({ R, C, S, spot });'; // the game itself keeps its camera private
  a.writeHead(200, { 'content-type': TYP[path.extname(datei)] ?? 'application/octet-stream' }); a.end(d);
}).listen(0, '127.0.0.1'); await new Promise(r => server.on('listening', r)); const URL0 = `http://127.0.0.1:${server.address().port}/`;
const nur = process.argv.slice(2), will = n => !nur.length || nur.includes(n);
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio'] });
const schreib = (name, url) => { const d = Buffer.from(url.split(',')[1], 'base64'); fs.writeFileSync(path.join(ZIEL, name), d); console.log(name, Math.round(d.length / 1024) + ' kB'); };

/* one page with the game standing at the given place. The player is called "?", so that no name is on any sign */
async function stelle({ folge, szene, ab, sek, kamera, stell, fein = 1 }) {
  const g = await b.newPage({ viewport: { width: 800, height: 500 }, deviceScaleFactor: fein }); g.on('pageerror', e => console.error('page:', e.message));
  const zeile = folge ? await (async () => { const { lies } = await import('../js/skript.js'), s = lies(fs.readFileSync(path.join(WURZEL, `folgen/folge-${folge}.txt`), 'utf8')).find(x => x.id === szene), i = s.zeilen.findIndex(z => ab.test(z.text ?? (z.b ? `@${[z.b, ...z.a ?? []].join(' ')}` : ''))); if (i < 0) throw Error(`${szene}: ${ab} not found`); return i; })() : 0;
  const p = { iv: Array(60).fill(230), fertig: 3, fertig2: 1, fertig3: 1, fertig4: 1, fertig5: 1, best: 9, gesehen: ['nase'], tage: {}, lauf: folge ? { [folge]: { szene, zeile, merk: ['depot', 'mechaniker', 'diktat', 'specht', 'rundgang', 'genau', 'schirme'], quer: false } } : {}, zuletzt: folge ?? null };
  await g.addInitScript(x => { localStorage.setItem('ausreden:v1', x); localStorage.setItem('ausreden:stumm', '1'); }, JSON.stringify({ schema: 2, wer: '?', profile: { '?': p } }));
  await g.goto(URL0 + '?low&vorschau'); await g.locator('.streifen.menue', { hasText: folge ? 'Weiter' : 'Verhör' }).first().click({ timeout: 40000 });
  await g.waitForFunction(() => document.querySelector('#vorhang').classList.contains('auf'), null, { timeout: 40000 }); await g.waitForTimeout(sek * 1000);
  if (stell) await g.evaluate(`(${stell})({ B: spiel.B, fig: spiel.B.fig })`); await g.waitForTimeout(700);
  return { g, kamera };
}
/* renders the scene once in full quality, whatever the running game can afford */
const foto = (g, w, h, kamera) => g.evaluate(([w, h, kamera]) => {
  const { R, C, S, spot } = __schritt(), gross = document.createElement('canvas'); R.shadowMap.enabled = true; spot.castShadow = true; spot.shadow.mapSize.set(2048, 2048); spot.shadow.map?.dispose(); spot.shadow.map = null;
  S.traverse(o => { if (o.material) o.material.needsUpdate = true; }); R.setPixelRatio(2); R.setSize(w, h, false); C.aspect = w / h; C.updateProjectionMatrix();
  if (kamera) { C.position.set(...kamera.slice(0, 3)); C.lookAt(...kamera.slice(3)); } else { const z = spiel.B.zielwerte(), weit = Math.max(1, 1.62 / C.aspect); C.position.set(z[0], z[1], z[5] + (z[2] - z[5]) * weit); C.lookAt(z[3], z[4] - .28, z[5]); }
  C.updateMatrixWorld(); R.render(S, C); gross.width = w; gross.height = h; const c = gross.getContext('2d'); c.imageSmoothingQuality = 'high'; c.drawImage(R.domElement, 0, 0, w, h);
  const v = c.createRadialGradient(w / 2, h * .48, h * .45, w / 2, h * .48, w * .66); v.addColorStop(0, 'rgba(6,4,14,0)'); v.addColorStop(1, 'rgba(6,4,14,.5)'); c.fillStyle = v; c.fillRect(0, 0, w, h);
  return gross.toDataURL('image/png');
}, [w, h, kamera ?? null]);
/* everything is WebP except the link preview: not every messenger shows WebP there */
const pack = async (g, png, q, typ = 'image/webp') => g.evaluate(async ([u, q, typ]) => { const i = new Image; i.src = u; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; c.getContext('2d').drawImage(i, 0, 0); return c.toDataURL(typ, q); }, [png, q, typ]);

for (const [name, o] of Object.entries(BILDER)) if (will(name)) { const { g, kamera } = await stelle(o); schreib(name + '.webp', await pack(g, await foto(g, BREIT, HOCH, kamera), .77)); await g.close(); }

/* the whole picture as a player sees it. test: button of the test menu, folge: place in the play. bis: runs in the page after every key, true when the moment has come */
const BLICKE = {
  'blick-mantel': { folge: 1, szene: 'garderobe', ab: /Mäntel reden nicht/, wahl: 1, bis: s => s.text === 'Niemandem. Ich bin ein freier Mantel.' && s.erwartet === 'f' },
  'blick-dino': { folge: 5, szene: 'doch', ab: /Das hätte man mir auch mal sagen/, bis: s => s.erwartet === 'K' && /^Das ist nicht so wichtig/.test(s.text) },
  'blick-ampel': { folge: 11, szene: 'rot', ab: /Bei uns ist auch Rot/, bis: s => s.text === 'Wir haben Zeit. Ihr dürft gern zuerst.' && s.erwartet === 'g' },
  'blick-verhoer': { test: 'Fall 1', bis: s => Array.isArray(s.erwartet) && s.text.join('').length > 40 },
  'blick-wort': { test: 'Wort vor Gericht', bis: s => s.text === 'Es lernt gerade eine Fremdsprache, wirklich.' && s.erwartet === 'F' }
};
for (const [name, o] of Object.entries(BLICKE)) if (will(name)) {
  let g; if (o.folge) ({ g } = await stelle({ ...o, sek: .5, fein: 1.5 })); else { g = await b.newPage({ viewport: { width: 800, height: 500 }, deviceScaleFactor: 1.5 }); await g.addInitScript(() => { let z = 5; Math.random = () => (z = z * 16807 % 2147483647) / 2147483647; }); await g.goto(URL0 + '?low&test'); await g.locator('.test button', { hasText: o.test }).first().click({ timeout: 60000 }); }
  await g.evaluate(`new Promise((r, x) => { const bis = ${o.bis}, ab = Date.now(), los = () => { const s = spiel.status, e = s.erwartet; if (e && bis(s)) return r(); if (Date.now() - ab > 60000) return x(Error('the moment never came: ' + s.text)); if (e) dispatchEvent(new KeyboardEvent('keydown', { key: Array.isArray(e) ? e[${o.wahl ?? 0}] : e, cancelable: true })); else if (s.weiter && ${!!o.folge}) dispatchEvent(new KeyboardEvent('keydown', { key: ' ', cancelable: true })); setTimeout(los, Array.isArray(e) ? 700 : 130); }; los(); })`);
  await g.waitForTimeout(500); const grund = await foto(g, 1200, 750); await g.evaluate(async u => { const i = new Image, c = document.querySelector('#buehne'); i.src = u; await i.decode(); i.style.cssText = 'position:fixed;inset:0;width:100%;height:100%'; c.replaceWith(i); document.querySelectorAll('#links, #rechts, #tasten').forEach(x => { x.style.display = 'none'; }); }, grund); // the stage in full quality below the live speech bubbles
  schreib(name + '.webp', await pack(g, 'data:image/png;base64,' + (await g.screenshot({ timeout: 60000 })).toString('base64'), .8)); await g.close();
}
if (will('blick-ausstellung')) { // the way out of the exhibition about a made-up player
  const g = await b.newPage({ viewport: { width: 800, height: 500 }, deviceScaleFactor: 1.5 }); await g.goto(URL0 + '?low&vorschau'); await g.waitForFunction(() => window.spiel, null, { timeout: 40000 });
  await g.evaluate(async () => { const { beispiel } = await import('./js/testmenue.js'); localStorage.setItem('ausreden:stumm', '1'); localStorage.setItem('ausreden:v1', JSON.stringify({ schema: 2, wer: 'MILA', profile: { MILA: { iv: Array(60).fill(230), quote: { q: .06, n: 200 }, zeichen: 900, menueKlar: true, fertig: 3, best: 9, gesehen: ['nase'], lauf: {}, ...beispiel() } } })); }); await g.reload();
  await g.locator('.streifen.menue', { hasText: 'Ausstellung' }).first().click({ timeout: 40000 }); await g.waitForTimeout(1500); await g.keyboard.type('Woche', { delay: 80 }); for (let i = 0; i < 20 && !(await g.evaluate(() => /Eine Frage noch/.test(document.querySelector('#tafel').textContent))); i++) { await g.waitForTimeout(1500); await g.keyboard.press(' '); }
  await g.waitForTimeout(1500); await g.evaluate(() => { document.querySelectorAll('#links, #rechts').forEach(x => { x.style.display = 'none'; }); });
  schreib('blick-ausstellung.webp', await pack(g, 'data:image/png;base64,' + (await g.screenshot({ timeout: 60000 })).toString('base64'), .8)); await g.close();
}

if (will('vorschau')) { // 1200 x 630: the torch scene, the title in hanging letters, the tagline on paper
  const { g } = await stelle(BILDER['folge-1']), grund = await foto(g, 1200, 630, [-.3, 3.7, 13.6, -.3, 4, 0]); await g.setViewportSize({ width: 1200, height: 630 });
  await g.evaluate(([grund, zeilen, spruch]) => {
    const el = (css, ...k) => { const d = document.createElement('div'); d.style.cssText = css; d.append(...k); return d; }, bild = new Image; bild.src = grund; bild.style.cssText = 'position:absolute;inset:0;width:1200px;height:630px';
    const reihe = (z, h) => el('display:flex;justify-content:center;gap:0', ...z.split(' ').flatMap((w, i) => [...i ? [el(`width:${h * .42}px`)] : [], ...[...spiel.R.schriftzug(w).querySelectorAll('canvas')].map((c, j) => { c.style.cssText = `height:${h}px;width:auto;rotate:${[-3, 2, -1.5, 3, -2][j % 5]}deg;margin:0 ${-h * .02}px;translate:0 ${j % 2 ? h * .04 : 0}px;filter:drop-shadow(0 6px 0 rgba(10,5,12,.45)) drop-shadow(0 12px 14px rgba(0,0,0,.5))`; return c; })]));
    const papier = el('background:#fff4dc;clip-path:polygon(.4% 5%,22% 0,61% 4%,99.6% 1%,99% 94%,70% 100%,33% 95%,0 99%);padding:12px 34px 15px;font:700 41px/1.2 Atkinson;color:#17161c;white-space:nowrap', spruch);
    document.body.append(el('position:fixed;inset:0;z-index:99999;overflow:hidden;background:#071317', bild,
      el('position:absolute;inset:0;background:linear-gradient(rgba(7,19,23,.72),rgba(7,19,23,.35) 38%,transparent 55%)'), el('position:absolute;left:0;right:0;top:14px', ...zeilen.map(z => reihe(z, 134))),
      el('position:absolute;left:0;right:0;bottom:22px;display:flex;justify-content:center;rotate:-.6deg;filter:drop-shadow(0 6px 0 rgba(10,5,12,.4)) drop-shadow(0 10px 14px rgba(0,0,0,.5))', papier)));
  }, [grund, ZEILEN, SPRUCH]); await g.waitForTimeout(400);
  const png = 'data:image/png;base64,' + (await g.screenshot({ timeout: 60000 })).toString('base64'); schreib(`vorschau-${VORSCHAU}.jpg`, await pack(g, png, .86, 'image/jpeg')); await g.close();
}
if (will('icons')) { // the nose from episode 1 on yellow paper. voll: paper up to the edge, for systems that cut out their own shape
  const form = 'M25.5 13q6.5-2.6 13 0c1.5 9 4 14.5 8.5 19.5 7.5 8.5 2.5 17.5-5.5 16.5q-3.2-.3-5-2.3-4.5 2.6-9 0-1.8 2-5 2.3c-8 1-13-8-5.5-16.5 4.5-5 7-10.5 8.5-19.5z', loch = x => `<ellipse cx="${x}" cy="42.6" rx="3.3" ry="2.4" fill="#17161c"/>`;
  const nase = `<clipPath id="n"><path d="${form}"/></clipPath><path d="${form}" fill="#eeeee4"/><path d="M35 8c1 13 4 20 7.5 25.5q3.5 8 -1 19.5h14V8z" fill="#c3c6ba" clip-path="url(#n)"/><path d="${form}" fill="none" stroke="#17161c" stroke-width="2.8" stroke-linejoin="round"/>${loch(25)}${loch(39)}`;
  const svg = (voll, k = 1) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${voll ? '<path d="M0 0h64v64H0z" fill="#ffd23f"/>' : '<path d="M2.5 6l59-4-1 56-57 4z" fill="#ffd23f"/>'}<g transform="translate(32 32) rotate(-4) scale(${k}) translate(-32 -31.5)">${nase}</g></svg>`;
  fs.writeFileSync(path.join(ZIEL, 'icon.svg'), svg(false, 1.05)); console.log('icon.svg');
  const g = await b.newPage(); for (const [name, n, voll, k] of [['icon-32', 32, false, 1.12], ['icon-180', 180, true, 1.08], ['icon-192', 192, false, 1.05], ['icon-512', 512, false, 1.05], ['icon-512-maskierbar', 512, true, .86]]) {
    await g.setViewportSize({ width: n, height: n }); await g.setContent(`<style>*{margin:0}svg{display:block;width:${n}px;height:${n}px}</style>` + svg(voll, k)); fs.writeFileSync(path.join(ZIEL, name + '.png'), await g.screenshot({ omitBackground: true })); console.log(name + '.png');
  } await g.close();
}
await b.close(); server.close();
