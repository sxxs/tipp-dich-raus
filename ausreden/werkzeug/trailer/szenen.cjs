/* The scenes of the trailers as short scripts, written like folgen/*.txt. Their sentences are spoken by the recordings of the game, so they have to stay word for word.
   tempo: ms per key, atem: pause before the first key, lesen: pause before an answer is chosen, wahl: beginning of the answer to take, max: longest duration in seconds,
   leise: without the music of the game (then the cut lays its own under it), merk: what the player did before */
module.exports = {
  // parents: the coat and the guard
  mantel: { folge: 1, max: 28, leise: true, tempo: 90, atem: 280, lesen: 900, wahl: ['Niemandem'], merk: ['mantel'], skript: `== mantel x
@ort garderobe
@kostuem mantel umgezogen
@auf HELD 2.15 sofort
@schuss zwei sofort
@licht 1.9 2.1 .3 .75
@vorhang auf
@warte 4.6
@auf BRÖMMEL -2.7
@licht 0 2.1 .42 1
BRÖMMEL (prueft): Hallo? Ist hier jemand?
> Nein. Hier hängen nur Mäntel. | luege
BRÖMMEL (glaubt): Dann ist ja gut.
@warte .5
BRÖMMEL (prueft): Und wem gehören Sie?
? Dem Kaiser. Er friert so leicht. | luege
  BRÖMMEL (glaubt): Kein Wunder. Von dem gibt es ja nur den Kopf.
? Niemandem. Ich bin ein freier Mantel. | frech luege
  BRÖMMEL (traurig): Beneidenswert. Ich bin fest angestellt.
@stille
@warte 9
` },
  // parents: alone among the coats
  wach: { folge: 1, max: 12, tempo: 115, atem: 400, merk: ['mantel'], skript: `== wach x
@ort garderobe
@kostuem mantel umgezogen
@auf HELD 2.15 sofort
@schuss held sofort
@licht 1.9 2.1 .2 .5
@vorhang auf
@warte 2
> Nein. Hier hängen nur Mäntel. | ohne
@warte .8
` },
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
  // parents: a hard word gives evidence, see js/gericht.js
  gericht: { verhoer: 'wort', max: 11, tempo: 62, atem: 150, leise: true, abText: 'Waren Sie am', profil: { worte: { vielleicht: '01000' } } },
  // parents: the exhibition about the player
  endgegner: { ausstellung: 'Jahr', max: 3.5, leise: true, abText: 'Dein Endgegner', profil: { tage: { [new Date(Date.now() - 864e5).toISOString().slice(0, 10)]: { z: 1400, f: 62, n: 1300, ms: 330000, s: 40, e: 1, b: { r: 60, e: 200, n: 120, i: 90, s: 70, t: 70, a: 60 }, bf: { r: 17, t: 3 }, v: {}, w: {} } } } }
};
