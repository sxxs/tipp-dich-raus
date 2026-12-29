# Trailer

Zwei Filme aus dem laufenden Spiel: `eltern` (Problem, was nicht half, Lösung) und `kinder` (Frage im ersten Bild, drei Witze, offenes Ende).

```
NODE_PATH=$(npm root -g) node ausreden/werkzeug/trailer/bauen.mjs            # beide
NODE_PATH=$(npm root -g) node ausreden/werkzeug/trailer/bauen.mjs eltern     # nur einer
```

Die fertigen Filme liegen danach in `aus/` (nicht im Repository). Gefilmt werden nur Szenen, deren Skript sich geändert hat; hat sich das Spiel geändert, hilft `--neu`. Alles neu dauert ohne Grafikkarte etwa zehn Minuten, nur der Schnitt weniger als eine. Nötig sind Node mit Playwright und Chromium, Python 3 mit numpy und ffmpeg.

| Was ändern? | Wo? |
|---|---|
| Dialoge, Einstellungen, Tipptempo, gewählte Antwort | `szenen.cjs` (Sprache wie in `folgen/*.txt`; nur Sätze, die im Spiel schon vertont sind) |
| Reihenfolge, Zeiten, Untertitel, Zettel, Musik | `eltern.py`, `kinder.py` |
| Fenster, Tastatur, Zettel, Schlusskarte | `rahmen.html` |
| Neuer Sprechersatz | `sprechen.py`, dann die beste Aufnahme als mp3 nach `stimmen/` |

Schnittzeiten, die von den Szenen abhängen, liest `schnitt.py` aus dem Protokoll der Aufnahme. Tippt der Held schneller, wandern Zettel, Musik und Schnitte mit. Fest sind nur die ersten Sekunden des Elternfilms.

`aufnehmen.cjs` filmt Bild für Bild mit einer künstlichen Uhr (`uhr.js`) und festem Zufall. Auf einem langsamen Rechner dauert es länger, das Ergebnis bleibt gleich. Die Aufnahme ist 1280 × 720. `node aufnehmen.cjs nase 1.5` nimmt in 1920 × 1080 auf; für den Kinderfilm in dieser Größe muss auch `GROSS` in `kinder.py` geändert werden.

Vor dem Veröffentlichen einmal mit Ton und einmal stumm ansehen. Die Zettel „Nebenbei geübt“ nennen nur, was in den beiden Sätzen steckt, und versprechen keinen Lernerfolg.
