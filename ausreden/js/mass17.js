// Episode 17, measures only: where things are in the courtyard, shots, who stands where in which picture, light. No imports, so every other file may use it.
// The courtyard stands at the zero of the street, `ortIst()` stays `strasse`: hof17.js puts the whole street away while it is shown.
export const X17 = 660, SET17 = { block: X17, kueche: X17 + 40, haus: X17 + 90, buch: X17 + 140 };
/* wall, door, socket and nail; the one place she always stands at when she changes a plug: on the left of the socket, so that her back never hides it */
export const HOF17 = {
  wand: { x0: -7.4, x1: -.3, z: -1.2 }, tuer: { x: -4.25, b: 1.5, h: 4.35, z: -1.2 }, strich: { x: -3.34, y: 3.3, z: -1.06 }, dose: [-2.55, 2.15, -1.1], nagel: [-1.95, 2.82, -1.02], steckt: { x: -3.5, z: -.35 },
  anrichte: { x: -1.5, z: -.9, h: .95 }, schrank: { x: -4.95, z: -.7 }, kasse: { x: -1.5, z: -.84, h: .95 }, tisch: { x0: -.9, x1: 2.6, lang0: -1.6, lang1: 7.0, h: 1.0, z: 1.7 }, platte: 1.12, funk: [-.3, 1.08, 1.86], funknah: [-.72, 1.02, 1.5] /* beside the socket, in the picture from close by: its lamp belongs to the plug */, funklang: [-1.25, 1.08, 1.86], gedeck: .6, turm: 2.15, wanne: [-2.45, 1.62],
  tor: { x0: 2.9, x1: 4.5, z: -1.5 }, zaun: 1.95, leine: { x0: 4.75, x1: 7.9, y: 3.75, z: -1.3 }, muetze: [5.05, 3.66, -1.24], ampel: [3.75, 5.35, -4], uhr: [3.75, 4.3, -3.95]
};
/* camera: position, look-at; the picture is .84 x distance wide and .54 x distance high */
export const SCHUSS17 = {
  hof17: [.5, 3.15, 15.9, .5, 2.95, 0], dose17: [-1.85, 2.2, 5.0, -1.85, 2.24, -1], funk17: [-.6, 2.8, 9.4, -.6, 2.78, 0], haube17: [.35, 2.15, 7.0, .35, 2.15, 1.2], tuer17: [-3.9, 3.1, 8.9, -3.9, 3.05, 0], tor17: [3.5, 2.8, 10.0, 3.5, 2.75, -.8],
  tafel17: [1.75, 3.35, 14.6, 1.75, 2.85, 1], zaun17: [1.7, 2.9, 10.0, 1.7, 3.25, 0], tritt17: [-2.6, 2.55, 7.6, -2.6, 2.4, 1.2],
  block17: [SET17.block, 2.0, 6.6, SET17.block, 2.28, 0], kueche17: [SET17.kueche, 2.9, 9.4, SET17.kueche, 2.95, 0], haus17: [SET17.haus, 2.6, 10, SET17.haus, 2.88, 0], buch17: [SET17.buch, 2.0, 7.0, SET17.buch, 2.28, 0]
};
for (const n in SCHUSS17) SCHUSS17[n].name = n;
export const FERN17 = new Set(['block17', 'kueche17', 'haus17', 'buch17']), NAH17 = [...FERN17, 'dose17', 'funk17', 'haube17', 'tuer17', 'tritt17'];
/* the radio in the hand of the child, for greift('HELD', ...): beside the mouth, so that it covers neither eye */
export const FUNKARM17 = { L: [.1, 1.2], R: [.5, 1.3] };
/* who stands elsewhere than the script says, x and z (and y, for whoever sits), picture by picture. null: not in this picture. lang: while the long table stands there */
const SITZT = { OPA: -1.05, KURZ: 0, HELD: 0 }, TAFEL = { KURZ: [-.1, 1.1], HELD: [1.95, 1.3], OPA: [3.95, 1.05, SITZT.OPA], LEHNE: [6.75, -.2] };
export const PLATZ17 = {
  hof17: { lang: { ...TAFEL, LEHNE: [5.95, -.3] } }, dose17: { HELD: null, OPA: null, RAST: null, KURZ: null, LEHNE: null }, funk17: { HELD: [1.0, 1.35], OPA: [2.62, -.1], KURZ: null, LEHNE: null, RAST: [HOF17.steckt.x, HOF17.steckt.z] },
  haube17: { HELD: [1.75, 1.0], RAST: [-1.2, .95], OPA: null, KURZ: null, LEHNE: null }, tuer17: { HELD: [-3.34, .1], OPA: [-1.4, .2], RAST: null, KURZ: null, LEHNE: [-4.35, -.2, -.5] }, tor17: { HELD: [1.2, 1.3], OPA: [5.5, -.55], RAST: null, KURZ: null, LEHNE: null },
  tafel17: { ...TAFEL, RAST: [HOF17.wanne[0] - .05, .85] }, zaun17: { HELD: [1.0, 3.4], OPA: [5.0, .1], KURZ: [-1.45, .9], LEHNE: null, RAST: null }, block17: {}, buch17: {}, haus17: {}, kueche17: { HELD: [SET17.kueche + .15, -6.6], OPA: [SET17.kueche + 2.35, -7.6] }
};
for (const n of FERN17) for (const q of ['HELD', 'OPA', 'RAST', 'KURZ', 'LEHNE']) if (!(q in PLATZ17[n])) PLATZ17[n][q] = null;
/* the seats at the long table: x, height above sitting, z. Front row, then the bench behind it in the gaps */
export const SITZE17 = [[-1.12, 0, 1.0], [.9, 0, 1.0], [2.98, 0, 1.0], [4.92, 0, 1.0], [5.9, 0, 1.0], [6.9, 0, 1.0], [-.62, .62, .3], [.4, .62, .3], [3.42, .62, .3], [4.42, .62, .3], [5.42, .62, .3], [6.4, .62, .3]];
/* the nine plates of the long table */ export const TELLER17 = [-1.1, -.1, .9, 1.95, 2.95, 3.95, 4.9, 5.75, 6.55];
/* fresh, light green. No blue, no grey; red belongs to the lamp behind the gate alone, amber to the small lamp of the radio */
export const LICHT17 = {
  hof: { himmel: ['#fdffff', '#dcebdd', 3.75], warm: ['#fff6da', 22, 4.4, 4.6, 4.4], kalt: ['#dff5dc', 7, -4.2, 4.6, 4.4], spot: ['#fff3c8', 22], bg: '#16281a' },
  nah: { himmel: ['#fdffff', '#dcebdd', 3.5], warm: ['#fff1c8', 9, 3.2, 3.8, 4.0], kalt: ['#dff5dc', 5, -3.4, 4.0, 4.0], spot: ['#fff3c8', 16], bg: '#16281a' },
  /* warm as long as the lamp of the radio is on, one step cooler the moment it is gone */
  funk: { himmel: ['#fff8dc', '#d6d2a4', 3.2], warm: ['#ffd489', 12, 1.6, 2.8, 4.4], kalt: ['#e9f0c8', 4, -3.4, 4.0, 4.0], spot: ['#ffe9b0', 17], bg: '#16281a' },
  stumm: { himmel: ['#eaf6ea', '#b2cbb6', 2.95], warm: ['#eef4d8', 5, 1.6, 3.6, 4.2], kalt: ['#cfe8da', 7, -3.4, 4.0, 4.0], spot: ['#eaf3dc', 12], bg: '#16281a' },
  kueche: { himmel: ['#fffff4', '#dbe6cc', 4.4], warm: ['#fff0c0', 16, 2.6, 4.2, -3.2], kalt: ['#e6f5e0', 6, -2.4, 4, -3.4], spot: ['#fff6dc', 14], bg: '#16281a' },
  set: { himmel: ['#fffff4', '#dbe6cc', 3.5], warm: ['#fff0c0', 8, 2.2, 4.0, 4.6], kalt: ['#e6f5e0', 5, -3.4, 4.0, 4.4], spot: ['#fff6dc', 14], bg: '#16281a' }
};
