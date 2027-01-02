// The keyboard in front of the player. Two things that are not the same: the system decides what a key writes, the board (`brett`) what is printed on it. The choice belongs to the device: an entry of its own, in no save, no backup and no transfer.
import { lesen, schreiben } from './speicher.js';
import { WERKSTATT } from './folgen.js';
const N = navigator, PLATZ = N.userAgentData?.platform || N.platform || '', KEY = 'ausreden:tastatur';
/* an iPad says that it is a Mac, but no Mac has a touch screen */
export const SYSTEM = /android/i.test(PLATZ + N.userAgent) ? 'android' : /iphone|ipad/i.test(PLATZ) || /mac/i.test(PLATZ) && N.maxTouchPoints > 1 ? 'ipad' : /mac/i.test(PLATZ) ? 'mac' : 'pc', MAC = SYSTEM === 'mac' || SYSTEM === 'ipad';
export const BRETTER = { pc: SYSTEM === 'android' ? 'Android' : 'Windows', apple: SYSTEM === 'ipad' ? 'iPad' : 'Mac' }; // everybody finds the own device
/* b: board, only ever chosen by hand (w), n: how often the question hung at the paper keyboard, a: the same at the @, q: @ on Option + Q (layout "Deutsch – Standard" of the Mac) */
const d = (() => { try { const x = JSON.parse(lesen(KEY)); return { b: x.w && BRETTER[x.b] && x.b, w: x.w ? 1 : 0, n: +x.n || 0, a: +x.a || 0, q: x.q ? 1 : 0 }; } catch { return { w: 0, n: 0, a: 0, q: 0 }; } })();
const PROBE = WERKSTATT === 'probe', merke = () => schreiben(KEY, JSON.stringify(d)), lerne = () => PROBE || merke(); // a rehearsal keeps only what is chosen by hand
let vermutet = null, vermutetQ = null /* guesses count until the next @ has come */, gewechselt = () => { }; export const beimWechsel = f => { gewechselt = f; };
export const brett = () => vermutet ?? d.b ?? (MAC ? 'apple' : 'pc');
export function waehleBrett(b) { vermutet = null; d.b = b; d.w = 1; merke(); gewechselt(); }
/* the board matters at the @: two of the three times are kept for it. After a guess the question always hangs there */
export function fragt(affe) { const k = affe ? 'a' : 'n'; if (d.w) return false; if (PROBE) return true; if (d[k] >= (affe ? 2 : 1)) return false; d[k]++; lerne(); return true; }
export const geraten = () => !!vermutet;

/* ---------- the @ ---------- */
export const griff = () => brett() === 'apple' ? '⌥ Option' : !MAC ? 'AltGr' : vermutet ? 'Alt (⌥)' : 'Alt', affenTaste = () => MAC && !(vermutetQ ?? d.q) ? 'L' : 'Q';
export const GRIFF = () => `<b class="griff">${griff()}</b>`; // the class lets a hint change its word when the board is changed
export const klammeraffe = () => `${SYSTEM === 'android' ? 'Meistens: ' : ''}${GRIFF()}${MAC ? '' : ' (rechts von der Leertaste)'} gedrückt halten und dazu <b>${affenTaste()}</b> tippen`;
/* The hint after the nth slip at one @, gr: with AltGr or Option. null: the game does not know this keyboard. What was pressed as told and gave no @ is never recommended again.
   Option + Q gives « on a Mac: somebody is used to a Windows keyboard or has one in front of him, where the printed @ is wrong. That cannot be told apart, so the picture changes only until the @ has come and the question hangs beside it */
const leer = new Set(); // keys that gave no @ together with AltGr or Option
export function affenRat(e, gr, n) {
  if (n === 1) leer.clear(); const t = gr && { KeyL: 'L', KeyQ: 'Q' }[e.code];
  if (t && (MAC || t === 'Q' && e.getModifierState?.('AltGraph'))) { leer.add(t); if (!MAC || t === 'Q' && affenTaste() === 'Q' && e.key !== '«') leer.add('L').add('Q'); }
  if (leer.size > 1) return null;
  if (MAC && t === 'L') { vermutetQ = 1; gewechselt(); return `Bei dir liegt es woanders: ${GRIFF()} festhalten und <b>Q</b> drücken`; }
  if (MAC && t && e.key === '«') { vermutetQ = 0; if (!d.w) vermutet = 'pc'; gewechselt(); return `Am ${SYSTEM === 'mac' ? 'Mac' : 'iPad'} liegt das <b>@</b> auf dem <b>L</b>, egal was draufsteht: ${GRIFF()} festhalten und <b>L</b> drücken`; }
  if (n > 2) return !MAC || brett() !== 'pc' ? null : affenTaste() === 'Q' ? klammeraffe() : `Nicht das aufgedruckte <b>@</b>: ${GRIFF()} festhalten und <b>L</b> drücken`;
  return !gr ? `Fast! Erst ${GRIFF()} festhalten, dann <b>${affenTaste()}</b>` : t === 'Q' && !MAC ? klammeraffe() /* Ctrl + Alt, which is not AltGr everywhere */ : `Fast! ${GRIFF()} stimmt. Jetzt noch <b>${affenTaste()}</b> dazu`;
}
/* an @ has come, whatever keys were pressed it is right. Option + L works with every board and says nothing about it, but L or Q tells the layout */
export function angekommen(e) { vermutet = vermutetQ = null; const q = +(e.code === 'KeyQ'); if (!MAC || !e.altKey || !q && e.code !== 'KeyL' || d.q === q) return; d.q = q; lerne(); }

/* ---------- the lowest row, always whole ---------- */
const bild = s => `<svg viewBox="0 0 16 16" aria-hidden="true">${s}</svg>`, FENSTER = bild('<path d="M2 2h5v5H2zM9 2h5v5H9zM2 9h5v5H2zM9 9h5v5H9z"/>'), MENUE = bild('<path d="M2 3h12v2H2zM2 7h12v2H2zM2 11h12v2H2z"/>'), KUGEL = bild('<path fill="none" stroke="currentColor" stroke-width="1.5" d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM1.5 8h13M8 1.5C4 5 4 11 8 14.5 12 11 12 5 8 1.5z"/>');
export function unten(art, leer) { // art: class of the key that is held for the @, leer: class of the space bar. Option works on both sides, AltGr is the right one
  const apple = brett() === 'apple', links = apple ? [SYSTEM === 'ipad' ? KUGEL : 'fn', '⌃', '⌥', '⌘'] : SYSTEM === 'android' ? ['Strg', 'Alt'] : ['Strg', FENSTER, 'Alt'], rechts = apple ? ['⌘', '⌥'] : ['AltGr', MENUE, 'Strg'];
  const T = (t, da) => `<span class="mod${da && /^(⌥|Alt|AltGr)$/.test(t) ? art : ''}">${t}</span>`; return links.map(t => T(t, MAC)).join('') + `<span class="leer${leer}"></span>` + rechts.map(t => T(t, true)).join('');
}
