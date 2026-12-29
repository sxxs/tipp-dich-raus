"""Cinema effects for the film for children, laid over the finished pictures: sparks, a push of the camera and a flash on the big blows, black bars while the narrator still believes in himself, film grain."""
import subprocess
import numpy as np
from schnitt import AUS, FPS, KORN, SR, raum

def funken(datei, dauer, fenster, B=1280, H=720, zahl=90):  # fenster: [(from, to, strength), …]; golden sparks that rise, on black
    z = np.random.default_rng(4); x, y0, v, r, ph, w = z.uniform(0, B, zahl), z.uniform(0, H, zahl), z.uniform(50, 190, zahl), z.uniform(1.3, 4.2, zahl), z.uniform(0, 6.3, zahl), z.uniform(1, 3, zahl); g = np.mgrid[-14:15, -14:15]
    p = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{B}x{H}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-qp', '6', '-preset', 'veryfast', '-pix_fmt', 'yuv444p', datei], stdin=subprocess.PIPE)
    for i in range(round(dauer * FPS)):
        t = i / FPS; k = max([s * min(1, (t - a) / .15 + .3, (b - t) / .1 + .1) for a, b, s in fenster if a <= t < b], default=0); m = np.zeros((H + 60, B + 60))
        if k > 0:
            for n in range(zahl):
                cx, cy = (x[n] + 26 * np.sin(t * w[n] + ph[n])) % B + 30, (y0[n] - v[n] * t) % H + 30; ix, iy = int(cx), int(cy); h = np.exp(-((g[1] - cx + ix) ** 2 + (g[0] - cy + iy) ** 2) / r[n] ** 2) + .16 * np.exp(-(g[0] ** 2 + g[1] ** 2) / 42)
                m[iy - 14:iy + 15, ix - 14:ix + 15] += h * (.55 + .45 * np.sin(t * 9 * w[n] + ph[n])) * k
        m = m[30:-30, 30:-30, None]; p.stdin.write((np.clip(m * [1, .66, .22] + np.clip(m - .8, 0, 1) * [0, .3, .5], 0, 1) * 255).astype(np.uint8).tobytes())
    p.stdin.close(); p.wait(); return datei

def kino(ein, aus, funke, schlaege, balken_bis, naeher):
    """schlaege: [(time, strength 0 to 1), …]; balken_bis: until when there are bars; naeher: [(from, to, how much), …] slow push of the camera. max(0, …): exp of a large number is infinite, and infinite times 0 makes the picture black"""
    summe = lambda L: '+'.join(L) or '0'; T = 'in_time'; ab = lambda t, h: f'between({h}\\,{t:.3f}\\,{t + .7:.3f})'
    zoom = '1+' + summe([f'{ab(t, T)}*{.055 * s:.4f}*exp(-9*max(0\\,{T}-{t:.3f}))' for t, s in schlaege] + [f'between({T}\\,{a:.3f}\\,{b - .02:.3f})*{m}*({T}-{a:.3f})/{b - a:.3f}' for a, b, m in naeher])
    ruck = lambda f, p: summe([f'{ab(t, T)}*{26 * s:.1f}*exp(-8*max(0\\,{T}-{t:.3f}))*sin({f}*({T}-{t:.3f})+{p})' for t, s in schlaege])
    blitz = summe([f'{ab(t, "t")}*{.42 * s:.3f}*exp(-13*max(0\\,t-{t:.3f}))' for t, s in schlaege if s >= .8])
    return (f"[{ein}]format=gbrp[e0];[{funke}:v]fps={FPS},format=gbrp[e1];[e0][e1]blend=all_mode=screen:shortest=1,format=yuv444p,scale=2560:1440:flags=bicubic,zoompan=z='{zoom}':x='iw/2-iw/zoom/2+({ruck(61, 0)})':y='ih/2-ih/zoom/2+({ruck(47, 1.6)})':d=1:s=1280x720:fps={FPS},"
            f"eq=brightness='{blitz}':eval=frame,{KORN},drawbox=y=0:h=70:w=iw:color=black:t=fill:enable='lt(t,{balken_bis})',drawbox=y=ih-70:h=70:w=iw:color=black:t=fill:enable='lt(t,{balken_bis})',format=yuv420p[{aus}]")

def vorhang(datei):  # one half of the closed curtain, the seam on its right side
    x = np.arange(640) / 640; f = .5 + .5 * np.sin(x * 2 * np.pi * 7.5 + .7 * np.sin(x * 9)); f = .3 + .7 * f ** .8; y = np.linspace(1.08, .72, 700)[:, None]; b = (f * y)[..., None] * [178, 40, 46] + [14, 4, 8]
    b[:, 630:637] = [214, 158, 52]; b[:, 637:] = [70, 16, 22]; b[652:664] = [204, 148, 46]; p = subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', '640x700', '-i', '-', datei], input=np.clip(b, 0, 255).astype(np.uint8).tobytes(), check=True); return datei

def knarz():  # two steps in stiff leather shoes, from the left: small clicks that follow each other faster and slower, heard through the wood
    y = np.zeros(int(1.1 * SR)); z = np.random.default_rng(11); q = np.arange(int(.03 * SR)) / SR
    for ab, dauer, f in ((0, .3, 610), (.52, .24, 720)):
        t = 0
        while t < dauer: k = t / dauer; i = int((ab + t) * SR); y[i:i + len(q)] += np.sin(np.pi * k) ** .7 * z.uniform(.6, 1) * sum(l * np.sin(2 * np.pi * f * g * (1 + .35 * k) * q) * np.exp(-q * d) for g, l, d in ((1, 1, 210), (2.3, .5, 330), (3.9, .25, 480))); t += 1 / (55 + 75 * np.sin(np.pi * k)) * z.uniform(.85, 1.15)
    return raum((y[:, None] * [.32, .12]).astype(np.float32), .6, .12)

def pappe(i):  # a piece of cardboard is slapped into its place, every piece a little different
    t = np.arange(int(.16 * SR)) / SR; f = (1, 1.12, .9, 1.2, .96)[i % 5]; r = np.random.default_rng(20 + i).normal(size=len(t)); d = np.convolve(r, np.ones(18) / 18 ** .5, 'same')
    y = d * np.exp(-t * 75) * .5 + r * np.exp(-t * 420) * .22 + .45 * np.sin(2 * np.pi * 235 * f * t) * np.exp(-t * 60) + .2 * np.sin(2 * np.pi * 540 * f * t) * np.exp(-t * 95)
    return raum((np.tanh(y) * np.clip((.16 - t) / .03, 0, 1))[:, None].repeat(2, 1).astype(np.float32), .3, .05)
