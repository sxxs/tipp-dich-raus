# Neue Versionen automatisch veröffentlichen

Der Server sieht alle zwei Minuten nach, ob sich in `ausreden/` etwas geändert hat, und holt es sich: von `main` für die echte Seite, von `staging` für die Probebühne. GitHub bekommt keinen Zugang zum Server.

Neue Versionen kommen nie direkt auf `main`. Sie kommen zuerst auf den Branch `staging`, also nach https://staging.tippdichraus.de/. Erst nach dem Ja des Besitzers rückt `main` auf denselben Commit vor: `STAGING.md`.

## So funktioniert es

Skript, Dienste und Zeitplan stehen im privaten Repository.

- Das Abholskript läuft als eigener Benutzer, der nur in die Ordner des Spiels schreiben darf. Es führt nichts aus diesem Repository aus.
- Es kopiert nur Dateiarten, die das Spiel braucht, keine Programme für den Server und keine `.htaccess`. Unterscheidet sich `htaccess` von der Datei auf dem Server, steht ein Hinweis im Journal.
- Passen die Versionsnummern in `js/main.js` und `index.html` nicht zusammen, veröffentlicht es nichts.
- Es löscht nichts. Wer gerade spielt, braucht vielleicht noch die alten Dateien.
- `https://tippdichraus.de/stand.txt` nennt den veröffentlichten Stand (`git rev-parse HEAD:ausreden`). Der Ablauf `tippdichraus.de` unter „Actions“ bei GitHub prüft das nach jedem Push auf `main` und `staging`. Danach fragt er mit `onlinetest.mjs` jede Datei der Seite einmal ab, denn `stand.txt` merkt nicht, wenn das Skript eine Dateiart auslässt. Kommt die Version nicht an oder fehlt eine Datei, schlägt er fehl, und GitHub schickt eine Mail.

## Prüfen

```sh
git fetch origin
curl -s https://tippdichraus.de/stand.txt               # gleich wie: git rev-parse origin/main:ausreden
curl -s https://staging.tippdichraus.de/stand.txt       # gleich wie: git rev-parse origin/staging:ausreden
curl -s https://tippdichraus.de/js/main.js | grep -o "VERSION = '[^']*'"
```

Mehr Prüfungen von außen: `ANLEITUNG.md`.

## Bei jedem Update: Braucht der Server etwas?

Die Automatik holt nur das Spiel. Zwei Dateien des Servers liegen in diesem Repository, kommen aber nicht mit einem Push an. Deshalb vor jedem Vorrücken von `main` nachsehen, `COMMIT` ist der Commit, der veröffentlicht werden soll:

```sh
git fetch origin
git diff --stat origin/main COMMIT -- ausreden/werkzeug/server/htaccess ausreden/werkzeug/server/tresor.py
```

- **Keine Ausgabe:** Am Server ist nichts zu tun.
- **Eine der beiden Dateien hat sich geändert:** dem Besitzer den Commit auf `staging` nennen. Er wird im privaten Repository eingetragen und angewendet, eine neue `htaccess` zuerst auf der Probebühne. Erst danach `main` vorrücken. Der neue Serverteil muss auch mit der bisherigen Spielversion zurechtkommen, denn sie ist in manchen Browsern noch offen. Schon ein geänderter Kommentar in `tresor.py` startet den Tresor neu.
- **Das Spiel braucht eine neue Dateiart** (wie damals WebP), eine Änderung am Abholskript, an Apache oder am Zeitplan: dem Besitzer sagen, das geht nur im privaten Repository. Eine ausgelassene Dateiart fällt auf der Probebühne auf, weil `onlinetest.mjs` dort Dateien vermisst.

Das Ergebnis dem Besitzer immer sagen, auch wenn nichts zu tun ist.

## Die beiden Filme

`filme/eltern.mp4` und `filme/kinder.mp4` liegen nur auf dem Server, nicht im Repository. Die Automatik bringt sie nicht mit und löscht sie auch nicht. Von Hand, vor dem Push einer Seite, die sie braucht:

```sh
sh ausreden/werkzeug/filme-hochladen.sh SERVER ORDNER     # ORDNER enthält eltern.mp4 und kinder.mp4, höchstens 40 MB je Film
```

Das Skript prüft danach, ob beide Filme ankommen, auch stückweise, denn sonst spielt Safari sie nicht ab. Fehlt ein Film, zeigt die Seite an seiner Stelle ein Bild. Bei einem neuen Film in `js/einblick.js` die Zahl `n` erhöhen. Nach einem Umzug des Servers einmal neu hochladen.

## Später

- **Die echte Seite ist kaputt, zurück zur vorigen Version:** einen Zweig von `origin/main` anlegen, dort `git revert` und eine neue Versionsnummer, die es auch auf `staging` noch nicht gab.
  - Enthält `staging` nichts Neueres: diesen Commit auf `staging` ausprobieren, dann `main` vorrücken.
  - Enthält `staging` Neueres: den Commit lokal prüfen, nach dem Ja des Besitzers direkt auf `main` pushen (fast forward, nie `--force`), danach `main` in `staging` einarbeiten.
  - Nie `main` auf einen Stand von `staging` setzen, der ungeprüfte Commits enthält.
- **Die Automatik anhalten:** im privaten Repository.
- `hochladen.sh` ist nur noch für den Notfall. Es schreibt an der Automatik vorbei, auch die `.htaccess`. Danach stimmen Besitzer und Rechte der Dateien nicht mehr, und die Automatik kann sie nicht überschreiben, bis das private Repository wieder angewendet ist. Vorher dem Besitzer Bescheid geben.
