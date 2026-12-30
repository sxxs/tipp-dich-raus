"""One spoken word becomes a whisper: the shape of the mouth stays (linear prediction), noise takes the place of the vocal cords.
Used for `musik/zeit.mp3`, episode 11: the word "Zeit." from three voices of werkzeug/vorlagen (mutter, zahl, kurz; places 3 and 5 are zahl x .9 and mutter x 1.13), slowed to .68, one after the other, each in a slot of .7 s.

  python werkzeug/fluestern.py out.wav word1.wav word2.wav ...      # words at 24 kHz without silence around them, then ffmpeg to mp3
"""
import sys
import numpy as np, scipy.linalg as la, scipy.signal as sig, soundfile as sf
PLATZ, SR = .7, 24000
def fluestern(x, saat=1, p=26, n=600, h=150):
    z = np.random.default_rng(saat); x = sig.lfilter([1, -.9], 1, x); w = np.hanning(n); y = np.zeros(len(x) + 2 * n); x = np.pad(x, (n, n))
    for i in range(0, len(x) - n, h):
        f = x[i:i + n] * w; r = np.correlate(f, f, 'full')[n - 1:n + p]
        if r[0] < 1e-9: continue
        a = la.solve_toeplitz(r[:p] * np.r_[1.0005, np.ones(p - 1)], r[1:]); g = np.sqrt(max(r[0] - a @ r[1:], 0) / (w @ w))
        e = sig.lfilter([g], np.r_[1, -a * .985 ** np.arange(1, p + 1)], z.standard_normal(n)); y[i:i + n] += e * w
    y = sig.sosfilt(sig.butter(2, 350, 'high', fs=SR, output='sos'), sig.lfilter([1], [1, -.55], y[n:-n])); return y / np.sqrt(np.mean(y ** 2)) * .11
if __name__ == '__main__':
    aus = np.zeros(int(PLATZ * SR) * len(sys.argv[2:]))
    for i, d in enumerate(sys.argv[2:]):
        x, sr = sf.read(d); assert sr == SR; y = fluestern(x, i + 1)[:int((PLATZ - .2) * SR)]; k = int(.03 * SR); y[:120] *= np.linspace(0, 1, 120); y[-k:] *= np.linspace(1, 0, k)
        t = sig.sosfilt(sig.butter(2, [2800, 7500], 'band', fs=SR, output='sos'), np.random.default_rng(50 + i).standard_normal(int(.07 * SR))) * np.exp(-np.arange(int(.07 * SR)) / (.018 * SR)) * .3; y = np.r_[y, np.zeros(int(.045 * SR)), t]  # the T at the end is nearly lost in speech, a whisper lives on it
        o = int(i * PLATZ * SR); aus[o:o + len(y)] = y
    sf.write(sys.argv[1], np.clip(aus, -.9, .9), SR)
