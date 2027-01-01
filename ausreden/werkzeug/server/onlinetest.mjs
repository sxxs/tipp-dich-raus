// Is every file of the page on the server, and is it the right one? node ausreden/werkzeug/server/onlinetest.mjs [address]
// stand.txt only says which state was fetched last. A kind of file that the script on the server does not know (WebP, once) would be missing without a word. So the list here comes from git and not from that script.
// Sounds, pictures and fonts: only the head, the length has to be right. Text: the whole file. Reads only, about 2300 short requests.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { execFileSync } from 'node:child_process';
const ADRESSE = (process.argv[2] ?? 'https://tippdichraus.de').replace(/\/$/, ''), WURZEL = fileURLToPath(new URL('../..', import.meta.url)), GANZ = /\.(html|css|js|json|txt|webmanifest|svg)$|LICENSE$/, ZUGLEICH = 12;
const dateien = execFileSync('git', ['ls-files', '-z', '.'], { cwd: WURZEL, encoding: 'utf8', maxBuffer: 1 << 26 }).split('\0').filter(d => d && !d.startsWith('werkzeug/') && !d.endsWith('.md') && !path.basename(d).startsWith('.')), fehlt = [];
async function pruefe(d) {
  const soll = fs.readFileSync(path.join(WURZEL, d)), ganz = GANZ.test(d);
  for (let versuch = 1; ; versuch++) {
    let was; try {
      const a = await fetch(`${ADRESSE}/${d.split('/').map(encodeURIComponent).join('/')}`, { method: ganz ? 'GET' : 'HEAD', redirect: 'manual', cache: 'no-store', signal: AbortSignal.timeout(15000) }), inhalt = Buffer.from(await a.arrayBuffer());
      if (a.status !== 200) was = `Antwort ${a.status}`; else if (ganz ? !inhalt.equals(soll) : +a.headers.get('content-length') !== soll.length) was = ganz ? 'anderer Inhalt' : `${a.headers.get('content-length')} statt ${soll.length} Byte`; else return;
    } catch (e) { was = `keine Antwort (${e.cause?.code ?? e.name})`; }
    if (versuch === 3) return fehlt.push(`${d}: ${was}`); await new Promise(r => setTimeout(r, 1500 * versuch));
  }
}
const reihe = [...dateien], ab = Date.now(); await Promise.all(Array.from({ length: ZUGLEICH }, async () => { for (let d; fehlt.length < 60 && (d = reihe.pop());) await pruefe(d); }));
for (const f of fehlt.sort().slice(0, 40)) console.log((process.env.GITHUB_ACTIONS ? '::error::' : 'FEHLT  ') + f); if (reihe.length) { console.log(`abgebrochen, ${reihe.length} Dateien nicht mehr geprüft`); process.exit(1); } if (fehlt.length > 40) console.log(`und ${fehlt.length - 40} weitere`);
console.log(`${dateien.length - fehlt.length} von ${dateien.length} Dateien sind richtig auf dem Server, ${Math.round((Date.now() - ab) / 1000)} s`); process.exit(fehlt.length || !dateien.length ? 1 : 0);
