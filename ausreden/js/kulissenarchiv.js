// The archive: what the play writes down while somebody types, and how the password sentence locks it. Both use the real code of the play. Nothing typed here is kept.
import { finde } from './tippen.js';
import { wuerfle, schluessel, packe, oeffne, BITS } from './losung.js';

const $ = s => document.querySelector(s), el = (t, c, x) => Object.assign(document.createElement(t), { className: c ?? '', textContent: x ?? '' });
const SATZ = 'Ich war das nicht. Das war schon immer so.', mitte = a => a.slice().sort((x, y) => x - y)[a.length >> 1];

export function statistik() {
  const feld = $('#probetext'), soll = $('#probesatz'), zettel = $('#mitschrift'); let i, iv, zeit, falsch, tausch, worte, letzte;
  const wortUm = k => { const a = SATZ.slice(0, k).match(/[a-zäöüß]*$/i)[0], e = SATZ.slice(k).match(/^[a-zäöüß]*/i)[0]; return a + e; };
  const zeig = () => { soll.replaceChildren(el('b', '', SATZ.slice(0, i)), SATZ.slice(i)); const Z = [['Anschläge', i + falsch], ['Vertipper', falsch]]; if (iv.length > 4) Z.push(['Dein Takt', `${Math.round(mitte(iv))} Tausendstelsekunden von Taste zu Taste`]);
    if (tausch.size) Z.push(['Verwechselt', [...tausch].slice(-4).join(', ')]); if (worte.size) Z.push(['Wackelige Wörter', [...worte].join(', ')]);
    const G = finde(SATZ).filter(g => g.e <= i && g.a > 0).map(g => [g.g, zeit[g.e - 1] - zeit[g.a], g.g.length - 1]).filter(g => g[1] > 0); if (G.length > 1) { Z.push(['Häufige Stücke', G.map(([g, ms]) => `${g} ${Math.round(ms)}`).join(', ') + ' (Tausendstelsekunden)']); if (i === SATZ.length) Z.push(['Daraus folgt', `Am langsamsten war „${G.sort((a, b) => b[1] / b[2] - a[1] / a[2])[0][0]}“. Im Verhör kämen Sätze damit jetzt etwas öfter dran.`]); }
    zettel.replaceChildren(...Z.flatMap(([a, b]) => [el('dt', '', a), el('dd', '', String(b))])); };
  const neu = () => { i = falsch = letzte = 0; iv = []; zeit = []; tausch = new Set(); worte = new Set(); feld.value = ''; zeig(); };
  feld.oninput = () => { const v = feld.value; if (v.length > i) for (const c of v.slice(i)) { if (i >= SATZ.length) break; const s = SATZ[i], t = performance.now(); if (c === s) { if (letzte && t - letzte < 3000) iv.push(t - letzte); letzte = t; zeit[i++] = t; } else { falsch++; if (/\S/.test(c + s) && c !== ' ' && s !== ' ') tausch.add(`${c} statt ${s}`); const w = wortUm(i); if (w) worte.add(w); break; } } feld.value = SATZ.slice(0, i); zeig(); };
  $('#probeneu').onclick = () => { neu(); feld.focus(); }; neu();
}

export function losung() {
  const satz = $('#satz'), weg = $('#satzweg'), knopf = $('#wuerfeln'), auf = $('#aufmachen'), erg = $('#geoeffnet'); let paket = null, lauf = 0;
  $('#saetze').textContent = `${Math.round(2 ** BITS / 1e9)} Milliarden`;
  const STAND = { name: 'PAULI', folge: 3, vertipper: 41 };
  knopf.onclick = async () => {
    const l = ++lauf, s = wuerfle(); satz.textContent = s; erg.textContent = ''; auf.hidden = true; weg.replaceChildren(el('p', '', 'Rechnet 600 000 Runden …')); knopf.disabled = true;
    try { const t = performance.now(), { nr, key } = await schluessel(s), ms = performance.now() - t, text = await packe(STAND, key); if (l !== lauf) return; paket = { s, text };
      const spalte = (titel, Z) => { const d = el('div'); d.append(el('h3', '', titel), ...Z.flatMap(([a, b, c]) => [el('p', '', a), el('code', c ?? '', b)])); return d; };
      weg.replaceChildren(spalte('Das bleibt in deinem Browser', [['Der Satz', s], ['Der Spielstand (gekürzt)', `Name ${STAND.name}, Folge ${STAND.folge}, ${STAND.vertipper} Vertipper`]]), spalte('Das bekommt der Server', [['Eine Nummer', nr.slice(0, 32) + ' …', 'kraus'], ['Ein verschlossenes Paket', text.slice(0, 150) + ' …', 'kraus']]), el('p', 'dauer', `Dein Gerät hat dafür ${(ms / 1000).toLocaleString('de-DE', { maximumFractionDigits: 1 })} Sekunden gerechnet. Das ist Absicht: Wer Sätze durchprobieren will, muss für jeden einzelnen so lange rechnen.`)); auf.hidden = false;
    } catch { weg.replaceChildren(el('p', '', 'Dieser Browser verschlüsselt hier nicht. Im Spiel gibt es den Losungssatz dann auch nicht.')); }
    knopf.disabled = false; knopf.textContent = 'Anderen Satz würfeln';
  };
  const probier = async s => { erg.textContent = 'Rechnet …'; try { const d = await oeffne(paket.text, (await schluessel(s)).key); erg.textContent = `Offen: Name ${d.name}, Folge ${d.folge}, ${d.vertipper} Vertipper.`; } catch { erg.textContent = `„${s}“ passt nicht. Das Paket bleibt zu, und niemand kann nachhelfen.`; } };
  $('#richtig').onclick = () => probier(paket.s); $('#falsch').onclick = () => { let s; do s = wuerfle(); while (s === paket.s); probier(paket.s.split(' ').slice(0, 5).concat(s.split(' ')[5]).join(' ')); };
}
