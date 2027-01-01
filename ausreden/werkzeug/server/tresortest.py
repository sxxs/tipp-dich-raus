#!/usr/bin/env python3
"""Tests tresor.py on a free port with an empty folder: python3 ausreden/werkzeug/server/tresortest.py"""
import atexit, base64, json, os, secrets, socket, sqlite3, subprocess, sys, tempfile, time, urllib.error, urllib.request
from datetime import date, timedelta

hier, fehler, zahl = os.path.dirname(os.path.abspath(__file__)), [], 0
def ok(was, gut, *mehr):
    global zahl
    zahl += 1
    if not gut: fehler.append(f'{was}: {mehr}')
LAEUFT = []
atexit.register(lambda: [p.kill() for p in LAEUFT if p.poll() is None])  # also when the test breaks off
def start(ordner):
    with socket.socket() as s: s.bind(('127.0.0.1', 0)); port = s.getsockname()[1]
    p = subprocess.Popen([sys.executable, os.path.join(hier, 'tresor.py')], env={**os.environ, 'TRESOR_ORDNER': ordner, 'TRESOR_PORT': str(port)}, stderr=subprocess.PIPE)
    LAEUFT.append(p)
    for _ in range(100):
        try: urllib.request.urlopen(f'http://127.0.0.1:{port}/tresor'); return p, port
        except OSError: time.sleep(.05)
    raise SystemExit('does not start')
def frag(x, von='1.1.1.1', roh=None, **kopf):
    r = urllib.request.Request(f'http://127.0.0.1:{port}/tresor', roh or json.dumps(x).encode(), {'Content-Type': 'application/json', 'X-Forwarded-For': von, **kopf})
    try:
        with urllib.request.urlopen(r) as a: return a.status, json.loads(a.read())
    except urllib.error.HTTPError as e: return e.code, json.loads(e.read() or b'{}')
def zu_gross():  # the server answers 413 and closes while the test is still sending. macOS then often reports the broken line instead of the answer: refused as well
    try: return frag({'was': 'leg', 'nr': nr(), 'v': 0, 'stand': paket(600_000)})[0]
    except (BrokenPipeError, ConnectionResetError): return 413
    except urllib.error.URLError as e:
        if isinstance(e.reason, (BrokenPipeError, ConnectionResetError)): return 413
        raise
nr = lambda: secrets.token_hex(32)
paket = lambda n=200: base64.b64encode(secrets.token_bytes(n)).decode()
with tempfile.TemporaryDirectory() as t:
    p, port = start(t); A, a1, a2 = nr(), paket(), paket(200_000)
    ok('unknown', frag({'was': 'hol', 'nr': A})[0] == 404); c, x = frag({'was': 'leg', 'nr': A, 'v': 0, 'stand': a1}); v1 = x.get('v'); ok('first', c == 200 and v1 > 1.7e12, c, x); ok('get', frag({'was': 'hol', 'nr': A}) == (200, {'v': v1, 'stand': a1}))
    c, x = frag({'was': 'leg', 'nr': A, 'v': v1, 'stand': a2}); v2 = x.get('v'); ok('second, large', c == 200 and v2 > v1, c, x); ok('stale is refused and told', frag({'was': 'leg', 'nr': A, 'v': v1, 'stand': a1}) == (409, {'v': v2, 'stand': a2})); ok('v 0 does not overwrite and is not told what is there', frag({'was': 'leg', 'nr': A, 'v': 0, 'stand': a1}) == (409, {'v': v2})); ok('a version of something that is not there', frag({'was': 'leg', 'nr': nr(), 'v': v1, 'stand': a1})[0] == 404)
    for was, x in {'number': {'was': 'hol', 'nr': 'x'}, 'kind': {'was': 'alles', 'nr': A}, 'no base64': {'was': 'leg', 'nr': A, 'v': 2, 'stand': '<b>'}, 'version': {'was': 'leg', 'nr': A, 'v': True, 'stand': a1}, 'list': []}.items(): ok('bad ' + was, frag(x)[0] == 400)
    ok('no json', frag(None, roh=b'{')[0] == 400); ok('nested', frag(None, roh=b'[' * 200_000)[0] == 400); ok('other origin', frag({'was': 'hol', 'nr': A}, Origin='https://example.org')[0] == 400); ok('form', frag({'was': 'hol', 'nr': A}, **{'Content-Type': 'text/plain'})[0] == 400); ok('too large', zu_gross() == 413 and p.poll() is None and frag({'was': 'hol', 'nr': A})[0] == 200)
    p.terminate(); p.wait(); db = sqlite3.connect(t + '/tresor.db')
    ok('number is hashed, older version kept', db.execute('SELECT count(*) FROM stand WHERE nr=?', (bytes.fromhex(A),)).fetchone()[0] == 0 and db.execute('SELECT inhalt FROM frueher').fetchall() == [(base64.b64decode(a1),)]); ok('copy of the night', os.listdir(t + '/kopien') == [f'tresor-{date.today()}.db'])
    ok('files only for the owner', os.stat(t + '/tresor.db').st_mode & 0o77 == 0)
    B = nr(); db.execute('INSERT INTO stand VALUES (?,1,?,?)', (__import__('hashlib').sha256(bytes.fromhex(B)).digest(), b'x' * 50, (date.today() - timedelta(days=800)).isoformat())); db.commit(); db.close()
    alt = f'{t}/kopien/tresor-{date.today() - timedelta(days=14)}.db'; open(alt, 'w').close(); open(f'{t}/kopien/tresor-{date.today()}.db.halb', 'w').close()
    p, port = start(t); time.sleep(.3); ok('still there after a restart', frag({'was': 'hol', 'nr': A}) == (200, {'v': v2, 'stand': a2})); ok('old and interrupted copies are gone', os.listdir(t + '/kopien') == [f'tresor-{date.today()}.db'], os.listdir(t + '/kopien')); ok('two years unused: gone', frag({'was': 'hol', 'nr': B})[0] == 404)
    ok('delete', frag({'was': 'weg', 'nr': A}) == (200, {})); ok('stays deleted', frag({'was': 'hol', 'nr': A})[0] == 410 and frag({'was': 'leg', 'nr': A, 'v': 0, 'stand': a1})[0] == 410)
    L = [frag({'was': ('hol', 'leg')[i % 2], 'nr': nr(), 'v': 5, 'stand': a1}, '2.2.2.2')[0] for i in range(70)]; ok('guessing is slowed down', L.count(404) == 60 and L[-1] == 429, L.count(404)); C = nr(); ok('others are not', frag({'was': 'leg', 'nr': C, 'v': 0, 'stand': a1}, '3.3.3.3')[0] == 200)
    L = [frag({'was': 'leg', 'nr': nr(), 'v': 0, 'stand': a1}, f'2001:db8:1:{i:x}::{i}')[0] for i in range(105)]; ok('flooding is slowed down', L.count(200) == 100, L.count(200)); v = frag({'was': 'hol', 'nr': C})[1]['v']; ok('saves go on', frag({'was': 'leg', 'nr': C, 'v': v, 'stand': a1}, '2001:db8:1:2::9')[0] == 200)
    def halb():  # begins to send and never ends
        s = socket.create_connection(('127.0.0.1', port)); s.sendall(b'POST /tresor HTTP/1.1\r\nHost: x\r\nX-Forwarded-For: 9.9.9.9\r\nContent-Type: application/json\r\nContent-Length: 5000\r\n\r\n{'); return s
    S = [halb() for _ in range(30)]; time.sleep(.5); ok('slow senders do not hold up the others', frag({'was': 'hol', 'nr': C}, '4.4.4.4')[0] == 200); ok('and are only let in by the dozen', frag({'was': 'hol', 'nr': C}, '9.9.9.9')[0] == 429)
    ende = time.time() + 20
    while time.time() < ende and frag({'was': 'hol', 'nr': C}, '9.9.9.9')[0] != 200:
        time.sleep(1)
        for s in S:
            try: s.sendall(b' ')
            except OSError: pass
    ok('a byte now and then does not keep the place', time.time() < ende); [s.close() for s in S]; time.sleep(.2)
    p.terminate(); e = p.stderr.read(); ok('nothing on stderr', not e, e[-300:])
print('FEHLER  Tresor: ' + '; '.join(fehler) if fehler else f'ok  Tresor: {zahl} Beobachtungen'); sys.exit(bool(fehler))
