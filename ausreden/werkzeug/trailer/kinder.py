"""Trailer for children: a film narrator with a big orchestra gives the child away and has to talk himself out of it. The scene `petzt` is one take, the music is laid under its marks (@film in szenen.cjs)."""
from schnitt import *
from effekte import funken, kino
P, H = Szene('petzt'), Szene('halt'); m = lambda was, n=0: P.marken(was)[n][0]
AB = max(0, m('marke anfang') - .02); H_AB = H.marken('marke anfang')[0][0]; z = lambda t: t - AB  # time of the scene -> time of the film
SCHNITT = bild(z(m('marke titel')) + 3.4); ENDE = bild(SCHNITT + H.blase('Halt!') - H_AB + 4.2)
ton = Ton(ENDE); ton.szene('petzt', AB, SCHNITT, 0); ton.szene('halt', H_AB, ENDE - SCHNITT, SCHNITT)
HOLZ = lambda name: lade(f'{HIER}/stimmen/{name}.mp3', filter='silenceremove=start_periods=1:start_threshold=-42dB,' + PEGEL.get(name, LAUT))
LAUT = 'loudnorm=I=-15:TP=-1.5:LRA=14'; LEISE = 'loudnorm=I=-20:TP=-2:LRA=14'; PEGEL = {f'kinder-{n}': LEISE for n in ('nacht', 'undicht', 'fieber', 'loch', 'raus', 'verzeihung')}  # what he whispers has to stay a whisper
KLEIN = ('kinder-verzeihung',); spricht = []
def sagt(name, t): x = HOLZ(name); spricht.append((t, t + len(x) / SR)); ton.rein(x if name in KLEIN else raum(x, 1.1, .1), t, 1.1)  # he has his big room until he has to apologise
def musik(name, t, bis=9, laut=.5): ton.drunter(lade(f'{HIER}/musik/{name}.mp3', 0, bis, f'afade=t=out:st={bis - .03}:d=0.03'), t, laut, spricht)
for t, x in P.marken('sprich'): sagt(x.split()[1], z(t))
sagt('kinder-kind', z(m('marke kind')) + .05); sagt('kinder-niemand', z(m('marke sturm')) + .05)
def fanfare(name, t, schnitt):  # her part of the piece, from its beginning. The others are cut off, she plays on alone until she notices: the note that sounds then sags
    x = lade(f'{HIER}/musik/{name}-trompete.mp3'); aus = int((schnitt - t + 1) * SR); n = int(.34 * SR); k = np.minimum(aus + np.cumsum(np.linspace(1, .62, n)).astype(int), len(x) - 1)
    ton.rein(np.concatenate([x[:aus], x[k] * np.linspace(1, 0, n, dtype=np.float32)[:, None] ** .5]).astype(np.float32), t, 1.2)  # equally loud before and after, so that she is recognised
eins, jubel, zwei, titel = (z(m('marke ' + x)) for x in ('schnitt1', 'jubel', 'schnitt2', 'titel')); nacht, museum, kind, b1, b2, b3, sturm = (z(m('marke ' + x)) for x in ('anfang', 'museum', 'kind', 'bild1', 'bild2', 'bild3', 'sturm'))
musik('nacht', nacht, museum - nacht, .8); musik('museum', museum, kind - museum, .8); musik('kind', kind, eins - kind, .75); musik('jubel', jubel, b1 - jubel, .75)
for k, (a, b) in enumerate([(b1, b2), (b2, b3), (b3, sturm)], 1): musik(f'wunder{k}', a, b - a, .85)
x = lade(f'{HIER}/musik/sturm.mp3', 0, zwei - sturm, f'afade=t=out:st={zwei - sturm - .03}:d=0.03'); ton.drunter(x * np.interp(np.arange(len(x)) / SR, [0, 1.05, 1.2], [.3, .42, 1]).astype(np.float32)[:, None], sturm, .9, spricht)  # quiet under his whisper, breaks loose with the second "niemand"
fanfare('kind', kind, eins); fanfare('sturm', sturm, zwei)
musik('pauke', z(m('marke pauke')), laut=.4); musik('wirbel', z(m('marke wirbel')), m('marke titel') - m('marke wirbel'), .5)
ton.rein(lade(f'{HIER}/musik/titel.mp3', 0, SCHNITT - titel, f'afade=t=out:st={SCHNITT - titel - .03}:d=0.03'), titel, .62)  # everything stops at the last cut
schlaege = [(nacht, .4), (museum, .55), (kind + 1.95, .4), (kind + 3.5, .9), (jubel, .5), (jubel + 1.2, 1), (b1, .8), (b2, .9), (b3, 1), *[(sturm + k * 1.2, .7 + k * .06) for k in range(int((zwei - sturm) / 1.2) + 1)], (titel, 1), (titel + 1.2, .4), (titel + 1.8, .5), (titel + 2.4, .8), (SCHNITT, .5)]
funke = funken(AUS + '/funken.mp4', ENDE, [(0, eins, .8), (jubel, b1, 1), (sturm, zwei, 1), (titel, SCHNITT, .9)])
schneide(['-ss', str(AB), '-t', str(SCHNITT), '-i', clip('petzt'), '-ss', str(H_AB), '-t', str(ENDE - SCHNITT), '-i', clip('halt'), '-i', funke, *ton.schreib(AUS + '/kinder.f32')],
  ''.join(f'[{i}:v]fps={FPS},setpts=PTS-STARTPTS,scale=1280:720,format=yuv420p,setsar=1[v{i}];' for i in (0, 1)) + '[v0][v1]concat=n=2:v=1[vv];'
  + kino('vv', 'v', 2, schlaege, eins, [(0, eins, .07), (sturm, zwei, .12), (z(m('marke wirbel')), titel, .06), (SCHNITT, ENDE, .05)]), 3, ENDE, 'tipp-dich-raus-kinder.mp4')
