"""Trailer for children: a question in the first picture, three jokes, an open end. The game fills the picture."""
from schnitt import *
N, Z, S = Szene('niemand'), Szene('nase'), Szene('statue'); KARTE = 5.2; GROSS = '1280:720'
teile = [(s.name, bild(a), bild(b)) for s, a, b in [(N, N.blase('Halt!') - .04, N.blase('Ach so') + 3.4), (Z, Z.blase('Und was') - .12, Z.blase('Süß') + 3.95), (S, S.blase('Entschuldigung') - .48, S.blase('Und wer sind') + 2.3)]]
ab = [0]
for _, a, b in teile: ab.append(ab[-1] + b - a)
karte = ab[3]; ENDE = karte + KARTE; tuer = ab[2]
E = {'ende': 'Kostenlos im Browser. Du brauchst eine Tastatur.'}
bilder = ebene([[.2, E], [2, {**E, 'u': 'Heute Nacht war niemand da.'}], [3, {**E, 'u': 'Er war sehr nett.'}]], 'kinder')
ton = Ton(ENDE)
for (n, a, b), t in zip(teile, ab): ton.szene(n, a, b - a, t)
ton.szene('statue', 0, 1.6, tuer - .25)  # the sound of the door, a moment before one sees it
musik = N.tasten()[8][0] - teile[0][1] - .35  # begins after "Niemand? Und wer hat das gesagt?" and breaks off when the statue comes
ton.rein(lade(MUSIK + 'schleicher-ruhig.mp3', 0, tuer - musik, f'afade=t=in:d=0.1,afade=t=out:st={tuer - musik - .06}:d=0.06'), musik, .42)
ton.stimme('kinder-niemand', karte + .3); ton.stimme('kinder-nett', karte + 2.35); ton.taste(N, karte + 4)
schneide([x for n, a, b in teile for x in ('-ss', str(a), '-t', str(b - a), '-i', clip(n))] + bilder + ton.schreib(AUS + '/kinder.f32'),
  ''.join(f'[{i}:v]fps={FPS},setpts=PTS-STARTPTS,scale={GROSS},format=yuv420p,setsar=1[v{i}];' for i in range(3)) + f'[3:v]scale={GROSS}:flags=lanczos,fps={FPS},tpad=stop_mode=clone:stop_duration=9,trim=duration={KARTE},format=yuv420p,setsar=1[v3];[v0][v1][v2][v3]concat=n=4:v=1[v]', 4, ENDE, 'tipp-dich-raus-kinder.mp4')
