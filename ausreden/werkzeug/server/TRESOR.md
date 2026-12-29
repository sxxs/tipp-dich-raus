# Der Tresor: verschlüsselte Spielstände auf dem Server

Für einen Rechner mit SSH-Zugang zum Server. Es gelten die Regeln aus `ANLEITUNG.md`: nur ändern, was hier steht, bei vorhandenen Dateien anhalten und fragen, keine Zugangsdaten, Servernamen oder IP-Adressen in dieses Repository.

`tresor.py` ist ein kleines Python-Programm ohne weitere Pakete. Es lauscht nur auf `127.0.0.1:8417`, Apache reicht `/tresor` dorthin durch. Es wird von Hand installiert. Die Automatik, die neue Spielversionen holt, fasst es nie an: Was aus dem Repository kommt, wird auf dem Server nicht von selbst ausgeführt.

Solange der Tresor nicht läuft, bietet das Spiel den Losungssatz nicht an. Spielversion und Tresor können also in beliebiger Reihenfolge kommen.

## 1. Vorher ansehen

- `python3 --version` (3.9 oder neuer), `ss -ltn | grep 8417` (muss leer sein), `apache2ctl -M | grep proxy`, `df -h /var/lib` (die Datenbank wird höchstens etwa 1 GB groß, dazu kommen 14 Kopien; bei wenig Platz `PLATZ` in `tresor.py` kleiner stellen).
- Es gibt weder den Benutzer `tippdichraus-tresor` noch `/var/lib/tippdichraus-tresor` noch `/usr/local/lib/tippdichraus`.

## 2. Einrichten

1. `useradd --system --no-create-home --shell /usr/sbin/nologin tippdichraus-tresor`
2. `install -d -m 755 /usr/local/lib/tippdichraus`, dann `install -m 644 tresor.py /usr/local/lib/tippdichraus/`, Besitzer `root`.
3. `install -m 644 tippdichraus-tresor.service /etc/systemd/system/`, `systemctl daemon-reload`, `systemctl enable --now tippdichraus-tresor`.
4. `curl -s http://127.0.0.1:8417/tresor` antwortet `{"tresor": 1}`.
5. `a2enmod proxy proxy_http`. In die Datei für Port 443 von tippdichraus.de (`…-le-ssl.conf`), nur in den Virtual Host mit `ServerName tippdichraus.de`:
   ```apache
   ProxyRequests Off
   ProxyPass /tresor http://127.0.0.1:8417/tresor connectiontimeout=3 timeout=20 disablereuse=on retry=0
   LogLevel warn proxy:crit proxy_http:crit
   ```
   Die Zeile `LogLevel` ist nötig: Bricht ein Browser das Senden ab, schreibt Apache sonst dessen IP-Adresse in das Fehlerprotokoll, und `datenschutz.html` verspricht das Gegenteil. `X-Forwarded-For` setzt Apache selbst. `apache2ctl configtest`, `systemctl reload apache2`.

## 3. Prüfen

```sh
curl -s https://tippdichraus.de/tresor                        # {"tresor": 1}
curl -s -o /dev/null -w '%{http_code}\n' https://tippdichraus.de/tresor/../js/main.js      # 200, nicht vom Tresor
curl -s -o /dev/null -w '%{http_code}\n' -H 'Content-Type: application/json' -d '{"was":"hol","nr":"'$(printf '0%.0s' $(seq 64))'"}' https://tippdichraus.de/tresor   # 404
curl -s -o /dev/null -w '%{http_code}\n' -H 'Origin: https://example.org' -H 'Content-Type: application/json' -d '{}' https://tippdichraus.de/tresor   # 400
curl -sI https://flipschach.de/ | head -1                     # weiterhin 200
ls -l /var/lib/tippdichraus-tresor                            # nur für den Benutzer lesbar
```

Dann im Browser: Dienstakte, Losungssatz nehmen, in einem privaten Fenster „Ich war schon hier“, Satz eintippen, der Spielstand ist da. Danach beide Male löschen. Im Zugriffsprotokoll steht nur `POST /tresor` ohne IP-Adresse.

Ein abgebrochenes Senden darf keine Adresse hinterlassen:

```sh
(printf 'POST /tresor HTTP/1.1\r\nHost: tippdichraus.de\r\nContent-Type: application/json\r\nContent-Length: 5000\r\n\r\n{'; sleep 2) | timeout 3 openssl s_client -quiet -connect tippdichraus.de:443 -servername tippdichraus.de
tail -3 /var/log/apache2/tippdichraus-error.log              # keine IP-Adresse
```

## Betrieb

- Sicherungskopien: jede Nacht eine nach `/var/lib/tippdichraus-tresor/kopien`, 14 Stück. Sie liegen auf derselben Platte. Gegen den Verlust des Servers hilft nur eine Kopie anderswo; wer eine einrichtet, löscht auch dort nach 14 Tagen, denn das verspricht `datenschutz.html`.
- Zurückholen: Dienst anhalten, `tresor.db`, `tresor.db-wal` und `tresor.db-shm` wegbewegen, die Kopie als `tresor.db` hinlegen (Besitzer und Rechte wie vorher), Dienst starten. Die Browser merken, dass ihre Versionsnummer nicht mehr passt, und führen beides zusammen. Was seit der Kopie gelöscht wurde, ist danach wieder da: nur zurückholen, wenn die Datenbank wirklich verloren ist.
- Neue Fassung von `tresor.py`: erst `python3 tresortest.py`, dann von Hand kopieren und `systemctl restart tippdichraus-tresor`.
- Fehler: `journalctl -u tippdichraus-tresor`. Das Programm schreibt keine Anfragen mit.
