// NODE_PATH=$(npm root -g) node ausreden/werkzeug/trailer/bauen.mjs [eltern|kinder] [--neu]
// Films every scene whose script or recorder has changed since the last time (--neu: all of them, needed after a change of the game), then cuts. Result in trailer/aus/
import { createHash } from 'node:crypto'; import { spawn } from 'node:child_process'; import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
const HIER = fileURLToPath(new URL('.', import.meta.url)), szenen = createRequire(import.meta.url)('./szenen.cjs'), FILME = { eltern: ['mantel', 'wach'], kinder: ['niemand', 'nase', 'statue'] }, arg = process.argv.slice(2);
const filme = Object.keys(FILME).filter(f => !arg.some(a => FILME[a]) || arg.includes(f)); mkdirSync(HIER + 'aus/szenen', { recursive: true });
const lauf = (...a) => new Promise((ok, aus) => spawn(a[0], a.slice(1), { cwd: HIER, stdio: 'inherit' }).on('close', c => c ? aus(new Error(a.join(' ') + ': ' + c)) : ok()));
const stand = n => createHash('sha1').update(JSON.stringify(szenen[n])).update(readFileSync(HIER + 'aufnehmen.cjs')).update(readFileSync(HIER + 'uhr.js')).digest('hex'), marke = n => `${HIER}aus/szenen/${n}/stand`;
const offen = filme.flatMap(f => FILME[f]).filter(n => arg.includes('--neu') || !existsSync(marke(n)) || !existsSync(`${HIER}aus/szenen/${n}.mkv`) || readFileSync(marke(n), 'utf8') !== stand(n)); console.log(offen.length ? 'Aufnehmen: ' + offen.join(', ') : 'Alle Szenen sind schon aufgenommen');
await Promise.all([0, 1].map(async () => { for (let n; (n = offen.shift());) { const s = stand(n); await lauf('node', 'aufnehmen.cjs', n); writeFileSync(marke(n), s); } })); // two at a time
for (const f of filme) await lauf('python3', f + '.py');
