// The workshop: how a line gets from the script to the mouth. The orders are the original texts that were given to the voice generator (werkzeug/stimmen.py).
const T = n => `kulissen/${n}.mp3`;
export const WEG = [
  ['Drehbuch', 'Hier steht, wer spricht, mit welchem Gesicht und was. Die KI Claude schreibt den Entwurf. Der Regisseur liest alles, streicht und lässt ändern. Danach ist nichts mehr zufällig: Im Spiel denkt sich keine KI etwas aus.', { code: 'BRÖMMEL (streng): Halt! Wer ist da?' }],
  ['Eine Stimme bestellen', 'Für jede Figur wird aufgeschrieben, wie sie klingen soll. Das Programm Qwen3-TTS erfindet danach eine Stimme. Kein Mensch hat sie eingesprochen, und jeder Versuch klingt anders.', { code: 'Ein alter, knurriger deutscher Hausmeister, sehr tiefe, raue, kratzige Stimme, müde, trocken und lässig, brummt mit Ruhrpott-Charme, wie in einem deutschen Kinderhörspiel.', toene: [['So klingt das', 'stimmen/ef20f031.mp3']] }],
  ['Den Satz aufnehmen', 'Die beste Probe bleibt als Vorbild. Ein zweites Modell von Qwen3-TTS spricht alle Sätze der Figur mit dieser Stimme nach, sonst klänge sie jedes Mal nach jemand anderem. Für eine Sekunde Sprache rechnet ein Computer ungefähr fünf Sekunden.'],
  ['Whisper hört ab', 'Ein anderes Programm, Whisper, schreibt mit, was es versteht. Passt das nicht zum Drehbuch, ist die Aufnahme vermutlich misslungen und wird wiederholt. Ob ein Satz lustig klingt, merkt Whisper nicht. Dafür braucht es einen Menschen.'],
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
  ['Papier ohne Papier', 'Es gibt keine Bilddateien für die Figuren. Jede Karte wird beim Start vom Programm gezeichnet: eine Form, eine Schnittkante, darüber 170 feine Fasern. Die Fasern sind auf allen Karten dieselben.'],
  ['Licht und Tiefe', 'Die Bibliothek three.js stellt die Karten in einen Raum, mit Lampen und Schatten. Deshalb kannst du herumgehen. In den Folgen sitzt die Kamera im Publikum, und die Rückseiten waren nie bemalt.'],
  ['Zwölf Bilder in der Sekunde', 'Die Figuren ruckeln mit Absicht. Trickfilme mit echten Papierfiguren haben oft zwölf Bilder in der Sekunde. Licht und Kamera laufen flüssig weiter.'],
  ['Ein Geist probt jede Folge', 'Vor einer Premiere geht ein Programm alle Wege durch das Drehbuch, und ein zweites spielt die Folgen selbst, etwa achtmal so schnell wie im Theater. So findet es Sätze ohne Aufnahme und Figuren, die im Weg stehen.'],
  ['Wer macht was?', 'Regie führt ein Mensch: Er gibt die Richtung vor, wählt aus und sagt, was nicht lustig ist. Drehbuchentwürfe, Zeichnungen und Programm stammen von der KI Claude, die Stimmen von Qwen3-TTS.']
];
