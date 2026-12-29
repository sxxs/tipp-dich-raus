"""What both trailers need for cutting: times out of the recorded scenes, the sound track, the picture around them. Needs numpy and ffmpeg."""
import json, os, re, subprocess
import numpy as np
HIER = os.path.dirname(os.path.abspath(__file__)); AUS = HIER + '/aus'; MUSIK = HIER + '/../../musik/'; FPS, SR = 25, 48000
TUER = 'lowpass=f=2100,lowpass=f=2900,aecho=0.8:0.45:35:0.22,'  # heard through a door

KORN = 'noise=alls=6:allf=t,vignette=PI/8'  # light film grain, only on what is played on the stage

def clip(n): return f'{AUS}/szenen/{n}.mkv'
def bild(t): return round(t * FPS) / FPS  # to the nearest frame

class Szene:
    def __init__(self, name): self.name = name; self.log = json.load(open(f'{AUS}/szenen/{name}/log.json'))
    def tasten(self): return [(x[0], x[2]) for x in self.log if x[1] == 'T']
    def marken(self, was=''): return [(x[0], x[2]) for x in self.log if x[1] == 'F' and x[2].startswith(was)]  # every @film
    def blase(self, text): return next(x[0] for x in self.log if x[1] not in ('T', 'F') and text in x[1])  # when this bubble began
    def stumm(self, ab): return next(x[0] for x in self.log if x[1] == '' and x[0] > ab)  # when the bubble was gone again

def lade(datei, ab=0, dauer=None, filter='anull'):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(ab), *(['-t', str(dauer)] if dauer else []), '-i', datei, '-af', filter, '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-'], capture_output=True)
    if r.returncode: raise SystemExit(r.stderr.decode())
    return np.frombuffer(r.stdout, np.float32).reshape(-1, 2)

def raum(x, nach=.9, nass=.12, davor=.02):  # a real room instead of an echo: thousands of reflections that die away, left and right different, the deep and the sharp ones sooner
    n = int(SR * nach * 1.3); z = np.random.default_rng(3).normal(size=(n, 2)); f = np.fft.rfft(z, axis=0); h = np.fft.rfftfreq(n, 1 / SR)[:, None]; z = np.fft.irfft(f / (1 + (h / 3800) ** 2) * (h > 220), n, axis=0) * np.exp(-6.9 * np.arange(n) / SR / nach)[:, None]; z /= np.sqrt((z ** 2).sum(0))
    v = int(davor * SR); m = len(x) + n + v; N = 1 << m.bit_length(); y = np.fft.irfft(np.fft.rfft(x, N, axis=0) * np.fft.rfft(z, N, axis=0), N, axis=0)[:m - v]; aus = np.zeros((m, 2), np.float32); aus[:len(x)] += x; aus[v:] += (y * nass * 3).astype(np.float32); return aus

class Ton:
    def __init__(self, dauer): self.a = np.zeros((int(dauer * SR), 2), np.float32)
    def drunter(self, x, t, laut, stimmen):  # music that steps back while somebody speaks; stimmen: [(from, to), …] in the film
        z = t + np.arange(len(x)) / SR; g = np.ones(len(x), np.float32)
        for a, b in stimmen: g = np.minimum(g, 1 - .6 * np.clip(np.minimum((z - a + .2) / .2, (b + .35 - z) / .35), 0, 1))
        self.rein(x * g[:, None].astype(np.float32), t, laut)
    def rein(self, x, t, laut=1): i = int(t * SR); x = x[:len(self.a) - i]; self.a[i:i + len(x)] += x * laut
    def stimme(self, name, t, tuer=False, pausen=(), dB=None):  # dB: a finished recording, is only turned up by so much; pausen: [(second of the recording, seconds of silence put in there), …]
        x = lade(f'{HIER}/stimmen/{name}.mp3', filter='anull' if dB is not None else 'silenceremove=start_periods=1:start_threshold=-42dB,' + (TUER if tuer else '') + 'loudnorm=I=-17:TP=-2:LRA=11').copy(); n = int(.012 * SR); T, von = [], 0
        for a, still in pausen: i = int(a * SR); T += [x[von:i].copy(), np.zeros((int(still * SR), 2), np.float32)]; T[-2][-n:] *= np.linspace(1, 0, n, dtype=np.float32)[:, None]; von = i
        T.append(x[von:]); x = np.concatenate(T); self.rein(x, t, 1 if dB is None else 10 ** (dB / 20))
    def zimmer(self, von, bis, aus=.5, laut=-57):  # the air of a quiet room, laut in dBFS: without it the pauses of a cleaned recording are holes
        n = int((bis - von) * SR); f = np.fft.rfftfreq(n, 1 / SR)[:, None] + 1; w = np.fft.rfft(np.random.default_rng(8).normal(size=(n, 2)), axis=0) * f ** -.65 / (1 + (70 / f) ** 4) / (1 + (f / 5200) ** 2)
        y = np.fft.irfft(w, n, axis=0); y *= 10 ** (laut / 20) / y.std(); z = np.arange(n) / SR; self.rein((y * np.clip(np.minimum(z / .3, (bis - von - z) / aus), 0, 1)[:, None]).astype(np.float32), von)
    def szene(self, name, ab, dauer, t, laut=1.5): self.rein(lade(clip(name), ab, dauer), t, laut)
    def taste(self, s, t, i=0):  # one key stroke, taken from a scene, never the same twice running
        T = [a for a, k in s.tasten()]; self.rein(lade(clip(s.name), T[2 + i * 3 % 13] - .01, .09, 'afade=t=out:st=0.06:d=0.03'), t, 1.7 + .25 * (i * 7 % 5 - 2) / 2)
    def stempel(self, t):  # an office stamp of cast iron: the lever goes down, the blow, metal and table answer, the spring lifts it again
        z = np.arange(int(.9 * SR)) / SR; w = np.random.default_rng(5); r = w.normal(size=len(z)); tief = lambda n: np.convolve(r, np.ones(n) / n, 'same') * n ** .5
        ab = lambda s: np.clip(z - s, 0, None); an = lambda s: (z >= s).astype(float); klick = lambda s, f, l: l * an(s) * (r * .35 + np.sin(2 * np.pi * f * ab(s)) + .6 * np.sin(2 * np.pi * f * 1.51 * ab(s))) * np.exp(-ab(s) * 190)
        s = .07; q = ab(s); schlag = an(s) * (1.15 * np.sin(2 * np.pi * (52 * q + 95 * (1 - np.exp(-q * 45)) / 45)) * np.exp(-q * 13) + .5 * np.sin(2 * np.pi * 118 * q) * np.exp(-q * 22) + .55 * tief(24) * np.exp(-q * 42) + .4 * r * np.exp(-q * 260))
        eisen = an(s) * sum(l * np.sin(2 * np.pi * f * q + p) * np.exp(-q * k) for f, l, k, p in ((287, .26, 17, 0), (463, .2, 21, 1), (791, .15, 25, 2), (1243, .1, 32, 3), (2110, .06, 44, 4)))
        y = np.tanh(1.25 * (klick(0, 1500, .2) + klick(.03, 1150, .16) + schlag + eisen + klick(.29, 1720, .2) + klick(.345, 1240, .26) + .1 * an(.29) * tief(6) * np.exp(-ab(.29) * 28)))
        self.rein(raum(np.stack([y, y], 1).astype(np.float32), .5, .09), t - .07, .85)
    def schreib(self, datei): self.a.tofile(datei); return ['-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', datei]

def ebene(zeit, name):  # zeit: [[seconds, what rahmen.html shows], …]
    json.dump(zeit, open(f'{AUS}/{name}.json', 'w'), ensure_ascii=False); subprocess.run(['node', HIER + '/ebene.cjs', f'{AUS}/{name}.json', f'{AUS}/{name}'], check=True); return ['-f', 'concat', '-safe', '0', '-i', f'{AUS}/{name}/liste.txt']

def schneide(eingaben, bildfilter, ton, dauer, ziel, fest=None):  # the filter has to end in [v], the sound is the input number `ton`; fest: file of this sound, gets one fixed gain and a limiter for single peaks instead of loudnorm, which keeps on turning the volume and changes voices
    laut = 'loudnorm=I=-16:TP=-1.5:LRA=11'
    if fest: m = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', fest, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr)[-1]); laut = f'volume={-16.5 - m:.2f}dB,aresample=192000,alimiter=limit=.83:attack=4:release=50:level=0'
    subprocess.run(['ffmpeg', '-y', '-v', 'error', *eingaben, '-filter_complex', bildfilter + f';[{ton}:a]{laut},aresample=48000[t]', '-map', '[v]', '-map', '[t]', '-t', str(dauer), '-c:v', 'libx264', '-preset', 'medium', '-crf', '21', '-maxrate', '6M', '-bufsize', '12M', '-tune', 'grain', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', f'{AUS}/{ziel}'], check=True)
    print(ziel, f'{dauer:.1f} s')
