"""Trailer for parents, 1920 x 1080: a thought is faster than the hands, exercises are left undone, a child has a better reason to type. The stage fills the picture.
Every time follows from the length of the recordings and from what happened while the scenes were filmed: replace a file in stimmen/ and the film fits again (only WORT has to be looked up)."""
import random, re
from schnitt import *
from effekte import vorhang
A, B, F, D, W, G, R, X = (Szene(n) for n in ('mantel', 'wach', 'funk', 'buerste', 'wurst', 'gruppe', 'patzer', 'endgegner'))
KUENSTLICH = False  # says at the beginning that the narrator is an artificial voice
WORT = {'Und': 2.03, 'Großbuchstaben': 2.49, 'Umlauten': 4.3, 'und': 5.85, 'Satzzeichen': 6.06, 'Wer': 2.1}  # when these words begin in eltern-informatik, eltern-saetze and eltern-tempo, seconds
LAUTER = 3.4  # dB, brings the narrator from -20.4 to -17 LUFS, the level of the other voices
LUFT = {'Umlauten': 0, 'und': .5}  # silence put in before these words of eltern-saetze, so that every picture can be read; 0 if the recording has it already
PAUSEN = [(WORT[w] - .02, s) for w, s in LUFT.items() if s]; UML = WORT['Umlauten'] + LUFT['Umlauten']; SATZ = WORT['Satzzeichen'] + sum(LUFT.values())
d = lambda n: float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'{HIER}/stimmen/{n}.mp3'], capture_output=True, text=True).stdout)
taste = lambda s, z, n=0: [t for t, k in s.tasten() if k == z][n]; marke = lambda s, n: next(t for t, m in s.marken(f'sprich {n}'))
# 1 the thought. 2 the grey program
INFO = .35; WEG = INFO + d('eltern-informatik') + .05; ENTF = WEG + 1.3; UEB = bild(ENTF + 1.1 + .9)
WIEDER = bild(UEB + .1 + d('eltern-uebung') + .2); LUST = WIEDER + .25; SCHON = LUST + d('eltern-lust') + .25; GLEICH = SCHON + 1
SPIEL = bild(GLEICH + .7 + 1.2)                                              # 3 the curtain opens. 4 the coat
UEBT = bild(SPIEL + A.stumm(A.blase('Beneidenswert')) + .9); SAETZE = UEBT + .15   # 5 what is typed: every picture meets its word
BUERSTE = bild(SAETZE + UML - .5); WURST = bild(SAETZE + SATZ - 1)
GRUPPE = bild(SAETZE + d('eltern-saetze') + sum(LUFT.values()) + .4); TEMPO = GRUPPE + .3
G_AB = G.tasten()[37][0] - .5; ZEHN = bild(GRUPPE + G.tasten()[-1][0] - G_AB + .8); VERW = ZEHN + .25 + d('eltern-zehn') + .55; KLACK = VERW + d('eltern-verwaltung') + .12
PATZER = bild(KLACK + 2); FEIND = bild(PATZER + .1 + d('eltern-buchstaben') + .8); TUER_AB = bild(FEIND + .3 + d('eltern-statistik') + 2.3)  # 6 the r and its poster, long enough to be read
W_AB = marke(B, 'eltern-immernoch') - .5; ZU = bild(TUER_AB + marke(B, 'eltern-gut') - W_AB + d('eltern-gut') + .8); KARTE = bild(ZU + 1); ENDE = bild(KARTE + .3 + d('eltern-adresse') + 1)  # 7 the second excuse. 8 the card
teile = [('mantel', 0, SPIEL, UEBT), ('funk', max(0, taste(F, 'I') - .15 - WORT['Großbuchstaben']), UEBT, BUERSTE), ('buerste', max(0, taste(D, 'ü') - .65), BUERSTE, WURST),
  ('wurst', max(0, taste(W, ')') - 1.15), WURST, GRUPPE), ('gruppe', G_AB, GRUPPE, ZEHN), ('patzer', max(0, taste(R, 'e') - 1.3), PATZER, FEIND), ('endgegner', 0, FEIND, TUER_AB), ('wach', W_AB, TUER_AB, KARTE)]
M = '<i>Mutter:</i> '
# recording, start, [(subtitle, from this second of the recording on), …], heard through a door
SAGT = [('eltern-informatik', INFO, [('Ich bin Informatikprofessor.', 0), ('Und mich überrascht immer wieder, wie langsam<br>viele meiner Studierenden tippen.', WORT['Und'])], 0),
  ('eltern-uebung', UEB + .1, [('Flüssig tippen lernt man durch Übung.', 0)], 0), ('eltern-lust', LUST, [('Meine Kinder hatten auf Tipptrainer allerdings<br>so viel Lust wie auf Hausaufgaben.', 0)], 0), ('eltern-schon', SCHON, [(M + 'Übst du schon?', 0)], 1),
  ('eltern-grund', SPIEL + marke(A, 'eltern-grund'), [('Also habe ich ihnen einen anderen<br>Grund zum Tippen gegeben.', 0)], 0), ('eltern-museum', SPIEL + marke(A, 'eltern-museum'), [('Sie müssen sich nachts<br>aus einem Museum herausreden.', 0)], 0), ('eltern-schriftlich', SPIEL + marke(A, 'eltern-schriftlich'), [('Schriftlich.', 0)], 0),
  ('eltern-saetze', SAETZE, [('Geübt werden ganze Sätze.', 0), ('Mit Großbuchstaben, Umlauten<br>und Satzzeichen.', WORT['Großbuchstaben'] - .2)], 0), ('eltern-tempo', TEMPO, [('Jeder in seinem Tempo.', 0), ('Wer eine Taste sucht,<br>bekommt einen Hinweis.', WORT['Wer'])], 0),
  ('eltern-zehn', ZEHN + .25, [('Zehn Finger?', 0)], 0), ('eltern-verwaltung', VERW, [('Die Museumsverwaltung schreibt<br>keine Mindestzahl vor.', 0)], 0), ('eltern-buchstaben', PATZER + .1, [('Das Spiel merkt sich, welche<br>Buchstaben oft danebengehen.', 0)], 0),
  ('eltern-statistik', FEIND + .3, [('Und die Statistik nimmt es persönlich.', 0)], 0), ('eltern-immernoch', TUER_AB + .5, [(M + 'Übst du immer noch?', 0)], 1), ('eltern-gut', TUER_AB + marke(B, 'eltern-gut') - W_AB, [(M + 'Dann ist ja gut.', 0)], 1), ('eltern-adresse', KARTE + .3, [('', 0)], 0)]
TITEL = []  # (from, to, text)
for n, t, L, _ in SAGT:
    for i, (u, ab) in enumerate(L): TITEL.append((t + ab, t + (L[i + 1][1] if i + 1 < len(L) else d(n) + (sum(LUFT.values()) if n == 'eltern-saetze' else 0) + .3), u))
z = random.Random(4); LANGSAM, t = [(0, c) for c in 'Mir ist '], .55  # somebody has been at it for a while
for c in 'gerade etwas ': LANGSAM.append((t, c)); t += z.uniform(.75, 1.25) * (1.5 if c == ' ' else 1)
f = (WEG - .15 - .55) / (LANGSAM[-1][0] - .55); LANGSAM = [(.55 + (a - .55) * f if a else 0, c) for a, c in LANGSAM]; ENTFALLEN = [(ENTF + i * .125, c) for i, c in enumerate('entfallen.')]  # looks for every key, but knows this word
UEBUNG = [(UEB + .3 + i * .3, c) for i, c in enumerate('asdf jklö')]; UEBUNG = [x for x in UEBUNG if x[0] < WIEDER - .2]; SCHNELL = [(GLEICH + i * .1, c) for i, c in enumerate('Gleich.')]

def programm(t):
    kopf = '<header><span>Lektion 3 von 48</span><span>Bitte abtippen</span></header>'; balken = '<div class=balken><i style="width:6%"></i></div>'
    if t < WIEDER: n = sum(a <= t for a, _ in UEBUNG); x = 'asdf jklö asdf'; return f'{kopf}<p>{x[:n]}<s>{x[n:]}</s></p>{balken}'
    if t < SCHON + .15: return kopf + '<div class=wieder><b>Willkommen zurück!</b>Letzte Übung: vor 3 Wochen</div>' + balken
    n = sum(a <= t for a, _ in SCHNELL); return kopf + (f'<p class=rot>{"Gleich."[:n]}</p>' if n else '<p><s>asdf jklö asdf</s></p>') + ('<em>7 Fehler. Bitte wiederholen.</em>' if t > GLEICH + .85 else '') + balken
def was(t):
    o = {'u': u for a, b, u in TITEL if a <= t < b and u}
    if t < UEB:
        n = sum(a <= t for a, _ in LANGSAM); m = sum(a <= t for a, _ in ENTFALLEN); letzte = max([a for a, _ in LANGSAM + ENTFALLEN if a <= t], default=0)
        o['d'] = {'k': int(KUENSTLICH), 't': 'Mir ist gerade etwas '[:n] + (f'<b>{"entfallen."[:m]}</b>' if m else ''), 'c': int((t - letzte) % 1 < .55), 'w': round(min(1, max(0, (t - WEG) / 1.5)), 3)}
    elif t < SPIEL: o['g'] = programm(t)
    elif ZEHN <= t < PATZER: o['s'] = round(min(1, max(0, (t - KLACK + .12) / .12)), 2)
    elif t >= KARTE: o['e'] = 1
    return o
zeit = []
for i in range(round(ENDE * FPS)):
    o = was(i / FPS + 1e-6)
    if zeit and zeit[-1][1] == o: zeit[-1][0] += 1 / FPS
    else: zeit.append([1 / FPS, o])

ton = Ton(ENDE); ton.zimmer(0, ENDE, .8)
for n, t, _, tuer in SAGT: ton.stimme(n, t, tuer, PAUSEN if n == 'eltern-saetze' else (), dB=None if tuer else LAUTER)
for n, ab, von, bis in teile: ton.szene(n, ab, bis - von, von)
for i, (t, _) in enumerate([x for x in LANGSAM if x[0]] + ENTFALLEN + UEBUNG + SCHNELL): ton.taste(B, t, i)
ton.stempel(KLACK)
STIMMEN = [(t, t + d(n) + (sum(LUFT.values()) if n == 'eltern-saetze' else 0)) for n, t, _, _ in SAGT] + [(SPIEL + t, SPIEL + A.stumm(t)) for t in [x[0] for x in A.log if x[1] not in ('T', 'F', '')]]
def musik(datei, von, bis, laut, aus=.06, ab=0): ton.drunter(lade(datei, ab, bis - von, f'afade=t=in:d=0.03,afade=t=out:st={bis - von - aus}:d={aus}'), von, laut, STIMMEN)
musik('musik/ouvertuere.mp3', SPIEL, SPIEL + marke(A, 'eltern-schriftlich') - .25, .75, .6)  # "Schriftlich." stands alone
musik(MUSIK + 'schleicher-ruhig.mp3', SPIEL + A.blase('Hallo') + 1.2, SPIEL + A.blase('Beneidenswert') - .5, .42)  # breaks off before the best line
musik('musik/aufbruch.mp3', UEBT, ZEHN, .72, .12); musik('musik/aufbruch.mp3', PATZER, TUER_AB, .72, .05, 0)  # silence for the office, and again when the mother is at the door
musik('musik/finale.mp3', KARTE, ENDE, .6, .6)

zeile = lambda u: re.sub(r'<[^>]+>', '', u.replace('<br>', ' ')); SRT = [(a, b, zeile(u)) for a, b, u in TITEL if u] + [(KARTE + .3, ENDE - .5, 'Tipp dich raus Punkt de. Kostet nichts. Und ist keine Hausaufgabe.')] + [(SPIEL + a, SPIEL + A.stumm(a), 'Brömmel: ' + b.split('|')[-1].strip()) for a, b, *_ in A.log if b not in ('T', 'F', '')]
uhr = lambda t: '%02d:%02d:%02d,%03d' % (t // 3600, t // 60 % 60, t % 60, t * 1000 % 1000)
open(AUS + '/tipp-dich-raus-eltern.srt', 'w').write(''.join(f'{i}\n{uhr(a)} --> {uhr(b)}\n{u}\n\n' for i, (a, b, u) in enumerate(sorted(set(SRT)), 1)))

# the curtain opens on the big chord of the overture and falls at the end; t is the time of the film, because the scenes are shifted
AUF, FALL = f'(1-pow(1-clip((t-{SPIEL + .3})/1.1,0,1),3))', f'(1-pow(clip((t-{ZU})/0.95,0,1),2))'
haelften = lambda i, P, ein: f"[m{ein}];[{len(teile) + 1}:v]scale=960:1080,split[vl{i}][vr{i}];[vr{i}]hflip[vq{i}];[m{ein}][vl{i}]overlay=x='-975*{P}':y=0:eval=frame[n{i}];[n{i}][vq{i}]overlay=x='960+975*{P}':y=0:eval=frame"
kette, vor = f'color=c=black:s=1920x1080:r={FPS}:d={ENDE}[h0]', 'h0'
for i, (n, ab, von, bis) in enumerate(teile): kette += f";[{i}:v]trim={ab:.3f}:{ab + bis - von:.3f},setpts=PTS-STARTPTS+{von}/TB,scale=1920:1080{haelften(i, AUF if i == 0 else FALL, i) if n in ('mantel', 'wach') else ''},{KORN}[s{i}];[{vor}][s{i}]overlay=0:0:enable='between(t,{von},{bis}-0.02)':eof_action=repeat[h{i + 1}]"; vor = f'h{i + 1}'
schneide([*(x for n, ab, von, bis in teile for x in ('-i', clip(n))), *ebene(zeit, 'eltern'), '-i', vorhang(AUS + '/vorhang.png'), *ton.schreib(AUS + '/eltern.f32')],
  kette + f';[{vor}][{len(teile)}:v]overlay=0:0:eof_action=repeat,format=yuv420p[v]', len(teile) + 2, ENDE, 'tipp-dich-raus-eltern.mp4', fest=AUS + '/eltern.f32')
print({k: round(v, 2) for k, v in dict(WEG=WEG, UEB=UEB, SCHON=SCHON, SPIEL=SPIEL, UEBT=UEBT, BUERSTE=BUERSTE, WURST=WURST, GRUPPE=GRUPPE, ZEHN=ZEHN, KLACK=KLACK, PATZER=PATZER, FEIND=FEIND, TUER=TUER_AB, ZU=ZU, KARTE=KARTE, ENDE=ENDE).items()})
