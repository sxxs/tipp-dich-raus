"""The sound of the hall: a bed that loops, and single events the page scatters over time (js/kulissenklang.js).
python klang.py <out folder> [bett|bau|krach|proben [trompete|violine]|rufe]     needs fluidsynth with FluidR3_GM (MIT), ffmpeg, numpy, scipy, soundfile
Murmur is made of the voices of the play, cut and layered until nobody can be understood. The builders are synthesis. Trumpet and violin practise the theme of the play and old pieces (composers dead for more than 70 years), get one spot wrong and repeat it until it fits."""
import sys, os, glob, re, subprocess, tempfile, struct, hashlib
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve, resample_poly
Z = sys.argv[1]; TEILE = sys.argv[2:] or ['bett', 'bau', 'proben', 'rufe', 'krach']; WER = [x for x in ('trompete', 'violine') if x in TEILE] or ['trompete', 'violine']; SR = 32000; HIER = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(HIER, '../..'); R = np.random.default_rng(7); os.makedirs(Z, exist_ok=True)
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
    for k in range(4):  # single strokes of the hammer: the page puts them together anew each time, so that no rhythm ever comes back
        x = stumm(.5); setz(x, 0, schlag((300, 322, 287, 341)[k], .013, 5) * (1, .85, .95, .7)[k]); schreib(f'hammer-{k + 1}', fern(x), .3)
    def bohrer(x, o, d, f0, f1): t = np.arange(int(d * SR)) / SR; f = f0 + (f1 - f0) * np.clip(t / .25, 0, 1) - 240 * np.clip((t - d * .6) / d / .4, 0, 1) + 7 * np.sin(2 * np.pi * 9 * t); p = 2 * np.pi * np.cumsum(f) / SR; y = sum(np.sin(p * k) / k for k in (1, 2, 3, 5, 7)) + .5 * band(R.standard_normal(len(t)), 1200, 6000); setz(x, o, y * np.clip(t / .05, 0, 1) * np.clip((d - t) / .06, 0, 1))
    x = stumm(5.4); bohrer(x, 0, .8, 120, 410); bohrer(x, 1.3, 1.1, 120, 420); [setz(x, 2.25 + k * .045, schlag(900, .012, 1) * 1.6) for k in range(6)]; bohrer(x, 3.4, .9, 120, 400); schreib('schrauber', fern(x), .2)
    x = stumm(3.2); setz(x, 0, schlag(188, .5, 1)); setz(x, .24, schlag(203, .4, .6) * .5); setz(x, .41, schlag(231, .3, .5) * .3); setz(x, .53, schlag(229, .3, .5) * .2); schreib('stange-3', fern(x), .3)  # rings like a bell, so the page plays it once
    for k, os_ in enumerate((((0, 1), (.17, .35)), ((0, 1), (.31, .5), (.42, .25)))):  # a rod falls over and is held: a dull knock, no bell
        x = stumm(1); [setz(x, o, tief(schlag(150 + 31 * k + 40 * o, .03, 4), 1400) * v) for o, v in os_]; schreib(f'stange-{k + 1}', fern(x, .16, 1500), .24)
    d = 5.2; t = np.arange(int(d * SR)) / SR; x = band(R.standard_normal(len(t)), 70, 700) * (.6 + .4 * np.abs(np.sin(2 * np.pi * 5.3 * t))) * np.sin(np.pi * t / d) ** .7; [setz(x, o, schlag(140, .05, 1) * .9) for o in np.arange(.5, d - .4, .74)]; schreib('kiste', fern(x, .12, 2200), .26)
if 'krach' in TEILE:  # rare and loud: a truss that knocks against another one, a case that is heaved onto the next
    if 'bau' not in TEILE: stumm = lambda s: np.zeros(int(s * SR)); setz = lambda x, o, y: x.__setitem__(slice(int(o * SR), min(len(x), int(o * SR) + len(y))), x[int(o * SR):int(o * SR) + len(y)] + y[:max(0, len(x) - int(o * SR))])
    def rohr(f, d): t = np.arange(int(d * 5 * SR)) / SR; return sum(a * np.sin(2 * np.pi * f * m * t + k) * np.exp(-t / d / g) for k, (m, a, g) in enumerate(((1, 1, 1), (1.51, .5, .8), (2.76, .8, .6), (5.4, .6, .4), (8.9, .4, .25)))) + 2 * band(R.standard_normal(len(t)), 700, 7000) * np.exp(-t / .004)
    for n_, os_ in ((1, (0, .07, .13, .24, .31, .45, .62, .7)),):  # rings like bells: the page lets it be heard once
        x = stumm(2.4); [setz(x, o, rohr(R.uniform(330, 980), R.uniform(.05, .16)) * R.uniform(.5, 1) * (1 - o * .7)) for o in os_]; schreib(f'traverse-{n_}', fern(x, .5, 6500), .55)
    def dumpf(d): t = np.arange(int(.3 * SR)) / SR; return sum(R.uniform(.4, 1) * np.sin(2 * np.pi * f * t + R.uniform(0, 6)) * np.exp(-t / d / R.uniform(.5, 1.2)) for f in R.uniform(170, 1300, 14)) * .5 + 5 * band(R.standard_normal(len(t)), 250, 2600) * np.exp(-t / .008)  # many partials without order, held by hand: no pitch
    for n_, os_ in ((2, (0, .06, .21)), (3, (0, .13)), (4, (0, .04, .09, .33, .38))):
        x = stumm(1.2); [setz(x, o, dumpf(R.uniform(.012, .03)) * R.uniform(.5, 1)) for o in os_]; schreib(f'traverse-{n_}', fern(x, .35, 2200), .3)
    def wumms(v): t = np.arange(int(.7 * SR)) / SR; return v * (2.6 * np.sin(2 * np.pi * (58 * t + 3.2 * (1 - np.exp(-t / .03)))) * np.exp(-t / .13) + band(R.standard_normal(len(t)), 90, 700) * np.exp(-t / .045) * 1.6 + band(R.standard_normal(len(t)), 900, 4000) * np.exp(-t / .012))
    for n_, os_ in ((1, ((0, 1), (.19, .4))), (2, ((0, .45), (.9, 1), (1.02, .3)))):
        x = stumm(2.6); [setz(x, o, wumms(v)) for o, v in os_]; [setz(x, os_[-1][0] + .06 + k * .05, rohr(1500 + 90 * k, .012) * .25 / (k + 1)) for k in range(4)]; schreib(f'wumms-{n_}', fern(x, .5, 4500), .6)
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
    def ueben(name, prog, teile, spitze, dumpf=4200, trocken=.22):
        N, o = [], 0
        for pause, liste, tempo, k in teile: M_, o = spiel(o + pause, liste, tempo, **k); N += M_
        schreib(name, fern(midi(prog, N, o + .6), trocken, dumpf), spitze, '72k'); return o
    def stelle(liste, fehler, ab, anders, tempo, rest=None, **k):
        """plays to the wrong note and one further, goes back to `ab` and tries again until it is right, then plays on. anders: what goes wrong at each attempt (halftones, cents)"""
        T_ = [(0, liste[:min(fehler + 2, len(liste))], tempo, dict(k, falsch={fehler: anders[0]}))]
        for i, w in enumerate(anders[1:]): T_.append(((.55, .8, .45)[i % 3], liste[ab:fehler + 1], tempo * (1.12 + .1 * i), dict(k, falsch={fehler: w})))
        T_ += [(.7, liste[ab:fehler + 1], tempo * 1.35, k), (.6, liste[ab if rest is None else rest:], tempo, k)]; return T_
    def folge_(*w): b, L_ = 0, []; [(L_.append((b, d * .9, p)) if p else None, b := b + d) for d, p in w]; return L_  # (length, pitch), 0 is a rest
    gleich = lambda d, *p: folge_(*[(d, x) for x in p])
    def an(*L_): o, r = 0, []; [(r.extend((b + o, d, p) for b, d, p in l), o := o + n) for l, n in L_]; return r
    TELL = folge_(*[(.25, 67), (.25, 67), (.5, 67)] * 3, (.5, 72), (.5, 74), (.5, 76), *[(.25, 67), (.25, 67), (.5, 67)] * 2, (.25, 67), (.25, 67), (.5, 72), (.25, 76), (.25, 76), (.5, 74), (.5, 71), (1, 67))
    BERG = gleich(.5, 57, 59, 60, 62, 64, 60) + [(3, .9, 64)] + [(b + 4, d, p) for b, d, p in gleich(.5, 63, 59)] + [(5, .9, 63), (6, .45, 62), (6.5, .45, 58), (7, .9, 62)] + [(b + 8, d, p) for b, d, p in gleich(.5, 57, 59, 60, 62, 64, 60, 64, 69, 67, 64, 60, 64)] + [(14, 1.8, 67)]
    ZARA = folge_((3, 60), (3, 67), (3.4, 72), (.35, 76), (4, 75))
    t_, v_ = dict(laut=86), dict(schmier=24, laut=79)
    WEIT = (800, .01)  # both practise far away, behind a door: almost only the room is heard, and little of the brightness
    if 'trompete' in WER:
        ueben('trompete-1', 56, stelle(THEMA, 10, 6, [(-1, 40), (1, -30), (0, -70)], .5, 6, **t_), .2, *WEIT)
        ueben('trompete-2', 56, stelle([(i, 1 if i < 7 else 2.4, p) for i, p in enumerate((60, 62, 64, 65, 67, 69, 71, 72))], 6, 4, [(-1, 40), (-1, 60), (0, -60)], .36, 0, **t_), .2, *WEIT)
        ueben('trompete-3', 56, stelle(ZARA, 2, 2, [(-1, 30), (1, -20), (0, -80)], .5, **t_), .2, *WEIT)   # the most famous sunrise of all, and it does not want to rise
        ueben('trompete-4', 56, stelle(BERG, 13, 8, [(1, 0), (-1, 30)], .42, 8, **t_), .2, *WEIT)
        ueben('trompete-5', 56, stelle(TELL, 11, 9, [(1, 0), (-2, 20), (0, -70)], .5, 9, **t_), .2, *WEIT)
    NACHT = folge_((1, 67), (.5, 0), (.5, 62), (1, 67), (.5, 0), (.5, 62), (.5, 67), (.5, 62), (.5, 67), (.5, 71), (1.6, 74), (.4, 0), (1, 72), (.5, 0), (.5, 69), (1, 72), (.5, 0), (.5, 69), (.5, 72), (.5, 69), (.5, 66), (.5, 69), (1.6, 62))
    ELISE = folge_(*[(.5, p) for p in (76, 75, 76, 75, 76, 71, 74, 72)], (1.5, 69), (.5, 60), (.5, 64), (.5, 69), (1.5, 71), (.5, 64), (.5, 68), (.5, 71), (1.5, 72), (.5, 64), *[(.5, p) for p in (76, 75, 76, 75, 76, 71, 74, 72)], (2.2, 69))
    LENZ = folge_((.5, 64), (.5, 68), (.5, 68), (.5, 68), (.25, 66), (.25, 64), (1.5, 71), (.25, 71), (.25, 69), (.5, 68), (.5, 68), (.5, 68), (.25, 66), (.25, 64), (2, 71))
    ODE = folge_(*[(1, p) for p in (64, 64, 65, 67, 67, 65, 64, 62, 60, 60, 62, 64)], (1.5, 64), (.5, 62), (2, 62))
    if 'violine' in WER:
        ST = [(0, 3.2, 69, 80, -70, 0), (1.2, 3.2, 62, 76, -55, -8), (4.6, 3, 69, 78, 0, 0), (5.4, 3.2, 76, 80, -110, 6), (8.9, 1.5, 62, 74, 0, 0), (9.2, 3, 55, 78, -90, 0), (12.6, .35, 76, 70, 0, 0), (13.0, .35, 69, 70, 0, 0), (13.4, .35, 62, 70, 0, 0), (13.8, 1.4, 55, 76, 0, 0)]
        schreib('violine-1', fern(midi(40, ST, 15.6), WEIT[1], WEIT[0]), .2, '72k')  # tuning
        ueben('violine-2', 40, stelle(NACHT, 8, 6, [(-1, 40), (0, 70), (0, -60)], .46, 4, **v_), .2, *WEIT)
        ueben('violine-3', 40, stelle(LENZ, 6, 4, [(1, 0), (0, -80), (0, 60)], .56, 0, **v_), .2, *WEIT)
        ueben('violine-4', 40, stelle(ELISE, 5, 0, [(1, 0), (-1, 20)], .5, 0, **v_), .2, *WEIT)
        ueben('violine-5', 40, stelle([(b, d, p + 7) for b, d, p in ODE], 7, 4, [(1, 40), (0, -80), (0, 50)], .5, 0, **v_), .2, *WEIT)
if 'rufe' in TEILE:  # somebody has had enough of it: recordings of the play, called across the hall
    def ruf(wer, text): h = 2166136261; b = (wer + '|' + text).encode(); [h := ((h ^ c) * 16777619) & 0xffffffff for c in b]; return lies(f'{A}/stimmen/{h:08x}.mp3')
    schreib('ruf-1', fern(hoch(ruf('SCHACHT', 'Nein! Nein! Auf keinen Fall!'), 260), 1.5, 5000), .3); schreib('ruf-2', fern(hoch(ruf('BRÖMMEL', 'Leise! Das Kind schläft.'), 220), 1.5, 5000), .3)
