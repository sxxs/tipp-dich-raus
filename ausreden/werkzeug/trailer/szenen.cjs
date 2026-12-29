/* The scenes of the trailers as short scripts, written like folgen/*.txt. Their sentences are spoken by the recordings of the game, so they have to stay word for word.
   tempo: ms per key, atem: pause before the first key, lesen: pause before an answer is chosen, wahl: beginning of the answer to take, max: longest duration in seconds,
   leise: without the music of the game (then the cut lays its own under it), merk: what the player did before */
module.exports = {
  // parents: the coat and the guard
  mantel: { folge: 1, max: 44, tempo: 115, atem: 400, lesen: 1200, wahl: ['Niemandem'], merk: ['mantel'], skript: `== mantel x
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
  // children: nobody, statue, ill
  niemand: { folge: 1, max: 24, tempo: 72, atem: 230, leise: true, lesen: 850, skript: `== niemand x
@ort saal
@kostuem aus
@licht -3.6 2.2 .16 .35
@auf BRÖMMEL -2.75 sofort
@auf HELD 2.15 sofort
@schuss zwei sofort
@vorhang auf
@suchlicht
BRÖMMEL (streng): Halt! Wer ist da?
> Niemand. | milde ohne luege
BRÖMMEL (stutzt): Niemand? Und wer hat das gesagt?
@musik schleich
@schuss held
> Ich bin nur eine Statue. | verkleidung milde luege
@schuss zwei
BRÖMMEL (stutzt): Diese Statue kenne ich nicht.
> Die echte Statue ist krank. | milde luege
BRÖMMEL (glaubt): Ach so. Das hätte man mir auch mal sagen können.
` },
  // children: the nose
  nase: { folge: 1, max: 18, tempo: 72, atem: 230, lesen: 850, wahl: ['Eine Nase'], leise: true, skript: `== nase x
@ort saal
@kostuem statue
@auf BRÖMMEL -2.75 sofort
@auf HELD 2.15 sofort
@schuss zwei sofort
@licht .9 2 .4 .9
@musik schleich
@vorhang auf
@nase an
@schuss hand
@warte .5
BRÖMMEL (prueft): Und was haben Sie da in der Hand?
@schuss zwei
? Das ist meine Nase. Ich habe immer eine zweite dabei. | luege
  BRÖMMEL (glaubt): Sehr vernünftig. Ich habe immer eine zweite Hose dabei.
? Eine Nase. Sie ist mir nur zugelaufen. | frech merke=zugelaufen luege
  BRÖMMEL (froh): Süß. Aber nicht füttern, sonst bleibt sie.
@stille
@warte .6
` },
  // children: the real statue
  statue: { folge: 1, max: 15, skript: `== statue x
@ort saal
@kostuem wache umgezogen
@auf HELD 2.15 sofort
@licht aus .1
@schuss tuer sofort
@vorhang auf
@ton tuer
@warte 1.2
@auf STATUE -2.6
@licht STATUE 2.4 .2 .4
@warte .9
STATUE (muede): Entschuldigung. Ich war krank.
@schuss statue
STATUE (prueft): Und wer sind Sie?
@warte 1.6
` },
};
