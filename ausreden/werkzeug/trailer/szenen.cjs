/* The scenes of the trailers as short scripts, written like folgen/*.txt. Their sentences are spoken by the recordings of the game, so they have to stay word for word.
   tempo: ms per key, atem: pause before the first key, lesen: pause before an answer is chosen, wahl: beginning of the answer to take, max: longest duration in seconds,
   abSatz: filming begins when this sentence is to be typed, stock, falsch, steht, tempi, bei and schwitzt: see aufnehmen.cjs,
   leise: without the music of the game (then the cut lays its own under it), merk: what the player did before */
const fs = require('fs'), GROSS = { dpr: 1.5, leise: true, pegel: { fx: .55 }, css: '.blase { font-size: 2.75vw !important; max-width: 40vw !important; } #hinweis { font-size: 2vw !important; } .streifen.lang { font-size: 3.05vw !important; }' }; // letters that can still be read on a phone
const UEBEN = { tempo: 66, atem: 320, pegel: { fx: .55, stimme: 0 }, css: GROSS.css + ' .blase { visibility: hidden; } #tippen { bottom: 21vh !important; } #tasten { bottom: 38vh !important; } #hinweis { bottom: 34vh !important; }' }; // the narrator speaks and has his subtitles below
const KIND = { folge: 1, tempo: 88, atem: 320, leise: true }, ZWEI = '0 2.7 12 0 2.5 0', TIPPT = '0 1.9 13.8 0 1.36 0', KINDNAH = '2.15 1.6 12.9 2.15 1.34 0'; // children. TIPPT and KINDNAH leave room for strip and keyboard below the plinth
const SATT = '@film laune BRÖMMEL froh lookX=1 lid=2 browA=.25 browY=.3 lean=.05 tilt=.05'; // content, with his eyes closed
const saal = (kostuem, ...mehr) => ['@ort saal', '@kostuem ' + kostuem, '@film plakette STATUE', '@auf HELD 2.15 sofort', '@film kaiser 0 0', ...mehr, '@vorhang auf', '@warte .9'].join('\n'); // everything stands before the scene begins
const aus = (folge, id) => ({ folge, skript: '== ' + id + fs.readFileSync(`${__dirname}/../../folgen/folge-${folge}.txt`, 'utf8').split(`\n== ${id}`)[1].split('\n== ')[0] + '\n' }); // a scene of an episode, word for word
module.exports = {
  // parents: the coat and the guard. dpr 1.5: the stage fills a picture of 1920 x 1080
  mantel: { ...GROSS, folge: 1, max: 44, tempo: 95, atem: 260, steht: 650, merk: ['mantel'], skript: `== mantel x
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
@film sprich eltern-schriftlich .8
@film blick 0 0
@schuss zwei
@auf BRÖMMEL -2.7
@licht 0 2.1 .42 1
BRÖMMEL (prueft): Hallo? Ist hier jemand?
> Nein. Hier hängen nur Mäntel. | luege ohne
@warte 1.15
BRÖMMEL (glaubt): Dann ist ja gut.
@warte .2
BRÖMMEL (prueft): Und wem gehören Sie?
> Niemandem. Ich bin ein freier Mantel. | luege ohne
@warte .8
@schuss npc
@warte .55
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
  funk: { ...GROSS, ...UEBEN, ...aus(13, 'freigabe'), abSatz: 'Drüben, bitte kommen!', max: 5, tempo: 76, steht: 700 },
  buerste: { ...GROSS, ...UEBEN, ...aus(3, 'depot'), abSatz: 'Dinozahnbürstenhalter', max: 4, steht: 700 },
  wurst: { ...GROSS, ...UEBEN, ...aus(5, 'diktat'), abSatz: 'Er frisst nichts mehr', max: 6, stock: [['Er frisst', 50, 1500]] },
  // parents: looks for a big K until the game shows the key
  gruppe: { ...GROSS, ...UEBEN, ...aus(7, 'foto'), abSatz: 'Die Großen', max: 11, tempo: 80, stock: [['Die Großen', 38, 3100]], steht: 700 },
  // parents: does not find the r
  patzer: { ...GROSS, ...UEBEN, ...aus(1, 'keller'), abSatz: 'Das war ich nicht.', max: 6, steht: 700, falsch: [['Das war', 6, 'ete']] },
  // children: the narrator gives the child away and has to talk himself out. The sentences of the script DREHBUCH-KINDER.md, one scene for every group of its shots
  verrat: { ...KIND, max: 20, skript: `== verrat x
${saal('aus', '@auf HELD 9 sofort', '@schuss dino sofort', '@film licht .2 3.4 .16 .35')}
@film marke anfang
@film schrift Eine Nacht.
@film sprich kinder-nacht .03
@film marke museum
@film schrift Ein Museum.
@schuss fern sofort
@film licht -.5 3 .5 .55
@film sprich kinder-museum .06
@film marke kind
@film leer
@auf HELD 2.15 sofort
@film blick -.8 0
@schuss held sofort
@film licht 2.15 2.3 .2 .5
@film schrift Und ein Kind,
@warte 1.45
@film dazu |von dem niemand
@film blick .8 0
@warte .5
@film kamera 1.85 2.4 7 1.95 2.42 0
@warte .85
@film blick 0 0
@film pose HELD browY=.22 lid=-.1
@warte .05
@film dazu |etwas ~weiß!
@warte .58
@film kamera 1.95 2.45 6.2 2.05 2.52 0
@warte .52
@film buchstabe
@warte .08
@film buchstabe
@warte .08
@film buchstabe
@warte .25
@film leer
@film marke schnitt1
@auf BRÖMMEL -2.75 sofort
@film pose BRÖMMEL sofort armR=1.15 foreR=.42
@schuss zwei sofort
@film licht .6 4.6 .16 .5
@held neutral
@film pose HELD sofort lookX=-.1 lookY=1 lid=-.1 browY=.2
@film dann 60 blick -.1 1
BRÖMMEL (neutral): Jetzt weiß ich es.
@film schwenk -.9 3.7 .14 .5
@film dann 450 schwenk .9 4.9 .14 .5
@film dann 950 schwenk 3.6 4.9 .12 .5
@film dann 1300 schwenk .1 3.4 .13 .5
BRÖMMEL (streng): Wo ist das Kind?
@stille
@film marke erwischt
@film licht 2.15 2.5 .22 .65
@held schreck
@film marke pauke
@film ueber Erwischt!|Schnell, tipp das:
@film sprich kinder-schnell -.2
@film leer
@film marke ende
` },
  // the words build the statue: child from laurel to plinth, two wrong keys, everything freezes with the full stop
  statue: { ...KIND, max: 32, tempi: [['Ich bin nur', 160, 1000], ['Ich schon', 86, 380]], steht: [['Ich bin nur', 1400], ['Ich schon', 650]], falsch: [['Ich bin nur', 21, 'z', 700], ['Ich bin nur', 21, 'i', 1150]], schwitzt: [.7, .95],
    bei: [['Ich bin nur', 17, 'zettel aus'], ['Ich bin nur', 21, 'dann 120 schwenk 2.15 1.95 .33 1'], ['Ich bin nur', 21, 'dann 700 pose BRÖMMEL x=-5.1']], skript: `== statue x
${saal('aus', '@auf BRÖMMEL -6.1 sofort', '@held schreck', '@film kamera ' + KINDNAH + ' sofort', '@film licht 2.15 2.1 .27 .85')}
@film marke anfang
@film platz
@film zettel Du tippst!
@film blick 0 -1
@film dann 500 tasten
@film marke zeile
> Ich bin nur eine Statue. | verkleidung milde ohne
@film starr
@film marke klack
@warte .55
@film blinzelt
@film marke blinzelt
@warte .5
@film zeileweg
@film tasten weg
@auf BRÖMMEL -2.75 sofort
@film pose BRÖMMEL sofort armR=1.15 foreR=.42
@schuss zwei sofort
@film licht 1.95 2.5 .24 .6
@film blick -1 0
@film marke nicht
@film dann 250 pose BRÖMMEL lean=-.17 x=-2.5
@film schein 4.35 2.7 1.5 4.2 sofort
@film dann 950 kaiser -1.1 0
@film dann 1800 kaiser 0 0
BRÖMMEL (prueft): Statuen reden nicht.
@warte .2
@film schein 0 0 0 0
@film stumm
@film kamera ${TIPPT}
@film tasten
@film marke tippt
> Ich schon. Aber nur nachts. | milde ohne
@warte .6
@film zeileweg
@film tasten aus
@schuss zwei
@film pose BRÖMMEL x=-2.75
@film dann 200 nickt BRÖMMEL
@film marke gut
BRÖMMEL (glaubt): Dann ist ja gut.
@film marke ende
` },
  wunder: { ...KIND, max: 22, skript: `== wunder x
${saal('statue', '@film schwarz')}
@film marke anfang
@film marke jubel
@film karte Er hat es|geglaubt!
@film sprich kinder-geglaubt .2
@film leer
@film marke bild1
@film bild 5|Ein Dino!|Er ist undicht.|32 34 1.65
@film sprich kinder-dino .15
@film unterzeile
@film sprich kinder-undicht .55
@film marke bild2
@film bild 10|Eine Statue!|Sie hat Fieber.|57 62 1.6
@film sprich kinder-statue .15
@film unterzeile
@film sprich kinder-fieber .55
@film marke bild3
@film bild 8|Eine Decke!|Sie hat ein Loch.|49 10 1.75
@film sprich kinder-decke .15
@film unterzeile
@film sprich kinder-loch .6
@film marke atem
@film bild aus
@warte .7
@film marke ende
` },
  // shot 15, version A: our child in the spotlights
  sturmkind: { ...KIND, max: 12, css: '#k-gold:not(.riesig)::before { background: linear-gradient(#0000, #000d 42%, #000f 70%) !important; }', skript: `== sturmkind x
${saal('statue', '@film scheinwerfer 0', '@held schreck', '@film pose HELD lookX=0 lookY=0 lid=.2 browA=0 browY=0 lean=0 tilt=0', '@film kamera 2.15 2.6 6.9 2.15 2.75 0 sofort', '@film licht 2.15 2.7 .2 .22')}
@film marke anfang
@film marke sturm
@film schrift Und niemand,
@warte .2
@film pose HELD sofort lookY=1 lid=-.1 browY=.3 browA=.3 nod=.08
@film zuckt
@warte 1.03
@film marke niemand
@film schrift niemand
@film schwenk 2.15 2.5 .2 .4
@film scheinwerfer 1
@film tut kopf
@warte .64
@film marke erfahren
@film schrift darf erfahren,
@film scheinwerfer 2
@film kamera 2.15 2.7 8.4 2.15 2.8 0
@film tut winkt
@warte 1.18
@film marke kindist
@film leer
@film riesig Dass das
@film scheinwerfer 3
@film schwenk 2.15 2.7 .5 1.05
@film kamera 2.15 3 10 2.15 3.38 0
@film tut duckt
@warte .52
@film dazu |ein Kind ist!
@warte .36
@film marke pfeil
@film pfeil
@warte 1.27
@film marke ende
` },
  // shot 15, version B: the fast pictures of the episodes
  sturmbild: { ...KIND, max: 12, skript: `== sturmbild x
${saal('statue', '@film schwarz')}
@film marke anfang
@film marke sturm
@film bild 2
@film schrift Und niemand,
@warte .4
@film bild 3
@warte .4
@film bild 4
@warte .32
@film marke niemand
@film schrift niemand
@warte .07
@film bild 6
@warte .39
@film bild 7
@warte .16
@film marke erfahren
@film schrift darf erfahren,
@warte .23
@film bild 9
@warte .39
@film bild 11
@warte .4
@film bild 12
@warte .15
@film marke kindist
@film schrift dass das|ein Kind ist!
@warte .23
@film bild 13
@warte .39
@film bild 14
@warte .4
@film bild 16
@warte .4
@film bild 15
@warte .87
@film marke ende
` },
  kaiser: { ...KIND, max: 32, tempi: [['Das war der', 76, 340]], steht: [['Das war der', 850]], bei: [['Das war der', 8, 'pose HELD lookX=1.2 tilt=-.1'], ['Das war der', 17, 'pose HELD lookX=-1 tilt=0']], skript: `== kaiser x
${saal('statue', '@auf BRÖMMEL -2.75 sofort', '@held neutral', '@film blick 0 0', '@schuss zwei sofort', '@film licht -.2 2.6 .5 .8')}
@film marke anfang
@film marke schnitt2
@warte 1.6
@film schwenk -.9 3.5 .2 .7
@film dann 500 schwenk .9 4.8 .2 .7
@film dann 1000 schwenk 3.4 3.9 .2 .7
BRÖMMEL (stutzt): Wer schreit hier so?
@licht 2 2.7 .26 .8
@film stumm
@film kamera ${TIPPT}
@film tasten
@film marke tippt
> Das war der Kaiser. Der redet auch nur nachts. | milde ohne
@warte .5
@film zeileweg
@film tasten aus
@schuss zwei
@licht 4.7 2.6 .2 .8
@film schein 4.4 2.7 1.7 1.5
@film marke leiser
@warte .15
BRÖMMEL (froh): Herr Kaiser, geht das auch leiser?
@film stumm
@stille
@film marke nah
@film kamera 4.25 2.5 7.2 4.35 2.4 -.4 sofort
@film licht 4.7 2.6 .2 .55
@film blick 1 0
@warte .15
@film marke ansatz
@warte .5
@film marke bricht
@film kaiser -1 0
@warte .5
@film kaiser 1 0
@warte .45
@film kaiser 0 0
@warte .5
@film marke verzeihung
@film kaiser 0 -1 zu
@film zart Verzeihung.
@film sprich kinder-verzeihung .3
@film marke ende
@warte .5
@film marke ende-ohne
` },
  // shot 21 can be left out
  naalso: { ...KIND, max: 8, skript: `== naalso x
${saal('statue', '@auf BRÖMMEL -2.75 sofort', '@held neutral', '@film blick -1 0', '@film laune BRÖMMEL froh lookX=1', '@film kamera ' + ZWEI + ' fest', '@film licht 4.7 2.6 .2 .8', '@film schein -2.4 3.7 2.6 5 sofort')}
@film marke anfang
@warte .15
@film dann 520 nickt BRÖMMEL
@film dann 700 pose BRÖMMEL lid=2 browA=.25 browY=.3 lean=.05 tilt=.05
BRÖMMEL (froh): Na also.
@stille
@film marke ende
` },
  raus: { ...KIND, max: 16, skript: `== raus x
${saal('statue', '@auf BRÖMMEL -2.75 sofort', '@held neutral', '@film blick -1 0', SATT, '@film kamera ' + ZWEI + ' fest', '@film licht 4.7 2.6 .2 .8', '@film schein -2.4 3.7 2.6 5 sofort')}
@film marke schnitt3
@warte .4
@film marke anfang
@film marke wirbel
@film schein 0 0 0 0
@licht aus .05
@film klein Und wie kommen wir|da jetzt wieder raus?
@film tasten
@film sprich kinder-raus .1
@film marke tippt
> Tipp dich raus! | milde ohne
@film leer
@film tasten weg
@film zeileweg
@film marke titel
@film titel Tipp dich raus!|tippdichraus.de|Du brauchst nur eine Tastatur und eine gute Ausrede.|Kostenlos im Browser.
@licht 0 2.6 .7 1
@konfetti
@warte 4.7
@film marke ende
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
@warte 2.7
@film marke ende
` },
  // parents: the exhibition about the player
  endgegner: { ...GROSS, zufall: 3, css: '.tafel2 { font-size: 1.42em; } .tafel2 .wissen, .tafel2 small { display: none !important; } .exponat { margin-top: -12vh !important; }', ausstellung: 'Jahr', max: 6, abText: 'Dein Endgegner', profil: { tage: { [new Date(Date.now() - 864e5).toISOString().slice(0, 10)]: { z: 1400, f: 62, n: 1300, ms: 330000, s: 40, e: 1, b: { r: 60, e: 200, n: 120, i: 90, s: 70, t: 70, a: 60 }, bf: { r: 17, t: 3 }, v: {}, w: {} } } } }
};
