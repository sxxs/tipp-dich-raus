/* The scenes of the trailers as short scripts, written like folgen/*.txt. Their sentences are spoken by the recordings of the game, so they have to stay word for word.
   tempo: ms per key, atem: pause before the first key, lesen: pause before an answer is chosen, wahl: beginning of the answer to take, max: longest duration in seconds,
   leise: without the music of the game (then the cut lays its own under it), merk: what the player did before */
module.exports = {
  // parents: the coat and the guard
  mantel: { folge: 1, max: 28, tempo: 90, atem: 280, lesen: 900, wahl: ['Niemandem'], merk: ['mantel'], skript: `== mantel x
@ort garderobe
@kostuem mantel umgezogen
@auf HELD 2.15 sofort
@schuss zwei sofort
@licht 1.9 2.1 .3 .75
@musik schleich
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
  petzt: { folge: 1, max: 60, tempo: 88, atem: 260, leise: true, skript: `== petzt x
@ort saal
@kostuem aus
@auf HELD 2.15 sofort
@schuss zwei sofort
@licht 2.15 2.3 .2 .5
@vorhang auf
@film marke anfang
@film links Niemand weiß,
@warte 1
@film links dass hier
@warte .55
@film links ein *Kind* ist.
@warte 1.3
@auf BRÖMMEL -2.75 sofort
@film marke schnitt1
@film tief
@film gold ein Kind ist.
@licht .6 4.7 .2 .6
@warte .45
BRÖMMEL (neutral): Jetzt weiß ich es.
@film faellt
@warte .5
@film klein oh.
@film sprich kinder-oh .15
@licht -.6 3.2 .13 .5
BRÖMMEL (streng): Wo ist das Kind?
@licht 4.6 2.4 .13 .5
@warte .45
@licht 2.15 2.3 .2 .6
@held schreck
@film marke pauke
@film klein schnell. tipp was.
@film tasten
@film zettel Du tippst!
@film sprich kinder-schnell
> Ich bin nur eine Statue. | verkleidung milde ohne
@film zettel aus
@film leer
BRÖMMEL (prueft): Statuen reden nicht.
> Ich schon. Aber nur nachts. | milde ohne
@film tasten aus
BRÖMMEL (glaubt): Dann ist ja gut.
@warte .15
@film schwarz
@film marke jubel
@film karte Er
@warte .4
@film karte hat
@warte .4
@film karte es
@warte .4
@film karte geglaubt!
@warte 1.1
@film schwarz aus
@film gold geglaubt!
@film marke schnitt2
@held neutral
@licht -.2 2.6 .5 .8
@warte .3
BRÖMMEL (stutzt): Was habe ich geglaubt?
@licht .4 4.7 .16 .6
@film leer
BRÖMMEL (streng): Wer spricht da?
@warte .35
@film gold Niemand.
@film sprich kinder-niemand .35
BRÖMMEL (stutzt): Niemand? Und wer hat das gesagt?
@film leer
@licht 2 2.7 .26 .8
@film tasten
> Das war das Kind. | milde ohne
@film tasten aus
BRÖMMEL (froh): Du hast aber eine tiefe Stimme.
@film schief ich bin kein kind.
@film marke braam
@film sprich kinder-keinkind .1
BRÖMMEL (prueft): Das sagen alle Kinder.
@stille
@licht aus .05
@film klein und wie komme ich hier raus?
@film tasten
@film marke wirbel
@film sprich kinder-raus .1
> Tipp dich raus! | milde ohne
@film leer
@film tasten aus
@film marke titel
@film titel Tipp dich raus!|tippdichraus.de|16 Folgen. Kostenlos im Browser. Du brauchst eine Tastatur.
@licht 0 2.6 .7 1
@konfetti
@warte 2.7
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
