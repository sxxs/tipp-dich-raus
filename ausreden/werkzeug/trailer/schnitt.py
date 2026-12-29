"""What both trailers need for cutting: times out of the recorded scenes, the sound track, the picture around them. Needs numpy and ffmpeg."""
import json, os, subprocess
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
    def stimme(self, name, t, tuer=False): self.rein(lade(f'{HIER}/stimmen/{name}.mp3', filter='silenceremove=start_periods=1:start_threshold=-42dB,' + (TUER if tuer else '') + 'loudnorm=I=-17:TP=-2:LRA=11'), t)
    def szene(self, name, ab, dauer, t, laut=1.5): self.rein(lade(clip(name), ab, dauer), t, laut)
    def taste(self, s, t, i=0):  # one key stroke, taken from a scene, never the same twice running
        T = [a for a, k in s.tasten()]; self.rein(lade(clip(s.name), T[2 + i * 3 % 13] - .01, .09, 'afade=t=out:st=0.06:d=0.03'), t, 1.7 + .25 * (i * 7 % 5 - 2) / 2)
    def stempel(self, t):  # a heavy office stamp: the blow, the table below it, the paper
        z = np.arange(int(.5 * SR)) / SR; r = np.random.default_rng(5).normal(size=len(z)); y = .9 * np.sin(2 * np.pi * (62 * z + 90 * (1 - np.exp(-z * 40)) / 40)) * np.exp(-z * 17) + .5 * np.convolve(r, np.ones(9) / 9, 'same') * np.exp(-z * 60) + .22 * np.sin(2 * np.pi * 410 * z) * np.exp(-z * 45)
        self.rein(raum(np.stack([y, y], 1).astype(np.float32), .5, .1), t, .75)
    def schreib(self, datei): self.a.tofile(datei); return ['-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', datei]

def ebene(zeit, name):  # zeit: [[seconds, what rahmen.html shows], …]
    json.dump(zeit, open(f'{AUS}/{name}.json', 'w'), ensure_ascii=False); subprocess.run(['node', HIER + '/ebene.cjs', f'{AUS}/{name}.json', f'{AUS}/{name}'], check=True); return ['-f', 'concat', '-safe', '0', '-i', f'{AUS}/{name}/liste.txt']

def schneide(eingaben, bildfilter, ton, dauer, ziel):  # the filter has to end in [v], the sound is the input number `ton`
    subprocess.run(['ffmpeg', '-y', '-v', 'error', *eingaben, '-filter_complex', bildfilter + f';[{ton}:a]loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000[t]', '-map', '[v]', '-map', '[t]', '-t', str(dauer), '-c:v', 'libx264', '-preset', 'medium', '-crf', '21', '-maxrate', '6M', '-bufsize', '12M', '-tune', 'grain', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', f'{AUS}/{ziel}'], check=True)
    print(ziel, f'{dauer:.1f} s')
