# Trailer

Zwei Filme aus dem laufenden Spiel: `eltern` (Tipptrainer machen so viel Spaß wie Hausaufgaben, sind aber keine Pflicht, dann das Spiel im Fenster) und `kinder` (ein Kinosprecher verrät das Kind und muss sich herausreden).

```
NODE_PATH=$(npm root -g) node ausreden/werkzeug/trailer/bauen.mjs            # beide
NODE_PATH=$(npm root -g) node ausreden/werkzeug/trailer/bauen.mjs eltern     # nur einer
```

Die fertigen Filme liegen danach in `aus/` (nicht im Repository). Gefilmt werden nur Szenen, deren Skript sich geändert hat; hat sich das Spiel geändert, hilft `--neu`. Alles neu dauert ohne Grafikkarte etwa zehn Minuten, nur der Schnitt weniger als eine. Nötig sind Node mit Playwright und Chromium, Python 3 mit numpy und ffmpeg.

| Was ändern? | Wo? |
|---|---|
| Dialoge, Einstellungen, Tipptempo, gewählte Antwort | `szenen.cjs` (Sprache wie in `folgen/*.txt`, dazu `@film …`; Sätze, die das Spiel oder `stimmen.json` kennt) |
| Reihenfolge, Zeiten, Untertitel, Zettel, Musik | `eltern.py`, `kinder.py` |
| Fenster, Tastatur, Zettel, Schlusskarte | `rahmen.html` |
| Kinoschrift, Bilder aus den Folgen, Tastatur und Titel im Kinderfilm | `kino.js` |
| Neuer oder anderer gesprochener Satz | `stimmen.json`, dann `sprechen.py` (fünf Aufnahmen je Satz, die beste mit `nimm` übernehmen) |
| Kinomusik | `musik.py`, schreibt `musik/*.mp3` |
| Filmkorn, Funken, Beben, Blitze, Kinobalken, Vorhang | `effekte.py`, Korn in `schnitt.py` |

Schnittzeiten, die von den Szenen abhängen, liest `schnitt.py` aus dem Protokoll der Aufnahme. Tippt der Held schneller, wandern Zettel, Musik und Schnitte mit. Fest sind nur die ersten Sekunden des Elternfilms.

`aufnehmen.cjs` filmt Bild für Bild mit einer künstlichen Uhr (`uhr.js`) und festem Zufall. Auf einem langsamen Rechner dauert es länger, das Ergebnis bleibt gleich. Die Aufnahme ist 1280 × 720. Für einen schnellen Entwurf: `FPS=4 node aufnehmen.cjs petzt`.

Der Kinosprecher ist eine Aufnahme aus ElevenLabs (`stimmen/sprecher.mp3`, alle Zeilen hintereinander). `sprecher.py` zerschneidet sie. Voice Design: „A German stage actor, male, around 55, with a deep, resonant bass-baritone. He narrates a movie trailer as if it were the most important film ever made: dark and mysterious when quiet, thundering when loud, always completely serious.“ Die Emotion steht vor jedem Satz in eckigen Klammern, etwa `[whispers, dark, very slow]` oder `[shouting, apocalyptic]`: erst riesig („Ein Dino!“), dann todernst („Er ist undicht.“). Bei neuen Längen die Wartezeiten bei `marke kind` und `marke sturm` in `szenen.cjs` anpassen, der Orchesterschlag von `kind` steht in `musik.py`.

Bricht das Orchester ab, spielt seine eigene Trompete weiter: `musik.py` nimmt sie zusätzlich einzeln auf (`kind-trompete`, `sturm-trompete`), `fanfare()` in `kinder.py` legt sie durchgehend darunter.

Die Schrift Cinzel steht unter der SIL Open Font License (`schrift/`).

Vor dem Veröffentlichen einmal mit Ton und einmal stumm ansehen. Die Zettel im Elternfilm nennen nur, was das Spiel wirklich tut (`js/verhoer.js`, `js/fakten.js`, `js/gericht.js`), und versprechen keinen Lernerfolg. BRÖMMELs neue Sätze in der Tonhöhe seiner Sätze im Spiel aussuchen, sonst klingt er wie zwei Leute.
