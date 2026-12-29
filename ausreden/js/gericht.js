// Hard words in court: after a case one of them gives evidence for itself and behaves the way it sounds. Three questions, three sentences to type. No DOM.
// Each word has a plaster for every sentence. It comes off when the word itself has been typed without a slip; what goes wrong in the rest of the sentence is of no interest to the court.
// All three off: acquitted, and called again after 3, 7 and then 21 days. Otherwise adjourned: it can be called again the next time.
// [word, [question (spoken by the headmistress), sentence (typed)] three times]. The joke belongs into the third sentence, and the word stands in every one of them (pruefen.mjs)
export const RICHTERIN = 'SCHACHT';
export const WOERTER = [
  ['vielleicht', ['Waren Sie am Tatort?', 'Vielleicht war ich dort, vielleicht war es auch nur mein Hut.'], ['Ja oder nein?', 'Das ist vielleicht eine schwierige Frage.'], ['Dann kommen Sie jetzt mit.', 'Vielleicht komme ich mit, vielleicht aber erst nach dem Nachtisch.']],
  ['eigentlich', ['Was machen Sie hier?', 'Eigentlich bin ich gar nicht hier.'], ['Ich sehe Sie doch.', 'Eigentlich wollte ich schon vor einer Stunde gehen.'], ['Dann gehen Sie!', 'Eigentlich ist es hier ganz gemütlich.']],
  ['plötzlich', ['Wo ist die Torte?', 'Plötzlich war sie weg, und ich war plötzlich satt.'], ['Und davor?', 'Davor hatte ich ganz plötzlich Hunger.'], ['Können Sie so etwas nicht vorher sagen?', 'Doch, aber immer erst plötzlich.']],
  ['trotzdem', ['Am Zaun stand: Betreten verboten.', 'Ich habe das Schild gelesen und bin trotzdem hineingegangen.'], ['Dahinter saß ein Hund.', 'Er hat geknurrt, und ich habe ihn trotzdem gestreichelt.'], ['Und wo ist Ihre Hose?', 'Die hat jetzt er, aber wir sind trotzdem Freunde.']],
  ['niemand', ['Wer hat die Kekse gegessen?', 'Niemand hat die Kekse gegessen.'], ['Und wie heißen Sie?', 'Ich heiße Niemand, das steht auch an meiner Tür.'], ['Dann waren Sie es ja!', 'Mist, das sollte doch niemand merken.']],
  ['nämlich', ['Warum sind Sie zu spät?', 'Mein Wecker schläft nämlich länger als ich.'], ['Ein Wecker schläft nicht.', 'Meiner schon, er ist nämlich die ganze Nacht wach.'], ['Was macht er denn nachts?', 'Er passt auf, dass ich nicht verschlafe, das ist nämlich sein Beruf.']],
  ['natürlich', ['Können Sie fliegen?', 'Natürlich kann ich fliegen, aber nur nach unten.'], ['Haben Sie das geübt?', 'Natürlich, jeden Morgen aus dem Bett.'], ['Tut das nicht weh?', 'Natürlich nicht, unten schläft ja mein Bruder.']],
  ['wirklich', ['Ist das Ihr Pferd?', 'Das ist wirklich mein Pferd.'], ['Es bellt.', 'Es lernt gerade eine Fremdsprache, wirklich.'], ['Und warum hebt es am Baum das Bein?', 'Es nimmt den Unterricht wirklich ernst.']],
  ['zwischen', ['Wo haben Sie sich versteckt?', 'Ich lag zwischen zwei Scheiben Brot.'], ['Allein?', 'Nein, zwischen Käse und Gurke.'], ['Hat Sie jemand gefunden?', 'Fast, er sucht mich noch zwischen seinen Zähnen.']],
  ['manchmal', ['Lügen Sie?', 'Ich lüge nur manchmal.'], ['Wann zum Beispiel?', 'Manchmal genau dann, wenn ich manchmal sage.'], ['Also immer!', 'Nein, manchmal schlafe ich auch.']],
  ['irgendwie', ['Wie kamen Sie in den Tresor?', 'Irgendwie bin ich hineingekommen.'], ['Und wie wieder heraus?', 'Das hat irgendwie noch nicht geklappt.'], ['Wo sind Sie denn gerade?', 'Irgendwie ist es hier sehr dunkel.']],
  ['vorsichtig', ['Sie haben die Vase fallen lassen!', 'Ich habe sie sehr vorsichtig fallen lassen.'], ['Sie ist kaputt.', 'Dann war der Boden nicht vorsichtig genug.'], ['Und die anderen elf?', 'Ich wollte zeigen, wie vorsichtig ich bei der ersten war.']],
  ['endlich', ['Warum klatschen Sie?', 'Endlich ist der Film vorbei.'], ['Das war erst die Werbung.', 'Dann fängt der Film ja endlich an.'], ['Sie sitzen vor einem Aquarium.', 'Endlich sagt mir das mal jemand.']],
  ['ungefähr', ['Wie viel Torte haben Sie gegessen?', 'Es war ungefähr ein Stück.'], ['Wie groß war das Stück?', 'Ungefähr so groß wie die Torte.'], ['Und was ist noch übrig?', 'Übrig ist ungefähr der Teller.']],
  ['schließlich', ['Warum haben Sie hier drinnen einen Regenschirm?', 'Von oben kommt schließlich Wasser.'], ['Das ist die Dusche.', 'Deshalb habe ich schließlich den Schirm dabei.'], ['So werden Sie doch nie sauber!', 'Dafür bleibt schließlich mein Schlafanzug trocken.']],
  ['ziemlich', ['Wie groß war der Einbrecher?', 'Erst war er ziemlich klein, dann ziemlich groß.'], ['Wie geht das denn?', 'Er kam ziemlich langsam auf mich zu.'], ['Und wie sah er aus?', 'Ziemlich genau wie ich, nur im Spiegel.']],
  ['außerdem', ['Wo sind Ihre Hausaufgaben?', 'Ich war krank, und außerdem habe ich sie vergessen.'], ['Was denn nun?', 'Außerdem hat der Hund sie gefressen.'], ['Sie haben gar keinen Hund.', 'Nicht mehr, ihm war außerdem schlecht von den Aufgaben.']],
  ['übrigens', ['Sie sind also der Pilot?', 'Übrigens bin ich gar kein Pilot.'], ['Wer fliegt dann gerade?', 'Das wollte ich Sie übrigens auch fragen.'], ['Und das sagen Sie erst jetzt?', 'Übrigens ist auch der Tomatensaft alle.']],
  ['selbstverständlich', ['Können Sie ein Geheimnis behalten?', 'Selbstverständlich kann ich das.'], ['Welches zum Beispiel?', 'Über das Loch im Zaun sage ich selbstverständlich nichts.'], ['Welches Loch?', 'Das hinter dem Busch, und das bleibt selbstverständlich geheim.']],
  ['gleichzeitig', ['Was haben Sie um acht Uhr gemacht?', 'Ich habe gleichzeitig geduscht und Suppe gekocht.'], ['Wie soll das gehen?', 'Man muss gleichzeitig rühren und sich einseifen.'], ['Und wie war die Suppe?', 'Sie schmeckte nach Zwiebeln und gleichzeitig nach Shampoo.']]
];
export const AUFRUF = ['Ruhe im Saal! Ein Wort möchte aussagen.', 'Der nächste Zeuge ist ein Wort. Bitte ganz ausreden lassen.'], WIEDER = 'Sie waren doch schon frei. Haben Sie etwas vergessen?';
export const FREI = ['Freispruch! Sie dürfen wieder in jeden Satz.', 'Unschuldig. Und richtig geschrieben.'], VERTAGT = ['Vertagt. Kommen Sie wieder, wenn alle Buchstaben da sind.', 'Vertagt. Legen Sie sich erst einmal hin.'];
export const gerichtSaetze = () => [...WOERTER.flatMap(([, ...S]) => S.map(s => s[0])), ...AUFRUF, WIEDER, ...FREI, ...VERTAGT].map(text => ({ wer: RICHTERIN, text }));

/* profile: gericht { word: day of the latest acquittal * 100 + number of acquittals }. One number, so that the larger one is the later one when two saves are brought together */
export const PAUSE = [3, 7, 21];
export const tagNr = (t = new Date()) => Math.round(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()) / 864e5);
export const freispruch = (alt = 0, tag = tagNr()) => tag * 100 + Math.min(99, alt % 100 + 1);
export const faellig = (x, tag = tagNr()) => !x || tag - Math.floor(x / 100) >= PAUSE[Math.min(x % 100, PAUSE.length) - 1];
/* The next witness: what this player finds hardest at the moment (S and uebt: schwach() and trainiert() of fakten.js), with some luck; nobody twice in one evening. null: all of them are free */
export function naechstes(p, S, uebt, schon = [], tag = tagNr(), zufall = Math.random) {
  const L = WOERTER.filter(([w]) => !schon.includes(w) && faellig(p.gericht?.[w], tag)).map(z => [z, 3 * (S.W[z[0]] ?? 0) + uebt(z.slice(1).map(s => s[1]).join(' '), S) + zufall() * .5]); return L.sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
}
/* whether the word itself went without a slip. getippt: result of tippe(), [key, right?]; a slip belongs to the letter that is typed next */
export function heil(text, wort, getippt) {
  const da = [...text.toLowerCase().matchAll(new RegExp(`(?<![a-zäöüß])${wort}(?![a-zäöüß])`, 'g'))].map(m => m.index); let i = 0; for (const [, gut] of getippt) { if (gut) i++; else if (da.some(a => i >= a && i < a + wort.length)) return false; } return true;
}
/* how often the word has gone wrong so far, as the card puts it */
const MAL = ['', 'einmal', 'zweimal', 'dreimal', 'viermal', 'fünfmal', 'sechsmal', 'siebenmal', 'achtmal', 'neunmal', 'zehnmal', 'elfmal', 'zwölfmal'];
export const verletzt = (p, wort) => Object.values(p.tage ?? {}).reduce((n, t) => n + (t.w?.[wort] ?? 0), 0);
export const vorladung = (wort, n) => n ? `Das Wort „${wort}“ wurde ${MAL[n] ?? n + '-mal'} verletzt. Es möchte aussagen.` : `Das Wort „${wort}“ trägt seine Pflaster nur zur Vorsicht. Es möchte aussagen.`;
