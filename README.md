# Tipp dich raus!

Ein Papptheater für die Tastatur. Ein Kind steckt nachts im Museum fest und redet sich mit immer neuen Ausreden heraus. Getippt werden ganze deutsche Sätze aus häufigen Wörtern, mit beliebigen Fingern.

**[Play](https://tippdichraus.de/)** | v0.31.2 (sechzehn Folgen)

![Ein Nachtwächter leuchtet einer verdächtig lebendigen Statue ins Gesicht](ausreden/bilder/vorschau-1.jpg)

- Für Kinder von etwa 9 bis 13, gebraucht wird eine richtige Tastatur mit deutscher Belegung
- Folge 1 „Ich bin nicht hier“, danach fünfzehn weitere Folgen und das „Verhör“, das so lange weitergeht, bis die Lügen auffliegen
- Verdacht steigt bei Pausen mitten im Satz, gemessen am eigenen Tempo, und bei Tippfehlern
- Gesprochene Figuren, die Stimmen sind künstlich erzeugt (Qwen3-TTS)
- Kein Konto, keine Werbung, kein Tracking. Der Fortschritt bleibt im Browser

Antworten für Eltern und Schulen: [Seite für Erwachsene](https://tippdichraus.de/erwachsene.html)

## Entwicklung

Statische ES-Module ohne Build. Zum Starten genügt ein beliebiger Webserver auf dem Ordner `ausreden/` (so hieß das Spiel früher):

```sh
python3 -m http.server -d ausreden 8000
```

- `ausreden/KONZEPT.md`: was das Spiel will und wie Folgen entstehen
- `ausreden/folgen/`: die Drehbücher, Format am Anfang von `folge-1.txt`
- `ausreden/werkzeug/LIESMICH.md`: Stimmen, Musik, Bilder, Prüfungen
- `CLAUDE.md`: Regeln und Aufbau des Programms

Vor jedem Push: `node ausreden/werkzeug/pruefen.mjs` und `node ausreden/werkzeug/spieltest.mjs` (braucht Playwright).

Gearbeitet wird auf `main`: Das holt sich der Server nach etwa zwei Minuten selbst für die Probebühne. Auf die echte Seite kommt nur, was auf `prod` geschoben wird (`ausreden/werkzeug/server/STAGING.md`). Bis Version 0.22.1 lag das Spiel in [sxxs/misc-public](https://github.com/sxxs/misc-public).

## Lizenz

Drehbücher, Stimmen, Musik und Bilder: CC BY-NC 4.0. Das Programm: PolyForm Noncommercial 1.0.0. Fassungen bis 0.21.0: MIT. Genaueres steht in [LICENSE](LICENSE).
