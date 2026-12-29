"""Trailer for children: a film narrator with a big orchestra gives the child away and has to talk himself out of it. The scene `petzt` is one take, the music is laid under its marks (@film in szenen.cjs)."""
from schnitt import *
from effekte import funken, kino
P, H = Szene('petzt'), Szene('halt'); m = lambda was, n=0: P.marken(was)[n][0]
AB = max(0, m('marke anfang') - .02); H_AB = H.marken('marke anfang')[0][0]; z = lambda t: t - AB  # time of the scene -> time of the film
SCHNITT = bild(z(m('marke titel')) + 3.4); ENDE = bild(SCHNITT + H.blase('Halt!') - H_AB + 4.2)
ton = Ton(ENDE); ton.szene('petzt', AB, SCHNITT, 0); ton.szene('halt', H_AB, ENDE - SCHNITT, SCHNITT)
TROET = [z(x[0]) for x in P.marken('marke troet')]; HOLZ = lambda name: lade(f'{HIER}/stimmen/{name}.mp3', filter='silenceremove=start_periods=1:start_threshold=-42dB,' + PEGEL.get(name, LAUT))
LAUT = 'loudnorm=I=-15:TP=-1.5:LRA=14'; LEISE = 'loudnorm=I=-20:TP=-2:LRA=14'; PEGEL = {f'kinder-{n}': LEISE for n in ('nacht', 'oh', 'undicht', 'fieber', 'loch', 'raus')}  # what he whispers has to stay a whisper
KLEIN = ('kinder-oh', 'kinder-schnell', 'kinder-raus'); spricht = []
def sagt(name, t): x = HOLZ(name); spricht.append((t, t + len(x) / SR)); ton.rein(x if name in KLEIN else raum(x, 1.1, .1), t, 1.1)  # he has a big room only while he believes in himself
def musik(name, t, bis=9, laut=.5): ton.drunter(lade(f'{HIER}/musik/{name}.mp3', 0, bis, f'afade=t=out:st={bis - .03}:d=0.03'), t, laut, spricht)
for t, x in P.marken('sprich'): sagt(x.split()[1], z(t))
sagt('kinder-kind', z(m('marke kind')) + .05)
eins, jubel, zwei, titel = (z(m('marke ' + x)) for x in ('schnitt1', 'jubel', 'schnitt2', 'titel')); nacht, museum, kind, b1, b2, b3 = (z(m('marke ' + x)) for x in ('anfang', 'museum', 'kind', 'bild1', 'bild2', 'bild3'))
musik('nacht', nacht, museum - nacht, .8); musik('museum', museum, kind - museum, .8); musik('kind', kind, eins - kind, .75); musik('jubel', jubel, b1 - jubel, .75)
for k, (a, b) in enumerate([(b1, b2), (b2, b3), (b3, zwei)], 1): musik(f'wunder{k}', a, min(2.5, b - a), .8)
for t in TROET: ton.rein(lade(f'{HIER}/musik/troet.mp3'), t + .1, .75)
musik('pauke', z(m('marke pauke')), laut=.4); musik('braam', z(m('marke braam')), laut=.35); musik('wirbel', z(m('marke wirbel')), m('marke titel') - m('marke wirbel'), .5)
ton.rein(lade(f'{HIER}/musik/titel.mp3', 0, SCHNITT - titel, f'afade=t=out:st={SCHNITT - titel - .03}:d=0.03'), titel, .62)  # everything stops at the last cut
schlaege = [(nacht, .4), (museum, .55), (kind + 2.7, .9), (jubel, .5), (jubel + 1.2, 1), (b1, .8), (b2, .9), (b3, 1), (z(m('marke braam')), .3), (titel, 1), (titel + 1.2, .4), (titel + 1.8, .5), (titel + 2.4, .8), (SCHNITT, .5)]
funke = funken(AUS + '/funken.mp4', ENDE, [(0, eins, .8), (jubel, b1, 1), (titel, SCHNITT, .9)])
schneide(['-ss', str(AB), '-t', str(SCHNITT), '-i', clip('petzt'), '-ss', str(H_AB), '-t', str(ENDE - SCHNITT), '-i', clip('halt'), '-i', funke, *ton.schreib(AUS + '/kinder.f32')],
  ''.join(f'[{i}:v]fps={FPS},setpts=PTS-STARTPTS,scale=1280:720,format=yuv420p,setsar=1[v{i}];' for i in (0, 1)) + '[v0][v1]concat=n=2:v=1[vv];'
  + kino('vv', 'v', 2, schlaege, eins, [(0, eins, .07), (z(m('marke wirbel')), titel, .06), (SCHNITT, ENDE, .05)]), 3, ENDE, 'tipp-dich-raus-kinder.mp4')
