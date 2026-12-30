"""The sound of the hall: a bed that loops, and single events the page scatters over time (js/kulissenklang.js).
python klang.py <out folder> [bett|bau|proben|rufe]     needs fluidsynth with FluidR3_GM (MIT), ffmpeg, numpy, scipy, soundfile
Murmur is made of the voices of the play, cut and layered until nobody can be understood. The builders are synthesis. Trumpet and violin practise the theme of the play and get it wrong."""
import sys, os, glob, re, subprocess, tempfile, struct, hashlib
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve, resample_poly
Z = sys.argv[1]; TEILE = sys.argv[2:] or ['bett', 'bau', 'proben', 'rufe']; SR = 32000; HIER = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(HIER, '../..'); R = np.random.default_rng(7); os.makedirs(Z, exist_ok=True)
band = lambda x, lo, hi, n=2: sosfilt(butter(n, [lo, hi], 'band', fs=SR, output='sos'), x); tief = lambda x, f, n=2: sosfilt(butter(n, f, 'low', fs=SR, output='sos'), x); hoch = lambda x, f, n=2: sosfilt(butter(n, f, 'high', fs=SR, output='sos'), x)
def raum(rt=2.9, seed=1):  # a big bare hall: late, dense, darker with time, different left and right
    r = np.random.default_rng(seed); n = int(SR * rt * 1.2); t = np.arange(n) / SR; out = []
    for k in range(2):
        x = r.standard_normal(n); a = band(x, 150, 900) * 10 ** (-3 * t / rt) + band(x, 900, 3200) * 10 ** (-3 * t / (rt * .62)) * .8 + band(x, 3200, 9000) * 10 ** (-3 * t / (rt * .3)) * .5; a *= np.clip((t - .035) / .05, 0, 1)
        for d in r.uniform(.03, .16, 9): a[int(d * SR)] += r.choice([-1, 1]) * r.uniform(2, 6)
        out.append(a / np.sqrt((a ** 2).sum()))
    return out
IR = raum()
def fern(x, trocken=.16, dumpf=3600): x = tief(np.asarray(x, float), dumpf); return np.stack([fftconvolve(x, h) + trocken * np.pad(x, (0, len(h) - 1)) for h in IR], 1)
def lies(p): r = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True); return np.frombuffer(r.stdout, 'f4').astype(float)
def schreib(n, x, spitze, kb='64k', ende=True):
    x = x / np.abs(x).max() * spitze
    if ende: s = np.abs(x).max(1) > spitze * .004; x = x[:np.nonzero(s)[0][-1] + 1]; k = min(len(x), SR // 2); x[-k:] *= np.linspace(1, 0, k)[:, None] ** 2
    with tempfile.NamedTemporaryFile(suffix='.wav') as f: sf.write(f.name, x, SR, 'PCM_24'); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f.name, '-c:a', 'libmp3lame', '-b:a', kb, os.path.join(Z, n + '.mp3')], check=True)
    print(n, round(len(x) / SR, 1), 's')

if 'bett' in TEILE:
    # ---------- the bed ----------
    L, RAND = 44, .1; n = L * SR
    def rundum(x): y = np.zeros((n, 2)); [np.add.at(y, (np.arange(i, i + min(n, len(x) - i)) % n), x[i:i + n]) for i in range(0, len(x), n)]; return y  # what rings beyond the end starts again at the beginning
    def ringrausch(lo, hi): f = np.fft.rfftfreq(n, 1 / SR); s = np.fft.rfft(R.standard_normal(n)); s *= ((f > lo) & (f < hi)) / np.maximum(f, lo) ** .9; x = np.fft.irfft(s, n); return x / x.std()
    bett = np.stack([ringrausch(35, 900) * .55 + ringrausch(300, 4200) * .12 for _ in range(2)], 1) * .011; t = np.arange(n) / SR; bett += (np.sin(2 * np.pi * 50 * t) * .0016 + np.sin(2 * np.pi * 100 * t) * .0011)[:, None]
    stimmen = sorted(p for p in glob.glob(A + '/stimmen/*.mp3') if 14000 < os.path.getsize(p) < 60000); wahl = R.choice(len(stimmen), 90, replace=False); murmel = np.zeros((n, 2))
    for i, k in enumerate(wahl):
        x = lies(stimmen[k]); x = x / (np.sqrt((x ** 2).mean()) + 1e-9); up = int(R.integers(92, 109)); x = resample_poly(x, up, 100); a = int(R.integers(0, max(1, len(x) // 3))); x = x[a:a + int(R.uniform(1.2, 3.5) * SR)]; f = min(len(x) // 3, SR // 6); x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f)
        y = fern(band(x, 220, 1500), .05, 1700) * R.uniform(.35, 1); p = R.uniform(.25, .75); y *= [np.sqrt(1 - p), np.sqrt(p)]; o = int(R.integers(0, n)); y = np.roll(rundum(y), o, 0); murmel += y
    bett += murmel / murmel.std() * .014
    for _ in range(9):  # steps that cross the hall
        o = R.uniform(0, L); g = R.uniform(.5, .62); p = R.uniform(.2, .8)
        for k in range(int(R.integers(5, 10))): e = np.exp(-np.arange(SR // 12) / SR / .011); x = band(R.standard_normal(len(e)) * e, 120, 1400); y = fern(x, .1, 2200) * .05 * R.uniform(.6, 1) * [np.sqrt(1 - p), np.sqrt(p)]; bett += np.roll(rundum(y), int((o + k * g) * SR) % n, 0)
    r = int(RAND * SR); schreib('bett', np.concatenate([bett[-r:], bett, bett[:r]]), .4, '80k', False)
if 'bau' in TEILE:
    # ---------- builders ----------
    def stumm(s): return np.zeros(int(s * SR))
    def setz(x, o, y): i = int(o * SR); x[i:i + len(y)] += y[:max(0, len(x) - i)]
    def schlag(ton, d=.25, hart=1): t = np.arange(int(d * 4 * SR)) / SR; return sum(a * np.sin(2 * np.pi * ton * f * t + k) * np.exp(-t / d / g) for k, (f, a, g) in enumerate(((1, 1, 1), (2.76, .7, .6), (5.4, .5, .35), (8.9, .3, .2)))) + hart * band(R.standard_normal(len(t)), 400, 5000) * np.exp(-t / .006) * 1.5
    x = stumm(5)
    for k, o in enumerate((0, .52, 1.02, 1.55, 2.02, 2.3, 2.52, 3.6)): setz(x, o + R.uniform(-.02, .02), schlag(310 + R.uniform(-9, 9), .02, 5) * (1 if k < 7 else .5))
    schreib('hammer', fern(x), .32)
    def bohrer(x, o, d, f0, f1): t = np.arange(int(d * SR)) / SR; f = f0 + (f1 - f0) * np.clip(t / .25, 0, 1) - 240 * np.clip((t - d * .6) / d / .4, 0, 1) + 7 * np.sin(2 * np.pi * 9 * t); p = 2 * np.pi * np.cumsum(f) / SR; y = sum(np.sin(p * k) / k for k in (1, 2, 3, 5, 7)) + .5 * band(R.standard_normal(len(t)), 1200, 6000); setz(x, o, y * np.clip(t / .05, 0, 1) * np.clip((d - t) / .06, 0, 1))
    x = stumm(5.4); bohrer(x, 0, .8, 120, 410); bohrer(x, 1.3, 1.1, 120, 420); [setz(x, 2.25 + k * .045, schlag(900, .012, 1) * 1.6) for k in range(6)]; bohrer(x, 3.4, .9, 120, 400); schreib('schrauber', fern(x), .2)
    x = stumm(3.2); setz(x, 0, schlag(188, .5, 1)); setz(x, .24, schlag(203, .4, .6) * .5); setz(x, .41, schlag(231, .3, .5) * .3); setz(x, .53, schlag(229, .3, .5) * .2); schreib('stange', fern(x), .3)
    d = 5.2; t = np.arange(int(d * SR)) / SR; x = band(R.standard_normal(len(t)), 70, 700) * (.6 + .4 * np.abs(np.sin(2 * np.pi * 5.3 * t))) * np.sin(np.pi * t / d) ** .7; [setz(x, o, schlag(140, .05, 1) * .9) for o in np.arange(.5, d - .4, .74)]; schreib('kiste', fern(x, .12, 2200), .26)
if 'proben' in TEILE:
    # ---------- somebody practises ----------
    def midi(prog, noten, ende):  # (start, length, pitch, loudness, bend at the start in cents, bend later)
        E = [(0, bytes([0xC0, prog])), (0, bytes([0xB0, 91, 0])), (0, bytes([0xB0, 93, 0])), (0, bytes([0xB0, 101, 0])), (0, bytes([0xB0, 100, 0])), (0, bytes([0xB0, 6, 2]))]
        b = lambda c: bytes([0xE0, (v := int(8192 + np.clip(c, -200, 200) / 200 * 8191)) & 127, v >> 7])
        for s, d, p, v, c0, c1 in [(q[0] + .1, *q[1:]) for q in noten]: E += [(s + k * .02, b(c0 + (c1 - c0) * k / 5)) for k in range(6)] + [(s + .002, bytes([0x90, p, v])), (s + d, bytes([0x80, p, 0]))]
        E.sort(key=lambda e: e[0]); T = b''; z = 0
        for s, m in E + [(ende, b'\xff\x2f\x00')]:
            q = int(round(s * 960)); w = q - z; z = q; o = bytes([w & 127]); w >>= 7
            while w: o = bytes([w & 127 | 128]) + o; w >>= 7
            T += o + m
        with tempfile.TemporaryDirectory() as D: open(D + '/a.mid', 'wb').write(b'MThd' + struct.pack('>IHHH', 6, 0, 1, 480) + b'MTrk' + struct.pack('>I', len(T)) + T); subprocess.run(['fluidsynth', '-ni', '-q', '-R', '0', '-C', '0', '-g', '.7', '-r', str(SR), '-F', D + '/a.wav', '/usr/share/sounds/sf2/FluidR3_GM.sf2', D + '/a.mid'], check=True, capture_output=True); x, _ = sf.read(D + '/a.wav'); return x.mean(1)
    THEMA = [(-.5, .4, 67), (0, .95, 76), (1, .35, 72), (3.5, .4, 67), (4, .95, 74), (5, .35, 71), (7.5, .4, 67), (8, .4, 72), (8.5, .4, 72), (9, .4, 74), (9.5, .45, 75), (10, .9, 76), (11, .8, 72), (12, .8, 69), (13, 1.3, 74)]
    def spiel(o, liste, schlagl, tr=0, laut=88, schmier=18, falsch={}):  # wrong notes: index -> (halftones, cents)
        N = []; b0 = liste[0][0]
        for i, (b, d, p) in enumerate(liste): h, c = falsch.get(i, (0, 0)); N.append((o + (b - b0) * schlagl + R.uniform(-.025, .03), d * schlagl, p + tr + h, int(laut + R.integers(-7, 7)), -R.uniform(10, 60) + c, R.uniform(-schmier, schmier) + c))
        return N, o + (liste[-1][0] - b0 + liste[-1][1]) * schlagl
    def ueben(name, prog, teile, spitze, dumpf=4200):
        N, o = [], 0
        for pause, liste, tempo, k in teile: M_, o = spiel(o + pause, liste, tempo, **k); N += M_
        schreib(name, fern(midi(prog, N, o + .6), .22, dumpf), spitze, '72k'); return o
    # the trumpet: misses the top note, starts again, misses it again, gets through and slips on the very last
    ueben('trompete-1', 56, [(0, THEMA[:3], .5, dict(falsch={1: (-1, 30)})), (1.1, THEMA[:3], .5, dict(falsch={1: (1, -40)})), (1.5, THEMA[1:2], .8, {}), (.5, THEMA[1:2], .8, {}), (.9, THEMA[:12], .5, dict(falsch={11: (-1, 60)}))], .3)
    ueben('trompete-2', 56, [(0, [(i, 1 if i < 7 else 2.4, p) for i, p in enumerate((60, 62, 64, 65, 67, 69, 71, 72))], .36, dict(falsch={6: (-1, 40), 7: (0, -45)})), (.8, [(0, .7, 71), (1, 2.6, 72)], .5, dict(falsch={0: (0, 0)}))], .28)
    ueben('trompete-3', 56, [(0, THEMA, .55, dict(laut=80, falsch={14: (1, 0)})), (.35, [(0, 1.6, 74)], .55, dict(laut=70))], .3)
    # the violin: tunes, then tries the same tune slowly, and slides into every note
    ST = [(0, 3.2, 69, 80, -70, 0), (1.2, 3.2, 62, 76, -55, -8), (4.6, 3, 69, 78, 0, 0), (5.4, 3.2, 76, 80, -110, 6), (8.9, 1.5, 62, 74, 0, 0), (9.2, 3, 55, 78, -90, 0), (12.6, .35, 76, 70, 0, 0), (13.0, .35, 69, 70, 0, 0), (13.4, .35, 62, 70, 0, 0), (13.8, 1.4, 55, 76, 0, 0)]
    schreib('violine-1', fern(midi(40, ST, 15.6), .2, 4600), .24, '72k')
    ueben('violine-2', 40, [(0, THEMA[:6], .66, dict(schmier=34, laut=78, falsch={4: (0, -75)})), (.9, THEMA[3:6], .8, dict(schmier=30, laut=80, falsch={1: (0, 55)})), (.8, THEMA[3:13], .62, dict(schmier=26, laut=80, falsch={8: (0, -60)}))], .24, 4600)
    ueben('violine-3', 40, [(0, [(i * .5, .45, p) for i, p in enumerate((67, 69, 71, 72, 74, 76, 78, 79))], .62, dict(schmier=30, laut=76, falsch={6: (0, -60)})), (.3, [(i * .5, .45, p) for i, p in enumerate((79, 78, 76, 74, 72, 71, 69))] + [(3.5, 2.2, 67)], .55, dict(schmier=36, laut=76, falsch={3: (0, 60)}))], .22, 4600)
if 'rufe' in TEILE:  # somebody has had enough of it: recordings of the play, called across the hall
    def ruf(wer, text): h = 2166136261; b = (wer + '|' + text).encode(); [h := ((h ^ c) * 16777619) & 0xffffffff for c in b]; return lies(f'{A}/stimmen/{h:08x}.mp3')
    schreib('ruf-1', fern(hoch(ruf('SCHACHT', 'Nein! Nein! Auf keinen Fall!'), 260), 1.5, 5000), .3); schreib('ruf-2', fern(hoch(ruf('BRÖMMEL', 'Leise! Das Kind schläft.'), 220), 1.5, 5000), .3)
