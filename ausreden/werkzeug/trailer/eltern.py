"""Trailer for parents: problem, what did not help, solution (PAS). The game runs in a browser window, beside it the keyboard and what is practised, below it the subtitles."""
from schnitt import *
A, B = Szene('mantel'), Szene('wach')
UEBUNG, SPIEL = 4.2, 7.3                                        # when the exercise program and when the game begins
FAKTEN = bild(SPIEL + A.stumm(A.blase('Beneidenswert')) + .3)   # after the last word of the guard
TUER_AB = bild(FAKTEN + 6.5); WACH_AB = .2                      # the mother at the door, and where the scene `wach` starts
SCHLUSS = bild(TUER_AB + B.tasten()[-1][0] - WACH_AB + .8); ENDE = bild(SCHLUSS + 4.9)
# recording, start, end of the subtitle, subtitle, heard through a door
SAETZE = [('eltern-r', 1.2, 3.4, 'Das Kind sucht gerade das R.', 0), ('eltern-abend', 4.5, 7.05, 'Das Übungsprogramm hielt einen Abend.', 0),
  ('eltern-museum', 7.3, 11.2, 'In diesem Spiel muss es sich nachts<br>aus einem Museum herausreden.', 0), ('eltern-schriftlich', 11.4, 12.6, 'Schriftlich.', 0),
  ('eltern-kostet', FAKTEN + .3, FAKTEN + 3.7, 'Das kostet nichts. Auch keine E-Mail-Adresse.', 0), ('eltern-saetze', FAKTEN + 4, FAKTEN + 6.2, 'Geübt werden ganze Sätze.', 0),
  ('eltern-wach', TUER_AB + .4, TUER_AB + 2.1, '(durch die Tür) Bist du noch wach?', 1), ('eltern-gut', SCHLUSS + .4, SCHLUSS + 1.9, '(durch die Tür) Dann ist ja gut.', 1)]
E_, R_ = .9, 3.55  # when the child finds the letters e and r
TASTEN = sorted([(E_, 'e'), (R_, 'r')] + [(SPIEL + t, k) for t, k in A.tasten() if SPIEL + t < TUER_AB] + [(TUER_AB - WACH_AB + t, k) for t, k in B.tasten()])
wahl = SPIEL + A.blase('Und wem'); satz1 = max(t for t, k in TASTEN if t < wahl); satz2 = max(t for t, k in TASTEN if t < FAKTEN)
UEBT = [(satz1 + .3, '3 Großbuchstaben,<br>2 Umlaute'), (satz1 + 1.6, '2 Punkte, genau da,<br>wo sie hingehören'), (satz2 + .3, '„ich“, „bin“ und „ein“')]
ELTERN = [(FAKTEN, 'Kostenlos. Keine Werbung, kein Konto.'), (FAKTEN + 1.9, 'Läuft im Browser, mit richtiger Tastatur.'), (FAKTEN + 3.9, 'Ganze Sätze, beliebige Finger.')]

def rahmen(t):
    o = {'u': u for _, a, b, u, _ in SAETZE if a <= t < b}
    if t >= SCHLUSS: return {'ende': 'Kostenlos im Browser. Für Kinder von etwa 9 bis 13.', **o}
    k = [c for z, c in TASTEN if z <= t < z + .11]
    if k: o['t'] = k[-1]
    if t < UEBUNG: return {**o, 'ad': 'Hausaufgabe', 'blatt': '<small>Mein Besuch im Museum. Eine Seite, getippt, bis morgen.</small><b>' + ('D' if t < E_ else 'De' if t < R_ else 'Der') + ('<i class=cur></i>' if int(t * 2) % 2 == 0 else '') + '</b>'}
    if t < SPIEL: return {**o, 'ad': 'Übungsprogramm', 'blatt': '<small>Lektion 1 von 48</small><b>fff jjj fff jjj<br>jfj fjf jfj fjf</b>'}
    o['ad'] = 'tippdichraus.de'
    if 'u' not in o and 12.8 < t < TUER_AB: o['m'] = 1  # the name of the game where the subtitles are otherwise
    for h, L, bis in ('Nebenbei geübt', UEBT, FAKTEN), ('Für Eltern', ELTERN, TUER_AB):
        z = [x for a, x in L if a <= t < bis]
        if z: o['h'], o['z'] = h, z
    return o

zeit = []
for i in range(round(ENDE * FPS)):
    o = rahmen(i / FPS + 1e-6)
    if zeit and zeit[-1][1] == o: zeit[-1][0] += 1 / FPS
    else: zeit.append([1 / FPS, o])
ton = Ton(ENDE)
for n, a, _, _, tuer in SAETZE: ton.stimme(n, a, tuer)
ton.szene('mantel', 0, TUER_AB - SPIEL, SPIEL); ton.szene('wach', WACH_AB, SCHLUSS - TUER_AB, TUER_AB)
for t in E_, R_: ton.taste(B, t)
ton.rein(lade(MUSIK + 'schleicher-voll.mp3', 0, 3.4, 'afade=t=in:d=0.05,afade=t=out:st=2.4:d=1'), ENDE - 3.4, .4)
fenster = lambda a, b: f"overlay=56:94:enable='between(t,{a},{b}-0.02)':eof_action=pass"
schneide([*ebene(zeit, 'eltern'), '-t', str(TUER_AB - SPIEL), '-itsoffset', str(SPIEL), '-i', clip('mantel'), '-ss', str(WACH_AB), '-t', str(SCHLUSS - TUER_AB), '-itsoffset', str(TUER_AB), '-i', clip('wach'), *ton.schreib(AUS + '/eltern.f32')],
  f'[0:v]fps={FPS},tpad=stop_mode=clone:stop_duration=9[h];[1:v]scale=1280:720[a];[2:v]scale=1280:720[b];[h][a]{fenster(SPIEL, TUER_AB)}[c];[c][b]{fenster(TUER_AB, SCHLUSS)},format=yuv420p[v]', 3, ENDE, 'tipp-dich-raus-eltern.mp4')
