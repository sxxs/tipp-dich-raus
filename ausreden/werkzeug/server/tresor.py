#!/usr/bin/env python3
"""Keeps encrypted saves of "Tipp dich raus!". Runs on the server as tippdichraus-tresor.service behind Apache, listens on localhost only.
Installed by hand, never replaced by the automatic update. Python 3.9 or newer, nothing else needed.

It knows a number (derived from the password sentence in the browser), a parcel it cannot read, a version and the day of the last use. It never sees the sentence.
No IP address is written anywhere: for the limits a keyed hash is held in memory, for a day at most.

POST /tresor, JSON: {"was": "hol", "nr": "<64 hex>"}                       -> {"v": 3, "stand": "<base64>"} | 404 never been here | 410 deleted on purpose
                    {"was": "leg", "nr": ..., "v": 3, "stand": "<base64>"} -> {"v": 4} | 409 {"v", "stand"}: somebody else was faster | 410
                    {"was": "weg", "nr": ...}                              -> {}
GET  /tresor                                                               -> {"tresor": 1}
"""
import base64, hashlib, hmac, json, os, re, secrets, sqlite3, sys, threading, time
from datetime import date, timedelta
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

ORDNER = os.environ.get('TRESOR_ORDNER', '/var/lib/tippdichraus-tresor')
PORT = int(os.environ.get('TRESOR_PORT', '8417'))
HERKUNFT = os.environ.get('TRESOR_HERKUNFT', 'https://tippdichraus.de')
GROSS = 512 * 1024                     # characters of base64 in one parcel; a year of play has about 100,000
VIELE = 50_000                         # parcels in all
PLATZ = 4 * 1024 ** 3                  # bytes of the database, afterwards nothing new
FRUEHER = 5                            # older versions kept, one per day
MONATE = 24                            # unused for so long: deleted
KOPIEN = 14                            # nightly copies
# per address: (how many, seconds)
GRENZE = {'fehl': (60, 600), 'neu': (100, 86400), 'alle': (1200, 600)}
GESAMT_FEHL = (600, 600)               # wrong numbers from everybody together. A sentence has 39 bits: with 1000 players it takes about 17 years to hit any one of them


class Bremse:
    """counts in memory, by a hash of the address with a key that changes every day"""
    def __init__(self):
        self.schloss = threading.Lock()
        self.tag, self.salz, self.zahl = None, b'', {}

    def wer(self, adresse):
        return hmac.new(self.salz, adresse.encode(), hashlib.sha256).digest()[:12]

    def frei(self, art, adresse, mehr=1, grenze=None):
        """True if there is room; mehr=0 only asks"""
        viele, dauer = grenze or GRENZE[art]
        jetzt = time.time()
        with self.schloss:
            if self.tag != date.today():
                self.tag, self.salz, self.zahl = date.today(), secrets.token_bytes(32), {}
            k = (art, self.wer(adresse), int(jetzt // dauer))
            if len(self.zahl) > 200_000:
                self.zahl = {q: n for q, n in self.zahl.items() if q[2] == int(jetzt // (grenze or GRENZE.get(q[0], GESAMT_FEHL))[1])}
            n = self.zahl.get(k, 0)
            if n + max(mehr, 1) > viele:
                return False
            if mehr:
                self.zahl[k] = n + mehr
            return True


class Tresor:
    def __init__(self, ordner):
        self.ordner, self.datei = ordner, os.path.join(ordner, 'tresor.db')
        os.makedirs(os.path.join(ordner, 'kopien'), exist_ok=True)
        self.schloss = threading.Lock()
        self.db = sqlite3.connect(self.datei, check_same_thread=False, isolation_level=None)
        self.db.executescript('''PRAGMA journal_mode=WAL; PRAGMA synchronous=FULL; PRAGMA secure_delete=ON;
            CREATE TABLE IF NOT EXISTS stand (nr BLOB PRIMARY KEY, v INTEGER NOT NULL, inhalt BLOB, tag TEXT NOT NULL) WITHOUT ROWID;
            CREATE TABLE IF NOT EXISTS frueher (nr BLOB, tag TEXT, v INTEGER, inhalt BLOB, PRIMARY KEY (nr, tag)) WITHOUT ROWID;''')

    @staticmethod
    def nr(x):  # what is stored cannot be used to ask for a parcel
        return hashlib.sha256(bytes.fromhex(x)).digest()

    def hol(self, x):
        n, heute = self.nr(x), date.today().isoformat()
        with self.schloss:
            z = self.db.execute('SELECT v, inhalt, tag FROM stand WHERE nr=?', (n,)).fetchone()
            if z and z[1] is not None and z[2] != heute:
                self.db.execute('UPDATE stand SET tag=? WHERE nr=?', (heute, n))
        return z and z[:2]

    def leg(self, x, v, inhalt):
        """(code, version, parcel)"""
        n, heute = self.nr(x), date.today().isoformat()
        with self.schloss:
            self.db.execute('BEGIN IMMEDIATE')
            try:
                z = self.db.execute('SELECT v, inhalt, tag FROM stand WHERE nr=?', (n,)).fetchone()
                if z and z[1] is None:
                    code = (410, 0, None)
                elif z and z[0] != v:
                    code = (409, z[0], z[1])
                elif z:
                    self.db.execute('INSERT OR IGNORE INTO frueher VALUES (?,?,?,?)', (n, heute, z[0], z[1]))  # the state this day began with
                    self.db.execute('DELETE FROM frueher WHERE nr=? AND tag NOT IN (SELECT tag FROM frueher WHERE nr=? ORDER BY tag DESC LIMIT ?)', (n, n, FRUEHER))
                    self.db.execute('UPDATE stand SET v=?, inhalt=?, tag=? WHERE nr=?', (v + 1, inhalt, heute, n))
                    code = (200, v + 1, None)
                else:
                    self.db.execute('INSERT INTO stand VALUES (?,?,?,?)', (n, v + 1, inhalt, heute))
                    code = (200, v + 1, None)
                self.db.execute('COMMIT')
                return code
            except BaseException:
                self.db.execute('ROLLBACK')
                raise

    def weg(self, x):
        n = self.nr(x)
        with self.schloss:
            self.db.execute('DELETE FROM frueher WHERE nr=?', (n,))
            return self.db.execute('UPDATE stand SET inhalt=NULL, tag=? WHERE nr=? AND inhalt IS NOT NULL', (date.today().isoformat(), n)).rowcount

    def voll(self):
        with self.schloss:
            return self.db.execute('SELECT count(*) FROM stand').fetchone()[0] >= VIELE or os.path.getsize(self.datei) >= PLATZ

    def nacht(self):
        """one copy a day, then what is too old goes"""
        ziel = os.path.join(self.ordner, 'kopien', f'tresor-{date.today().isoformat()}.db')
        if not os.path.exists(ziel):
            quelle, kopie = sqlite3.connect(self.datei), sqlite3.connect(ziel + '.halb')
            with kopie:
                quelle.backup(kopie)
            kopie.close(), quelle.close()
            os.replace(ziel + '.halb', ziel)
        for f in sorted(q for q in os.listdir(os.path.dirname(ziel)) if q.endswith('.db'))[:-KOPIEN]:
            os.remove(os.path.join(os.path.dirname(ziel), f))
        alt, geloescht = (date.today() - timedelta(days=MONATE * 30.44)).isoformat(), (date.today() - timedelta(days=365)).isoformat()
        with self.schloss:
            self.db.execute('DELETE FROM frueher WHERE nr IN (SELECT nr FROM stand WHERE tag<?)', (alt,))
            self.db.execute('DELETE FROM stand WHERE tag<? OR (inhalt IS NULL AND tag<?)', (alt, geloescht))


tresor = bremse = None


class Schalter(BaseHTTPRequestHandler):
    protocol_version, server_version, sys_version, timeout = 'HTTP/1.1', 'tresor', '', 20

    def log_message(self, *_):  # no log: it would name addresses
        pass

    def gib(self, code, x):
        b = json.dumps(x).encode()
        self.send_response(code)
        for k, v in (('Content-Type', 'application/json'), ('Content-Length', str(len(b))), ('Cache-Control', 'no-store')):
            self.send_header(k, v)
        if code >= 400 and code not in (404, 409, 410):
            self.send_header('Connection', 'close')
            self.close_connection = True
        self.end_headers()
        self.wfile.write(b)

    def do_GET(self):
        self.gib(200 if self.path == '/tresor' else 404, {'tresor': 1} if self.path == '/tresor' else {})

    def do_POST(self):
        adresse = (self.headers.get('X-Forwarded-For') or self.client_address[0]).split(',')[-1].strip()  # the last one is written by our own Apache
        if ':' in adresse:
            adresse = ':'.join(adresse.split(':')[:4])  # IPv6: a household has a whole /64
        lang = self.headers.get('Content-Length', '')
        if self.path != '/tresor' or self.headers.get('Origin', HERKUNFT) != HERKUNFT or not self.headers.get('Content-Type', '').startswith('application/json'):
            return self.gib(400, {})
        if not lang.isdigit() or int(lang) > GROSS + 1000:
            return self.gib(413, {})
        if not bremse.frei('alle', adresse):
            return self.gib(429, {})
        try:
            x = json.loads(self.rfile.read(int(lang)))
            was, nr = x['was'], x['nr']
            if was not in ('hol', 'leg', 'weg') or not isinstance(nr, str) or not re.fullmatch('[0-9a-f]{64}', nr):
                raise ValueError
            if was == 'leg':
                v, inhalt = x['v'], base64.b64decode(x['stand'], validate=True)
                if type(v) is not int or not 0 <= v < 2 ** 40 or len(inhalt) < 30:
                    raise ValueError
        except (ValueError, KeyError, TypeError):
            return self.gib(400, {})
        # whoever has asked for too many wrong numbers gets no answer at all for a while, not even for a right one
        if not bremse.frei('fehl', adresse, 0) or not bremse.frei('gesamt', '', 0, GESAMT_FEHL):
            return self.gib(429, {})
        z = tresor.hol(nr) if was != 'weg' else None
        if was != 'weg' and not z:
            if was == 'hol':
                bremse.frei('fehl', adresse), bremse.frei('gesamt', '', 1, GESAMT_FEHL)
                return self.gib(404, {})
            if tresor.voll():
                return self.gib(507, {})
            if not bremse.frei('neu', adresse):
                return self.gib(429, {})
        if was == 'hol':
            return self.gib(410, {}) if z[1] is None else self.gib(200, {'v': z[0], 'stand': base64.b64encode(z[1]).decode()})
        if was == 'weg':
            if not tresor.weg(nr):
                bremse.frei('fehl', adresse), bremse.frei('gesamt', '', 1, GESAMT_FEHL)
            return self.gib(200, {})
        code, v, alt = tresor.leg(nr, v, inhalt)
        self.gib(code, {'v': v, 'stand': base64.b64encode(alt).decode()} if alt else {'v': v})


def nachts():
    while True:
        try:
            tresor.nacht()
        except Exception as e:  # must not stop the service, but has to be seen
            print('nightly work failed:', e, file=sys.stderr, flush=True)
        time.sleep(3600)


if __name__ == '__main__':
    os.umask(0o077)
    tresor, bremse = Tresor(ORDNER), Bremse()
    threading.Thread(target=nachts, daemon=True).start()
    ThreadingHTTPServer.daemon_threads = True
    ThreadingHTTPServer(('127.0.0.1', PORT), Schalter).serve_forever()
