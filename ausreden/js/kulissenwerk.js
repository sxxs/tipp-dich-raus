// The workshop: how a line gets from the script to the mouth. The orders are the original texts that were given to the voice generator (werkzeug/stimmen.py).
const T = n => `kulissen/${n}.mp3`;
export const MODELLE = [
  ['Claude', 'ein Sprachmodell', 'schreibt den Entwurf, bestellt die Stimmen und startet die Aufnahmen.'],
  ['Qwen3-TTS', 'ein Sprechmodell', 'macht aus einer Beschreibung eine Stimme und aus jedem Satz eine Aufnahme.'],
  ['Whisper', 'ein Hörmodell', 'schreibt auf, was es in der Aufnahme versteht. Passt es nicht, geht der Satz zurück.']
];
export const WEG = [
  ['Drehbuch', 'Hier steht, wer spricht, mit welchem Gesicht und was. Die KI Claude schreibt den Entwurf. Der Regisseur liest alles, streicht und lässt ändern. Im Spiel selbst läuft keine KI, jeder Satz steht vorher fest.', { code: 'BRÖMMEL (streng): Halt! Wer ist da?' }],
  ['Eine Stimme bestellen', 'Claude beschreibt, wie eine Figur klingen soll, und schickt das an Qwen3-TTS. Eine KI bestellt also bei einer anderen. Aus der Beschreibung entsteht eine Stimme, die kein Mensch eingesprochen hat. Jeder Versuch klingt anders.', { code: 'Ein alter, knurriger deutscher Hausmeister, sehr tiefe, raue, kratzige Stimme, müde, trocken und lässig, brummt mit Ruhrpott-Charme, wie in einem deutschen Kinderhörspiel.', toene: [['So klingt das', 'stimmen/ef20f031.mp3']] }],
  ['Den Satz aufnehmen', 'Die beste Probe bleibt als Vorbild. Eine zweite Fassung von Qwen3-TTS spricht alle Sätze der Figur mit dieser Stimme nach, sonst klänge sie jedes Mal nach jemand anderem. Für eine Sekunde Sprache rechnet ein Computer ungefähr fünf Sekunden.'],
  ['Whisper hört ab', 'Whisper ist auch eine KI und kennt das Drehbuch nicht. Es schreibt auf, was es versteht. Ein kleines Programm vergleicht das mit dem Drehbuch. Ist der Unterschied zu groß, wird der Satz neu aufgenommen. Ob er lustig klingt, prüft Whisper nicht. Das macht der Regisseur.'],
  ['Den Mund bewegen', 'Während der Satz läuft, sucht das Theater zu jedem Buchstaben einen von fünf Mündern heraus. Wird die Aufnahme leise, geht der Mund zu.', { raum: ['figur', 'Selbst ausprobieren'] }]
];
export const VERHOERT = [
  ['Hier ist Drüben.', 'Hier ist Rüben.', T('drueben-rueben')], ['Wie lieb!', 'Willi!', T('willi')], ['Wen denn? Ende.', 'Wien denn? Ende!', T('wien-denn')], ['Nein.', '9.', T('neun')]
];
export const BESTELLT = [
  ['Opa', 'gender: Male. age: 80 years old. pitch: very low bass. speed: calm. texture: gravelly, crackling, weathered, warm, amused. A very old sea bear of a grandfather who sells ice cream, deep growling voice, kind, German children\'s radio play.', T('vorlage-opa')],
  ['Drüben', 'gender: Female. age: 12 years old girl. pitch: high, bright, clear. speed: measured, very articulate. A girl imitating an important official on the radio, precise, formal, polite, full sentences with small pauses, German children\'s radio play.', T('vorlage-drueben')],
  ['Der Dino', 'gender: Male. age: 80 years old, elderly gentleman. pitch: very low bass. speed: slow, careful. volume: soft, quiet. texture: deep, warm, gentle, slightly breathy. An extremely polite old gentleman who does not want to startle anybody, German children\'s radio play.', T('vorlage-dino'), 'Im Stück läuft die Aufnahme noch etwas langsamer. Nach 66 Millionen Jahren hat er es nicht eilig.']
];
export const TECHNIK = [
  ['Papier ohne Papier', 'Es gibt keine Bilddateien für die Figuren. Jede Karte wird beim Start vom Programm gezeichnet: eine Form, eine Schnittkante, darüber 170 feine Fasern. Das Fasermuster ist auf allen Karten dasselbe. Du kannst nah herangehen und das Papier ausschalten.', ['buehne', 'Nah heran', 'nah']],
  ['Licht und Tiefe', 'Die Bibliothek three.js stellt die Karten in einen Raum und rechnet Lampen und Schatten aus. Deshalb kannst du herumgehen. In den Folgen sitzt die Kamera im Publikum, und die Rückseiten waren nie bemalt.', ['licht', 'Selbst beleuchten']],
  ['Zwölf Bilder in der Sekunde', 'Die Figuren ruckeln mit Absicht. Trickfilme mit echten Papierfiguren haben oft zwölf Bilder in der Sekunde. Licht und Kamera laufen flüssig weiter.'],
  ['Wer macht was?', 'Regie führt ein Mensch: Dominik Herrmann (und seine Söhne). Er gibt die Richtung vor, wählt aus und sagt, was nicht lustig ist. Drehbuchentwürfe, Zeichnungen und Programm stammen von Claude, die Stimmen von Qwen3-TTS.']
];
/* The lamps of the hall as they stand in buehne.js and orte.js */
export const LAMPEN = [
  ['spot', 'Scheinwerfer', 'Er steht im Zuschauerraum und folgt dem, der gerade wichtig ist. Nur er wirft Schatten.'],
  ['warm', 'Warme Lampe', 'Sie steht links und macht das Papier orange, wie eine alte Glühbirne.'],
  ['kalt', 'Kaltes Licht', 'Es kommt von rechts hinten, wie Mondlicht. So heben sich die Figuren von der Wand ab.'],
  ['himmel', 'Grundlicht', 'Es kommt von überall und ist schwach. Ohne Grundlicht wären die Ecken schwarz.'],
  ['strahl', 'Brömmels Strahl', 'Brömmels Taschenlampe leuchtet gar nicht. Ihr Strahl ist ein durchsichtiger Streifen mit gemaltem Verlauf. Hell wird es durch den Scheinwerfer.']
];
/* Spectrograms of the first word, seconds measured in the recordings */
export const TONBILD = { dauer: .92, ende: 1.3, aufnahmen: [
  { knopf: 'Falsch', ton: T('zweitausend-alt'), bild: 'kulissen/ton-falsch.webp', alt: 'Spektrogramm von „Zweit-ausend“: Nach dem T ist ein schmaler dunkler Streifen, dann beginnt das „au“ mit einer harten Kante.', text: '„Zweit-ausend“: Nach dem T kommt eine Pause.', marken: [[.448, .488, '', 'rot']], laute: [[.02, .14, 'Z'], [.14, .36, 'wei'], [.4, .448, 't'], [.488, .62, 'au'], [.62, .68, 's'], [.68, .77, 'en'], [.78, .84, 'd']] },
  { knopf: 'Richtig', ton: T('zweitausend-neu'), bild: 'kulissen/ton-richtig.webp', alt: 'Spektrogramm von „Zweitausend“: Das T geht ohne Lücke in das „au“ über.', text: '„Zwei-tausend“: Das T geht direkt in das „au“ über.', marken: [[.35, .43, '', 'gut']], laute: [[.03, .13, 'Z'], [.13, .3, 'wei'], [.345, .395, 't'], [.395, .545, 'au'], [.545, .59, 's'], [.59, .69, 'en'], [.695, .75, 'd']] }
] };
