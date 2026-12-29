"""Trailer for children: a film narrator with a big orchestra gives the child away and has to talk himself out of it. Script: DREHBUCH-KINDER.md.
python3 kinder.py [A|B] [ohne]: the film is version A, shot 15 with our child. B, with the pictures of the episodes, and ohne, without "Na also.", were only made to compare. All times come from the marks of the scenes (@film marke in szenen.cjs)"""
import re, subprocess, sys
from schnitt import *
from effekte import funken, kino, knarz, pappe
LAUT = 'loudnorm=I=-15:TP=-1.5:LRA=14'; LEISE = 'loudnorm=I=-20:TP=-2:LRA=14'; PEGEL = {f'kinder-{n}': LEISE for n in ('nacht', 'undicht', 'fieber', 'loch', 'raus', 'verzeihung')}  # what he whispers has to stay a whisper
KLEIN = ('kinder-verzeihung',)  # he has his big room until he has to apologise
HOLZ = lambda name: lade(f'{HIER}/stimmen/{name}.mp3', filter='silenceremove=start_periods=1:start_threshold=-42dB,' + PEGEL.get(name, LAUT))
TIPPT = 1.65  # how much louder the scenes are while there is only typing to be heard
def spricht_bis(x): return (np.flatnonzero(np.abs(x).max(1) > .02)[-1] + 1) / SR  # without the silent end of the recording
def saalton(n):  # an empty hall at night, only just there, so that a pause is not mistaken for a fault
    z = np.random.default_rng(31).normal(size=(n, 2)); f = np.fft.rfftfreq(n, 1 / SR)[:, None]; y = np.fft.irfft(np.fft.rfft(z, axis=0) / (1 + (f / 420) ** 2) * (f > 70), n, axis=0); return (y / y.std() * 10 ** (-59 / 20)).astype(np.float32)
def bis(x, dauer, weich=.03): x = x[:int(dauer * SR)].copy(); n = min(len(x), int(weich * SR)); x[len(x) - n:] *= np.linspace(1, 0, n, dtype=np.float32)[:, None]; return x  # cut off without a click

def film(art, ohne):
    sturm15 = {'A': 'sturmkind', 'B': 'sturmbild'}[art]; S = [Szene(n) for n in ('verrat', 'statue', 'wunder', sturm15, 'kaiser', *([] if ohne else ['naalso']), 'raus', 'halt')]; AB, AN, LANG, t = {}, {}, {}, 0
    # without shot 21 "Verzeihung." stays longer and the hall is seen lit once more before the light goes out
    for s in S: AB[s.name] = s.marken('marke schnitt3' if ohne and s.name == 'raus' else 'marke anfang')[0][0]; LANG[s.name] = bild(s.marken('marke ende-ohne' if ohne and s.name == 'kaiser' else 'marke ende')[0][0] - AB[s.name]); AN[s.name] = t; t = bild(t + LANG[s.name])
    ENDE = t; ton = Ton(ENDE); z = lambda s, was, n=0: bild(AN[s] + next(x for x in S if x.name == s).marken(was)[n][0] - AB[s]); m = lambda s, *namen: [z(s, 'marke ' + n) for n in namen]  # time of the film
    for s in S: ton.szene(s.name, AB[s.name], LANG[s.name], AN[s.name])
    nacht, museum, kind, eins, pauke = m('verrat', 'anfang', 'museum', 'kind', 'schnitt1', 'pauke'); zeile, fehler, klack, blinzelt = m('statue', 'zeile', 'fehler1', 'klack', 'blinzelt'); jubel, b1, b2, b3, atem = m('wunder', 'jubel', 'bild1', 'bild2', 'bild3', 'atem')
    sturm, kindist = m(sturm15, 'sturm', 'kindist'); zwei, ansatz, leise = m('kaiser', 'schnitt2', 'ansatz', 'verzeihung'); wirbel, titel = m('raus', 'wirbel', 'titel'); schluss = AN['halt']
    leer = [(z('statue', 'marke zeile'), z('statue', 'marke klack')), (z('statue', 'marke tippt') + .3, z('statue', 'marke gut')), (z('kaiser', 'marke tippt') + .3, z('kaiser', 'marke leiser')), (z('raus', 'marke tippt'), z('raus', 'marke titel'))]
    for a, b in leer: i = slice(int(a * SR), int(b * SR)); ton.a[i] *= np.interp(np.arange(i.stop - i.start) / SR, [0, .05, b - a - .05, b - a], [1, TIPPT, TIPPT, 1]).astype(np.float32)[:, None]
    # the narrator. Where the theatre cuts him off, his echo stops too
    spricht = []; still = [eins, atem, zwei, 1e9]
    def sagt(name, t): x = HOLZ(name); b = min(b for b in still if b > t) - t; spricht.append((t, t + min(b, spricht_bis(x)))); ton.rein(bis(x if name in KLEIN else raum(x, 1.1, .1), b, .008), t, .75 if name in KLEIN else 1.1)
    for s in S:
        for t, x in s.marken('sprich'): sagt(x.split()[1], AN[s.name] + t - AB[s.name])
    sagt('kinder-kind', kind + .05); sagt('kinder-niemand', sturm + .05)
    # music and noises
    stueck = lambda name, dauer=99, ab=0: lade(f'{HIER}/musik/{name}.mp3', ab, dauer)
    def musik(name, t, ende, laut, kurve=([0], [1]), los=.35): x = bis(stueck(name, ende - t), ende - t); ton.drunter(x * np.interp(np.arange(len(x)) / SR, *kurve).astype(np.float32)[:, None], t, laut, [(a, b - .35 + los) for a, b in spricht])
    def fanfare(name, t, schnitt, kurve):  # the trumpet's part of the piece, from its beginning. The others are cut off, she plays on alone until she notices: the note that sounds then sags
        x = stueck(name + '-trompete').copy(); aus = int((schnitt - t + 1) * SR); n = int(.34 * SR); x *= np.interp(np.arange(len(x)) / SR, *kurve).astype(np.float32)[:, None]; k = np.minimum(aus + np.cumsum(np.linspace(1, .62, n)).astype(int), len(x) - 1)
        ton.rein(np.concatenate([x[:aus], x[k] * np.linspace(1, 0, n, dtype=np.float32)[:, None] ** .5]).astype(np.float32), t, 1.2)  # equally loud before and after, so that she is recognised
    musik('nacht', nacht, museum, .8); musik('museum', museum, kind, .8); musik('kind', kind, eins, 1, ([0, 1.9, 4.1], [.75, .75, 1])); musik('pauke', pauke, pauke + 9, .4)
    n = max(0, round((fehler - zeile - 3.9) / .5)); uhr = np.concatenate([stueck('uhr', n * .5), stueck('uhr')]) if n else stueck('uhr'); ton.rein(bis(uhr, klack - zeile, .004), zeile, .7)  # in the recording the clock comes closer from second 3.9 on: here with the first mistake
    for i in range(len(S[1].marken('marke teil'))): ton.rein(pappe(i), z('statue', 'marke teil', i) + .06, .35)
    ton.rein(knarz(), z('statue', 'pose BRÖMMEL x=-5.1'), .5); ton.rein(stueck('klack'), klack + .07, 1.5); ton.rein(stueck('pling'), blinzelt, .5)
    musik('jubel', jubel, b1, .75)
    for k, (a, b) in enumerate([(b1, b2), (b2, b3), (b3, atem)], 1): musik(f'wunder{k}', a, b, .85)
    ton.rein(stueck('atem'), sturm - .7, .8); musik('sturm', sturm, zwei, .9, ([0, 1.05, 1.2], [.2, .3, 1]), los=.1); sagt_aus = max(b for a, b in spricht if a < zwei) - sturm; fanfare('sturm', sturm, zwei, ([0, 1.05, 1.2, sagt_aus - .05, sagt_aus + .1], [0, 0, .45, .45, 1]))  # quiet under his whisper, breaks loose with the second "niemand"
    ton.rein(bis(stueck('ansatz'), .6), ansatz, .8); ton.rein(stueck('zupf'), leise, .45)
    musik('wirbel', wirbel, titel, .5); ton.rein(bis(stueck('titel'), schluss - titel), titel, .62)  # everything stops at the last cut
    for a, b in ((eins, jubel), (zwei, titel), (schluss, ENDE)): ton.rein(saalton(int((b - a) * SR)), a)
    # picture
    hiebe = [sturm + k * 1.2 for k in range(5)] if art == 'A' else [z(sturm15, 'bild', k * 3) for k in range(4)]  # B: exactly with a new picture
    schlaege = [(nacht, .4), (museum, .55), *[(kind + t, s) for t, s in ((1.95, .3), (3, .4), (3.6, .5), (3.9, .6), (4.05, .75))], (jubel, .5), (jubel + 1.2, 1), (b1, .8), (b2, .9), (b3, 1), *[(t, .7 + k * .06) for k, t in enumerate(hiebe)], (titel, 1), (titel + 1.2, .4), (titel + 1.8, .5), (titel + 2.4, .8), (schluss, .5)]
    naeher = [(0, eins, .07), (schluss, ENDE, .05)] + ([(sturm, zwei, .12)] if art == 'B' else [])  # in A the camera of the scene moves itself
    if art == 'A': schlaege.append((kindist, .8))  # the third spotlight
    name = 'kinder' + '-B' * (art == 'B') + '-ohne' * ohne; funke = funken(f'{AUS}/funken-{name}.mp4', ENDE, [(0, eins, .8), (jubel, b1, 1), (sturm, zwei, 1), (titel, schluss, .9)])
    mische([y for s in S for y in ('-ss', f'{AB[s.name] - .01:.3f}', '-i', clip(s.name))] + ['-i', funke, *ton.schreib(f'{AUS}/{name}.f32')],
      ''.join(f'[{i}:v]fps={FPS},trim=end_frame={round(LANG[s.name] * FPS)},setpts=PTS-STARTPTS,scale=1280:720,format=yuv420p,setsar=1[v{i}];' for i, s in enumerate(S)) + ''.join(f'[v{i}]' for i in range(len(S))) + f'concat=n={len(S)}:v=1[vv];'
      + kino('vv', 'v', len(S), sorted(schlaege), eins - .01, naeher), len(S) + 1, ENDE, f'tipp-dich-raus-{name}.mp4')
    print({k: round(v, 2) for k, v in dict(kind=kind, eins=eins, statue=zeile, klack=klack, jubel=jubel, atem=atem, sturm=sturm, zwei=zwei, leise=leise, wirbel=wirbel, titel=titel, schluss=schluss).items()})

def mische(eingaben, bildfilter, ton, dauer, ziel):  # like schneide(), but with one fixed gain: what is mixed quietly stays quiet
    lufs = float(re.findall(r'I:\s+(-[\d.]+) LUFS', subprocess.run(['ffmpeg', '-hide_banner', '-nostats', *eingaben[-8:], '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr)[-1])
    subprocess.run(['ffmpeg', '-y', '-v', 'error', *eingaben, '-filter_complex', bildfilter + f';[{ton}:a]volume={-15.8 - lufs:.2f}dB,alimiter=limit=.8:attack=4:release=90:level=disabled[t]', '-map', '[v]', '-map', '[t]', '-t', str(dauer), '-c:v', 'libx264', '-preset', 'medium', '-crf', '21', '-maxrate', '6M', '-bufsize', '12M', '-tune', 'grain', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', f'{AUS}/{ziel}'], check=True); print(ziel, f'{dauer:.1f} s')

for art in [a for a in sys.argv[1:] if a in 'AB'] or 'A': film(art, 'ohne' in sys.argv)
