// What somebody sees who cannot play right now: the two films, pictures from the running play, and a taster to type on a phone. Used by the phone poster and the first visit (main.js) and by erwachsene.html.
// The films are not in this repository. They lie in filme/ on the server and are put there by hand (werkzeug/filme-hochladen.sh). Without them there is a picture instead.
import { kennung } from './skript.js';
const V = new URL(import.meta.url).search, MEDIEN = '?v=0.10.0'; // MEDIEN: as in ton.js, which must not be loaded here
const el = (tag, cls = '', t = '') => { const e = document.createElement(tag); if (cls) e.className = cls; e.textContent = t; return e; };
const foto = (datei, alt, b, h) => { const i = el('img'); i.width = b; i.height = h; i.alt = alt; i.loading = 'lazy'; i.src = `bilder/${datei}.webp${V}`; return i; };

/* n: raise it when the film changes, browsers keep the old one for a year */
export const FILME = {
  kinder: { n: 1, titel: 'Der Film zum Spiel, 78 Sekunden', alt: 'Ein Kind im Laken steht zwischen den Statuen im Scheinwerferlicht. Darüber steht: Dass das ein Kind ist!' },
  eltern: { n: 1, titel: 'Der Film für Erwachsene, 95 Sekunden', alt: 'Die Nachtwache fragt: „Und wem gehören Sie?“ Getippt wird: „Niemandem. Ich bin ein freier Mantel.“' }
};
export function film(name) {
  const { n, titel, alt } = FILME[name], f = el('figure', 'film'), v = el('video'), q = el('source'); v.controls = true; v.preload = 'none'; v.playsInline = true; v.width = 1280; v.height = 720; v.poster = `bilder/film-${name}.webp${V}`; v.setAttribute('aria-label', titel);
  q.src = `filme/${name}.mp4?v=${n}`; q.type = 'video/mp4'; q.onerror = () => { v.replaceWith(foto('film-' + name, alt, 1280, 720)); f.querySelector('figcaption').remove(); }; v.append(q); f.append(v, el('figcaption', '', titel)); return f;
}
/* Short dialogues with the recorded voices: [who speaks, text], or only the text that is typed. pruefen.mjs checks that the recordings exist */
export const HOERPROBEN = {
  'blick-mantel': [['BRÖMMEL', 'Moment. Mäntel reden nicht.'], 'Ich schon. Aber nur bei Regen.', ['BRÖMMEL', 'Und wem gehören Sie?'], 'Niemandem. Ich bin ein freier Mantel.', ['BRÖMMEL', 'Beneidenswert. Ich bin fest angestellt.']],
  'blick-dino': [['AUDIOGUIDE', 'Seit wann?', 'Dino'], 'Schon seit 66 Millionen Jahren.', ['AUDIOGUIDE', 'Das hätte man mir auch mal sagen können.', 'Dino'], 'Das ist nicht so wichtig - das steht nur in Klammern.', ['AUDIOGUIDE', 'Ich bin ausgestorben, und es ist nicht so wichtig?', 'Dino']],
  'blick-wort': [['SCHACHT', 'Ist das Ihr Pferd?'], 'Das ist wirklich mein Pferd.', ['SCHACHT', 'Es bellt.'], 'Es lernt gerade eine Fremdsprache, wirklich.', ['SCHACHT', 'Und warum hebt es am Baum das Bein?'], 'Es nimmt den Unterricht wirklich ernst.', ['SCHACHT', 'Unschuldig. Und richtig geschrieben.']]
};
const aufnahme = (wer, text) => `stimmen/${kennung(wer, text)}.mp3${MEDIEN}`, NAMEN = { BRÖMMEL: 'Nachtwache', SCHACHT: 'Direktorin' }, dauer = ms => new Promise(r => setTimeout(r, ms));
let laeuft = null; // only one dialogue at a time
function hoerprobe(zeilen) {
  const d = el('div', 'hoerprobe'), k = el('button', '', 'Anhören'), L = el('div', 'dialog'), ton = new Audio(); k.type = 'button'; d.append(k, L); L.setAttribute('aria-live', 'polite'); let dran = 0;
  const halt = () => { dran++; ton.pause(); laeuft = null; k.textContent = 'Nochmal anhören'; };
  k.onclick = async () => {
    if (laeuft === halt) return halt(); laeuft?.(); laeuft = halt; const ich = ++dran, noch = () => ich === dran; k.textContent = 'Anhalten'; L.replaceChildren();
    for (const z of zeilen) {
      if (!noch()) return; if (typeof z === 'string') { const p = el('p', 'getippt'); L.append(p); for (const c of z) { p.textContent += c; await dauer(c === ' ' ? 75 : 48); if (!noch()) { p.textContent = z; return; } } await dauer(350); continue; }
      const p = el('p'); p.append(el('b', '', (z[2] ?? NAMEN[z[0]]) + ': '), z[1]); L.append(p); ton.src = aufnahme(z[0], z[1]); let klang = false;
      const zuEnde = new Promise(r => { ton.onended = ton.onerror = ton.onpause = r; }); try { await ton.play(); klang = true; } catch { /* no sound: it is read instead */ } await (klang ? zuEnde : dauer(400 + z[1].length * 55)); await dauer(250);
    }
    if (noch()) halt();
  }; return d;
}
/* [picture, what is in it, caption] */
const BLICKE = [
  ['blick-mantel', 'Die Nachtwache fragt: „Und wem gehören Sie?“ Darunter steht ein halb getippter Satz: „Niemandem. Ich bin ein freier Mantel.“', 'Die Nachtwache fragt, die Antwort wird getippt. Oft stehen zwei zur Wahl.'],
  ['blick-dino', 'Der Dino sagt: „Das hätte man mir auch mal sagen können.“ Getippt wird: „Das ist nicht so wichtig - das steht nur in Klammern.“', 'Der Dino liest zum ersten Mal sein eigenes Schild. Da steht, dass er ausgestorben ist.'],
  ['blick-ampel', 'An einer Baustellenampel wird ins Funkgerät getippt: „Wir haben Zeit. Ihr dürft gern zuerst.“', 'Zweiter Akt, an einer roten Ampel: ein höflicher Satz ins Funkgerät, und danach will niemand mehr zuerst fahren.'],
  ['blick-verhoer', 'Die Nachtwache fragt: „Wer hat den Kuchen gegessen?“ Zwei Antworten stehen zur Wahl.', 'Das Verhör ist zum Weiterüben da und hat kein Ende. Jede Ausrede kommt in die Akte und darf sich später nicht widersprechen. Wie viel Zeit bleibt, richtet sich nach dem eigenen Tipptempo.'],
  ['blick-wort', 'Das Wort „wirklich“ sitzt als Zeuge vor der Direktorin. Sie sagt: „Es bellt.“ Getippt wird: „Es lernt gerade eine Fremdsprache, wirklich.“', 'Im Verhör sagt zwischendurch ein Wort als Zeuge aus, bevorzugt eines, das zuletzt oft danebenging. Nach einem Freispruch wird es erst nach Tagen wieder vorgeladen.'],
  ['blick-ausstellung', 'Eine Karte: „Eine Frage noch. Das E wurde 8-mal verfehlt. Wie erklärst du das?“ Zur Wahl steht zum Beispiel: „Die Katze lag auf der Tastatur.“', 'Das Spiel merkt sich, welche Buchstaben oft danebengehen. Das Museum verlangt dann eine Erklärung.']
];
export const FADEN = 'In jeder Folge versteht jemand etwas falsch oder nimmt es zu wörtlich. Mal hilft das beim Herausreden, mal macht es alles schlimmer.';
export function blicke() { const d = el('div', 'blicke'); for (const [datei, alt, text] of BLICKE) { const f = el('figure'); f.append(foto(datei, alt, 1200, 750), el('figcaption', '', text)); if (HOERPROBEN[datei]) f.append(hoerprobe(HOERPROBEN[datei])); d.append(f); } return d; }

/* The taster: the opening of episode 1 with the keyboard of the phone. An invisible input lies over the paper strip. Phones complete and replace whole words, so what counts is how far the text in the field agrees with the sentence. Capitals are given for free here */
export const PROBE = [['Halt! Wer ist da?', 'Niemand.'], ['Niemand? Und wer hat das gesagt?', 'Ich bin nur eine Statue.'], ['Statuen reden nicht.', 'Ich schon. Aber nur nachts.']]; export const SCHLUSS = 'Diese Statue kenne ich nicht.';
/* the way behind the scenes: the watchman says there is nothing, and one excuse gets everybody in */
export const EINGANG = [['Halt! Da hinten ist nichts.', 'Dann störe ich ja keinen.']], HEREIN = 'Stimmt auch wieder.', HINTEN = 'kulissen.html';
export function kostprobe(PROBE_ = PROBE, SCHLUSS_ = SCHLUSS, danach) {
  const k = el('div', 'kostprobe'), b = el('div', 'buehnchen'), s = el('p', 'sagt'), z = el('label', 'satz'), t = el('span'), i = el('input'), h = el('p', 'hilfe', 'Tipp auf den gelben Zettel und schreib den Satz ab.'), ton = new Audio(); let nr = 0, da = 0, los = false;
  const sprich = () => { const u = nr < PROBE_.length ? PROBE_[nr][0] : SCHLUSS_; ton.src = aufnahme('BRÖMMEL', u); ton.play().catch(() => { }); };
  const zeig = () => { const soll = PROBE_[nr][1]; t.replaceChildren(el('b', '', soll.slice(0, da)), el('i', '', soll.slice(da, da + 1)), soll.slice(da + 1)); i.setAttribute('aria-label', 'Abschreiben: ' + soll); }, runde = () => { s.textContent = PROBE_[nr][0]; da = 0; i.value = ''; zeig(); };
  Object.assign(i, { type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: false, enterKeyHint: 'done' }); i.setAttribute('autocorrect', 'off'); s.setAttribute('aria-live', 'polite');
  i.onfocus = () => { h.textContent = 'Groß und klein ist hier egal, im Spiel nicht.'; if (!los) { los = true; sprich(); } if (!danach) setTimeout(() => k.scrollIntoView({ block: 'start', behavior: 'smooth' }), 350); }; // after the keyboard has come up
  i.oninput = () => {
    if (nr >= PROBE_.length) return; const soll = PROBE_[nr][1], hat = i.value.trimStart(), gleich = (x, y) => x.toLowerCase() === y.toLowerCase(); let n = 0; while (n < hat.length && n < soll.length && gleich(hat[n], soll[n])) n++;
    const falsch = n < hat.length && n < soll.length; da = n; if (falsch) { i.value = soll.slice(0, n); z.classList.remove('falsch'); void z.offsetWidth; z.classList.add('falsch'); } zeig(); if (n < soll.length) return;
    nr++; if (nr < PROBE_.length) { runde(); return sprich(); }
    s.textContent = SCHLUSS_; sprich(); i.blur(); z.remove(); if (danach) { h.textContent = ''; return danach(ton); } h.textContent = 'Und jetzt? Weiter geht es am Laptop. Da gibt es die ganze Bühne, Ton und eine richtige Tastatur.'; h.classList.add('schluss');
  };
  for (const e of ['keydown', 'keyup']) k.addEventListener(e, x => x.stopPropagation()); // the poster waits for a key of a real keyboard
  b.append(foto('kost-1', 'Ein Nachtwächter leuchtet mit der Taschenlampe. Im Dunkeln steht ein Kind.', 800, 500), s); z.append(t, i); k.append(b, z, h); runde(); return k;
}
/* While such a sheet is open no key reaches the play, not even when the focus has got lost, for example with a film that did not arrive */
const stumm = d => { const weg = x => { if (!d.contains(x.target)) x.stopImmediatePropagation(); }, E = ['keydown', 'keyup']; for (const e of E) { d.addEventListener(e, x => x.stopPropagation()); window.addEventListener(e, weg, true); } d.addEventListener('close', () => E.forEach(e => window.removeEventListener(e, weg, true))); return d; }, knopf = (cls, t, f) => { const b = el('button', cls, t); b.type = 'button'; b.onclick = () => { b.blur(); f(); }; return b; };
/* the film on its own sheet, over the first page of a laptop */
export function kino(name) {
  const d = stumm(el('dialog', 'kino')), f = film(name); d.onclose = () => d.remove(); d.setAttribute('aria-label', FILME[name].titel); d.append(f, knopf('', 'Schließen', () => d.close())); document.body.append(d); d.showModal(); f.querySelector('video')?.play().catch(() => { });
}
/* A small crooked sign at the edge of the curtain, and once more under the long pages. It says that there is nothing here */
export function nichts() { const b = knopf('nichts', 'Hier ist nichts.', hintereingang); b.setAttribute('aria-label', 'Hier ist nichts. (Hinter die Kulissen)'); return b; }
export function hintereingang() {
  const d = stumm(el('dialog', 'kino eingang')), a = el('a', '', 'Ich arbeite hier.'); let hin = false; const los = () => { if (!hin) { hin = true; location.href = HINTEN; } };
  a.href = HINTEN; d.setAttribute('aria-label', 'Hinter die Kulissen'); const unten = el('p', 'unten'); unten.append(knopf('', 'Schon gut', () => d.close()), a);
  d.append(kostprobe(EINGANG, HEREIN, ton => { unten.remove(); ton.onended = () => setTimeout(los, 250); setTimeout(los, 2600); }), unten); d.onclose = () => { d.querySelectorAll('audio').forEach(x => x.pause()); d.remove(); }; document.body.append(d); d.showModal(); d.querySelector('input').focus();
}
/* a small framed picture that opens a film, beside the first page where the window is wide enough */
export function kinobild(name, titel) { const b = knopf('kinobild ' + name, '', () => kino(name)); b.append(foto('film-' + name, '', 1280, 720), el('i'), el('span', '', titel)); return b; }
/* Everything for a visitor at a computer on one long sheet that comes up from below: both films, the pictures, the dialogues */
export function vorschau() {
  if (document.querySelector('dialog.vorschau')) return; const d = stumm(el('dialog', 'vorschau')), i = el('div', 'innen'), F = el('div', 'filme'), a = el('a', '', 'Fragen und Antworten für Erwachsene'), zu = () => { d.classList.add('zu'); setTimeout(() => d.close(), matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 320); };
  a.href = 'erwachsene.html'; for (const [n, t] of [['kinder', 'Der Film zum Spiel'], ['eltern', 'Der Film für Erwachsene']]) { const x = el('section'); x.append(el('h2', '', t), film(n)); F.append(x); }
  d.oncancel = e => { e.preventDefault(); zu(); }; d.onclose = () => { laeuft?.(); d.remove(); }; d.setAttribute('aria-label', 'Vorschau'); i.append(knopf('zurueck', '↑ Zurück ins Theater', zu), F, el('h2', '', 'So geht es zu'), el('p', '', FADEN), blicke(), a, knopf('zurueck', '↑ Zurück ins Theater', zu), nichts()); d.append(i); document.body.append(d); d.showModal(); d.scrollTop = 0;
}
/* On the phone the title scrolls with the page, and iPhones let the page be pulled down beyond its beginning. Threads inside the page are cut off there. So they hang on a sheet of their own behind it and follow the letters */
export function faeden(seite) {
  const d = el('div', 'faeden'); d.setAttribute('aria-hidden', 'true'); seite.before(d); let L = []; const zieh = () => { for (const [f, y] of L) f.style.height = Math.max(0, y - seite.scrollTop) + 'px'; };
  const miss = () => { d.replaceChildren(); const o = seite.getBoundingClientRect(); L = [...seite.querySelectorAll('.titel .bst')].map(b => { const r = b.getBoundingClientRect(), f = el('i'); f.style.left = r.left + r.width / 2 - o.left + 'px'; d.append(f); return [f, r.top - o.top + seite.scrollTop + r.height * .4]; }); zieh(); };
  seite.addEventListener('scroll', zieh, { passive: true }); new ResizeObserver(miss).observe(seite.querySelector('.titel')); miss();
  /* the slip of the finger in the title: it hangs long enough to be noticed, waits while the title is scrolled away, and a tap puts it right as well. Its thread goes up and brings the right letter down */
  const t = seite.querySelector('.titel'), tausch = () => { clearInterval(uhr); if (!t.falsch) return; const n = [...t.querySelectorAll('.bst')].findIndex(b => b.querySelector('.schief')); L[n]?.[0].classList.add('tauscht'); t.richtig(); setTimeout(miss, 1000); }; let da = 0;
  const uhr = setInterval(() => { if (!t.isConnected || !t.falsch) return clearInterval(uhr); if (seite.scrollTop < 60 && !document.hidden && ++da >= 12) tausch(); }, 250); t.addEventListener('click', tausch);
}
