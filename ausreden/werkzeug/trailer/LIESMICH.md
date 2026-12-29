# Trailer

Zwei Filme aus dem laufenden Spiel: `eltern` (ein Gedanke ist schneller als die Finger, Übungen bleiben liegen, also bekommt das Kind einen besseren Grund zum Tippen; 1920 × 1080, Drehbuch in `eltern.py` und `szenen.cjs`) und `kinder` (ein Kinosprecher verrät das Kind und muss sich herausreden).

```
NODE_PATH=$(npm root -g) node ausreden/werkzeug/trailer/bauen.mjs            # beide
NODE_PATH=$(npm root -g) node ausreden/werkzeug/trailer/bauen.mjs eltern     # nur einer
NODE_PATH=$(npm root -g) node ausreden/werkzeug/trailer/bauen.mjs kinder     # der Kinderfilm in den Fassungen A und B
```

Die fertigen Filme liegen danach in `aus/` (nicht im Repository), der Elternfilm dazu mit Untertiteln als `.srt`. Eingebrannt sind sie trotzdem. Gefilmt werden nur Szenen, deren Skript sich geändert hat; hat sich das Spiel geändert, hilft `--neu`. Alles neu dauert ohne Grafikkarte etwa eine halbe Stunde, nur der Schnitt ein bis zwei Minuten. Nötig sind Node mit Playwright und Chromium, Python 3 mit numpy und ffmpeg.

| Was ändern? | Wo? |
|---|---|
| Dialoge, Einstellungen, Tipptempo, gewählte Antwort | `szenen.cjs` (Sprache wie in `folgen/*.txt`, dazu `@film …`; Sätze, die das Spiel oder `stimmen.json` kennt) |
| Reihenfolge, Zeiten, Untertitel, Zettel, Musik | `eltern.py`, `kinder.py` |
| Gedankenblase, graues Übungsprogramm, Antrag mit Stempel, Schlusskarte im Elternfilm | `rahmen.html` |
| Kinoschrift, Bilder aus den Folgen, Tastatur und Titel im Kinderfilm | `kino.js` |
| Neuer oder anderer gesprochener Satz | `stimmen.json`, dann `sprechen.py` (fünf Aufnahmen je Satz, die beste mit `nimm` übernehmen) |
| Kinomusik | `musik.py`, schreibt `musik/*.mp3` |
| Filmkorn, Funken, Beben, Blitze, Kinobalken, Vorhang | `effekte.py`, Korn in `schnitt.py` |

Schnittzeiten, die von den Szenen abhängen, liest `schnitt.py` aus dem Protokoll der Aufnahme. Tippt der Held schneller, wandern Untertitel, Musik und Schnitte mit. Im Elternfilm folgen alle Zeiten aus der Länge der Aufnahmen.

## Kinderfilm

Das Drehbuch mit allen Bildern steht in `DREHBUCH-KINDER.md`. In `szenen.cjs` gehört zu jeder Bildgruppe eine Szene:

| Szene | Bilder | Inhalt |
|---|---|---|
| `verrat` | 1 bis 6 | Der Erzähler verrät das Kind, BRÖMMEL kommt |
| `statue` | 7 bis 11 | Der erste getippte Satz macht aus dem Kind eine Statue |
| `wunder` | 12 bis 14c | Drei Bilder aus den Folgen, danach kurz Schwarz |
| `sturmkind` | 15, Fassung A | Unser Kind im Licht von drei Scheinwerfern |
| `sturmbild` | 15, Fassung B | Schnelle Bilder aus den Folgen |
| `kaiser` | 16 bis 20 | „Wer schreit hier so?“ bis „Verzeihung.“ |
| `naalso` | 21 | „Na also.“, kann entfallen |
| `raus` | 22 bis 24 | Das Licht geht aus, Titel |
| `halt` | 25 | „Halt! Wer ist da?“ |

Die Fassungen A und B unterscheiden sich nur in Bild 15. `bauen.mjs kinder` nimmt fehlende oder geänderte Szenen auf und schneidet beide. Sind alle Szenen aufgenommen, genügt der Schnitt:

```
python3 kinder.py             # A und B
python3 kinder.py A           # nur A
python3 kinder.py A ohne      # A ohne „Na also.“
python3 kinder.py ohne        # A und B ohne „Na also.“
```

Die Ergebnisse heißen `aus/tipp-dich-raus-kinder-A.mp4`, `-B.mp4`, `-A-ohne.mp4` und `-B-ohne.mp4`. In den Fassungen `ohne` steht „Verzeihung.“ etwas länger, und der helle Saal ist noch einmal kurz zu sehen, bevor das Licht ausgeht.

Jede Szene beginnt mit `@film marke anfang` und endet mit `@film marke ende`. Alle Zeiten im Schnitt kommen aus solchen Marken. Beim Umbenennen einer Marke auch `kinder.py` anpassen. Wird in `verrat` die Stelle verschoben, an der BRÖMMEL dem Erzähler ins Wort fällt (`marke schnitt1`), muss sie im Wort „weiß“ bleiben: nach dem „ei“, vor dem „ß“.

Nach Bild 15 hört das Orchester auf, nur die Trompete spielt weiter und rutscht ab. `musik.py` nimmt sie dafür einzeln auf (`sturm-trompete`), `fanfare()` in `kinder.py` legt sie darunter. Solange der Erzähler flüstert, ist sie stumm.

Die Lautstärke wird am Ende mit einem festen Wert angehoben (`mische()`), damit leise Stellen leise bleiben. Uhr, Stein und Pling stehen in `musik.py`, Pappe und Schuhe in `effekte.py`.

## Eigene Stimme im Elternfilm

Text, Dauer und Sprechweise: `AUFNAHME.md`. Die fertig bearbeitete Aufnahme liegt am Stück in `stimmen/erzaehler.flac`, `erzaehler.py` schneidet daraus `stimmen/eltern-*.mp3`. Am Klang ändert der Film nichts: kein Filter, kein Kompressor, kein Hall, nur eine feste Verstärkung (`LAUTER` in `eltern.py`). Ein Versuch mit EQ, Kompressor, kurzem Hall und `loudnorm` über der Mischung klang blechern. `schon`, `immernoch` und `gut` sind die Mutter, sie bleiben.

Die Aufnahme ist absichtlich nicht im Repository, weil es öffentlich ist. Hier liegen unter `stimmen/eltern-*.mp3` noch die künstlichen Stimmen der früheren Fassung. Der Film lässt sich mit ihnen bauen, aber die Zeiten in `eltern.py` gehören zur echten Aufnahme; passend zu den künstlichen Stimmen sind sie im Stand `84012a2`.
Für eine neue Aufnahme:

- `ZEITEN` in `erzaehler.py`: Anfang und Ende jeder Passage in Sekunden. Danach `python3 erzaehler.py`, dann `bauen.mjs eltern`.
- `KUENSTLICH = True` zeigt im ersten Bild den Hinweis auf eine künstliche Stimme.
- `WORT`: Sekunde, in der ein Wort in seiner Aufnahme beginnt. Danach richten sich Schnitte und Untertitel.
- `LUFT`: Stille, die vor „Umlauten“ und „und Satzzeichen“ eingefügt wird, damit die Bilder lesbar sind. 0, wenn die Aufnahme dort schon Pausen hat.
- `ton.zimmer` in `eltern.py` legt leises Raumgeräusch unter den ganzen Film, damit die Pausen der entrauschten Aufnahme nicht auffallen.

## Aufnahme

`aufnehmen.cjs` filmt Bild für Bild mit einer künstlichen Uhr (`uhr.js`) und festem Zufall, schon beim Laden der Seite. Zweimal gefilmt sind Tasten, Zeiten, Figuren und Ton gleich, nur das Papierkorn über dem Bild kann anders liegen. `zufall: 3` an einer Szene würfelt andere Sprüche. Für einen schnellen Entwurf: `FPS=4 node aufnehmen.cjs kaiser`.

Der frühere Elternfilm mit dem Theater im Fenster steht im Stand `80aaf92`.

Der Kinosprecher ist eine Aufnahme aus ElevenLabs (`stimmen/sprecher.mp3`, alle Zeilen hintereinander). `sprecher.py` zerschneidet sie. Voice Design: „A German stage actor, male, around 55, with a deep, resonant bass-baritone. He narrates a movie trailer as if it were the most important film ever made: dark and mysterious when quiet, thundering when loud, always completely serious.“ Die Emotion steht vor jedem Satz in eckigen Klammern, etwa `[whispers, dark, very slow]` oder `[shouting, apocalyptic]`: erst riesig („Ein Dino!“), dann todernst („Er ist undicht.“). Bei neuen Längen die Wartezeiten nach `marke kind` und `marke sturm` in `szenen.cjs` anpassen. Die Orchesterschläge von `kind` stehen in `musik.py`.


Die Schrift Cinzel steht unter der SIL Open Font License (`schrift/`).

Vor dem Veröffentlichen einmal mit Ton und einmal stumm ansehen. Der Elternfilm sagt nur, was das Spiel wirklich tut (Tastenhilfe, gemerkte Fehler, Ausstellung), und verspricht keinen Lernerfolg. BRÖMMELs neue Sätze in der Tonhöhe seiner Sätze im Spiel aussuchen, sonst klingt er wie zwei Leute.
