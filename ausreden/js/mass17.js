// Episode 17, measures only: where things are in the courtyard, shots, who stands where in which picture, light. No imports, so every other file may use it.
// The courtyard stands at the zero of the street, `ortIst()` stays `strasse`: hof17.js puts the whole street away while it is shown.
export const X17 = 660, SET17 = { block: X17, kueche: X17 + 40, haus: X17 + 90, buch: X17 + 140, reihe: X17 + 190, netz: X17 + 230, muenze: X17 + 270, tuch: X17 + 310 };
/* wall, door, socket and nail; the one place she always stands at when she changes a plug: on the left of the socket. Her back hides it all the same, so every change of plugs is shown in dose17 */
export const HOF17 = {
  wand: { x0: -7.4, x1: -.3, z: -1.2 }, tuer: { x: -4.25, b: 1.5, h: 4.35, z: -1.2 }, strich: { x: -3.34, y: 3.3, z: -1.06 }, dose: [-2.55, 2.15, -1.1], nagel: [-1.95, 2.82, -1.02], steckt: { x: -3.5, z: -.35 },
  anrichte: { x: -1.5, z: -.9, h: .95 }, schrank: { x: -4.95, z: -.7 }, kasse: { x: -4.3, z: -.55, h: .72 } /* in the door: the slip grows before the dark, and the nail stays free */, tisch: { x0: -.9, x1: 2.6, lang0: -1.7, lang1: 6.95, h: 1.0, z: 1.7 }, /* the same long table seen from higher up: front edge, back edge of its top, the two rows of plates */ tief: { vorn: 1.0, hinten: 2.2, nah: 1.33, fern: 1.84 }, funktief: [-.14, 1.12, 1.95], platte: 1.12, funk: [-.3, 1.08, 1.86], funknah: [-1.02, 1.62, -.72] /* on a board right beside the socket, only in the picture from close by: its lamp belongs to the plug */, funklang: [-.78, 1.06, 1.9] /* on the cloth, between two plates */, gedeck: .6, turm: 2.15, wanne: [-2.45, 1.62],
  tor: { x0: 2.9, x1: 4.5, z: -1.5 }, zaun: 1.95, leine: { x0: 4.75, x1: 7.9, y: 3.75, z: -1.3 }, muetze: [5.05, 3.66, -1.24], ampel: [3.75, 5.35, -4], uhr: [3.75, 4.3, -3.95]
};
/* camera: position, look-at; the picture is .84 x distance wide and .54 x distance high */
export const SCHUSS17 = {
  hof17: [.5, 3.15, 15.9, .5, 2.95, 0], dose17: [-2.05, 2.24, 2.42, -2.05, 2.27, -1], funk17: [-.6, 2.8, 9.4, -.6, 2.78, 0], haube17: [.35, 2.15, 7.0, .35, 2.15, 1.2], tuer17: [-3.9, 2.95, 9.7, -3.9, 2.85, 0], tor17: [3.5, 2.8, 10.0, 3.5, 2.75, -.8],
  tafel17: [3.2, 5.0, 14.2, 3.2, 3.98, 1.6], /* the 156 letters stand above the heads, her pad lies before the table: everybody a little lower */ lang17: [3.2, 5.3, 14.2, 3.2, 4.28, 1.6], /* the child is near, the fence is far away behind it */ zaun17: [1.75, 2.9, 14.6, 1.75, 3.2, 4], lauf17: [-3.4, 2.5, 7.9, -3.4, 2.25, .2], tritt17: [-2.6, 2.55, 7.6, -2.6, 2.4, 1.2],
  block17: [SET17.block, 2.0, 6.6, SET17.block, 2.28, 0], kueche17: [SET17.kueche, 2.9, 9.4, SET17.kueche, 2.95, 0], haus17: [SET17.haus, 1.75, 8.4, SET17.haus, 1.95, 0], spalt17: [SET17.haus + .35, 2.5, 9.6, SET17.haus + .35, 2.75, 0], buch17: [SET17.buch, 2.0, 7.0, SET17.buch, 2.28, 0],
  /* nearer: the table with everybody at it, she alone with her block, the child alone, she and her refrigerator, and the cash register */
  mitte17: [.35, 2.75, 10.4, .35, 2.6, 1], frau17: [-1.3, 2.2, 6.8, -1.3, 2.1, 1], schreib17: [-.7, 2.2, 6.9, -.7, 2.1, 1], kind17: [1.35, 2.15, 6.6, 1.35, 2.0, 1.2], kuehl17: [-3.75, 2.85, 9.4, -3.75, 2.6, -.5], still17: [-3.72, 2.35, 6.5, -3.72, 2.35, -.4], kasse17: [-2.3, 2.75, 8.0, -2.3, 2.55, -.5], zweie17: [2.0, 2.85, 10.0, 2.0, 2.65, 1],
  /* on the street: child and Opa, child and Kurz with the radio between them. And three pictures that bilder17.js paints */
  duo17: [-1.85, 2.6, 8.4, -1.85, 2.5, 1.1], ruf17: [.25, 2.3, 7.5, .25, 2.2, 1.1], reihe17: [SET17.reihe, 2.9, 10.2, SET17.reihe, 2.9, 0], netz17: [SET17.netz, 2.75, 7.8, SET17.netz, 2.75, 0], muenze17: [SET17.muenze, 2.5, 7.8, SET17.muenze, 2.5, 0], tuch17: [SET17.tuch, 2.5, 7.8, SET17.tuch, 2.5, 0]
};
/* at the long table: those who eat nothing, child and Opa among them, the door in which she reads, the lamp behind the gate, the small lamp, the tub, the line in the book; and the people in the last scene, all of them and Kurz alone */
Object.assign(SCHUSS17, {
  kauen17: [4.7, 3.7, 10.0, 4.7, 3.22, 1.6], paar17: [2.62, 3.5, 11.2, 2.62, 3.04, 1.6], zeit17: [-1.05, 2.5, 8.1, -1.05, 2.4, 1], starr17: [-3.75, 2.45, 6.4, -3.75, 2.3, -.2], hupe17: [4.9, 4.4, 6.6, 4.9, 4.75, -4], glut17: [-.72, 1.9, 5.1, -.72, 1.8, 1.86], ruehr17: [-2.45, 2.25, 6.6, -2.45, 2.1, .85], zeile17: [.9, 2.0, 3.7, .9, 1.55, 1.84],
  runde17: [1.75, 3.45, 12.0, 1.75, 3.2, .6], kurz17: [3.75, 2.85, 8.1, 3.75, 3.15, .6]
});
for (const n in SCHUSS17) SCHUSS17[n].name = n;
export const FERN17 = new Set(['block17', 'kueche17', 'haus17', 'spalt17', 'buch17', 'reihe17', 'netz17', 'muenze17', 'tuch17']), NAH17 = [...FERN17, 'dose17', 'funk17', 'haube17', 'tuer17', 'tritt17', 'frau17', 'schreib17', 'kind17', 'still17', 'duo17', 'ruf17', 'kauen17', 'paar17', 'zeit17', 'starr17', 'hupe17', 'glut17', 'ruehr17', 'zeile17', 'kurz17', 'lauf17'];
/* the radio in the hand of the child, for greift('HELD', ...): beside the mouth, so that it covers neither eye */
export const FUNKARM17 = { L: [.1, 1.2], R: [.5, 1.3] };
/* who stands elsewhere than the script says, x and z (and y, for whoever sits), picture by picture. null: not in this picture. lang: while the long table stands there */
const SITZT = { OPA: -1.05, KURZ: 0, HELD: 0 }, TAFEL = { KURZ: [.3, 1.1, .86], HELD: [1.85, 1.3, 1.12], OPA: [3.42, 1.05, .28], LEHNE: [7.9, -.3, -.5] }, LEER = { HELD: null, OPA: null, KURZ: null, LEHNE: null, RAST: null };
export const PLATZ17 = {
  hof17: { lang: TAFEL }, dose17: { HELD: null, OPA: null, RAST: null, KURZ: null, LEHNE: null }, funk17: { HELD: [1.0, 1.35], OPA: [2.62, -.1], KURZ: null, LEHNE: null, RAST: [HOF17.steckt.x, HOF17.steckt.z] },
  haube17: { HELD: [1.75, 1.0], RAST: [-1.2, .95], OPA: null, KURZ: null, LEHNE: null }, tuer17: { HELD: [-3.34, .1], OPA: [-1.4, .2], RAST: null, KURZ: null, LEHNE: [-4.35, -.2, -.5] }, tor17: { HELD: [1.2, 1.3], OPA: [5.5, -.55], RAST: null, KURZ: null, LEHNE: null },
  tafel17: { ...TAFEL, RAST: null }, mitte17: { KURZ: null, LEHNE: null }, frau17: { HELD: null, OPA: null, KURZ: null, LEHNE: null, RAST: [-1.3, .95] }, schreib17: { HELD: null, OPA: null, KURZ: null, LEHNE: null, RAST: [-.95, .95] }, kind17: { RAST: null, OPA: null, KURZ: null, LEHNE: null, lang: { HELD: [1.35, 1.3, .25] } }, kuehl17: { HELD: null, OPA: null, KURZ: null, LEHNE: null, RAST: [-3.6, 0] }, still17: { HELD: null, OPA: null, KURZ: null, LEHNE: null, RAST: [-3.05, .1] }, zweie17: { KURZ: null, LEHNE: null, RAST: null }, kasse17: { HELD: null, OPA: null, KURZ: null, LEHNE: null },
  duo17: { KURZ: null, LEHNE: null, RAST: null }, ruf17: { OPA: null, LEHNE: null, RAST: null }, lauf17: { HELD: null, OPA: null, KURZ: null, LEHNE: null }, lang17: { ...TAFEL, RAST: null }, zaun17: { HELD: [-.3, 7.5, .62], OPA: [5.5, 3.9], KURZ: null, LEHNE: null, RAST: null }, block17: {}, buch17: {}, haus17: {}, spalt17: {}, kueche17: { HELD: [SET17.kueche + .15, -6.6], OPA: [SET17.kueche + 2.35, -7.6] }
};
Object.assign(PLATZ17, { kauen17: { ...TAFEL, HELD: null, KURZ: null, LEHNE: null, RAST: null }, paar17: { ...TAFEL, KURZ: null, LEHNE: null, RAST: null }, zeit17: { ...LEER, HELD: [.45, 1.2, .2], RAST: [HOF17.wanne[0] - .05, .85] }, starr17: { ...LEER, RAST: [HOF17.tuer.x + .35, -.2] }, hupe17: LEER, glut17: LEER, zeile17: LEER, ruehr17: { ...LEER, RAST: [HOF17.wanne[0] - .05, .85] }, runde17: {}, kurz17: { HELD: null, OPA: null, LEHNE: null, RAST: null } });
for (const n of FERN17) { PLATZ17[n] ??= {}; for (const q of ['HELD', 'OPA', 'RAST', 'KURZ', 'LEHNE']) if (!(q in PLATZ17[n])) PLATZ17[n][q] = null; }
/* the long table in the pictures in which it stands full size (TIEF17). Two clear rows: six in front, each behind a plate of his own (child, Opa and Kurz are figures, see TAFEL; three guests), behind them six more, a whole head higher and exactly in the gaps. x, how much higher, z. The rest of the fourteen are sleeves at the edge, and Lehne, who never sits */
export const TIEF17 = new Set(['tafel17', 'lang17', 'kauen17', 'paar17', 'hof17']);
export const SITZE17 = [[-1.12, 0, 1.0], [4.86, 0, 1.0], [6.16, 0, 1.0], [-.42, 1.42, .2], [1.06, 1.72, .2], [2.66, 1.76, .2], [4.36, 1.56, .2], [5.56, 1.4, .2], [6.8, 1.34, .2]];
/* the one that is pushed away */ export const SCHIEBT17 = 6.16;
/* fourteen plates: a row for those who sit behind them, a nearer one in between */
export const TIEFTELLER17 = { fern: [-1.12, .3, 1.85, 3.42, 4.86, 6.16], nah: [-1.02, .86, 1.82, 2.78, 3.74, 4.7, 5.62, 6.5] };
/* the nine plates of the long table */ export const /* the first one is smaller: the radio stands beside it */ TELLER17 = [-1.28, -.1, .9, 1.95, 2.95, 3.95, 4.9, 5.75, 6.55];
/* Three times of this morning, scene by scene: pink with long shadows at eight, gold at nine, clear at ten. Red belongs to the lamp behind the gate alone, amber to the small lamp of the radio */
/* the hour on the watch at the lamp */ export const STUNDE17 = { frueh: 8, gold: 9, klar: 10 };
export const ZEIT17 = { gasthof: 'frueh', kalt: 'gold', zahlen: 'gold', halb: 'gold', dasselbe: 'klar', gaestebuch: 'klar', sechs: 'klar' };
/* sky from top to bottom, colour over everything far away, colour over wall and fence (quieter than the figures), shadows: length to the left, to the front, colour. ton: what the lamps are mixed with, and how much */
export const TAG17 = {
  frueh: { himmel: ['#6f7fc4', '#f19a9c', '#ffd9a0'], sonne: '255,214,150', fern: '#e8a8a0', hinten: '#efd2cc', lang: 3.3, vor: 1.5, schatten: 'rgba(70,28,74,.42)', ton: { himmel: ['#ffd6c8', '#a27a92', .62], warm: ['#ff9d62', .6], kalt: ['#a79be8', .75], spot: ['#ffd2b0', .6] } },
  gold: { himmel: ['#3f8ec6', '#8fd0cf', '#ffe3a0'], sonne: '255,232,160', fern: '#eee2b4', hinten: '#f4e8cc', lang: 2.2, vor: 1.15, schatten: 'rgba(48,40,62,.36)', ton: { himmel: ['#fff0cf', '#a8987c', .6], warm: ['#ffc166', .6], kalt: ['#9fc4e0', .5], spot: ['#ffe6b4', .6] } },
  klar: { himmel: ['#2f86cf', '#7cc8ec', '#d8f2ee'], sonne: '255,250,220', fern: '#f4fff4', hinten: '#f2f2ea', lang: 1.15, vor: .8, schatten: 'rgba(30,48,58,.34)', ton: { himmel: ['#ffffff', '#b4b6a4', .6], warm: ['#fff0c4', .5], kalt: ['#bfe0ff', .5], spot: ['#fff7e0', .5] } }
};
export const LICHT17 = {
  hof: { himmel: ['#ffffff', '#c9c6ac', 3.0], warm: ['#fff0c4', 20, 4.4, 4.6, 4.4], kalt: ['#dfeefa', 6, -4.2, 4.6, 4.4], spot: ['#fff3d0', 20], bg: '#141d2a' },
  nah: { himmel: ['#ffffff', '#c9c6ac', 2.95], warm: ['#fff0c4', 8, 3.2, 3.8, 4.0], kalt: ['#dfeefa', 4, -3.4, 4.0, 4.0], spot: ['#fff3d0', 14], bg: '#141d2a' },
  /* warm as long as the lamp of the radio is on, clearly cooler and darker the moment it is gone */
  funk: { himmel: ['#fff0cc', '#b89a68', 2.5], warm: ['#ffb84e', 15, 1.6, 2.8, 4.4], kalt: ['#f0dcb0', 4, -3.4, 4.0, 4.0], spot: ['#ffdf9c', 17], bg: '#141d2a' },
  stumm: { himmel: ['#c9dcf2', '#6d7f98', 2.25], warm: ['#dfe8f4', 4, 1.6, 3.6, 4.2], kalt: ['#a9c8ec', 9, -3.4, 4.0, 4.0], spot: ['#dbe8f6', 11], bg: '#141d2a' },
  kueche: { himmel: ['#fff8ec', '#c8b894', 3.1], warm: ['#ffe0a0', 18, 2.6, 4.2, -3.2], kalt: ['#dfeefa', 6, -2.4, 4, -3.4], spot: ['#ffeecb', 14], bg: '#141d2a' },
  set: { himmel: ['#ffffff', '#d2cab4', 2.9], warm: ['#fff0c4', 8, 2.2, 4.0, 4.6], kalt: ['#dfeefa', 4, -3.4, 4.0, 4.4], spot: ['#fff3d0', 13], bg: '#141d2a' }
};
