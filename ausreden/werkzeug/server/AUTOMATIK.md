# Neue Versionen automatisch veröffentlichen

> Der Server wird deklarativ aus einem privaten Repository verwaltet. Änderungen am Server gehören dorthin. Die Befehle unten beschreiben, was eingerichtet ist; von Hand wird nichts mehr installiert.

Der Server sieht alle zwei Minuten nach, ob sich auf `main` etwas in `ausreden/` geändert hat, und holt es sich. GitHub bekommt keinen Zugang zum Server. Die Seite zieht etwa zwei Minuten nach einem Push auf `main` nach.

Neue Versionen kommen nie direkt auf `main`. Sie kommen zuerst auf den Branch `staging`, den derselbe Server auf dieselbe Weise nach https://staging.tippdichraus.de/ holt. Erst nach dem Ja des Besitzers rückt `main` auf denselben Commit vor: `STAGING.md`.

- `abholen.sh` läuft als eigener Benutzer `tippdichraus`, der nur in den Ordner des Spiels schreiben darf. Es kopiert nur Dateiarten, die das Spiel braucht, keine Programme für den Server und keine `.htaccess`, und führt nichts aus dem Repository aus.
- Passen die Versionsnummern nicht zusammen, veröffentlicht es nichts.
- `https://tippdichraus.de/stand.txt` nennt den veröffentlichten Stand (`git rev-parse HEAD:ausreden`). Der Ablauf `tippdichraus.de` unter „Actions“ bei GitHub prüft das nach jedem Push auf `main` und `staging`. Danach fragt er mit `onlinetest.mjs` jede Datei der Seite einmal ab, denn `stand.txt` merkt nicht, wenn das Skript eine Dateiart auslässt. Kommt die Version nicht an oder fehlt eine Datei, schlägt er fehl, und GitHub schickt eine Mail.

## Einmal einrichten

Für einen Rechner mit SSH-Zugang (siehe `ANLEITUNG.md`, dieselben Regeln: nichts anderes ändern, bei vorhandenen Dateien anhalten und fragen, keine Servernamen ins Repository). Vorher den Stand von `main` holen.

Auf dem Server als root, die drei Dateien aus diesem Ordner vorher dorthin kopieren und **lesen**:

```sh
command -v git rsync                       # fehlt eins: apt install git rsync
adduser --system --group --home /var/lib/tippdichraus --no-create-home --shell /usr/sbin/nologin tippdichraus
install -m 755 -o root -g root abholen.sh /usr/local/bin/tippdichraus-abholen
install -m 644 -o root -g root tippdichraus.service tippdichraus.timer /etc/systemd/system/
install -m 644 -o root -g root htaccess /var/www/tippdichraus/.htaccess
chown -R tippdichraus:tippdichraus /var/www/tippdichraus
chown root:root /var/www/tippdichraus/.htaccess
systemctl daemon-reload
systemctl start tippdichraus.service       # erster Lauf von Hand
journalctl -u tippdichraus.service -n 20 --no-pager
systemctl enable --now tippdichraus.timer
```

## Prüfen

```sh
systemctl list-timers tippdichraus.timer --no-pager     # nächster Lauf in höchstens zwei Minuten
curl -s https://tippdichraus.de/stand.txt               # gleich wie: git rev-parse origin/main:ausreden
curl -s https://tippdichraus.de/js/main.js | grep -o "VERSION = '[^']*'"
curl -sI https://tippdichraus.de/ | grep -iE 'HTTP|cache-control|content-security'   # 200, no-cache, CSP
curl -s -o /dev/null -w '%{http_code}\n' https://tippdichraus.de/.htaccess            # 403
curl -sI https://flipschach.de/ | head -1               # weiterhin 200
```

Danach bei GitHub den Ablauf `tippdichraus.de` einmal neu starten: Er muss grün werden.

## Die beiden Filme

`filme/eltern.mp4` und `filme/kinder.mp4` liegen nur auf dem Server, nicht im Repository. Die Automatik bringt sie nicht mit und löscht sie auch nicht. Von Hand, vor dem Push einer Seite, die sie braucht:

```sh
sh ausreden/werkzeug/filme-hochladen.sh SERVER ORDNER     # ORDNER enthält eltern.mp4 und kinder.mp4, höchstens 40 MB je Film
```

Das Skript prüft danach, ob beide Filme ankommen, auch stückweise, denn sonst spielt Safari sie nicht ab. Fehlt ein Film, zeigt die Seite an seiner Stelle ein Bild. Bei einem neuen Film in `js/einblick.js` die Zahl `n` erhöhen. Nach einem Umzug des Servers einmal neu hochladen.

## Bei jedem Update: Braucht der Server etwas?

Die Automatik holt nur das Spiel. Der Serverteil kommt nicht mit einem Push und bleibt sonst unbemerkt alt. Deshalb vor jedem Push auf `main` vergleichen, mit dem Stand, der veröffentlicht werden soll. Das ändert nichts auf dem Server. `SERVER` ist der Name aus der eigenen `~/.ssh/config`:

```sh
S=SERVER
gleich() { ssh -n "$S" cat "$2" | cmp -s - "ausreden/werkzeug/server/$1" && echo "gleich  $1" || echo "ANDERS  $1"; }
gleich htaccess /var/www/tippdichraus/.htaccess
gleich abholen.sh /usr/local/bin/tippdichraus-abholen
gleich tippdichraus.service /etc/systemd/system/tippdichraus.service
gleich tippdichraus.timer /etc/systemd/system/tippdichraus.timer
gleich htaccess /var/www/tippdichraus-staging/.htaccess
gleich tippdichraus-staging.service /etc/systemd/system/tippdichraus-staging.service
gleich tippdichraus-staging.timer /etc/systemd/system/tippdichraus-staging.timer
ansible-playbook -i "$S," ausreden/werkzeug/server/tresor.yml --check --diff     # der Tresor, siehe TRESOR.md
```

- **Siebenmal „gleich“ und `changed=0`:** Am Server ist nichts zu tun.
- **Sonst:** Unterschiede zeigen und fragen. Die Änderung kommt in das private Repository und wird von dort angewendet, zuerst für die Probeadresse. `abholen.sh` gibt es nur einmal: Eine neue Fassung gilt sofort für beide Adressen.
- **Reihenfolge:** Erst der Serverteil, dann der Push. Der neue Serverteil muss auch mit der bisherigen Spielversion zurechtkommen, denn sie ist in manchen Browsern noch offen.
- **Ohne Zugang zum Server:** `git diff --stat origin/main -- ausreden/werkzeug/server` zeigt nur, ob dieses Update den Serverteil ändert. Dann dazusagen, dass der Vergleich mit dem Server noch aussteht.
- `tippdichraus.de.conf` und `staging.tippdichraus.de.conf` fehlen hier, weil die Dateien auf dem Server auch die Zeilen für das Zertifikat enthalten. Ändern sie sich im Repository, einzeln vergleichen.

## Später

- **Die echte Seite ist kaputt, zurück zur vorigen Version:** einen Zweig von `origin/main` anlegen, dort `git revert` und eine neue Versionsnummer, die es auch auf `staging` noch nicht gab.
  - Enthält `staging` nichts Neueres: diesen Commit auf `staging` ausprobieren, dann `main` vorrücken.
  - Enthält `staging` Neueres: den Commit lokal prüfen, nach dem Ja des Besitzers direkt auf `main` pushen (fast forward, nie `--force`), danach `main` in `staging` einarbeiten.
  - Nie `main` auf einen Stand von `staging` setzen, der ungeprüfte Commits enthält.
- **Anhalten:** `systemctl disable --now tippdichraus.timer`.
- **`htaccess`, `abholen.sh` oder die Dienstdateien geändert:** über das private Repository neu installieren. Bei `htaccess` steht ein Hinweis im Journal.
- `hochladen.sh` ist nur noch für den Notfall. Danach gehören die Dateien dem angemeldeten Benutzer: `chown -R` wiederholen.
