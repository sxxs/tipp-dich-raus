# Der Tresor: verschlüsselte Spielstände auf dem Server

`tresor.py` ist ein kleines Python-Programm ohne weitere Pakete. Es lauscht auf dem Server nur auf `127.0.0.1`, Apache reicht `/tresor` dorthin durch. Benutzer, Dienst und die Zeilen für Apache stehen im privaten Repository. Die Automatik, die neue Spielversionen holt, fasst den Tresor nie an: Was aus diesem Repository kommt, wird auf dem Server nicht von selbst ausgeführt.

Läuft der Tresor nicht, bietet das Spiel den Losungssatz nicht an.

Die Datenbank wird höchstens etwa 1 GB groß, dazu kommen 14 Kopien. Bei wenig Platz `PLATZ` in `tresor.py` kleiner stellen.

Eine Bedingung an Apache: Bricht ein Browser das Senden ab, schreibt Apache sonst dessen IP-Adresse in das Fehlerprotokoll, und `datenschutz.html` verspricht das Gegenteil. Deshalb ist dort für `/tresor` eine Zeile `LogLevel` nötig. Die letzte Prüfung unten zeigt, ob sie wirkt.

## Prüfen

```sh
curl -s https://tippdichraus.de/tresor                        # {"tresor": 1}
curl -s -o /dev/null -w '%{http_code}\n' https://tippdichraus.de/tresor/../js/main.js      # 200, nicht vom Tresor
curl -s -o /dev/null -w '%{http_code}\n' -H 'Content-Type: application/json' -d '{"was":"hol","nr":"'$(printf '0%.0s' $(seq 64))'"}' https://tippdichraus.de/tresor   # 404
curl -s -o /dev/null -w '%{http_code}\n' -H 'Origin: https://example.org' -H 'Content-Type: application/json' -d '{}' https://tippdichraus.de/tresor   # 400
```

Dann im Browser: Dienstakte, Losungssatz nehmen, in einem privaten Fenster „Ich war schon hier“, Satz eintippen, der Spielstand ist da. Danach beide Male löschen. Im Zugriffsprotokoll auf dem Server steht nur `POST /tresor` ohne IP-Adresse.

Ein abgebrochenes Senden darf keine Adresse hinterlassen:

```sh
(printf 'POST /tresor HTTP/1.1\r\nHost: tippdichraus.de\r\nContent-Type: application/json\r\nContent-Length: 5000\r\n\r\n{'; sleep 2) | timeout 3 openssl s_client -quiet -connect tippdichraus.de:443 -servername tippdichraus.de
tail -3 /var/log/apache2/tippdichraus-error.log              # auf dem Server: keine IP-Adresse
```

## Betrieb

- Sicherungskopien: jede Nacht eine nach `/var/lib/tippdichraus-tresor/kopien`, 14 Stück. Sie liegen auf derselben Platte. Gegen den Verlust des Servers hilft nur eine Kopie anderswo; wer eine einrichtet, löscht auch dort nach 14 Tagen, denn das verspricht `datenschutz.html`.
- Zurückholen: Dienst anhalten, `tresor.db`, `tresor.db-wal` und `tresor.db-shm` wegbewegen, die Kopie als `tresor.db` hinlegen (Besitzer und Rechte wie vorher), Dienst starten. Die Browser merken, dass ihre Versionsnummer nicht mehr passt, und führen beides zusammen. Was seit der Kopie gelöscht wurde, ist danach wieder da: nur zurückholen, wenn die Datenbank wirklich verloren ist.
- Neue Fassung von `tresor.py`: erst `python3 ausreden/werkzeug/server/tresortest.py`, dann `AUTOMATIK.md`, „Braucht der Server etwas?“. Beim Anwenden startet der Dienst neu.
- Fehler: `journalctl -u tippdichraus-tresor`. Das Programm schreibt keine Anfragen mit.
