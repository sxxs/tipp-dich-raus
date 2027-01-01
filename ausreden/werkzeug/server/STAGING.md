# Die Probebühne: staging.tippdichraus.de

Das Spiel wird von fremden Leuten benutzt, viele davon sind Kinder. Deshalb wird jede neue Version zuerst unter https://staging.tippdichraus.de/ ausprobiert. Auf die echte Seite kommt danach genau derselbe Commit.

| Branch | Adresse | Wann |
|---|---|---|
| `main` | https://staging.tippdichraus.de/ | jeder Push, hier wird gearbeitet |
| `prod` | https://tippdichraus.de/ | nur nach dem Ja des Besitzers |

`main` ist der voreingestellte Branch. Ein Push aus Versehen landet deshalb auf der Probebühne und nie auf der echten Seite. Einen Branch `staging` gibt es nicht mehr.

## Der Weg einer Version

1. Auf den Branch `main` pushen. Nach etwa zwei Minuten ist sie dort. Der Ablauf `tippdichraus.de` unter „Actions“ prüft das. Jeder Push auf `main`, der am Spiel etwas ändert, erhöht die Versionsnummer, auch eine kleine Korrektur. Sonst behalten die Browser die alten Dateien.
2. Ausprobieren. Ein kleines Schild zeigt die Version.
3. Nach dem Ja des Besitzers. `COMMIT` ist der Commit, mit dem diese Nummer auf `main` ausprobiert wurde. `git rev-parse COMMIT:ausreden` muss gleich https://staging.tippdichraus.de/stand.txt sein:
   ```sh
   git fetch origin
   git push origin COMMIT:prod
   ```
   Lehnt Git das ab, hat `prod` Commits, die auf `main` fehlen. Dann `prod` in `main` einarbeiten und bei 1 beginnen. Nie mit `--force`, und nie direkt auf `prod` committen.

Vor Schritt 3 gilt weiter `AUTOMATIK.md`, „Bei jedem Update: Braucht der Server etwas?“.

## So funktioniert es

- **Ein Programm:** Auf beiden Adressen laufen dieselben Dateien. Nur `js/probebuehne.js` und `OHNE` in `js/tresor.js` sehen nach dem Namen der Adresse.
- **Der feste Link:** `https://staging.tippdichraus.de/#probe=GEHEIMNIS` öffnet die Seite. Das Geheimnis kommt in den lokalen Speicher des Browsers und verschwindet sofort aus der Adresse. Der Link geht auf jeder Seite und wird pro Browser einmal gebraucht. Ohne ihn erscheinen nur zwei Sätze und ein Link zum echten Spiel.
- **Was der Link nicht ist:** Er schützt keine Geheimnisse, denn das Repository ist öffentlich. Er verhindert, dass sich Fremde in eine Testversion verirren.
- **Das Schild:** „Probebühne“ mit der Version, auf jeder Seite. Ein Klick öffnet das Testmenü (`?test`): alle Akte, Folgen und Szenen, auch eine noch nicht freigegebene Folge, dazu Verhör und Fakten. Dort wird nichts gespeichert. Ein zweiter Klick führt zurück zum Spiel. Auf tippdichraus.de gehen `?test`, `?probe` und `?vorschau` nicht, dort öffnet sich das normale Spiel. Während einer Folge ist das Schild weg, zurück geht es über „Pause“.
- **Spielstände:** Der Browser hält die Spielstände der beiden Adressen getrennt. Einen Losungssatz gibt es auf der Probebühne nicht, das Spiel sagt das.
- **Einen Spielstand mitbringen:** Auf der echten Seite „Dienstakte“, dann „Mitnehmen“ (ab dem Ende von Folge 1). Auf der Probebühne „Ich war schon hier“, dann „Datei aussuchen“. Wer dort schon spielt, nimmt „Dienstakte“, „Einlesen“.

## Zielzustand des Servers

Ordner, Dienst, Zeitplan, Virtual Hosts und Zertifikat der Probebühne stehen im privaten Repository. Für das Spiel ist davon wichtig:

- **DNS:** `staging` ist ein CNAME auf `www.tippdichraus.de`.
- **Eigener Ordner, eigener Dienst:** Die Probebühne holt sich den Branch `main` mit demselben Abholskript wie die echte Seite, aber in einen eigenen Ordner.
- **Filme:** dieselben Dateien wie auf der echten Seite, über einen symbolischen Link.
- **Kein `/tresor`.**
- **Zertifikat:** ein eigenes. Die Umleitung auf https und der Virtual Host für Port 443 wirken nur, wenn es vorhanden ist. Fehlt es, startet Apache trotzdem, und die echte Seite läuft weiter.
- **Suchmaschinen:** Apache schickt für diese Adresse `X-Robots-Tag: noindex`.

## Prüfen

```sh
S=https://staging.tippdichraus.de L=https://tippdichraus.de
curl -s $S/stand.txt                                                    # gleich wie: git rev-parse origin/main:ausreden
curl -sI http://staging.tippdichraus.de/ | head -3                      # 301 auf https
curl -sI $S/ | grep -iE 'HTTP|x-robots|cache-control|content-security'   # 200, noindex, no-cache, CSP
curl -sI $L/ | grep -ic x-robots                                        # 0
curl -s -o /dev/null -w '%{http_code}\n' $S/tresor                      # 404
curl -s $L/tresor                                                       # {"tresor": 1}
curl -s -o /dev/null -w '%{http_code}\n' $S/.htaccess                   # 403
for f in eltern kinder; do curl -s -o /dev/null -D - -r 0-99 $S/filme/$f.mp4 | grep -iE 'HTTP|content-(type|range)'; done   # 206, video/mp4
node ausreden/werkzeug/server/onlinetest.mjs $S                         # jede Datei, mit dem Branch main im Ordner
```

Im Browser, privates Fenster: ohne Link nur der Hinweis, mit Link das Spiel, nach dem Neuladen immer noch.

Ohne Server: `node ausreden/werkzeug/spieltest.mjs "Hülle: Probebühne"`.

## Zurück

- **Eine Version auf `main` taugt nichts:** dort `git revert` und eine neue Versionsnummer. `prod` hat sie nie gesehen.
- **Die echte Seite ist kaputt:** `AUTOMATIK.md`, „Später“.
- **Die Probebühne soll weg:** Der Abbau steht im privaten Repository.

## Das Geheimnis wechseln

Im Programm steht nur die Prüfsumme (SHA-256). Ein neues Geheimnis besteht aus Buchstaben, Ziffern, `-` und `_`, höchstens 55 Zeichen. Die Eingabe bleibt unsichtbar und steht nicht im Verlauf der Shell:

```sh
openssl rand -hex 12                                            # ein Vorschlag, in den Passwortmanager damit
read -rs G; printf %s "$G" | openssl dgst -sha256 -r; unset G   # einfügen, Enter: die Prüfsumme
```

Die Prüfsumme als `HASH` in `js/probebuehne.js` eintragen, auf `main` pushen, den neuen Link verteilen. Alte Links und alle bisher geöffneten Browser sind dann ausgesperrt. Das Geheimnis selbst gehört in keine Datei, keinen Commit und kein Protokoll.

## Was nicht abgedeckt ist

- Die Sperre wirkt im Browser. Wer die Adresse einer einzelnen Datei kennt, kann sie abrufen. Fehlt `js/probebuehne.js` oder ist JavaScript abgeschaltet, sperrt nichts. Das ist Absicht: Auf der echten Seite darf dieses Skript das Spiel nie aufhalten.
- Losungssatz und Tresor lassen sich dort nicht ausprobieren. Dafür gibt es `sichertest.mjs`, `abgleichtest.mjs` und `tresortest.py`.
- „Weitersagen“ verschickt auch auf der Probebühne die Adresse des echten Spiels.
- Die Filme sind auf beiden Adressen dieselben Dateien.
- Das Abholskript und Apache selbst sind für beide Adressen gemeinsam da.

Ein zweiter Tresor ließe sich im privaten Repository einrichten: `tresor.py` als eigener Dienst mit eigenem Benutzer, Ordner und Port und `TRESOR_HERKUNFT=https://staging.tippdichraus.de`. Hier fällt dann `OHNE` in `js/tresor.js` weg. Der Tresor der echten Seite darf nie von der Probebühne aus benutzt werden.
