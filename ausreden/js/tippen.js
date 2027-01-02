// Typing engine: strips, own-pace suspicion, combos ("Griffe"), key hints. A key is lit up only after hesitation, except for signs and capitals that the player has not met yet (`kann` in the profile).
import * as B from './buehne.js';
import { fx, starte } from './ton.js';
import { jetzt, pausiert } from './uhr.js';
import { fluss, vorbereiten } from './musik.js';
import { profil, takt, merkAnschlag, merkGriff, sichern, merkTaste, buchRichtig, buchFalsch, buche, merkWort } from './speicher.js';
import { merkZeit } from './rueckblick.js';
import { MAC, GRIFF, griff, affenTaste, klammeraffe, affenRat, angekommen, unten, brett, waehleBrett, fragt, geraten, beimWechsel } from './tastatur.js';

const $ = s => document.querySelector(s), el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h !== undefined) e.innerHTML = h; return e; };
export const GRIFFE = { nicht: 'stempel', nichts: 'stempel', immer: 'stempel', sch: 'besen', ver: 'besen', ung: 'besen', ich: 'blech', habe: 'blech', bin: 'blech', war: 'blech', hier: 'glocke', nur: 'glocke', das: 'glocke', die: 'glocke', der: 'glocke', ist: 'glocke', ein: 'glocke', und: 'glocke', schon: 'besen' };
const TEIL = new Set(['sch', 'ver', 'ung', 'ein']); // these also count inside words
/* The line under some letters is explained in passing: after the first combo that worked, again when somebody has had time to forget it, then about every second episode. Whoever never gets one is told what the line wants. Never during the interrogation, in menus or where the line below is needed for something else */
const ERKLAERT = ['Das war ein Griff: Was unterstrichen ist, tippst du in einem Rutsch.', 'Unterstrichenes in einem Rutsch getippt: Dafür gibt es den Stempel.', 'Schon wieder ein Griff. Was unterstrichen ist, gehört in einen Rutsch.'],
  WIEDER = [0, 800, 3000], UEBEN = 'Was unterstrichen ist, gehört zusammen. Tipp es in einem Rutsch, dann gibt es einen Stempel.'; let erklaert = { t: '', bis: 0 };
function erklaere(sitzt) {
  const p = profil(), g = p.griffTipp ?? { n: 0, z: 0 }, mal = Object.values(p.griffe).reduce((n, x) => n + x.n, 0);
  if (sitzt ? p.zeichen - g.z < WIEDER[Math.min(g.n, 2)] : g.n || g.u || mal < 8) return;
  p.griffTipp = sitzt ? { ...g, n: g.n + 1, z: p.zeichen } : { ...g, u: 1 }; erklaert = { t: sitzt ? ERKLAERT[g.n % 3] : UEBEN, bis: Infinity };
}
const FARBE = { stempel: '#e0402b', besen: '#2f7f86', blech: '#d9831c', glocke: '#7b2a5c' };
export function finde(text) { // non-overlapping segments, longest first
  const t = text.toLowerCase(), belegt = new Array(t.length).fill(0), out = [], bst = c => c && /[a-zäöüß]/.test(c);
  for (const g of Object.keys(GRIFFE).sort((a, b) => b.length - a.length)) for (let i = t.indexOf(g); i >= 0; i = t.indexOf(g, i + 1)) {
    const e = i + g.length; if (belegt.slice(i, e).some(x => x)) continue; if (!TEIL.has(g) && (bst(t[i - 1]) || bst(t[e]))) continue;
    for (let k = i; k < e; k++) belegt[k] = 1; out.push({ g, a: i, e });
  } return out.sort((x, y) => x.a - y.a);
}

let ziel = null, ersteTaste = true, ueberspringen = null, flucht = null; // flucht: what Esc does in a menu, otherwise it opens the pause
export const status = { erwartet: null, text: '', pruefung: null }; // pruefung: { richtig: number of the sentence that fits the file } during a check of the interrogation
export const aufUeberspringen = f => { ueberspringen = f; };
let blaettern = null; export const beimBlaettern = f => { blaettern = f; }; // f: called when a key turns the page
export const eile = () => { const f = ueberspringen; ueberspringen = null; f?.(); }; // as if somebody had pressed a key to skip the speech
let schreibt = null; export const aufSchreiben = f => { schreibt = f; }; // own words (schreiben.js): gets every key first, returns whether it has used it
let wartend = [];
/* AltGr, or Option on a Mac: some systems report it as Ctrl + Alt. Everything else with Ctrl, Alt or Cmd belongs to the browser */
const altGr = e => !!e.getModifierState?.('AltGraph') || (MAC ? e.altKey && !e.ctrlKey : e.ctrlKey && e.altKey);
const KNOPF = 'button, a, [role=button]', auf = (e, w) => e.target?.closest?.(w);
const wach = () => { if (ersteTaste) { ersteTaste = false; starte(); setTimeout(vorbereiten, 0); } else if (!pausiert()) starte(); /* the browser may have stopped the sound by itself: the next key wakes it */ };
const klemmt = () => $('#klemmt'); // the note that asks for a reload (index.html): from then on the keys belong to its button
/* Alt + letter opens the menus of the browser on Windows and Linux: no way to choose a word. In lines it stays, the hints for @ need it */
const alt = e => !MAC && e.altKey && !altGr(e);
addEventListener('keydown', e => {
  if (klemmt()) return; wach();
  if (schreibt && !pausiert() && schreibt(e, altGr(e))) return; // own words: before the line about input fields below, their field is one
  if (e.metaKey || e.ctrlKey && !altGr(e) || e.altKey && e.key.length !== 1) return;
  if (['Tab', 'Escape'].includes(e.key)) { if (e.key === 'Escape' && !e.repeat) { if (flucht && !pausiert()) flucht(); else dispatchEvent(new Event('pause')); } return; }
  if (pausiert() || auf(e, 'input, textarea, select')) return;
  if (e.key === 'Enter' && auf(e, KNOPF)) { const s = auf(e, '.streifen'); if (s && !e.repeat) { e.preventDefault(); s.click(); } return; } // buttons and links do it by themselves
  if ([' ', ':', 'Backspace', "'", '/', 'Enter', 'ArrowDown', 'ArrowUp'].includes(e.key)) e.preventDefault();
  const rollt = { ArrowDown: .5, ArrowUp: -.5, PageDown: .9, PageUp: -.9 }[e.key], rolle = rollt && document.querySelector('.rolle'); if (rolle) { rolle.scrollBy({ top: rollt * rolle.clientHeight, behavior: e.repeat ? 'auto' : 'smooth' }); return; } // the programme in a small window
  if (e.repeat || ['Shift', 'CapsLock', 'Dead', 'Control', 'Alt', 'Meta', 'AltGraph'].includes(e.key)) return;
  if (ziel) ziel(e); else if (ueberspringen) { const f = ueberspringen; ueberspringen = null; blaettern?.(); f(e); }
});
addEventListener('keyup', e => { if (e.key === ' ' && !pausiert() && !klemmt() && auf(e, 'button')) e.preventDefault(); }); // the space bar turns pages and never presses a focused button, in Firefox neither

/* ---------- strips ---------- */
// The paper with its shadow lies behind the text as an element of its own: cut-outs, filters and animated letters in one element made browsers lose parts of the text
const papier = () => el('div', 'papier', '<i></i>');
function streifen(text, { luecken = 0, cls = '', frech } = {}) {
  const s = el('div', 'zettel streifen ' + cls + (text.length > 46 ? ' lang' : '')), p = el('div', 'p'); s.append(papier(), p); if (frech) s.append(el('span', 'frech', 'frech'));
  s.b = []; let w = null; const neuW = () => { w = el('span', 'w'); p.append(w); }; neuW();
  const inG = new Set(); finde(text).forEach(g => { for (let i = g.a; i < g.e; i++) inG.add(i); });
  [...text].forEach((c, i) => {
    const b = el('span', 'b' + (c === ' ' ? ' leer' : '') + (inG.has(i) ? ' griff' : '')); b.textContent = c;
    const vor = text[i - 1], anf = i === 0 || vor === ' ';
    if (luecken && /[a-zäöüß]/i.test(c) && (luecken === 1 ? !anf : luecken === 2 ? !(anf && i === 0) : true)) b.classList.add('luecke');
    if (c === ' ') { p.append(b); neuW(); } else w.append(b); s.b.push(b);
  });
  return s;
}
export function hinweis(h = '', gross) { $('#hinweis').innerHTML = h; $('#hinweis').classList.toggle('gross', !!gross); }

/* ---------- paper keyboard, appears only when the player is stuck ---------- */
const REIHEN = ['1234567890ß´', 'qwertzuiopü+', 'asdfghjklöä#', '<yxcvbnm,.-'];
const SHIFT = { '!': '1', '?': 'ß', ':': '.', ';': ',', '"': '2', "'": '#', '(': '8', ')': '9', '/': '7', '_': '-', '§': '3', '$': '4', '%': '5', '&': '6', '=': '0' };
const RATLOS = () => `Klappt nicht? Such das <b>@</b> auf deiner Tastatur und halte dazu <b>⇧</b> oder ${GRIFF()} gedrückt`; // on keyboards that are not German it sits somewhere else
let tastenAn = '', frage = false /* the scrap of paper asks whether the own keyboard looks different */, seite = () => ''; // where the paper keyboard hangs: links, rechts, mitte or the usual place. An episode may decide it
export const tastenSeite = f => { const vorher = seite; seite = f; return vorher; };
function tasten(ch, los) { // los: AltGr is still held down and has to be released first
  const t = $('#tasten'); if (!ch) { t.classList.remove('da'); tastenAn = ''; return; } if (tastenAn === ch + (los ? '-' : '')) return; tastenAn = ch + (los ? '-' : '');
  const affe = ch === '@', klein = affe ? affenTaste().toLowerCase() : SHIFT[ch] ?? ch.toLowerCase(), gross = ch in SHIFT || ch !== ch.toLowerCase();
  const hoch = gross && ('12345qwertasdfg<yxcvb'.includes(klein) ? 2 : 1), um = n => `<span class="lang${hoch === n ? ' an' : ''}">⇧</span>`; /* only one of the two keys lights up, the one for the other hand */
  const name = k => k === '<' ? '&lt;' : k === 'ß' ? k : k.toUpperCase(), auf = k => k !== klein ? `<span>${name(k)}</span>` : ch in SHIFT ? `<span class="an zwei"><b>${ch}</b><i>${name(k)}</i></span>` : affe && k === (brett() === 'pc' ? 'q' : 'l') ? `<span class="an zwei"><i>${name(k)}</i><b>@</b></span>` : `<span class="an">${name(k)}</span>`; /* both signs, as they are printed on the real key, the wanted one is brighter */
  t.innerHTML = REIHEN.map((r, i) => `<div style="padding-left:${[0, .7, 1, 0][i]}em">${i === 3 ? um(1) : ''}${[...r].map(auf).join('')}${i === 3 ? um(2) : ''}</div>`).join('') + `<div>${unten(affe ? ' an' : los ? ' los' : '', ch === ' ' ? ' an' : '')}</div>`; t.dataset.brett = brett();
  if (!t.classList.contains('da')) { t.dataset.seite = 'mitte'; /* its size there */ t.style.bottom = ''; t.dataset.seite = seite(t); const st = $('#tippen .streifen:not(.fertig)'), ueber = st && innerHeight - $('#tippen').offsetTop - st.offsetTop; /* without the movement of a strip that is just coming up */
    if (st && !affe && !document.body.classList.contains('oben17') && !/frei17|keine17|tief/.test(t.dataset.seite) && (!t.dataset.seite || innerHeight - ueber < t.offsetTop + t.offsetHeight + 4)) t.style.bottom = ueber + (t.dataset.seite ? 4 : 9) + 'px'; /* right above the line: one line leaves the chin of the hero free, three in a small window reach higher than usual */ frage = t.dataset.seite !== 'keine17' && fragt(affe); } if (affe && geraten()) frage = true; if (frage) { const b = el('button', '', innerWidth < 900 ? 'Deine ist anders?' : 'Sieht deine anders aus?'); b.type = 'button'; b.tabIndex = -1; b.onpointerdown = b.onmousedown = e => e.preventDefault(); /* the keys stay with the game */ b.onclick = () => waehleBrett(brett() === 'pc' ? 'apple' : 'pc'); t.append(b); } t.classList.add('da');
}
beimWechsel(() => { document.querySelectorAll('#hinweis .griff').forEach(b => { b.textContent = griff(); }); if (tastenAn) { const [ch, ...los] = tastenAn; tastenAn = ''; tasten(ch, los.length > 0); } });
function stempelBild(text, k, art, wo, streif, unten) { // unten: the hero writes on something above the strip, which must stay legible: beside it then. 'oben': two faces above one another leave only the wall at the top right. 'himmel': the sky at the top left. 'rechts': beside the bubble that is being answered
  const r = wo.getBoundingClientRect(), oben = streif.getBoundingClientRect().top, s = el('div', 'stempel'); s.style.setProperty('--r', (Math.random() * 14 - 7) + 'deg'); s.append(text); if (k > 1) s.append(el('small', '', '×' + k)); const i = el('i'); i.style.background = FARBE[art]; s.append(i);
  s.style.left = Math.min(innerWidth * .8, Math.max(innerWidth * .06, r.left - 40)) + 'px'; s.style.top = (oben - innerHeight * (.125 + (k % 2) * .05)) + 'px'; $('#griffe').append(s); if (typeof unten === 'function') { /* the episode knows what must stay free */ const p = unten(s, streif, r); s.style.left = p[0] + 'px'; s.style.top = p[1] + 'px'; } else if (unten) { s.style.fontSize = 'clamp(17px, 2.5vw, 40px)'; if (typeof unten === 'string') { s.style.left = innerWidth * ({ oben: .68, himmel: .14, rechts: .78, mitte: .42 }[unten] + (k % 2) * .06) + 'px'; s.style.top = innerHeight * (unten === 'rechts' ? .62 : .17) + 'px'; } else { const q = streif.getBoundingClientRect(), w = s.offsetWidth * 1.12, frei = innerWidth * .985 - q.right; if (frei > w) { s.style.left = q.right + w * .07 + 'px'; s.style.top = q.top + (q.height - s.offsetHeight) / 2 + 'px'; } else s.style.top = Math.min(innerHeight - s.offsetHeight, q.bottom + s.offsetHeight * .1) + 'px'; } } setTimeout(() => s.remove(), 880);
}
export function urteil(text, x = 50, y = 58, frei) { const s = el('div', 'urteil'); s.textContent = text; s.style.setProperty('--r', (Math.random() * 10 - 5) + 'deg'); s.style.left = x + 'vw'; s.style.top = y + 'vh'; s.style.translate = '-50% 0'; $('#griffe').append(s); const w = s.offsetWidth * .53, r = innerWidth * .965; s.style.left = Math.max(innerWidth - r + w, Math.min(r - w, x / 100 * innerWidth)) + 'px'; /* always whole in the picture */ if (frei) { const p = frei(s); s.style.translate = 'none'; s.style.left = p[0] + 'px'; s.style.top = p[1] + 'px'; } setTimeout(() => s.remove(), 1380); }
function schnipsel(ch, wo, streif) { // flies off above the strip: it must never cover a letter that is still to be typed
  const r = wo.getBoundingClientRect(), s = el('div', 'schnipsel'); s.textContent = ch; s.style.left = r.left + 'px'; s.style.bottom = innerHeight - streif.getBoundingClientRect().top + 4 + 'px'; s.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px'); s.style.setProperty('--r', (Math.random() * 300 - 150) + 'deg'); document.body.append(s); setTimeout(() => s.remove(), 760); }

/* an episode with another hero brings its own remarks */
let eigene = null; export const schwitztAnders = L => { eigene = L ?? null; };
let letzterSpruch = '';
const SCHWITZ = ['Du schwitzt. Langsamer ist unauffälliger.', 'Jetzt nur nicht nervös werden.', 'Ganz ruhig. Statuen schwitzen nicht.', 'Das ist kein Schweiß. Das ist Tau.'];
/* digits and rare letters take longer to find: they weigh more in the time budget */
const gewicht = c => c === '@' ? 4 : /\d/.test(c) ? 3 : /[xyq!?:()"/\-]/i.test(c) ? 2 : 1;
/* interrogation: how fast suspicion rises in a pause. Whoever types slowly also searches longer, so it follows the own pace */
const nervoes = m => .3 * Math.min(1, 250 / m);
const FEST = 'Die <b>Feststelltaste</b> ist an. Einmal drücken!', zeichen = c => `Für <b>${c}</b> die <b>⇧</b> festhalten und <b>${SHIFT[c]}</b> drücken`;
/* signs of which there are two, or that are easily taken for another one. FAST: what is nearly right, also on a keyboard that is not German, where the advice leads to another sign (⇧ and 2 gives @, ⇧ and the key of ß gives _) */
const FAST = { '(': ')*[{<', ')': '([]}>', '"': "'@", '/': '\\|&', '?': '_', ':': '>', '-': '/' }, KLAMMER = c => c === '(' || c === ')', rat = c => c === '-' ? 'Der Strich <b>-</b> wohnt unten rechts neben dem Punkt. Ohne <b>⇧</b>' : c === '"' ? `Vorne und hinten ist es dieselbe Taste: <b>⇧</b> festhalten und <b>2</b> drücken` : KLAMMER(c) ? `${zeichen(c)}. Das <b>${c === '(' ? ')' : '('}</b> wohnt gleich daneben` : zeichen(c),
  GROSS = c => `Großes ${c}: <b>⇧</b> festhalten und <b>${c}</b> drücken`, GETAUFT = c => `Du hast jetzt einen Namen. Ab jetzt zählt groß und klein: <b>⇧</b> festhalten und <b>${c}</b> drücken.`, // once, at the first capital after the name plate of episode 1 (`getauft` in the profile)
  /* capitals, signs with ⇧ and the dash are explained at their first appearance, after two seconds at the second: see `stufe` below. The @ has rules of its own (`affen`) */
  LERNT = c => !c || c === '@' ? null : c in SHIFT || c === '-' ? c : c !== c.toLowerCase() ? 'A' : null, zeigt = (c, gross = GROSS) => c === '-' || c in SHIFT ? rat(c) : gross(c),
  fremd = c => `Klappt nicht? Such das <b>${c}</b> auf deiner Tastatur. Vielleicht braucht es <b>⇧</b>, vielleicht nicht`;
const BST = c => !!c && /[a-zäöüß]/i.test(c), wortUm = (t, i) => (t.slice(0, i).match(/[a-zäöüß]*$/i)[0] + t.slice(i).match(/^[a-zäöüß]*/i)[0]).toLowerCase();

/* Type one line. The result holds what was really pressed (`getippt`: [key, right?]) and the number of letters missed (`patzer`). o: luecken 0-3, milde (capital or small, both count; only before the hero has a name in episode 1, where haste is the joke, and in menus: the strip shows what was pressed, no help asks for ⇧), still (no stamps), leise (nobody is suspicious: no remark about sweating), verdacht (0 off, 1 story, 2 interrogation), druck (seconds budget factor), beiBuchstabe(p), beiPatzer(n), ab, streifen, ungezaehlt (leaves no trace in diary, pace, patterns and error rate), menue (a menu word: Esc gives it up, Backspace too unless ungezaehlt, a click completes it; the result says `grund: 'zurueck'` or `klick`, and `maus` if it was a real click and not Enter), zurueckBis (Backspace gives the line up while no more than so many letters stand there, also `grund: 'zurueck'`), zurueckFuss (shown until then), start (shown before the first key) */
export function tippe(text, o = {}) { let geschwitzt = false;
  return new Promise(fertig => {
    const s = o.streifen ?? streifen(text, o); if (!o.streifen) $('#tippen').replaceChildren(s);
    let i = o.ab ?? 0, t0 = i ? o.t0 : 0, letzte = t0, start = t0, fehler = 0, falschAn = 0, kette = 0, gezuendet = 0, pausen = 0, inPause = false, ende = false, tippfehler = false, wortRein = true; let heiss = false; let patzer = 0, affen = 0, ratlos = false; /* slips at one sign, for which the advice may be wrong */ const iv = [], zeit = [], sauber = [], getippt = [...text.slice(0, i)].map(c => [c, 1]); if (i) { zeit[0] = t0; sauber[0] = true; }
    const zaehlt = !o.ungezaehlt, griffe = finde(text), H = B.fig.HELD, m = takt(), da = jetzt(), umfang = [...text].reduce((n, c) => n + gewicht(c), 0); let nurGross = false; /* only the case was wrong at this letter: whoever looks at the keys types on and cannot know it yet, what comes until the right key is no typo either */ let geholfen = false, schief = false; /* a slip or a wrong case at this letter */
    let ansage = -1; const gross = c => { const p = profil(); if (zaehlt && p.getauft) { delete p.getauft; if (!p.kann.A) ansage = i; } return ansage === i ? GETAUFT(c) : GROSS(c); }; /* stays at this letter, even if it was missed before anybody could read it */
    const stufe = () => { const k = zaehlt && !o.menue && !o.milde && LERNT(text[i]); return !k || s.b[i].matches('.luecke:not(.tipp)') /* never gives a gap away */ ? 2 : +profil().kann[k] || 0; };
    const zeig = () => { s.b.forEach((b, k) => { b.classList.toggle('ok', k < i); b.classList.toggle('jetzt', k === i); if (k !== i) b.classList.remove('tipp'); }); status.erwartet = text[i] ?? null; status.text = text; };
    zeig(); const fuss = () => o.zurueckBis >= i && o.zurueckFuss || (o.fuss || (jetzt() < erklaert.bis ? erklaert.t : ''));
    const schluss = (grund, maus = false) => { if (ende) return; ende = true; ziel = flucht = null; s.onclick = null; status.erwartet = null; weg(); tasten(null); hinweis(''); if (erklaert.bis === Infinity) { /* there is time to read it after the line */ const e = erklaert; e.bis = jetzt() + 4500; if (grund === 'fertig') { hinweis(e.t); setTimeout(() => { if ($('#hinweis').textContent === e.t) hinweis(''); }, 4500); } } sichern(); if (grund === 'zurueck') s.remove(); else if (grund !== 'verdacht') { s.classList.add('fertig'); setTimeout(() => s.remove(), 270); } fertig({ grund, klick: grund === 'klick', maus, iv, fehler, pausen, gezuendet, ms: letzte - start, i, streifen: s, getippt, patzer }); };
    /* slips with AltGr and with signs that need ⇧, ( instead of ): nearly right, so they get a hint in words and on the paper keyboard and are not counted as typos */
    const ausrutscher = (e, ch, soll) => { // from the third slip at one sign on the advice was obviously wrong
      const gr = altGr(e), k = ch.toLowerCase(); if (soll === '@' ? !gr && k !== 'q' && !(MAC && k === 'l') : !gr && SHIFT[soll] !== ch && SHIFT[ch] !== soll && !FAST[soll]?.includes(ch)) return false; geholfen = schief = true; s.b[i].classList.add('tipp');
      if (!gr && soll !== '@' && e.getModifierState?.('CapsLock')) { hinweis(FEST); return true; } if (soll === '@') { const r = affenRat(e, gr, ++affen); ratlos = r === null; hinweis(r ?? RATLOS(), true); tasten(ratlos ? null : soll); return true; }
      if (!gr && FAST[soll]?.includes(ch)) { if (++affen > 2) { hinweis(fremd(soll)); tasten(null); } else { hinweis(KLAMMER(soll) && KLAMMER(ch) ? `Andersrum! ${zeichen(soll)}` : soll === '"' && ch === "'" ? `Das ist nur ein Strich, du brauchst zwei. ${zeichen('"')}` : `Fast! ${rat(soll)}`); tasten(soll); } return true; }
      hinweis(gr ? `${GRIFF()} loslassen, dann <b>${soll === ' ' ? 'Leertaste' : soll in SHIFT ? `⇧</b> und <b>${SHIFT[soll]}` : soll.toUpperCase()}</b>` : SHIFT[soll] === ch ? rat(soll) : `Hier ohne <b>⇧</b>: loslassen und <b>${soll}</b> drücken`);
      tasten(soll, gr); return true;
    };
    if (o.zurueckBis || o.start) hinweis(o.start ?? fuss()); if (o.menue) { s.onclick = e => schluss('klick', e.detail > 0); flucht = () => { fx.papier(.6); schluss('zurueck'); }; }
    ziel = e => {
      if (o.menue && alt(e)) return;
      if (o.menue && zaehlt && e.key === 'Backspace') { if (tippfehler) tippfehler = false; else flucht(); return; } // whoever has just mistyped only means to correct that
      if (o.zurueckBis && e.key === 'Backspace' && !ende) { if (tippfehler) tippfehler = false; else if (i <= o.zurueckBis) { fx.papier(.6); schluss('zurueck'); } return; }
      if (e.key.length !== 1 || ende) return; const now = jetzt(), soll = text[i]; let ch = e.key; if (ch === '’') ch = "'"; else if ('„“”'.includes(ch)) ch = '"'; else if ('–—'.includes(ch)) ch = '-';
      const gleich = ch === soll || (o.milde && ch.toLowerCase() === soll.toLowerCase());
      tippfehler = !gleich;
      if (!gleich) {
        if (!start && ch === ' ') return; // a late press meant to skip the speech before
        if (ausrutscher(e, ch, soll)) { if (start) letzte = now; fx.papier(.6); return; }
        if (ch.toLowerCase() === soll.toLowerCase()) { // nearly right, like the slips above: no typo, no jolt, nobody gets suspicious
          const fest = e.getModifierState?.('CapsLock'); if (!schief && zaehlt) buche('g'); geholfen = schief = nurGross = true; s.b[i].classList.add('tipp'); tasten(fest ? null : soll); hinweis(fest ? FEST : soll !== soll.toLowerCase() ? gross(soll) : 'Hier klein: <b>⇧</b> loslassen'); if (start) letzte = now; fx.papier(.6); return;
        } else if (nurGross) { fx.papier(.6); if (start) letzte = now; return; } else {
          fehler++; falschAn++; sauber[i] = false; for (const g of griffe) if (g.a <= i && i < g.e) for (let k = g.a; k < g.e; k++) s.b[k].classList.add('lau'); if (falschAn < 4) getippt.push([ch, 0]); if (falschAn === 1) o.beiPatzer?.(++patzer); schnipsel(ch === ' ' ? '␣' : ch, s.b[i], s); s.b[i].classList.add('tipp'); fx.falsch(); 
          // only the first miss at a letter counts: fast typists hit two or three more keys before they notice
          if (falschAn === 1 && zaehlt) {
            buchFalsch(soll, ch, wortUm(text, i)); if (BST(soll)) wortRein = false; if (merkTaste(true)) { heiss = true; B.st.sus = o.verdacht === 2 ? B.st.sus + .2 : Math.max(B.st.sus + .15, .62); if (!o.leise && !geschwitzt && !tastenAn /* an explanation stays where it is */) { const L = (eigene ?? SCHWITZ).filter(t => t !== letzterSpruch); geschwitzt = true; /* once per line, and never the same twice running */ hinweis(letzterSpruch = L[Math.random() * L.length | 0]); }; } else B.st.sus += .05;
          } else B.st.sus += .03;
        }
        kette = 0; fluss.ziel *= .6; s.classList.remove('falsch'); void s.offsetWidth; s.classList.add('falsch'); H.impuls({ tilt: -.05, nod: -.03 }); if (falschAn > 1) hilf(); if (start) letzte = now; return;
      }
      if (!start) { start = letzte = now; if (o.verdacht === 2) B.st.sus = 0; } else { const ms = now - letzte; iv.push(ms); if (zaehlt) { if (falschAn === 0) merkAnschlag(ms); buchRichtig(soll, falschAn ? 0 : ms); } }
      if (!falschAn && zaehlt) merkTaste(false); if (soll === '@') { angekommen(e); const p = profil(); p.affen = (p.affen ?? 0) + 1; } letzte = now; zeit[i] = now; if (sauber[i] === undefined) sauber[i] = !geholfen; const k = zaehlt && !o.milde && !o.menue && LERNT(soll); if (k) { if (k === 'A') delete profil().getauft; const K = profil().kann, n = +K[k] || 0; K[k] = schief || falschAn && k !== 'A' ? Math.min(n, 1) : Math.min(9, n + 1); } if (o.milde && ch !== soll) s.b[i].textContent = ch; geholfen = schief = nurGross = false; falschAn = affen = 0; ratlos = inPause = false; if (tastenAn) tasten(null);
      getippt.push([soll, 1]); fx.taste(i); H.sagMund(B.mundFuer(soll)); H.impuls({ nod: soll === ' ' ? 0 : .022, sq: .008 });
      fluss.ziel = Math.min(1, fluss.ziel + .045); B.st.sus = Math.max(0, B.st.sus - (o.verdacht === 2 ? .012 : heiss ? .013 : .035)); if (B.st.sus < .1) heiss = false; i++; zeig(); hinweis(fuss()); o.beiBuchstabe?.(i / text.length, i, text);
      if (zaehlt && BST(soll) && !BST(text[i])) { merkWort(wortUm(text, i - 1), wortRein); wortRein = true; }
      const g = griffe.find(q => q.e === i);
      if (g) { const rein = sauber.slice(g.a, g.e).every(Boolean), dauer = now - zeit[g.a], B1 = s.b.slice(g.a, g.e), sagen = zaehlt && !o.still && !o.menue && !o.fuss && o.verdacht !== 2; let sitzt = false; if (rein) { if (zaehlt) { merkGriff(g.g, dauer); merkZeit(g.g, dauer); } if (dauer <= Math.max(m * 1.02, 95) * (g.g.length - 1)) { sitzt = true; kette++; gezuendet++; const art = GRIFFE[g.g]; for (const b of B1) { b.style.setProperty('--g', FARBE[art]); b.classList.add('sitzt'); } fx.griff(art, kette); if (!o.still) stempelBild(g.g, kette, art, s.b[g.a], s, o.unten); B.st.sus = Math.max(0, B.st.sus - .12); H.impuls({ sq: .05, armR: .35, tilt: .05 }); B.beben(.35); } else kette = 0; } else kette = 0; if (!sitzt) for (const b of B1) b.classList.add('lau'); if (sagen) { erklaere(sitzt); if (erklaert.bis === Infinity) hinweis(fuss()); } }
      if (i >= text.length) { if (zaehlt) buche('s'); schluss('fertig'); }
    };
    const hilf = gleich => { if (ende) return; if (gleich) { /* shown by itself: the letter stays as it is, a combo still counts */ hinweis(zeigt(text[i], gross)); tasten(text[i]); return; } geholfen = true; if (ratlos) hinweis(RATLOS(), true); else if (affen > 2 && text[i] !== '@') hinweis(fremd(text[i])); else if (!tastenAn) { if (text[i] === '@') hinweis(klammeraffe(), true); else if (text[i] in SHIFT) hinweis(rat(text[i])); tasten(o.milde && BST(text[i]) ? text[i].toLowerCase() : text[i]); } s.b[i].classList.add('tipp'); };
    let affe = -1, gezeigt = -1; /* nobody finds AltGr by looking for it: the very first @ is explained at once, the second after two seconds, later ones like any other key */
    const weg = B.proBild(dt => {
      if (pausiert()) return;
      const now = jetzt(), ruhe = now - (letzte || da), fak = o.luecken ? .62 : 1;
      if (ruhe > (start ? Math.max(2300, m * 5) : 5200) * fak) hilf();
      if (text[i] === '@' && affe !== i && ruhe > [0, 2000][profil().affen ?? 0]) { affe = i; if (profil().affen) hinweis(klammeraffe(), true); else hilf(); }
      const n = stufe(); if (n < 2 && gezeigt !== i && !tastenAn && !schief && !falschAn && ruhe > n * 2000) { gezeigt = i; hilf(true); }
      if (o.luecken && ruhe > (start ? 1100 : 2600)) s.b[i]?.classList.add('tipp');
      if (n > 1 /* looking for a new sign is no pause: no verdict, no suspicion */ && start && ruhe > Math.max(700, (/[\d!?:()"/\-@]/.test(text[i]) ? 6 : 3) * m) + (o.luecken ? 900 : 0)) { if (!inPause) { inPause = true; pausen++; kette = 0; } fluss.ziel = Math.max(0, fluss.ziel - dt * .35); if (o.verdacht) B.st.sus += dt * (o.verdacht === 2 ? nervoes(m) : .17); }
      if (o.verdacht === 2 && start) B.st.sus += dt / (umfang * m / 1000 * o.druck);
      H.angst = B.st.sus; H.rutschZ = B.st.sus; H.setz({ browA: .12 + B.st.sus * .4, browY: .02 + B.st.sus * .12, lid: Math.max(0, .1 - B.st.sus * .2) });
      if (o.verdacht && B.st.sus >= 1) { B.st.sus = 1; schluss('verdacht'); }
      B.st.sus = Math.min(B.st.sus, o.verdacht ? 1 : .55);
    });
  });
}

/* Two or more answers: the first letter decides. o: cls, fuss, klick (a menu: strips can be clicked, or reached with Tab and pressed with Enter), the result then says `maus` if it was a real click), platz(k) (element that takes strip k, otherwise #tippen), zurueck (result for Esc), anders(f) (f(x) ends the choice from outside). The last two resolve as { k: -1, x } */
export function waehle(liste, o = {}) {
  return new Promise(r => {
    let vorbei = false; const box = $('#tippen');
    const S = liste.map(l => { const s = streifen(l.text, { cls: 'wahl ' + (o.cls ?? ''), frech: l.frech }); s.querySelector('.p').prepend(el('span', 'anfang', l.text[0])); s.title = ''; if (o.klick) { s.setAttribute('role', 'button'); s.tabIndex = 0; s.setAttribute('aria-label', l.text); } return s; });
    if (o.platz) { box.replaceChildren(); S.forEach((s, k) => o.platz(k).append(s)); } else box.replaceChildren(...S);
    const zu = () => { vorbei = true; ziel = flucht = null; S.forEach(s => { s.onclick = null; }); }, raus = x => { if (vorbei) return; zu(); status.erwartet = null; hinweis(''); S.forEach(s => s.remove()); r({ k: -1, x }); }; o.anders?.(raus);
    status.erwartet = liste.map(l => l.text[0]); status.text = liste.map(l => l.text); hinweis(o.fuss ?? 'Tipp den ersten Buchstaben der Antwort, die du nehmen willst.');
    const nimm = (k, t0, maus = false) => { if (vorbei) return; zu(); S.forEach((s, j) => { if (j !== k) { s.classList.add('fertig'); setTimeout(() => s.remove(), 250); } }); hinweis(''); const s = S[k]; s.classList.remove('wahl'); s.querySelector('.anfang').remove(); s.querySelector('.frech')?.remove(); r({ k, streifen: s, t0, maus }); };
    ziel = e => { if (e.key.length !== 1 || alt(e)) return; const k = liste.findIndex(l => l.text[0].toLowerCase() === e.key.toLowerCase()); if (k < 0) { fx.falsch(); S.forEach(s => { s.classList.remove('falsch'); void s.offsetWidth; s.classList.add('falsch'); }); return; } fx.taste(); nimm(k, jetzt()); };
    if (o.zurueck !== undefined) flucht = () => { fx.papier(.6); raus(o.zurueck); };
    if (o.klick) S.forEach((s, k) => { s.onclick = e => { wach(); nimm(k, 0, e.detail > 0); }; });
  });
}
/* free text for the name plate. o: fuss, zurueck (result for Esc), anders(f) (f(x) ends the input from outside with the result x) */
export function eingabe(max, beiAenderung, o = {}) {
  return new Promise(r => {
    let v = o.vorher ?? '', vorbei = false; const s = el('div', 'zettel streifen ' + (o.cls ?? '')), p = el('div', 'p'); s.append(papier(), p); $('#tippen').replaceChildren(s); const zeig = () => { p.textContent = ''; [...v].forEach(c => { const b = el('span', 'b ok'); b.textContent = c; p.append(b); }); p.append(el('span', 'b leer jetzt', ' ')); beiAenderung?.(v); status.erwartet = o.was ?? 'NAME'; }, einfuegen = e => { const t = e.clipboardData?.getData('text').replace(/\s+/g, ' ').replace(/[^\p{L}0-9 .\-]/gu, '').slice(0, max); if (t) { e.preventDefault(); v = t; zeig(); } }; zeig(); if (o.einfuegen) addEventListener('paste', einfuegen); hinweis(o.fuss ?? 'Tipp deinen Namen und drück dann <b>Enter ⏎</b>');
    const ende = x => { if (vorbei) return; vorbei = true; removeEventListener('paste', einfuegen); ziel = flucht = null; hinweis(''); s.classList.add('fertig'); setTimeout(() => s.remove(), 260); status.erwartet = null; r(x); };
    o.anders?.(ende); if (o.zurueck !== undefined) flucht = () => { fx.papier(.6); ende(o.zurueck); };
    ziel = e => {
      if (e.key === 'Backspace') { v = v.slice(0, -1); fx.papier(.6); zeig(); } else if (e.key === 'Enter') { if (!v.trim()) { fx.falsch(); return; } ende(v.trim()); }
      else if (e.key.length === 1 && (o.zeichen ?? /[\p{L}0-9 \-]/u).test(e.key) && v.length < max) { v += v ? e.key : e.key.toUpperCase(); fx.taste(); B.fig.HELD.sagMund(B.mundFuer(e.key)); zeig(); }
    };
  });
}
