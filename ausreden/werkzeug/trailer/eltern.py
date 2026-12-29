"""Trailer for parents: problem, what makes it worse, solution (PAS). The game runs in a browser window, beside it the keyboard and notes, below it the subtitles."""
from schnitt import *
A, B, G, X = Szene('mantel'), Szene('wach'), Szene('gericht'), Szene('endgegner')
L3, L4, STOPP, ZURUECK, GLEICH = 0, 3.3, 6.5, 9.5, 11.3           # the exercise program: lesson 3, the next ones, nobody types, "welcome back", the mother
SPIEL = 14.9                                                       # the curtain opens
G_AB = bild(G.blase('Waren Sie am Tatort')); GERICHT = bild(SPIEL + A.stumm(A.blase('Beneidenswert')) + .35); FREI = next(z for z in (G.blase('Ja oder nein'),))
G_BIS = bild(FREI + .1); FEIND = bild(GERICHT + G_BIS - G_AB); TUER_AB = bild(FEIND + 3.4); WACH_AB = .9
SCHLUSS = bild(TUER_AB + B.tasten()[-1][0] - WACH_AB + .7); STILL = 1.0; ENDE = bild(SCHLUSS + 2.3 + STILL * 0 + 5.2); KARTE = bild(SCHLUSS + 2.3)
# recording, start, end of the subtitle, subtitle, heard through a door
SAETZE = [('eltern-lernen', .25, 3.2, 'Kinder sollen tippen lernen. Für die Schule.', 0), ('eltern-hausaufgaben', L4 + .1, STOPP - .05, 'Normale Tipptrainer sind für sie<br>wie Hausaufgaben.', 0),
  ('eltern-freiwillig', STOPP + .15, ZURUECK - .1, 'Sie machen keinen Spaß, sind aber freiwillig.', 0), ('eltern-schon', GLEICH + .1, GLEICH + 1.4, '(durch die Tür) Übst du schon?', 1),
  ('eltern-museum', SPIEL + .3, SPIEL + 3.7, 'Hier muss sich ein Kind nachts<br>aus dem Museum herausreden.', 0), ('eltern-schriftlich', SPIEL + 3.95, SPIEL + 5, 'Schriftlich.', 0),
  ('eltern-haken', GERICHT + .3, GERICHT + 5.6, 'Das Spiel merkt sich, welche Tasten noch haken.<br>Im Verhör kommen sie wieder.', 0), ('eltern-statistik', FEIND + .3, TUER_AB - .15, 'Und die Statistik nimmt es persönlich.', 0),
  ('eltern-immernoch', TUER_AB + .1, TUER_AB + 1.6, '(durch die Tür) Übst du immer noch?', 1), ('eltern-gut', SCHLUSS + .15, SCHLUSS + 1.5, '(durch die Tür) Dann ist ja gut.', 1), ('eltern-karte', KARTE + .35, 0, '', 0)]
UEBUNG = [(L3 + .5 + i * .33, c) for i, c in enumerate('asdf jklö')] + [(L4 + .1 + i * .3, c) for i, c in enumerate('fff jjj f')] + [(GLEICH + 1.5 + i * .11, c) for i, c in enumerate('Gleich.')]
TASTEN = sorted(UEBUNG + [(SPIEL + t, k) for t, k in A.tasten() if SPIEL + t < GERICHT] + [(GERICHT + t - G_AB, k) for t, k in G.tasten() if t < G_BIS] + [(TUER_AB - WACH_AB + t, k) for t, k in B.tasten()])
wahl = SPIEL + A.blase('Und wem'); satz1 = max(t for t, k in TASTEN if t < wahl); satz2 = max(t for t, k in TASTEN if t < GERICHT)
ZETTEL = [('Nebenbei geübt', satz1 + .3, GERICHT, [(satz1 + .3, 'Ganze Sätze'), (satz1 + 1.4, 'Großbuchstaben<br>und Umlaute')]),
  ('Das merkt es sich', GERICHT, FEIND, [(GERICHT + .5, 'Buchstaben, die oft danebengehen'), (GERICHT + 1.8, 'Übergänge,<br>die noch stocken'), (GERICHT + 3.4, 'Geschaffte Wörter: nach 3, 7 und 21 Tagen noch einmal')]),
  ('Für Eltern', TUER_AB, KARTE, [(TUER_AB, 'Kostenlos,<br>ohne Werbung'), (TUER_AB + .9, '16 Folgen. Man will wissen, wie es weitergeht.')])]

def lektion(nr, text, n, balken, dazu=''): return f'<header><span>Lektion {nr} von 48</span><span>Bitte abtippen</span></header><p>{text[:n]}<s>{text[n:]}</s></p>{dazu}<div class=balken><i style="width:{balken}%"></i></div>'
def trainer(t):
    fertig = lambda ab, d: max(0, int((t - ab) / d) + 1) if t >= ab else 0
    if t < L4: return lektion(3, 'asdf jklö asdf jklö', min(9, fertig(L3 + .5, .33)), 6)
    if t < STOPP:
        k = min(2, int((t - L4) / 1.07)); return lektion(4 + k, ['fff jjj fff jjj', 'jjj fff jjj fff', 'fjf jfj fjf jfj'][k], min(9, fertig(L4 + k * 1.07 + .1, .3)), 8 + 2 * k)
    if t < ZURUECK: return lektion(6, 'fjf jfj fjf jfj', 4, 12, '' if t < STOPP + 1.6 else '<em>Bist du noch da?</em>')
    if t < GLEICH: return lektion(6, 'fjf jfj fjf jfj', 0, 12, '<em>Willkommen zurück!<br>Letzte Übung: vor 3 Wochen.</em>')
    n = min(7, fertig(GLEICH + 1.5, .11)); return lektion(6, 'fjf jfj fjf jfj', 0, 12) if not n else f'<header><span>Lektion 6 von 48</span><span>Bitte abtippen</span></header><p class=rot>{"Gleich."[:n]}</p>' + ('<em>7 Fehler. Bitte wiederholen.</em>' if n == 7 and t > GLEICH + 2.45 else '')

def rahmen(t):
    o = {'u': u for _, a, b, u, _ in SAETZE if a <= t < b}
    if t >= KARTE: return {'ende': 'Kostenlos im Browser. Für Kinder von etwa 9 bis 13,<br>mit richtiger Tastatur.', 'zeile': 'Keine Hausaufgabe.'}
    k = [c for z, c in TASTEN if z <= t < z + .11]
    if k: o['t'] = k[-1]
    if t < SPIEL: return {**o, 'grau': 1, 'ad': 'Tipptrainer', 'uhr': '17:14' if t < ZURUECK else '18:02', 'tt': trainer(t)}
    o['ad'] = 'tippdichraus.de'; o['uhr'] = '18:03' if t < TUER_AB else '18:31'
    if 'u' not in o and SPIEL + 5.2 < t < GERICHT: o['m'] = 1  # the name of the game where the subtitles are otherwise
    for h, ab, bis, L in ZETTEL:
        z = [x for a, x in L if a <= t < bis]
        if z: o['h'], o['z'] = h, z
    return o

zeit = []
for i in range(round(ENDE * FPS)):
    o = rahmen(i / FPS + 1e-6)
    if zeit and zeit[-1][1] == o: zeit[-1][0] += 1 / FPS
    else: zeit.append([1 / FPS, o])
ton = Ton(ENDE); teile = [('mantel', 0, SPIEL, GERICHT), ('gericht', G_AB, GERICHT, FEIND), ('endgegner', 0, FEIND, TUER_AB), ('wach', WACH_AB, TUER_AB, KARTE)]
for n, a, _, _, tuer in SAETZE: ton.stimme(n, a, tuer)
for n, ab, von, bis in teile: ton.szene(n, ab, bis - von, von, *([.45] if n == 'gericht' else []))  # she steps back behind the narrator
for t, _ in UEBUNG: ton.taste(B, t)
ruhig = lambda ab, bis, laut: ton.rein(lade(MUSIK + 'schleicher-ruhig.mp3', 0, bis - ab, f'afade=t=in:d=0.1,afade=t=out:st={bis - ab - .06}:d=0.06'), ab, laut)
ruhig(GERICHT + .1, TUER_AB - .05, .3)  # breaks off when the mother is at the door
ton.rein(lade(MUSIK + 'schleicher-voll.mp3', 0, ENDE - KARTE, f'afade=t=in:d=0.05,afade=t=out:st={ENDE - KARTE - .7}:d=0.7'), KARTE, .4)
kette, vor = f'[0:v]fps={FPS},tpad=stop_mode=clone:stop_duration=9[h0]', 'h0'
for i, (n, ab, von, bis) in enumerate(teile, 1): kette += f";[{i}:v]scale=1280:720[s{i}];[{vor}][s{i}]overlay=56:94:enable='between(t,{von},{bis}-0.02)':eof_action=repeat[h{i}]"; vor = f'h{i}'
schneide([*ebene(zeit, 'eltern'), *(x for n, ab, von, bis in teile for x in ('-ss', str(ab), '-t', str(bis - von), '-itsoffset', str(von), '-i', clip(n))), *ton.schreib(AUS + '/eltern.f32')], kette + f';[{vor}]format=yuv420p[v]', 5, ENDE, 'tipp-dich-raus-eltern.mp4')
