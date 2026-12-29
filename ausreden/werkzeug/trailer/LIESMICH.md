# Trailer

Zwei Filme aus dem laufenden Spiel: `eltern` (ein Gedanke ist schneller als die Finger, Übungen bleiben liegen, also bekommt das Kind einen besseren Grund zum Tippen; 1920 × 1080, Drehbuch in `eltern.py` und `szenen.cjs`) und `kinder` (ein Kinosprecher verrät das Kind und muss sich herausreden).

```
NODE_PATH=$(npm root -g) node ausreden/werkzeug/trailer/bauen.mjs            # beide
NODE_PATH=$(npm root -g) node ausreden/werkzeug/trailer/bauen.mjs eltern     # nur einer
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

## Eigene Stimme im Elternfilm

Text, Dauer und Sprechweise: `AUFNAHME.md`. Der Erzähler liegt in einzelnen Dateien `stimmen/eltern-*.mp3`, der Wortlaut steht in `stimmen.json`. Zum Austauschen die Dateien unter demselben Namen ersetzen (alle außer `schon`, `immernoch` und `gut`, das ist die Mutter), in `eltern.py` nachsehen und `bauen.mjs eltern` starten:

- `KUENSTLICH = False` nimmt den Hinweis auf die künstliche Stimme vom ersten Bild.
- `WORT`: Sekunde, in der ein Wort in seiner Aufnahme beginnt. Danach richten sich Schnitte und Untertitel.
- `LUFT`: Stille, die vor „Umlauten“ und „und Satzzeichen“ eingefügt wird, damit die Bilder lesbar sind. 0, wenn die Aufnahme dort schon Pausen hat.

## Aufnahme

`aufnehmen.cjs` filmt Bild für Bild mit einer künstlichen Uhr (`uhr.js`) und festem Zufall, schon beim Laden der Seite. Zweimal gefilmt sind Tasten, Zeiten, Figuren und Ton gleich, nur das Papierkorn über dem Bild kann anders liegen. `zufall: 3` an einer Szene würfelt andere Sprüche. Für einen schnellen Entwurf: `FPS=4 node aufnehmen.cjs petzt`.

Der frühere Elternfilm mit dem Theater im Fenster steht im Stand `80aaf92`.

Der Kinosprecher ist eine Aufnahme aus ElevenLabs (`stimmen/sprecher.mp3`, alle Zeilen hintereinander). `sprecher.py` zerschneidet sie. Voice Design: „A German stage actor, male, around 55, with a deep, resonant bass-baritone. He narrates a movie trailer as if it were the most important film ever made: dark and mysterious when quiet, thundering when loud, always completely serious.“ Die Emotion steht vor jedem Satz in eckigen Klammern, etwa `[whispers, dark, very slow]` oder `[shouting, apocalyptic]`: erst riesig („Ein Dino!“), dann todernst („Er ist undicht.“). Bei neuen Längen die Wartezeiten bei `marke kind` und `marke sturm` in `szenen.cjs` anpassen, der Orchesterschlag von `kind` steht in `musik.py`.

Bricht das Orchester ab, spielt seine eigene Trompete weiter: `musik.py` nimmt sie zusätzlich einzeln auf (`kind-trompete`, `sturm-trompete`), `fanfare()` in `kinder.py` legt sie durchgehend darunter.

Die Schrift Cinzel steht unter der SIL Open Font License (`schrift/`).

Vor dem Veröffentlichen einmal mit Ton und einmal stumm ansehen. Der Elternfilm sagt nur, was das Spiel wirklich tut (Tastenhilfe, gemerkte Fehler, Ausstellung), und verspricht keinen Lernerfolg. BRÖMMELs neue Sätze in der Tonhöhe seiner Sätze im Spiel aussuchen, sonst klingt er wie zwei Leute.
