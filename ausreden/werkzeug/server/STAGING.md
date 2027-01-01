# Die Probebühne: staging.tippdichraus.de

Das Spiel wird von fremden Leuten benutzt, viele davon sind Kinder. Deshalb wird jede neue Version zuerst unter https://staging.tippdichraus.de/ ausprobiert. Auf die echte Seite kommt danach genau derselbe Commit.

## Der Weg einer Version

1. Auf den Branch `staging` pushen. Nach etwa zwei Minuten ist sie dort. Der Ablauf `tippdichraus.de` unter „Actions“ prüft das. Jeder Push auf `staging`, der am Spiel etwas ändert, erhöht die Versionsnummer, auch eine kleine Korrektur. Sonst behalten die Browser die alten Dateien.
2. Ausprobieren. Ein kleines Schild zeigt die Version.
3. Nach dem Ja des Besitzers. `COMMIT` ist der Commit, mit dem diese Nummer auf `staging` ausprobiert wurde. `git rev-parse COMMIT:ausreden` muss gleich https://staging.tippdichraus.de/stand.txt sein:
   ```sh
   git fetch origin
   git push origin COMMIT:main
   ```
   Lehnt Git das ab, hat `main` Commits, die auf `staging` fehlen. Dann `main` in `staging` einarbeiten und bei 1 beginnen. Nie mit `--force`.

Vor Schritt 3 gilt weiter `AUTOMATIK.md`, „Bei jedem Update: Braucht der Server etwas?“.

## So funktioniert es

- **Ein Programm:** Auf beiden Adressen laufen dieselben Dateien. Nur `js/probebuehne.js` und `OHNE` in `js/tresor.js` sehen nach dem Namen der Adresse.
- **Der feste Link:** `https://staging.tippdichraus.de/#probe=GEHEIMNIS` öffnet die Seite. Das Geheimnis kommt in den lokalen Speicher des Browsers und verschwindet sofort aus der Adresse. Der Link geht auf jeder Seite und wird pro Browser einmal gebraucht. Ohne ihn erscheinen nur zwei Sätze und ein Link zum echten Spiel.
- **Was der Link nicht ist:** Er schützt keine Geheimnisse, denn das Repository ist öffentlich. Er verhindert, dass sich Fremde in eine Testversion verirren.
- **Das Schild:** „Probebühne“ mit der Version, auf jeder Seite. Ein Klick öffnet das Testmenü (`?test`): alle Akte, Folgen und Szenen, auch eine noch nicht freigegebene Folge, dazu Verhör und Fakten. Dort wird nichts gespeichert. Ein zweiter Klick führt zurück zum Spiel. Auf tippdichraus.de gehen `?test`, `?probe` und `?vorschau` nicht, dort öffnet sich das normale Spiel. Während einer Folge ist das Schild weg, zurück geht es über „Pause“.
- **Spielstände:** Der Browser hält die Spielstände der beiden Adressen getrennt. Einen Losungssatz gibt es auf der Probebühne nicht, das Spiel sagt das.
- **Einen Spielstand mitbringen:** Auf der echten Seite „Dienstakte“, dann „Mitnehmen“ (ab dem Ende von Folge 1). Auf der Probebühne „Ich war schon hier“, dann „Datei aussuchen“. Wer dort schon spielt, nimmt „Dienstakte“, „Einlesen“.

## Zielzustand des Servers

Der Server wird deklarativ aus einem privaten Repository verwaltet. Diese Liste beschreibt, was dort stehen muss. Es kommt nur Neues hinzu. An der echten Seite, ihrem Ordner, ihrem Dienst und dem Tresor ändert sich nichts.

Vorausgesetzt werden, wie für die echte Seite: Apache 2.4 mit `rewrite`, `headers`, `deflate`, `mime`, das Protokollformat `kurzip`, certbot, `git`, `rsync`, der Benutzer `tippdichraus` und `/usr/local/bin/tippdichraus-abholen` (gleich `abholen.sh`).

In dieser Reihenfolge:

1. **DNS:** Name `staging` in der Zone `tippdichraus.de`, CNAME auf `www.tippdichraus.de` (so eingerichtet). Er muss zu derselben Adresse führen wie `tippdichraus.de`. Neben dem CNAME steht kein anderer Eintrag für diesen Namen, auch kein A oder AAAA. Hat `www` einen AAAA-Eintrag, muss er zum selben Server gehören.
2. **Ordner:** `/var/www/tippdichraus-staging`, Besitzer und Gruppe `tippdichraus`, Rechte 0755. Das gilt nur für den Ordner selbst, nicht rekursiv: Den Inhalt schreibt der Dienst, `.htaccess` und `filme` gehören root. Etwa 60 MB, dazu etwa 130 MB für die Kopie aus 5. Es muss ihn geben, bevor der Dienst startet.
3. **`.htaccess`:** `/var/www/tippdichraus-staging/.htaccess` ist `htaccess` aus diesem Ordner, Branch `staging`, root:root, 0644.
4. **Filme:** `/var/www/tippdichraus-staging/filme` ist ein symbolischer Link auf `../tippdichraus/filme`, Besitzer root. Ein Link und kein `Alias`, damit die Regeln der `.htaccess` auch für die Filme gelten.
5. **Dienst und Zeitgeber:** `tippdichraus-staging.service` und `tippdichraus-staging.timer` nach `/etc/systemd/system/`, root:root, 0644, danach `daemon-reload`. Der Zeitgeber ist aktiviert und läuft, der Dienst selbst wird nicht aktiviert. Umgebung, steht schon in der Datei:
   - `ZWEIG=staging`
   - `KOPIE=/var/lib/tippdichraus-staging/kopie` (`/var/lib/tippdichraus-staging` legt systemd an)
   - `ZIEL=/var/www/tippdichraus-staging`, der einzige Ordner unter `/var/www`, in den der Dienst schreiben darf
6. **Virtual Host, Port 80:** `staging.tippdichraus.de.conf` nach `/etc/apache2/sites-available/`, eingeschaltet. Nur solange das Zertifikat fehlt, ist die Datei so wie im Repository. Im Endzustand stehen vor `</VirtualHost>` zusätzlich diese Zeilen. Ein Lauf mit vorhandenem Zertifikat schreibt sofort den Endzustand:
   ```apache
   RewriteEngine on
   RewriteRule ^ https://staging.tippdichraus.de%{REQUEST_URI} [L,NE,R=permanent]
   ```
7. **Zertifikat:** eins von certbot nur für `staging.tippdichraus.de`, mit automatischer Verlängerung. Die vorhandenen Zertifikate bleiben, wie sie sind. Braucht 1, 2 und 6. Nur ausführen, wenn es fehlt. So ändert certbot keine Datei von Apache und lädt Apache nach jeder Verlängerung neu:
   ```sh
   certbot certonly --webroot -w /var/www/tippdichraus-staging -d staging.tippdichraus.de --deploy-hook 'systemctl reload apache2'
   ```
8. **Virtual Host, Port 443:** dieselben Zeilen wie für Port 80 und das Zertifikat, in einer eigenen Datei. Sie wird erst eingeschaltet, wenn das Zertifikat auf dem Server liegt. Danach bekommt Port 80 die Umleitung aus 6. Kein `/tresor`. Nie in die Datei der echten Seite schreiben, `tresor.yml` bearbeitet sie.

Nach jeder Änderung an Apache erst `apache2ctl configtest`, dann neu laden. Scheitert `configtest`, die neue Datei sofort wieder ausschalten und `configtest` wiederholen, bis er klappt. Nie eine fehlerhafte Datei eingeschaltet lassen: Beim nächsten Neustart startet Apache sonst nicht, und auch die echte Seite ist weg.

Meldet das Journal `can't cd to ausreden`, wurde der erste Abruf unterbrochen: `/var/lib/tippdichraus-staging/kopie` löschen, der nächste Lauf holt sie neu. `/var/lib/tippdichraus` gehört zur echten Seite und bleibt.

## Prüfen

```sh
S=https://staging.tippdichraus.de L=https://tippdichraus.de
curl -s $S/stand.txt                                                    # gleich wie: git rev-parse origin/staging:ausreden
curl -sI http://staging.tippdichraus.de/ | head -3                      # 301 auf https
curl -sI $S/ | grep -iE 'HTTP|x-robots|cache-control|content-security'   # 200, noindex, no-cache, CSP
curl -sI $L/ | grep -ic x-robots                                        # 0
curl -s -o /dev/null -w '%{http_code}\n' $S/tresor                      # 404
curl -s $L/tresor                                                       # {"tresor": 1}
curl -s -o /dev/null -w '%{http_code}\n' $S/.htaccess                   # 403
for f in eltern kinder; do curl -s -o /dev/null -D - -r 0-99 $S/filme/$f.mp4 | grep -iE 'HTTP|content-(type|range)'; done   # 206, video/mp4
node ausreden/werkzeug/server/onlinetest.mjs $S                         # jede Datei, mit dem Branch staging im Ordner
```

Auf dem Server: `systemctl list-timers 'tippdichraus*'` zeigt beide Zeitgeber. `apache2ctl -S` zeigt für `tippdichraus.de` je Port einen Eintrag wie vorher, und der voreingestellte Virtual Host je Port ist derselbe wie vorher. `certbot renew --dry-run` klappt. Die letzte Zeile von `tippdichraus-staging-access.log` enthält nur eine gekürzte IP-Adresse.

Im Browser, privates Fenster: ohne Link nur der Hinweis, mit Link das Spiel, nach dem Neuladen immer noch.

Ohne Server: `node ausreden/werkzeug/spieltest.mjs "Hülle: Probebühne"`.

## Zurück

- **Eine Version auf `staging` taugt nichts:** dort `git revert` und eine neue Versionsnummer. `main` hat sie nie gesehen.
- **Die echte Seite ist kaputt:** `AUTOMATIK.md`, „Später“.
- **Die Probebühne soll weg:** Das Entfernen aus dem privaten Repository löscht auf dem Server meist nichts, der Abbau muss dort als „nicht vorhanden“ stehen. In dieser Reihenfolge, sonst startet Apache beim nächsten Neustart nicht mehr:
  1. Den Zeitgeber anhalten und abschalten.
  2. Beide Virtual Hosts der Probebühne (443 und 80) ausschalten, `configtest`, neu laden, die echte Seite prüfen.
  3. Erst danach das Zertifikat löschen: `certbot delete --cert-name staging.tippdichraus.de`.
  4. Die beiden Unit-Dateien löschen, `daemon-reload`.
  5. Den Link `filme` löschen und nicht das, worauf er zeigt. Dann `/var/www/tippdichraus-staging` und `/var/lib/tippdichraus-staging`.
  6. Den DNS-Eintrag löschen.

## Das Geheimnis wechseln

Im Programm steht nur die Prüfsumme (SHA-256). Ein neues Geheimnis besteht aus Buchstaben, Ziffern, `-` und `_`, höchstens 55 Zeichen. Die Eingabe bleibt unsichtbar und steht nicht im Verlauf der Shell:

```sh
openssl rand -hex 12                                            # ein Vorschlag, in den Passwortmanager damit
read -rs G; printf %s "$G" | openssl dgst -sha256 -r; unset G   # einfügen, Enter: die Prüfsumme
```

Die Prüfsumme als `HASH` in `js/probebuehne.js` eintragen, auf `staging` pushen, den neuen Link verteilen. Alte Links und alle bisher geöffneten Browser sind dann ausgesperrt. Das Geheimnis selbst gehört in keine Datei, keinen Commit und kein Protokoll.

## Was nicht abgedeckt ist

- Die Sperre wirkt im Browser. Wer die Adresse einer einzelnen Datei kennt, kann sie abrufen. Fehlt `js/probebuehne.js` oder ist JavaScript abgeschaltet, sperrt nichts. Das ist Absicht: Auf der echten Seite darf dieses Skript das Spiel nie aufhalten.
- Losungssatz und Tresor lassen sich dort nicht ausprobieren. Dafür gibt es `sichertest.mjs`, `abgleichtest.mjs` und `tresortest.py`.
- „Weitersagen“ verschickt auch auf der Probebühne die Adresse des echten Spiels.
- Die Filme sind auf beiden Adressen dieselben Dateien.
- `abholen.sh` und Apache selbst sind für beide Adressen gemeinsam da.

Ein zweiter Tresor ließe sich so einrichten: `tresor.py` ein zweites Mal als eigener Dienst mit eigenem Benutzer, `TRESOR_ORDNER`, `TRESOR_PORT` und `TRESOR_HERKUNFT=https://staging.tippdichraus.de`, dazu die Zeilen für `/tresor` aus `tresor.yml` im Virtual Host der Probebühne, und `OHNE` in `js/tresor.js` fällt weg. Der Tresor der echten Seite darf nie von der Probebühne aus benutzt werden.
