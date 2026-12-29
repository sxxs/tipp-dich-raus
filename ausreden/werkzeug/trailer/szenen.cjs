/* The scenes of the trailers as short scripts, written like folgen/*.txt. Their sentences are spoken by the recordings of the game, so they have to stay word for word.
   tempo: ms per key, atem: pause before the first key, lesen: pause before an answer is chosen, wahl: beginning of the answer to take, max: longest duration in seconds,
   abSatz: filming begins when this sentence is to be typed, stock and falsch: see aufnehmen.cjs,
   leise: without the music of the game (then the cut lays its own under it), merk: what the player did before */
const fs = require('fs'), GROSS = { dpr: 1.5, leise: true, pegel: { fx: .55 }, css: '.blase { font-size: 2.75vw !important; max-width: 40vw !important; } #hinweis { font-size: 2vw !important; } .streifen.lang { font-size: 3.05vw !important; }' }; // letters that can still be read on a phone
const UEBEN = { tempo: 66, atem: 320, pegel: { fx: .55, stimme: 0 }, css: GROSS.css + ' .blase { visibility: hidden; } #tippen { bottom: 21vh !important; } #tasten { bottom: 38vh !important; } #hinweis { bottom: 34vh !important; }' }; // the narrator speaks and has his subtitles below
const aus = (folge, id) => ({ folge, skript: '== ' + id + fs.readFileSync(`${__dirname}/../../folgen/folge-${folge}.txt`, 'utf8').split(`\n== ${id}`)[1].split('\n== ')[0] + '\n' }); // a scene of an episode, word for word
module.exports = {
  // parents: the coat and the guard. dpr 1.5: the stage fills a picture of 1920 x 1080
  mantel: { ...GROSS, folge: 1, max: 40, tempo: 62, atem: 200, merk: ['mantel'], skript: `== mantel x
@ort garderobe
@kostuem mantel umgezogen
@auf HELD 2.15 sofort
@schuss zwei sofort
@licht 1.9 2.1 .3 .75
@vorhang auf
@warte .5
@film sprich eltern-grund .25
@schuss held
@licht -.6 2.5 .24 .9
@film sprich eltern-museum -1.4
@film blick -1 0
@licht 2.15 2.3 .3 1
@warte 1.75
@film sprich eltern-schriftlich .4
@film blick 0 0
@schuss zwei
@auf BRÖMMEL -2.7
@licht 0 2.1 .42 1
BRÖMMEL (prueft): Hallo? Ist hier jemand?
> Nein. Hier hängen nur Mäntel. | luege ohne
@warte .4
BRÖMMEL (glaubt): Dann ist ja gut.
@warte .2
BRÖMMEL (prueft): Und wem gehören Sie?
> Niemandem. Ich bin ein freier Mantel. | luege ohne
@schuss npc
@warte .6
BRÖMMEL (traurig): Beneidenswert. Ich bin fest angestellt.
@stille
@warte 9
` },
  // parents: alone among the coats, the mother is at the door
  wach: { ...GROSS, folge: 1, max: 16, tempo: 84, atem: 200, nach: 2, merk: ['mantel'], skript: `== wach x
@ort garderobe
@kostuem mantel umgezogen
@auf HELD 2.15 sofort
@schuss held sofort
@licht 1.9 2.1 .3 .8
@vorhang auf
@warte 1
@film sprich eltern-immernoch -.3
@film blick -1.1 .1
@warte .8
@film blick .5 -.5
@warte .5
@film blick 0 0
> Nein. Hier hängen nur Mäntel. | ohne
@film blick -1.1 .1
@warte .9
@film sprich eltern-gut .5
@film blick 0 0
@warte 2.5
` },
  // parents: what is typed. Real scenes of the episodes, filmed from the moment the sentence appears
  satz: { ...GROSS, ...UEBEN, ...aus(1, 'keller'), abSatz: 'Dafür bin ich nicht', max: 4 },
  funk: { ...GROSS, ...UEBEN, ...aus(13, 'freigabe'), abSatz: 'Drüben, bitte kommen!', max: 3.6 },
  buerste: { ...GROSS, ...UEBEN, ...aus(3, 'depot'), abSatz: 'Dinozahnbürstenhalter', max: 4 },
  wurst: { ...GROSS, ...UEBEN, ...aus(5, 'diktat'), abSatz: 'Er frisst nichts mehr', max: 6, stock: [['Er frisst', 50, 1500]] },
  // parents: looks for a big K until the game shows the key
  gruppe: { ...GROSS, ...UEBEN, ...aus(7, 'foto'), abSatz: 'Die Großen', max: 11, tempo: 80, stock: [['Die Großen', 38, 3100]] },
  // parents: does not find the r
  patzer: { ...GROSS, ...UEBEN, ...aus(1, 'keller'), abSatz: 'Das war ich nicht.', max: 5, falsch: [['Das war', 6, 'ete']] },
  // children: the narrator gives the child away and has to talk himself out. One take, ends after the title
  petzt: { folge: 1, max: 75, tempo: 88, atem: 220, leise: true, skript: `== petzt x
@ort saal
@kostuem aus
@schuss dino sofort
@licht .2 3.4 .16 .35
@vorhang auf
@film marke anfang
@film schrift Eine Nacht.
@film sprich kinder-nacht .35
@film marke museum
@film schrift Ein Museum.
@schuss fern sofort
@licht -.5 3 .5 .55
@film sprich kinder-museum .35
@film marke kind
@film leer
@auf HELD 2.15 sofort
@schuss held sofort
@licht 2.15 2.3 .2 .5
@film schrift Und ein Kind,
@warte 1.45
@film dazu |von dem niemand
@warte 2.05
@film dazu |etwas weiss!
@film warte kinder-kind 3.5
@auf BRÖMMEL -2.75 sofort
@film leer
@schuss zwei sofort
@film marke schnitt1
@licht .6 4.4 .2 .6
@warte 1.35
BRÖMMEL (neutral): Jetzt weiß ich es.
@licht -.6 3.2 .13 .5
BRÖMMEL (streng): Wo ist das Kind?
@licht 2.15 2.3 .2 .6
@held schreck
@film marke pauke
@film klein Erwischt!|Schnell, tipp das:
@film sprich kinder-schnell
@film tasten
@film zettel Du tippst!
> Ich bin nur eine Statue. | verkleidung milde ohne
@film zettel aus
@film leer
BRÖMMEL (prueft): Statuen reden nicht.
> Ich schon. Aber nur nachts. | milde ohne
@film tasten aus
BRÖMMEL (glaubt): Dann ist ja gut.
@film schwarz
@film marke jubel
@film karte Er hat es|geglaubt!
@film sprich kinder-geglaubt .3
@film leer
@film schwarz aus
@film marke bild1
@film bild 5|Ein Dino!|Er ist undicht.
@film sprich kinder-dino .15
@film unterzeile
@film sprich kinder-undicht .3
@film marke bild2
@film bild 10|Eine Statue!|Sie hat Fieber.
@film sprich kinder-statue .15
@film unterzeile
@film sprich kinder-fieber .3
@film marke bild3
@film bild 8|Eine Decke!|Sie hat ein Loch.
@film sprich kinder-decke .15
@film unterzeile
@film sprich kinder-loch .25
@film marke sturm
@film bild 2
@film schrift Und niemand,
@warte 0.41
@film bild 3
@warte 0.41
@film bild 4
@warte 0.33
@film schrift niemand
@warte 0.08
@film bild 6
@warte 0.41
@film bild 7
@warte 0.16
@film schrift darf erfahren,
@warte 0.25
@film bild 9
@warte 0.41
@film bild 11
@warte 0.41
@film bild 12
@warte 0.13
@film schrift dass das|ein Kind ist!
@warte 0.28
@film bild 13
@warte 0.41
@film bild 14
@warte 0.41
@film bild 16
@warte 0.41
@film bild 15
@warte 0.69
@film leer
@film bild aus
@film marke schnitt2
@held neutral
@licht -.2 2.6 .5 .8
@warte 1.35
BRÖMMEL (stutzt): Wer schreit hier so?
@licht 2 2.7 .26 .8
@film tasten
> Das war der Kaiser. Der redet auch nur nachts. | milde ohne
@film tasten aus
@licht 4.1 2.6 .26 .8
@warte .5
BRÖMMEL (froh): Herr Kaiser, geht das auch leiser?
@film stumm
@schuss kaiser sofort
@licht 4.1 2.6 .3 .55
@warte .7
@film schrift Verzeihung.
@film sprich kinder-verzeihung .7
@film leer
@schuss zwei sofort
@licht 4.1 2.6 .26 .8
@warte .15
BRÖMMEL (froh): Na also.
@warte .3
@stille
@licht aus .05
@film klein Und wie kommen wir|da jetzt wieder raus?
@film tasten
@film marke wirbel
@film sprich kinder-raus .1
> Tipp dich raus! | milde ohne
@film leer
@film tasten aus
@film marke titel
@film titel Tipp dich raus!|tippdichraus.de|Mehr als ein Dutzend Folgen. Kostenlos im Browser. Du brauchst eine Tastatur.
@licht 0 2.6 .7 1
@konfetti
@warte 3.2
` },
  // children: the first question of the game, straight into the camera
  halt: { folge: 1, max: 8, leise: true, css: '#k-blende { background: radial-gradient(circle at 78% 57%, #fffbe6 0, #fff3c4cc 7%, #ffe9a055 20%, #0000 42%) !important; } #k-leer { background: #17161c; padding: 26px 30px 20px; }', skript: `== halt x
@ort saal
@auf BRÖMMEL -2.75 sofort
@auf HELD 9 sofort
@schuss npc sofort
@licht -2.6 2.9 .3 .8
@vorhang auf
@film blende
@film frage tippdichraus.de
@film marke anfang
BRÖMMEL (streng): Halt! Wer ist da?
@warte 1.5
` },
  // parents: the exhibition about the player
  endgegner: { ...GROSS, zufall: 3, css: '.tafel2 { font-size: 1.42em; } .tafel2 .wissen, .tafel2 small { display: none !important; } .exponat { margin-top: -12vh !important; }', ausstellung: 'Jahr', max: 6, abText: 'Dein Endgegner', profil: { tage: { [new Date(Date.now() - 864e5).toISOString().slice(0, 10)]: { z: 1400, f: 62, n: 1300, ms: 330000, s: 40, e: 1, b: { r: 60, e: 200, n: 120, i: 90, s: 70, t: 70, a: 60 }, bf: { r: 17, t: 3 }, v: {}, w: {} } } } }
};
