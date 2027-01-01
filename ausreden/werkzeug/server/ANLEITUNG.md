# tippdichraus.de auf dem eigenen Server

Wie der Server eingerichtet ist, steht im privaten Repository des Besitzers: Virtual Hosts, Zertifikate, Dienste, Abholskript, Zeitplan und Tresor, für die echte Seite und für die Probebühne. Jede Änderung am Server wird dort eingetragen und von dort angewendet, nie von Hand auf dem Server.

In dieses Repository gehören keine Servernamen, IP-Adressen, Benutzer oder Zugangsdaten. Es ist öffentlich.

## Was in diesem Ordner liegt

Das private Repository nimmt vier Dateien aus einem festgelegten Commit, der auf `origin/staging` oder `origin/main` liegen muss. Sie dürfen nicht umbenannt oder verschoben werden:

| Datei | Wofür |
|---|---|
| `htaccess` | Regeln für Apache: Zwischenspeicher, Dateiarten, Sicherheitskopfzeilen |
| `tresor.py` | bewahrt die verschlüsselten Spielstände auf: `TRESOR.md` |
| `tresortest.py` | prüft `tresor.py`, hier, unter „Actions“ und auf dem Server vor jeder neuen Fassung |
| `onlinetest.mjs` | prüft von außen, ob jede Datei der Seite richtig ankommt. Darf nur eingebaute Module von Node importieren |

Die Anleitungen:

- `AUTOMATIK.md`: wie eine Version auf den Server kommt, und ob er dafür etwas braucht
- `STAGING.md`: die Probebühne und der Weg einer Version bis zur echten Seite
- `TRESOR.md`: die verschlüsselten Spielstände

## Von außen prüfen

```sh
curl -sI http://tippdichraus.de/ | head -3                  # 301 auf https://tippdichraus.de/
curl -sI https://www.tippdichraus.de/ | head -3             # 301 auf https://tippdichraus.de/
curl -sI https://tipp-dich-raus.de/ | head -3               # ebenso
curl -sI https://www.tipp-dich-raus.de/ | head -3           # ebenso
curl -sI https://tippdichraus.de/ | grep -iE 'HTTP|cache-control|content-security|set-cookie'  # 200, no-cache, CSP, kein Cookie
curl -s  https://tippdichraus.de/js/main.js | grep -o "VERSION = '[^']*'"
curl -sI "https://tippdichraus.de/js/main.js?v=1.0" | grep -i cache-control                    # immutable
curl -sI https://tippdichraus.de/bilder/vorschau-1.jpg | grep -i content-type                  # image/jpeg
curl -s -o /dev/null -w '%{http_code}\n' https://tippdichraus.de/.htaccess                     # 403
curl -s -o /dev/null -w '%{http_code}\n' https://tippdichraus.de/werkzeug/pruefen.mjs           # 404
node ausreden/werkzeug/server/onlinetest.mjs                # jede Datei, mit dem Stand von main im Ordner
```

Danach im Browser (Safari): Startseite, ein paar Sätze mit Ton, neu laden, „Weiter“, `erwachsene.html`, Impressum. Die Konsole meldet keine Fehler.

`datenschutz.html` verspricht gekürzte IP-Adressen in den Protokollen und bei `/tresor` gar keine. Wer im privaten Repository etwas an den Protokollen ändert, muss das einhalten.
