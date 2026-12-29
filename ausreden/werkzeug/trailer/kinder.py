"""Trailer for children: a film narrator with a big orchestra gives the child away and has to talk himself out of it. The scene `petzt` is one take, the music is laid under its marks (@film in szenen.cjs)."""
from schnitt import *
from effekte import funken, kino
P, H = Szene('petzt'), Szene('halt'); m = lambda was, n=0: P.marken(was)[n][0]
AB = max(0, m('marke anfang') - .02); H_AB = H.marken('marke anfang')[0][0]; z = lambda t: t - AB  # time of the scene -> time of the film
SCHNITT = bild(z(m('marke titel')) + 3.4); ENDE = bild(SCHNITT + H.blase('Halt!') - H_AB + 4.2)
ton = Ton(ENDE); ton.szene('petzt', AB, SCHNITT, 0); ton.szene('halt', H_AB, ENDE - SCHNITT, SCHNITT)
HALL = 'aecho=0.8:0.35:60|110:0.3|0.18,'; GROSSHALL = 'aecho=0.8:0.7:120|260|430:0.5|0.35|0.22,'
def sagt(name, t, hall=HALL, laut=1.15): ton.rein(lade(f'{HIER}/stimmen/{name}.mp3', filter='silenceremove=start_periods=1:start_threshold=-42dB,equalizer=f=110:t=q:w=1:g=4,' + hall + 'apad=pad_dur=1.2,loudnorm=I=-16:TP=-1.5:LRA=11'), t, laut)
def musik(name, t, bis=9, laut=.5): ton.rein(lade(f'{HIER}/musik/{name}.mp3', 0, bis, f'afade=t=out:st={bis - .03}:d=0.03'), t, laut)
sagt('kinder-niemandweiss', .3); musik('auftakt', 0, z(m('marke schnitt1')))
for t, x in P.marken('sprich'): n = x.split()[1]; sagt(n, z(t), GROSSHALL if n == 'kinder-niemand' else HALL, .8 if n in ('kinder-oh', 'kinder-schnell', 'kinder-keinkind', 'kinder-raus') else 1.15)
sagt('kinder-geglaubt', z(m('marke jubel')) + .1); musik('jubel', z(m('marke jubel')), m('marke schnitt2') - m('marke jubel'), .55)
musik('pauke', z(m('marke pauke')), laut=.4); musik('braam', z(m('marke braam')), laut=.5); musik('wirbel', z(m('marke wirbel')), m('marke titel') - m('marke wirbel'), .5)
musik('titel', z(m('marke titel')), SCHNITT - z(m('marke titel')), .62)  # everything stops at the last cut
jubel, zwei, titel = (z(m('marke ' + x)) for x in ('jubel', 'schnitt2', 'titel')); eins = z(m('marke schnitt1'))
schlaege = [(0, .5), (1, .6), (1.55, .9), (jubel, .4), (jubel + .4, .5), (jubel + .8, .6), (jubel + 1.2, 1), (z(m('marke braam')), .35), (titel, 1), (titel + 1.2, .4), (titel + 1.8, .5), (titel + 2.4, .8), (SCHNITT, .5)]
funke = funken(AUS + '/funken.mp4', ENDE, [(0, eins, .8), (jubel, zwei, 1), (titel, SCHNITT, .9)])
schneide(['-ss', str(AB), '-t', str(SCHNITT), '-i', clip('petzt'), '-ss', str(H_AB), '-t', str(ENDE - SCHNITT), '-i', clip('halt'), '-i', funke, *ton.schreib(AUS + '/kinder.f32')],
  ''.join(f'[{i}:v]fps={FPS},setpts=PTS-STARTPTS,scale=1280:720,format=yuv420p,setsar=1[v{i}];' for i in (0, 1)) + '[v0][v1]concat=n=2:v=1[vv];'
  + kino('vv', 'v', 2, schlaege, eins, [(0, eins, .07), (z(m('marke wirbel')), titel, .06), (SCHNITT, ENDE, .05)]), 3, ENDE, 'tipp-dich-raus-kinder.mp4')
