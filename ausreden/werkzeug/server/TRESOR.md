# Der Tresor: verschlüsselte Spielstände auf dem Server

> Der Server wird deklarativ aus einem privaten Repository verwaltet. Änderungen am Server gehören dorthin. Die Befehle unten beschreiben, was eingerichtet ist; von Hand wird nichts mehr installiert.

Für einen Rechner mit SSH-Zugang zum Server. Es gelten die Regeln aus `ANLEITUNG.md`: nur ändern, was hier steht, bei unerwarteten Abweichungen anhalten und fragen, keine Zugangsdaten, Servernamen oder IP-Adressen in dieses Repository.

`tresor.py` ist ein kleines Python-Programm ohne weitere Pakete. Es lauscht nur auf `127.0.0.1:8417`, Apache reicht `/tresor` dorthin durch. Es wird von Hand installiert. Die Automatik, die neue Spielversionen holt, fasst es nie an: Was aus dem Repository kommt, wird auf dem Server nicht von selbst ausgeführt.

Solange der Tresor nicht läuft, bietet das Spiel den Losungssatz nicht an. Spielversion und Tresor können also in beliebiger Reihenfolge kommen.

Der Zielzustand steht in `tresor.yml`, einem Ansible-Playbook: Benutzer, Programm, Dienst, Apache-Module und die Zeilen für `/tresor`. Es lässt sich beliebig oft ausführen. Stimmt schon alles, ändert es nichts. Es braucht `ansible` auf dem eigenen Rechner, auf dem Server nur Python.

## 1. Vorher ansehen

- Nur beim ersten Mal: `ss -ltn | grep 8417` (muss leer sein) und `df -h /var/lib` (die Datenbank wird höchstens etwa 1 GB groß, dazu kommen 14 Kopien; bei wenig Platz `PLATZ` in `tresor.py` kleiner stellen). Die Python-Version und den Virtual Host prüft das Playbook selbst, bevor es etwas ändert.
- Den Stand holen, der veröffentlicht ist oder gleich veröffentlicht wird, denn installiert wird, was im eigenen Ordner liegt. `SERVER` ist ein Name aus der eigenen `~/.ssh/config` mit Zugang als `root`; das Komma dahinter gehört dazu.
  ```sh
  ansible-playbook -i 'SERVER,' ausreden/werkzeug/server/tresor.yml --check --diff
  ```
  Das ändert nichts und zeigt jede Abweichung. Steht dort etwas Unerwartetes, anhalten und fragen.

## 2. Einrichten

```sh
ansible-playbook -i 'SERVER,' ausreden/werkzeug/server/tresor.yml --diff
```

Ein zweiter Lauf muss `changed=0` melden. Nimmt Apache die Konfiguration nicht an, kommt die alte Datei zurück, und Apache wird nicht neu geladen.

In der Datei für Port 443 (`…-le-ssl.conf`) gehören die Zeilen `ProxyRequests`, `ProxyPass /tresor` und `LogLevel` dem Playbook. Andere Werte dafür kommen in `tresor.yml`, sonst sind sie beim nächsten Lauf weg. Die Zeile `LogLevel` ist nötig: Bricht ein Browser das Senden ab, schreibt Apache sonst dessen IP-Adresse in das Fehlerprotokoll, und `datenschutz.html` verspricht das Gegenteil. `X-Forwarded-For` setzt Apache selbst.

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
- Neue Fassung von `tresor.py`: erst `python3 tresortest.py`, dann das Playbook wie oben, erst mit `--check --diff`. Es startet den Dienst neu, wenn sich etwas geändert hat.
- Fehler: `journalctl -u tippdichraus-tresor`. Das Programm schreibt keine Anfragen mit.
