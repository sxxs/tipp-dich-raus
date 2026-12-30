#!/bin/sh
# Puts the two films of the website on the server. They are not in the repository, and the automatic fetch neither brings nor deletes them.
#   sh ausreden/werkzeug/filme-hochladen.sh SERVER FOLDER
# SERVER: a name from ~/.ssh/config, the login needs to be root or allowed to use sudo without a password. FOLDER: holds eltern.mp4 and/or kinder.mp4
# A film that changes needs a higher n in js/einblick.js as well, browsers keep the old one for a year.
set -eu
SERVER=${1:?name of the server}; VON=${2:?folder with eltern.mp4 and kinder.mp4}
SEITE=https://tippdichraus.de ZIEL=/var/www/tippdichraus/filme; n=0
for f in eltern kinder; do
  d="$VON/$f.mp4"; [ -f "$d" ] || continue; n=$((n + 1)); soll=$(wc -c < "$d" | tr -d ' ')
  [ "$(head -c 8 "$d" | tail -c 4)" = ftyp ] || { echo "$d is no mp4" >&2; exit 1; }
  [ "$soll" -lt 40000000 ] || { echo "$d is larger than 40 MB, too much for a phone" >&2; exit 1; }
  # first under another name, so that nobody ever gets half a film
  ssh "$SERVER" "set -e; S=; [ \$(id -u) = 0 ] || S='sudo -n'; \$S install -d -o tippdichraus -g tippdichraus -m 755 $ZIEL; \$S tee $ZIEL/$f.neu > /dev/null; [ \$(\$S stat -c %s $ZIEL/$f.neu) = $soll ]; \$S chown tippdichraus:tippdichraus $ZIEL/$f.neu; \$S chmod 644 $ZIEL/$f.neu; \$S mv $ZIEL/$f.neu $ZIEL/$f.mp4" < "$d"
  # Safari plays a film only from a server that answers requests for a part of it
  kopf=$(curl -sS -o /dev/null -D - -r 0-99 "$SEITE/filme/$f.mp4?pruefung=$soll" | tr -d '\r')
  echo "$kopf" | grep -q ' 206' && echo "$kopf" | grep -qi '^content-type: video/mp4' && echo "$kopf" | grep -qi "^content-range: bytes 0-99/$soll\$" || { echo "$f.mp4 does not arrive as it should:" >&2; echo "$kopf" >&2; exit 1; }
  echo "online: $SEITE/filme/$f.mp4 ($soll bytes)"
done
[ $n -gt 0 ] || { echo "neither eltern.mp4 nor kinder.mp4 in $VON" >&2; exit 1; }
