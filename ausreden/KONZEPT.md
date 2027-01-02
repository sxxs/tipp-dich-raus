# Tipp dich raus! Konzept

Bis Version 0.10 hieß das Spiel „Ausreden“. Ordner, Adresse und Speicherschlüssel heißen weiter so.

Was das Spiel will und nach welchen Regeln neue Folgen entstehen. Technik und Prüfungen stehen in `../CLAUDE.md`, das Format der Drehbücher oben in `folgen/folge-1.txt`.

## Ziel

Kinder tippen echte deutsche Sätze schnell und ohne langes Suchen, mit beliebigen Fingern. Das Zehnfingersystem ist kein Ziel. Geübt werden häufige Wörter und Muster, die in immer neuen lustigen Sätzen wiederkehren.

## Didaktischer Plan

Bis Folge 6 bringt jede Folge eine Neuerung. Ab Folge 7 ist das nicht mehr nötig: Tippen lernt man durch Üben, und die Neugier auf die Geschichte trägt über mehrere Folgen am Stück. Eine Neuerung steht zuerst in einem kurzen Satz, kommt in derselben Folge mehrmals vor und bleibt danach im Verhör. Die Handlung braucht sie, sonst wirkt sie wie eine Übung.

| Folge | Neu | Anlass |
|---|---|---|
| 1, 2 | häufige Wörter, kurze Sätze, Punkt und Komma | Ausreden im Museum |
| 3 | Ziffern, lange Wörter, seltene Buchstaben (x, y, q) | Inventur |
| 4 | `!` `?` `:` `-` und `@` | Nachrichten an alle, Schilder, Elternabend |
| 5 | `( )` `"` `/`, dazu der Gedankenstrich ` - ` | Der Dino will, dass auf seinem Schild etwas Richtiges steht |
| 6 | eigener Text ohne Vorlage, dazu Enter und Rücktaste | Auf dem leeren Schild soll stehen, was gleich kommt |
| 7 | nichts, nur mehr verbundene Sätze | Der Held muss begründen, dass er nicht zur Familie gehört |
| 8 | nichts, aber über, unter, gegen, durch, ob, obwohl, sich | Der Held redet fast nie über sich. Er meldet und erklärt, was andere tun |
| 9 | nichts, aber Passiv und Konjunktiv: wird, würde ja gern, darf, des | Ein Museum im Kinderzimmer besteht aus Regeln, und mit jeder Regel kann sich jemand herausreden, auch die anderen |
| 10 | nichts, aber erzählte Sätze in der Vergangenheit: war, wurde, legte, gehörte, musste, dazu „und dann“ | Eine Statue braucht eine Geschichte zum Einschlafen, und das Kind muss sie erzählen |
| 11 | nichts, aber wird, werden, wegen, wenn, bevor, ihr, euch, später | Eine rote Ampel und vierzehn Autos: Das Kind redet nicht über sich, es sagt an, und jede Ansage wird zu gut befolgt |
| 12 | nichts, aber dass, ob, sobald, sondern, soll, sollen, ihr, ihnen | Eine Nachricht wandert durch die Stuhlreihe und kommt anders an, als sie losging |
| 13 | nichts, aber dass-Sätze, „sobald“, „weil“, „eigentlich“ | Das Kind spricht für andere, bis es nachts für sich selbst spricht. Alle halten es für die Bauleitung, und es ist ein Kind |
| 14 | nichts, aber trocken, draußen, drinnen, dürfen, brauchen, trotzdem, weil, ohne, dazu du und Sie nebeneinander | Der Funkspruch ist für ein Kind, und ein Erwachsener hört mit |
| 15 | nichts, aber nicht … sondern, wer, wenn, muss, sollen, will, ohne, ihn, mich, selbst | Der Bräutigam spricht jeden Satz nach |
| 16 | nichts, aber schlafen, solange, keiner, niemand, nie, ohne, sonst, vielleicht, werden | Was keiner darf, solange die Vögel schlafen |
| 17 | nichts, aber möchte, hätte, könnte, lieber, vielleicht, etwas, dazu, ohne | Höflich absagen, und jede Absage wird serviert |
| 18 | nichts, aber noch einmal eigener Text (ein Ortsname), dazu wenn, bis, alle, jeder, keiner, dann | Vierzehn Autos sollen fertig werden, und das Dorf braucht ein Schild |

- Lange Wörter wachsen Stück für Stück: Dinozahn, Dinozahnbürste, Dinozahnbürstenhalter. Man tippt den bekannten Anfang noch einmal und hängt etwas an.
- Zwei Schwierigkeiten in einer Folge: Die erste Antwort ist kürzer oder leichter, die freche länger oder schwerer.
- Neue Zeichen stehen beim ersten Mal in einer Zeile mit `milde`. Das heißt: kein Verdacht und kein Urteil. Groß und klein zählt auch dort, nur nicht in den fünf Sätzen mit `klein` am Anfang von Folge 1.

Aus Folge 4 gelernt:

- Das `@` findet niemand durch Suchen. Deshalb wird es beim ersten Mal sofort erklärt, beim zweiten nach zwei Sekunden, danach wie jede Taste erst nach Zögern. Seit 0.32.1 gilt das auch für Zeichen mit ⇧, den Strich und die ersten Großbuchstaben (siehe „Aus Rückmeldungen gelernt“). Alle anderen Tasten bleiben bei der Regel.
- Unterstrichen sind Griffe, häufige Buchstabenfolgen für einen Rutsch (0.32.0): Der Strich füllt sich beim Tippen, leuchtet auf, wenn der Griff sitzt, und wird blass, wenn nicht. Erklärt wird er beim ersten gelungenen Griff und danach gelegentlich wieder, nie im Verhör. Wer nie einen schafft, bekommt gesagt, was der Strich will.
- Fast richtige Griffe (Q ohne AltGr, AltGr noch gedrückt, 1 statt !) bekommen einen Hinweis und zählen nicht als Tippfehler.
- Das `!` nutzt sich ab. Es gehört zu Panik, Befehlen und Schildern, trockene Sätze enden mit einem Punkt.
- Ein Bindestrich steht nur, wo ihn die Rechtschreibung verlangt.
- Ein versetztes Satzzeichen kann selbst der Witz sein: „Kommt nicht! Alle sind krank!“ und „Kommt! Nicht alle sind krank!“

Aus Folge 5 gelernt:

- Neue Zeichen bekommen ihren ersten Auftritt dort, wo sie im Alltag stehen: die Klammer auf dem Schild, das Zitat im Protokoll, der Schrägstrich im Formular. Erst danach nimmt sie jemand wörtlich.
- Drei Zeichen in einer Folge gehen, wenn jedes eine eigene Wirkung hat und die Einführungen Szenen auseinanderliegen.
- Klammern und Anführungszeichen gibt es doppelt. Wer `(` und `)` verwechselt oder `'` statt `"` drückt, bekommt einen Hinweis, keinen Tippfehler. Dass sie auf den Tasten stehen, hilft nicht jedem: Auch sie werden beim ersten Mal sofort erklärt.
- Die Papptastatur sieht aus wie die eigene: Windows, Mac, iPad oder Android, immer mit der ganzen untersten Reihe. Was eine Taste schreibt, bestimmt das System, was draufsteht, die Tastatur. Eine Windows-Tastatur am Mac vermutet das Spiel erst nach dem falschen Griff (⌥ und Q). Den macht aber auch, wer nur Windows gewohnt ist. Deshalb gilt die Vermutung nur bis zum @, und gemerkt wird, was man selbst wählt: am Zettel „Sieht deine anders aus?“ oder in der Pause. Auf echten Geräten ist das noch nicht geprüft.
- Hinweise zur Tastatur können falsch sein, wenn sie nicht deutsch ist. Nach dem dritten vergeblichen Versuch sagt das Spiel deshalb nur noch: Such das Zeichen.

Aus Rückmeldungen gelernt (0.33.1):

- Der nächste Buchstabe darf nicht aussehen, als wäre er schon getippt. Er ist blass wie alles, was noch kommt, und hat einen festen roten Strich. Schwarz wird er erst durch die richtige Taste.
- Was die Hilfe verlangt, muss auch gelten. Bis der Name auf dem Schild steht (fünf Sätze in Folge 1), ist groß und klein egal, und das steht auch da. Danach zählt es für immer. Gesagt wird das einmal, am ersten Großbuchstaben. Wer es verwechselt, bekommt einen Hinweis, keinen Tippfehler. Wer auf die Tasten schaut und weitertippt, auch nicht: Bis die richtige Taste kommt, zählt nichts, und der Hinweis bleibt stehen. Egal bleibt es nur, wo Eile der Witz ist (Ente, Huhn, Stempel), in Menüs und beim ersten Buchstaben einer Wahl. Dort verlangt auch niemand ⇧, und der Streifen zeigt, was getippt wurde.
- Zeichen, die ⇧ brauchen, findet nicht jeder. Jedes wird beim ersten Mal sofort erklärt, beim zweiten nach zwei Sekunden, danach erst nach Zögern. Wer danebengreift, bekommt die Hilfe beim nächsten Mal wieder früher. Solange jemand ein neues Zeichen sucht, steigt kein Verdacht, und die Pause verdirbt kein Urteil. Auf der leuchtenden Papptaste steht das Zeichen über der Taste, wie auf der echten: So findet man auch das nächste selbst.

### Was noch zu wenig geübt wird

Gezählt nach Folge 6 (326 getippte Sätze, 1940 Wörter), verglichen mit der Häufigkeit in geschriebenem Deutsch. Die Liste ist eine Orientierung für spätere Folgen, keine Pflicht. Ein Wort kommt nur hinein, wenn die Handlung es braucht und der Satz lustig bleibt.

- Häufige Wörter sind gut abgedeckt: 88 der häufigsten 100, 175 der häufigsten 300.
- Verbundene Sätze fehlten fast ganz: 7 von 326 hatten einen Nebensatz. Folge 7 bringt weil, dass, wenn, als, damit und bevor.
- Bis Folge 7 noch nie getippt: über, zur, unter, gegen, ob, obwohl, diese, werden. Folge 8 bringt davon alle außer „diese“ und „werden“, die meisten aber nur ein- bis dreimal. Selten bleiben: durch, um, von, können.
- Seltene Buchstabenfolgen: -nder, -nter, -rden, -eren, -isch, dazu die Anfänge unter-, über- und dies-. Reichlich vorhanden sind ich, nicht, das, ist, sie, noch.
- Der Grund ist der Stil: Ausreden stehen in der Ich-Form („Ich war das nicht“). Wer erzählt, was andere getan haben, braucht die fehlenden Wörter von selbst. In Folge 8 hat das funktioniert: Er schaut durch ein Loch und meldet, was die Direktorin tut.
- Folge 9 bringt „würde“, „wird“ und „des“ (auf dem Schildchen), dazu auf dem Weg der Führung „dieser“, „dort“ und „zwischen“.
- Folge 10 bringt „eines“, „wurde“ und „dir“ und einen langen Satz, der mit jedem „und dann“ leiser wird statt lauter.

## Gesprochen oder geschrieben?

Jeder getippte Satz ist entweder gesprochen (Sprechblase) oder geschrieben (Bildschirm, Schild, Formular). Das entscheidet, welche Zeichen vorkommen dürfen.

| Zeichen | Gesprochen | Geschrieben |
|---|---|---|
| `. , ! ?` | ja, man hört sie | ja |
| `:` und `-` im Wort | ja | ja |
| ` - ` als Gedankenstrich | ja, als Pause oder Abbruch | ja |
| `"` | nur wenn jemand wörtlich zitiert wird: Er sagt: "Nein." | ja |
| `( )` | sehr selten, nur als hörbar nachgeschobene Bemerkung | ja, das ist ihr Platz |
| `/` und `@` | nie | nur dort |

- Geschriebenes erscheint beim Tippen Buchstabe für Buchstabe auf dem Schild, Formular oder Bildschirm. Die Figuren reagieren auf das, was dort steht.
- Spricht jemand über ein Zeichen oder liest es vor, sagt er seinen Namen: „Schrägstrich“, „Klammer auf“, „Klammeraffe“. Sparsam, höchstens ein paarmal je Folge, und möglichst mit einem Witz.
- Der Streifen zeigt genau, was die Taste liefert: gerade Anführungszeichen `"` (⇧ und 2) und den einfachen Strich `-`. Typografische Zeichen verlangt das Spiel nie. In der Sprechblase setzt das Spiel daraus „ “, wie im Buch.

## Humor: das Erkennungsmerkmal

Skurrile Situationen und Sätze, die in einem anderen Zusammenhang wiederkommen und dort überraschend passen.

1. **Schnell zünden.** Vorbereitung und Pointe liegen in derselben Folge, möglichst in derselben oder der nächsten Szene. Keine Pointe darf davon abhängen, dass sich jemand an eine frühere Folge erinnert. Anspielungen auf frühere Folgen sind nur eine Zugabe.
2. **Doppeldeutige Wörter und Sätze.** Erst gilt die eine Bedeutung, dann die andere: „Bloß nicht den Kopf verlieren!“, „Gib acht!“ als Türcode, „sitzen geblieben“, „Auf mich können Sie zählen!“, „Nein. Nichts.“
3. **Höchstens dreimal.** Derselbe Satz kommt pro Folge höchstens dreimal vor, bedeutet jedes Mal etwas anderes und kommt am besten aus einem anderen Mund.
4. **Kowalkes drei Sätze** („Das war ich nicht.“ „Das war schon immer so.“ „Dafür bin ich nicht zuständig.“) dürfen in jeder Folge ironisch auftauchen, wo sie sich anbieten. Sie sind auch außerhalb des Spiels zitierbar, das ist der beste Beleg, dass sie funktionieren.
5. Eine Pointe wird nicht erklärt.

Weitere Doppeldeutigkeiten auf Vorrat: abstauben (putzen, einstecken), auf den Arm nehmen (die Statue verliert Arme), durchgefallen (Prüfung, Stuhl), Satz (drei Sätze, einen Satz machen), aufgeschlagen (Buch, Knie), Noten (Musik, Schule), eine Eins stehen haben.

## Handwerk: was in Folge 3 bis 5 getragen hat

**Aufbau**

- Das Problem passt in einen Satz und steht in der ersten halben Minute fest („Die Mutter darf den Lehrer nicht treffen“).
- Jeder Rettungsversuch des Helden macht es schlimmer, und zwar durch das, was gerade getippt wurde. Der getippte Satz treibt also die Handlung und kommentiert sie nicht nur.
- Das neue Zeichen löst selbst etwas aus: Das verschluckte H macht aus halle@museum die Adresse alle@museum.
- Alle Figuren handeln vernünftig, nur aus ihrer Sicht. Niemand macht absichtlich Witze.
- Zwei Wege von etwa gleicher Güte laufen wieder zusammen. 35 bis 45 getippte Sätze je Weg sind die Obergrenze.
- Das Ende beantwortet die Frage der Folge und stellt mit wenigen Worten eine neue („Betreff: Doch.“).

**Bauarten von Pointen**

| Bauart | Beispiel |
|---|---|
| Ein Satz wechselt die Bedeutung | „Darf Herrn Zahl nicht treffen“: begegnen, dann werfen, dann ein Eimer Wasser |
| Ein Satz wechselt den Mund | „Ich bin zurzeit nicht da.“: automatische Antwort, der Lehrer im Schrank, der Held an den Dino |
| Ein Gespräch läuft mit vertauschten Rollen noch einmal | „Der Aufzug klemmt doch immer.“ |
| Jemand nimmt etwas wörtlich | Anhang: drei Omas und ein Hund stehen vor der Tür |
| Ein Zeichen kippt den Sinn | „Kommt! Nicht alle sind krank!“ |
| Ein Gegenstand wechselt die Aufgabe | Der Besen ist erst Bart, dann Besen |
| Falscher Alarm, dann echter | „Bitte alles sofort löschen!“ „Die Nachricht hatten wir schon.“ |
| Der Beweis spricht gegen den Helden | „Bei uns ist nie alles in Ordnung.“ |
| Jemand hält sich genau an das, was geschrieben steht | „ausgestorben/lebendig“: Der Dino steckt halb draußen in der Tür |
| Der Rettungsversuch gelingt zu gut | Auf dem Schild steht „nur kurz weg“. Also geht er |

**Genau hinschauen**

- Der Witz liegt auf dem letzten Wort. Danach kommt keine Erklärung, nur eine kurze Pause.
- Die Vorbereitung muss beim ersten Mal selbst einen Zweck haben. Merkt man ihr an, dass sie vorbereitet, ist die Pointe verraten.
- Das Bild muss zum Doppelsinn passen: Bei „Die sind alle“ ist der Grill leer.
- Gesprochene Pointen müssen beim Hören funktionieren. Was man nur lesen kann, gehört auf ein Schild, einen Bildschirm oder in den getippten Satz.
- Die Vertretung aus Folge 1 und 2 ist als Witz verbraucht. Muster dürfen wiederkehren, aber nicht in zwei Folgen nacheinander an derselben Stelle.

## Startseite und alles um das Spiel herum

Entschieden für 0.11, damit fremde Kinder und Eltern ohne Erklärung zurechtkommen.

- **Eine Sache ist groß.** Die Startseite zeigt ein Plakat mit einem großen Streifen: dort geht es weiter. Darunter stehen höchstens drei kleine Streifen mit je einer Zeile. Prozente gibt es nicht, nur den Namen der letzten Szene.
- **Menüs werden getippt** wie alles andere. Klicken geht immer auch. Esc führt zurück.
- **Nachspielen kostet nichts.** Jede Folge hat ihr eigenes Lesezeichen, eine einzelne Szene legt keins an. Deshalb gibt es auch keine Warnfragen.
- **Der Titel vertippt sich.** Ein Buchstabe hängt zuerst falsch, und zwar die Nachbartaste. Wer sofort den richtigen tippt, rückt ihn selbst gerade.
- **Fehler sprechen die Sprache des Museums** („Der Vorhang klemmt.“) und sagen, was man tun kann.
- **Gelobt wird nur echter Fortschritt.** Lieber kein Satz auf dem Dienstausweis als einer, der auch bei gleichem Tempo erschiene.
- **Erwachsene haben eine eigene Seite.** Dort steht auch, was das Spiel nicht verspricht: dass Kinder dadurch schneller tippen, hat niemand gemessen.
- **Bewusst nicht:** Konten, Ranglisten, Statistiktabellen, Bildschirmtastatur, Anleitung, Knöpfe sozialer Netzwerke.

## Eigener Text (Folge 6)

Dreimal schreibt das Kind selbst weiter: „Gleich hier: …“, „Grund der Verspätung: …“, „Name: …“. Was dort steht, bestimmt Requisiten, Reaktionen und den neuen Namen des Dinos.

- Der Text wird nie beurteilt, verbessert oder gelobt. Keine Uhr, kein Verdacht, keine Tippfehler, keine Statistik, kein Vorschlag „Meintest du …?“.
- **Keine Figur versteht ihn, alle tun so.** Niemand spricht ihn aus, die Figuren sagen „das“ und „es“. Deshalb kommen die Sätze ohne neue Aufnahmen aus.
- Der Text kommt mindestens zweimal wieder, einmal gleich und einmal dort, wo er unerwartet passt („Bin ich das?“).
- Ein kleines Programm ohne Wörterbuch ordnet ihn einer Gruppe zu (Tier, Essen, Tastensalat, ein Buchstabe …). Was es nicht kennt, bekommt eine von sechs Reaktionen, die zu allem passen. Sie behaupten nie, dass der Sprecher die Sache besitzt oder dass es sie nicht gibt.
- Klo-Humor ist willkommen. Beleidigungen und Sexuelles kommen nicht an die Wand. „88“, „ss“ und „kkk“ allein gelten ohne Vorwurf als leeres Blatt.
- Erkennbar Trauriges wird ohne Witz abgenommen und nicht gespeichert. Im Zweifel lieber einmal zu oft: Das kostet nur einen Gag. Trauer ohne bekannte Wörter erkennt das Programm nicht.
- Folge 18 hat eine vierte Lücke, den Ortsnamen: „Bad …“ auf dem Ortsschild. „Bad“ steht schon da, deshalb klingt alles wie ein Ort. Der Name steht danach auf dem Schild und auf dem Foto, und am Ende streicht das Kind ihn durch. Auch hier spricht ihn niemand aus.
- Zweimal leeres Enter genügt, dann schreibt Kowalke selbst etwas hin. Niemand muss etwas erfinden.
- Offen: Lachen Kinder über Lücke 1 und „Bin ich das?“? Folge 6 ist seit 0.13.0 veröffentlicht, die Antwort kommt vom Zusehen beim richtigen Spielen. Danach die Sätze anpassen und neu aufnehmen.

## Verhör: Was passt zur Akte?

Bis 0.13 war im Verhör immer die kurze Antwort die sichere. Man konnte es spielen, ohne zu lesen. Seit 0.14 zählt, was man selbst vorher behauptet hat.

- Alles Behauptete steht als Stichwort in der Akte. Bei einer Prüfung passt ein Satz dazu, der andere beißt sich mit genau einer Zeile. Den falschen tippt man ohne Warnung zu Ende.
- In den ersten zwei Fällen liegt die Akte offen, die Zeile ist umrandet. Das erklärt die Regel, ist aber nur Zuordnen. Ab Fall 3 wird die Akte beim Nachfragen umgedreht: Dann zählt das Gedächtnis. Wer sich widerspricht, bekommt die Hilfe bis zum Ende des Falls zurück.
- Ein Widerspruch kostet eine halbe Nase (sie wird lang) und bringt eine Flicklüge, die beides wahr macht. Die soll der beste Witz des Falls sein, nicht die Strafe.
- Die Länge verrät nichts: Zur kürzeren Behauptung gehört bei 8 von 15 Schuldigen der längere Prüfsatz.
- Der Gegensatz steht in den ersten Wörtern. Diskutiert ein Kind („kann doch auch sein“), fliegt das Paar raus.
- Die Zeit ist am Anfang großzügig und wird dann immer schneller knapp. Auch in Pausen steigt der Verdacht im eigenen Tempo, sonst verliert, wer seine Tasten noch sucht.
- Beim Zusehen achten auf: Schaut das Kind in die Akte, bevor sie umgedreht wird? Lacht es über die Flicklüge? Woran endet der Lauf, am Tempo oder am Widerspruch?
- Später: ein zweiter geprüfter Fakt je Schuldigem, eine dritte Ortsfrage.

**Das Tuch klemmt.** Wer Bilder nur anklickt, bekommt beim zweiten eine Verwaltung, die Klicks bearbeitet. Tippen ist der schnellere Weg, aber drei Klicks reichen auch. Kein Satz kommt zweimal.

**Wiederholung mit Wendung.** Etwas aus einer früheren Folge darf wiederkommen, wenn es im neuen Zusammenhang etwas anderes bedeutet. Wer es wiedererkennt, lacht mehr. Wer es nicht kennt, versteht die Stelle trotzdem. Nicht gemeint ist derselbe Witz mit derselben Pointe.

### Wörter vor Gericht (0.28.0)

- Nach jedem Fall sagt ein schwieriges Wort aus, dreimal, und der Spieler leiht ihm die Finger. Ein Pflaster geht ab, wenn das Wort selbst ohne Vertipper dasteht. Fehler im übrigen Satz zählen nicht, sonst übt man alles und nichts.
- Das Spiel wählt das Wort, mit dem der Spieler zuletzt die meiste Mühe hatte. Wer freigesprochen ist, kommt nach 3, 7 und 21 Tagen wieder: Verteiltes Üben hält länger als drei Wiederholungen am selben Abend.
- Jedes Wort benimmt sich so, wie es klingt („Eigentlich ist das nicht meiner.“). Der Witz steht im dritten Satz.
- Keine Uhr und keine Nasen. Das Gericht ist die Pause zwischen zwei Fällen.
- Beim Zusehen achten auf: Versteht ein Kind, dass nur das Wort zählt? Und hält das Gericht den Schwung des Verhörs auf? Es macht einen Lauf um etwa ein Fünftel länger.

## Entschieden: Lizenz, Texte nach außen, Geld

- Ab 0.22.0: Drehbücher, Stimmen, Musik und Bilder unter CC BY-NC 4.0, das Programm unter PolyForm Noncommercial 1.0.0. Bis 0.21.0 galt MIT.
- Kein Versprechen über eine Wirkung: „Tippen üben, ganz ohne Zehnfingersystem.“ Auf der Seite für Erwachsene steht, was die KI entworfen hat und wer prüft.
- Zusage auf der Seite für Erwachsene: „Was heute hier kostenlos ist, bleibt hier kostenlos.“ Ob spätere Folgen etwas kosten, ist offen. Eine geplante Zahl von Folgen steht dort nicht.
- Das Spiel hat seit Dezember 2026 ein eigenes Repository (`sxxs/tipp-dich-raus`).

## Ideen

- Fertig sind die Folgen 1 bis 18, zuletzt „Seid ihr fertig?“. Mit Folge 8 ist die Frage der ersten Folgen („Wie komme ich hier raus?“) beantwortet: Held und Mutter kommen nach Hause.
- Folge 9 „Bitte nicht berühren“ ist veröffentlicht. Das Museum stellt das Zimmer des Helden aus. Was ihn morgens vor dem Aufräumen schützt, verbietet ihm abends den Keks, den Stuhl und die Hand der Mutter. Drehbuch und Regie stehen in `folgen/folge-9.txt`. Offen bleibt, wer sich im Museum in sein Bett legt: Damit fängt Folge 10 an.
- Folge 10 „Nur noch fünf Minuten“ ist veröffentlicht. Der Held will zum ersten Mal freiwillig ins Bett, aber darin liegt die Statue und kann nicht einschlafen. Drehbuch und Regie stehen in `folgen/folge-10.txt`. Beim Zusehen achten auf: Versteht ein Kind ohne Hilfe, wer das Bett zieht und warum?
- Folge 10 endet den ersten Akt. Was geschieht, wenn das Bett vor der Schule ankommt, bleibt bis Folge 20 offen.
- Zwischen den Akten: Folge 10 endet mit dem Schlussapplaus (Szene `applaus`: alle verbeugen sich, die Statue weigert sich und tut es dann heimlich; das Bett rollt noch einmal durch das Bild, der Spieler tippt den Vorhang zu). Folge 11 beginnt mit einem Umbau bei offenem Vorhang (Szene `umbau`): Brömmel passt auf, und hinter seinem Rücken wird das Museum weggezogen. Beides ist Theater und gehört nicht zur Geschichte. Danach kommt aus dem Museum in Akt 2 nur noch vor, was an der Ampel vorbeikommt oder anruft: in Folge 12 die Stimme von Herrn Zahl, in Folge 14 der Dino mit der Ente, in Folge 16 die Vögel. Direkt ansehen: `?akt=1` und `?akt=2`.
- Zweiter Akt „Rot ist Rot“, Folgen 11 bis 20: ein neuer Ort, ein neuer Held, neue Figuren. Der Plan, die Drehbuchpläne und die Quellen der vier Musikstücke liegen in `werkzeug/akt2/`. Es gilt `ENTSCHIEDEN.md`, dann `akt2.md`.
  - Der Akt bleibt auf einer Seite der Ampel: drei Tage zu je drei Folgen (11 bis 13, 14 bis 16, 17 bis 19), dann die Nacht in Folge 20, in der das Bett aus Folge 10 genau dort hält. In jeder Folge bleibt es aus einem anderen Grund rot, und jeden Grund schafft ein getippter Satz.
  - Die Frage des Akts ist: Wann wird es grün? Bis Folge 16 will das Kind kein Grün, danach will es, und alles, was es selbst gesagt hat, hält es fest.
  - Folge 11 „Nach Ihnen“ ist veröffentlicht. Drehbuch und Regie stehen in `folgen/folge-11.txt`. Beim Zusehen achten auf: Versteht ein Kind ohne Hilfe, warum es am Ende wieder Rot ist? Und versteht es „Ich warte Ampeln“?
  - Folge 12 „Stille Post“ ist veröffentlicht. Die Technikerin kommt, sobald es weitergeht, und es geht erst weiter, wenn sie kommt. Drehbuch und Regie stehen in `folgen/folge-12.txt`. Beim Zusehen achten auf: Hört ein Kind in „ihr, ihr, ihr“ das Auto, das nicht anspringt? Versteht es, dass Ampeln „gewartet“ werden? Und ist die Kinoszene zu ruhig?
  - Folge 13 „Die Bauleitung muss ins Bett“ ist veröffentlicht. Drehbuch und Regie stehen in `folgen/folge-13.txt`. Beim Zusehen achten auf: Sieht ein Kind, dass Opa nicht schläft, bevor es gesteht? Und versteht es am Ende, warum die Leute „Den ganzen Tag“ Zeit haben?
  - Folge 14 „Nur draußen“: Die Leute tun als ein Block genau das, was getippt wird, und es regnet bis „Ja! Ich will!“. Drehbuch und Regie stehen in `folgen/folge-14.txt`. Beim Zusehen achten auf: Sieht ein Kind sofort, warum der Bräutigam nur die Hälfte hört? Merkt es, dass Kurz unter der Klappe sitzt, bevor das Kind erwischt wird? Und sieht es am Ende die drei auf dem Hügel, ohne dass jemand auf sie zeigt?
  - Folge 15 „Ja. Ende.“: Der Bräutigam spricht jeden Satz nach, und um elf Uhr werden dieselben Sätze zum Versprechen. Drehbuch und Regie stehen in `folgen/folge-15.txt`. Beim Zusehen achten auf: Merkt ein Kind von allein, dass die alten Sätze jetzt etwas anderes bedeuten? Versteht es das Entsetzen nach „Willst du mich heiraten?“, ohne sich zu schämen? Und wird es still, wenn er es dann selbst sagt?
  - Folge 16 „Alle Vögel sind schon da“: ein Fest, bei dem man nichts hören darf. Drehbuch und Regie stehen in `folgen/folge-16.txt`. Beim Zusehen achten auf: Ahnt ein Kind nach „Das freut mich.“, was gleich passiert, bevor die erste Platte fällt? Merkt es in `rede`, dass er die Schuhe meint? Und wird es nach „Nie mehr.“ still?
  - Folge 17 „Einmal nichts, bitte“: Frau Rast nimmt jedes Wort als Bestellung, auch „Nichts, danke.“, und jede Bestellung braucht die einzige Steckdose. Drehbuch und Regie stehen in `folgen/folge-17.txt`. Beim Zusehen achten auf: Merkt ein Kind beim Tippen, dass nach „grün“ der Strom weg ist? Ruft es „Erst funken!“, wenn es die Dose hergeben soll? Und versteht es am Schluss „Danach kam der Tee.“?
  - Folge 18 „Seid ihr fertig?“: Alle sollen zum Losfahren fertig werden, und aus jeder Ansage dafür wird ein Stück Dorf. Als alle am Steuer sitzen, fährt keiner ohne das Kind. Drehbuch und Regie stehen in `folgen/folge-18.txt`. Beim Zusehen achten auf: Versteht ein Kind, warum es selbst nicht mitfahren kann („solange einer fährt und einer funkt“)? Sieht es die Lücke auf dem Foto, bevor Opa „Ja. Deiner.“ sagt? Lacht es beim zweiten Schritt zurück, auch wenn es das Amt nicht kennt? Ruft es: „Dann haltet es doch nur bis fünf!“? Das ist die Lösung von Folge 20. Und fragt es, warum nicht ein anderer die Weste anzieht? Das ist noch nicht beantwortet.
  - Gelernt beim Bauen von Folge 17: Was sich wiederholt (hier die Steckdose), muss das Bild füllen und jedes Mal gleich ablaufen, sonst liest es keiner. Das Gesicht des Kindes zeigt, was nur es selbst merkt: Ein Lächeln an der falschen Stelle nimmt dem Satz den Ernst. Ein heller Ort braucht trotzdem dunkle Flächen und einen Schatten.
  - Gelernt beim Bauen von Folge 18: Gesten sind im weiten Bild zu klein. Winken, Abstimmen und Klatschen brauchen ein nahes Bild oder etwas Großes in der Hand. Das Licht darf über die Folge und auch innerhalb eines Satzes nur in eine Richtung gehen, sonst springt der Tag. Ein langer Satz kommt mit einem Bild aus, das sich beim Tippen verändert. Solange ein Bild entsteht, soll schon jemand reden, sonst wartet man zu lange auf das nächste Tippen. Gemalte Kulissen muss man selbst ansehen: Die Prüfung fand Leute auf der Fahrbahn nur auf der gebauten Straße.
  - Stille ist ein Mittel: Vor einer Pointe darf die Musik aufhören, danach kommt sie zurück, sobald wieder gewöhnlich geredet wird. Eine Pause, die durch einen ganzen Dialog läuft, klingt nach einem Fehler.
  - Gelernt beim Bauen von Folge 11: Stillstand sieht man nur, wenn sich vorher etwas bewegt hat. Und was klein ist und zählt (ein Finger, ein Klecks, eine Nummer), bekommt für einen Moment ein Bild für sich. Auf dem Weg mit den Durchsagen muss jede größer enden als die vor ihr, die letzte steht als Riesenschrift am Himmel.
- Mehr Reaktionen auf das Tipptempo in den Dialogen.
- Die frechste Ausrede eines Kindes als Bild zum Weiterschicken. Vorher klären, ob ein selbst getippter Satz das Gerät verlassen soll.
- Folge 1: weniger warten. Man könnte schon tippen, während die Frage noch gesprochen wird. Erst Kindern zusehen, dann umbauen.
- Verhör mit einem Anlass des Tages („Brömmel hat noch Fragen. Drei Minuten.“). Braucht neue Aufnahmen.

## Spielstand sichern (0.27.0)

- Kein Konto. Ein ausgewürfelter Losungssatz aus sechs Wörtern (39 Bit) verschlüsselt den Spielstand im Browser, der Server verwahrt nur ein Paket, das er nicht lesen kann. Wer keinen Satz will, nimmt eine Datei mit.
- 39 Bit genügen, weil der Server falsche Sätze zählt, je Anschluss und insgesamt. Länger wäre sicherer, aber niemand merkt sich zehn Wörter.
- Einmal pro Woche fragt das Spiel nach den ersten oder letzten drei Wörtern. Das prüft, ob es den Zettel noch gibt, und wer ihn verloren hat, bekommt einen neuen Satz, solange der Browser den Stand noch hat.
- Jede Meldung sagt zuerst, was sicher ist, dann, was zu tun ist.
