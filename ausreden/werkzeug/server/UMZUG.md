# Der Server holt das Spiel aus dem neuen Repository

Einmalig. Für einen Rechner mit SSH-Zugang zum Server, dieselben Regeln wie in `ANLEITUNG.md`: nur ändern, was hier steht, bei Unerwartetem anhalten und fragen, keine Servernamen, Benutzer oder IP-Adressen in dieses Repository.

Geändert wird genau eine Datei: `/usr/local/bin/tippdichraus-abholen`. Sie bekommt die neue Adresse und stellt die vorhandene Kopie beim nächsten Lauf selbst um. Webserver, Zertifikat, Zeitplan und `.htaccess` bleiben, wie sie sind. Das Spiel ist die ganze Zeit erreichbar.

**Voraussetzung:** Das neue Repository ist öffentlich und enthält auf `main` das Spiel. Der Server meldet sich nirgends an.

## 1. Vorher ansehen (ändert nichts)

Auf dem eigenen Rechner im neuen Repository:

```sh
git ls-remote https://github.com/sxxs/tipp-dich-raus.git main
curl -s https://tippdichraus.de/stand.txt        # der alte Stand
git rev-parse origin/main:ausreden               # der neue Stand, anders als der alte
```

Auf dem Server als root:

```sh
systemctl status tippdichraus.timer --no-pager | head -4
diff /usr/local/bin/tippdichraus-abholen abholen.sh   # abholen.sh aus dem neuen Repository, vorher kopiert
```

Der Vergleich darf nur zwei Stellen zeigen: die Adresse hinter `QUELLE` und die neue Zeile `git remote set-url`. Zeigt er mehr, anhalten und fragen.

## 2. Umstellen

```sh
systemctl stop tippdichraus.timer
cp -p /usr/local/bin/tippdichraus-abholen /root/tippdichraus-abholen.alt
install -m 755 -o root -g root abholen.sh /usr/local/bin/tippdichraus-abholen
systemctl start tippdichraus.service
journalctl -u tippdichraus.service -n 10 --no-pager   # "published ..." und keine Fehler
systemctl start tippdichraus.timer
```

## 3. Prüfen

```sh
curl -s https://tippdichraus.de/stand.txt        # jetzt der neue Stand aus Schritt 1
curl -s https://tippdichraus.de/js/main.js | grep -o "VERSION = '[^']*'"
curl -s -o /dev/null -w '%{http_code}\n' https://tippdichraus.de/
systemctl list-timers tippdichraus.timer --no-pager
```

Auf dem Server zeigt `git -C /var/lib/tippdichraus/kopie remote -v` die neue Adresse (als Benutzer `tippdichraus` ausführen, sonst meldet git einen fremden Besitzer).

Danach bei GitHub im neuen Repository den Ablauf `tippdichraus.de` neu starten. Er war beim ersten Push rot, weil der Server noch am alten Ort nachsah, und muss jetzt grün werden.

## Zurück

```sh
install -m 755 -o root -g root /root/tippdichraus-abholen.alt /usr/local/bin/tippdichraus-abholen
sudo -u tippdichraus git -C /var/lib/tippdichraus/kopie remote set-url origin https://github.com/sxxs/misc-public.git
systemctl start tippdichraus.service
```

Das geht nur, solange das Spiel noch vollständig im alten Repository liegt. Es wird dort erst ausgeräumt, wenn Schritt 3 stimmt.
