"""The narrator's film music: a parody that is played dead seriously. Every piece is cut off in the film, never faded.
  python musik.py      renders musik/*.mp3. Needs mido, numpy, fluidsynth and the free sound library MuseScore General
100 beats per minute, D minor. Pieces for children: nacht, museum, kind (under the first three pictures), wunder1 to 3 and sturm (the pictures of the episodes), jubel (four blows 0.4 s apart), wirbel, titel.
For parents, D major and warm: ouvertuere (the curtain rises), aufbruch (what the game does, builds up for 14.4 s and is cut off), finale (the card)"""
import os, subprocess, tempfile, mido
HIER = os.path.dirname(os.path.abspath(__file__)); SF = '/usr/share/sounds/sf3/MuseScore_General_Full.sf3'
SF = SF if os.path.exists(SF) else '/usr/share/sounds/sf3/MuseScore_General.sf3'
PROG = dict(klavier=0, harfe=46, pizz=45, geigen=48, solo=60, streicher=48, tremolo=44, celli=42, baesse=43, chor=52, chor2=53, posaune=57, tuba=58, horn=60, blech=61, trompete=56, pauke=47, taiko=116, glocken=14); PAN = dict(klavier=58, harfe=88, pizz=52, geigen=40, solo=50, streicher=44, tremolo=50, celli=76, baesse=84, chor=64, chor2=64, posaune=78, tuba=84, horn=46, blech=64, trompete=58, pauke=64, taiko=64, glocken=40)

class Stueck:
    def __init__(s): s.n = {}
    def ton(s, wer, t, d, hoehen, v=100): s.n.setdefault(wer, []).extend((t, d, h, v) for h in ([hoehen] if isinstance(hoehen, int) else hoehen))
    def schwell(s, wer, t0, t1, a, b): s.n.setdefault(wer + '~', []).append((t0, t1, a, b))
    def schlag(s, t, akkord=(38, 45, 50, 53, 57), v=120, d=1.1):  # everybody at once
        s.ton('posaune', t, d, [akkord[0], akkord[1], akkord[2]], v); s.ton('tuba', t, d, akkord[0] - 12, v); s.ton('horn', t, d, akkord[2:], v - 8); s.ton('blech', t, d * .8, akkord[1:], v - 6)
        s.ton('taiko', t, .6, [38, 45], 127); s.ton('taiko', t + .02, .6, 33, 120); s.ton('pauke', t, .8, akkord[0], 122); s.ton('trommeln', t, .8, [35, 36, 41], 124); s.ton('trommeln', t, 1.5, 49, 88)
    def schreib(s, name, laenge, laut=-15, trompete=None):  # trompete: how loud she is in a recording of her own, name-trompete.mp3. In the film she plays on when everybody else has stopped
        if trompete: allein = Stueck(); allein.n = {k: s.n.pop(k) for k in list(s.n) if k.startswith('trompete')}; allein.schreib(name + '-trompete', laenge + 4, trompete)
        m = mido.MidiFile(ticks_per_beat=1000); frei = iter(c for c in range(16) if c != 9); T = lambda t: int(t * 2000)
        for wer in [w for w in s.n if w[-1] not in '~@']:
            ch = 9 if wer == 'trommeln' else next(frei); e = [(0, 0, mido.Message('program_change', channel=ch, program=48 if ch == 9 else PROG[wer])), (0, 1, mido.Message('control_change', channel=ch, control=7, value=112)), (0, 1, mido.Message('control_change', channel=ch, control=10, value=PAN.get(wer, 64))), (0, 1, mido.Message('control_change', channel=ch, control=91, value=70))]
            for t, d, h, v in s.n[wer]: e += [(T(t), 3, mido.Message('note_on', channel=ch, note=h, velocity=max(1, min(127, v)))), (T(t + d), 2, mido.Message('note_off', channel=ch, note=h))]
            for t0, t1, a, b in s.n.get(wer + '~', []): e += [(T(t0 + (t1 - t0) * i / 40), 1, mido.Message('control_change', channel=ch, control=11, value=int(a + (b - a) * i / 40))) for i in range(41)]
            for t0, t1, a, b in s.n.get(wer + '@', []): e += [(T(t0 + (t1 - t0) * i / 20), 1, mido.Message('pitchwheel', channel=ch, pitch=int(a + (b - a) * i / 20))) for i in range(21)]
            spur = mido.MidiTrack(); m.tracks.append(spur); vor = 0
            for t, _, x in sorted(e, key=lambda q: q[:2]): spur.append(x.copy(time=t - vor)); vor = t
        with tempfile.TemporaryDirectory() as d:
            m.save(d + '/x.mid'); subprocess.run(['fluidsynth', '-ni', '-q', '-g', '.5', '-r', '48000', '-o', 'synth.reverb.room-size=.75', '-o', 'synth.reverb.level=.5', '-F', d + '/x.wav', SF, d + '/x.mid'], check=True, capture_output=True)
            subprocess.run(['ffmpeg', '-y', '-v', 'error', '-t', str(laenge), '-i', d + '/x.wav', '-af', f'highpass=f=32,equalizer=f=70:t=q:w=1:g=4,acompressor=threshold=-20dB:ratio=3:attack=8:release=160:makeup=4,loudnorm=I={laut}:TP=-1.5:LRA=9', '-ar', '48000', '-b:a', '160k', f'{HIER}/musik/{name}.mp3'], check=True)

def treiben(s, t0, t1, grund=38, v=84):  # eighth notes of the low strings
    t, i = t0, 0
    while t < t1: s.ton('celli', t, .13, grund + (12 if i % 8 == 3 else 13 if i % 8 == 6 else 0), v + (22 if i % 4 == 0 else 0)); s.ton('baesse', t, .13, grund - 12, v + (14 if i % 4 == 0 else -6)); t += .15; i += 1

def fanfare(s, t, mal, h=0):  # 2.4 s, over and over: the tune of the trumpet
    for k in range(mal):
        for a, d, n in (0, .28, 69), (.3, .13, 69), (.45, .13, 69), (.6, .55, 74), (1.2, .28, 77), (1.5, .28, 76), (1.8, .28, 74), (2.1, .28, 76): s.ton('trompete', t + k * 2.4 + a, d, n + h, 118)

s = Stueck(); s.schlag(0, v=108, d=.9); s.ton('baesse', 0, 4, 26, 74); s.ton('tremolo', .2, 4, [50, 57], 40); s.schreib('nacht', 4, -20)
s = Stueck(); s.schlag(0, (34, 41, 50, 53, 58), 116, 1); s.ton('baesse', 0, 4, 34, 84); s.ton('tremolo', .1, 4, [58, 62, 65], 56); s.ton('chor', .3, 3.7, [53, 58], 62); s.schreib('museum', 4, -18)
s = Stueck(); treiben(s, 0, 5.4, 38, 74); s.ton('tremolo', 0, 5.4, [57, 62, 65], 80); s.schwell('tremolo', 0, 3.5, 35, 127); s.schwell('celli', 0, 3.3, 60, 127)  # grows with him and is cut off at the top
for i in range(11): s.ton('taiko', 1.85 + i * .15, .14, 38, 56 + i * 6)
s.schlag(1.95, (38, 45, 50), 96, .3); s.schlag(3.5, (38, 45, 50, 57, 62), 127, 1.9); s.ton('chor', 1.9, 1.6, [62, 65, 69], 90); s.ton('chor', 3.5, 1.9, [69, 74, 77, 81], 124); s.schwell('chor', 1.9, 3.5, 50, 127); fanfare(s, 3.5, 2); s.schreib('kind', 5.8, -15, -19)
for k in range(3):  # three wonders of the world, each a tone higher and with more people. After the blow a held breath under the quiet sentence, which swells into the next blow
    s = Stueck(); g = 38 + 2 * k; s.schlag(0, (g, g + 7, g + 12, g + 15, g + 19), 120 + k * 3, 1.3); s.schlag(.15, (g, g + 7, g + 12, g + 15, g + 19), 100, .1); s.ton('chor', 0, 1.5, [g + 24, g + 27, g + 31, g + 36], 108 + k * 9); s.ton('chor2', 0, 1.5, [g + 12, g + 19], 110); s.ton('trommeln', 0, 1.8, 57, 100 + k * 13); s.ton('trompete', 0, 1.3, [g + 31, g + 36], 96 + k * 12); s.ton('geigen', 0, 1.4, [g + 36, g + 43], 110); s.ton('glocken', 0, 1.4, g + 24, 84 + k * 10)
    treiben(s, 1.5, 6, g, 62 + k * 10); s.ton('tremolo', 1.3, 5, [g + 24, g + 27, g + 31], 84); s.schwell('tremolo', 1.3, 4.5, 30, 127); s.schwell('celli', 1.4, 4.5, 45, 120)
    for i in range(20): s.ton('taiko', 1.5 + i * .3, .25, 38 if i % 2 else 33, 50 + i * 5 + k * 6)
    s.schreib(f'wunder{k + 1}', 6, -16 + k * .7)
s = Stueck()  # the storm: pictures fly past, four chords that climb, choir in blows, the trumpet above. Breaks off anywhere
for k, a in enumerate([(38, 45, 50, 53, 57), (39, 46, 51, 54, 58), (41, 48, 53, 56, 60), (43, 50, 55, 58, 62), (45, 52, 57, 61, 64), (46, 53, 58, 62, 65)]):
    t = k * 1.2; s.schlag(t, a, 118 + k, 1); s.ton('trommeln', t, 1.2, 57, 90 + k * 6); s.ton('chor2', t, 1.15, [x + 12 for x in a[:3]], 100 + k * 5); s.ton('glocken', t, 1, a[2], 90); s.ton('horn', t + .6, .5, [a[2] + 12, a[4]], 112)
    for i in range(8): s.ton('geigen', t + i * .15, .14, [a[2] + 24, a[(3, 4, 3, 2)[i % 4]] + 24], 92 + k * 5); s.ton('taiko', t + i * .15, .14, 33 if i % 4 == 0 else 38 if i % 2 else 45, 88 + k * 5 + (12 if i % 4 == 0 else 0)); s.ton('trommeln', t + i * .15, .1, 38, 50 + k * 9)
    for i, x in enumerate([0, .3, .6, .75, .9]): s.ton('chor', t + x, .14 if x > .5 else .27, [a[3] + 12, a[4] + 12, a[2] + 24], 108 + k * 3)
    treiben(s, t, t + 1.19, a[0], 96)
fanfare(s, 0, 4); s.schreib('sturm', 7.2, -13.5, -18)
s = Stueck()
for i, a in enumerate([(38, 45, 50, 53, 57), (34, 41, 50, 53, 58), (36, 43, 52, 55, 60)]): s.schlag(i * .4, a, 122, .34)
s.schlag(1.2, (38, 45, 54, 57, 62), 127, 3); s.ton('chor', 1.2, 3, [62, 66, 69, 74, 78], 124); s.ton('trompete', 1.2, 3, [69, 74], 108); s.ton('trommeln', 1.2, 2, 57, 110); s.ton('tremolo', 0, 4.2, [62, 69, 74], 96); treiben(s, 1.2, 4.5, 38, 100); s.schreib('jubel', 4.5)
s = Stueck(); s.schlag(0, v=112, d=.2); s.schreib('pauke', 1.4, -18)
s = Stueck()
for i in range(150): s.ton('pauke', i * .055, .06, 38 if i % 2 else 45, 48 + i // 3); s.ton('trommeln', i * .055 + .02, .05, 38, 26 + i // 3)
s.ton('tremolo', 0, 8, [57, 61, 64], 74); s.schwell('tremolo', 0, 7, 30, 127); s.ton('chor', 2.5, 6, [57, 61], 74); s.schreib('wirbel', 8, -21)
s = Stueck(); s.schlag(0, (38, 45, 54, 57, 62), 127, 1.2); s.schlag(1.2, (43, 50, 55, 59, 62), 116, .55); s.schlag(1.8, (45, 52, 57, 61, 64), 120, .55); s.schlag(2.4, (38, 45, 54, 57, 62), 127, 3); treiben(s, .15, 6, 38, 98)
for t, d, h in (0, .55, 74), (.6, .28, 74), (.9, .28, 76), (1.2, .55, 78), (1.8, .55, 76), (2.4, 3, 81): s.ton('trompete', t, d, [h, h - 5 if h != 81 else 74], 116); s.ton('chor', t, d, [h, h - 12], 118); s.ton('glocken', t, d, h - 12, 84)
s.ton('trommeln', 0, 2, 57, 118); s.ton('trommeln', 2.4, 2, 57, 118); s.schreib('titel', 6, -14)

# ---------- parents ----------
s = Stueck()  # a roll, a harp upwards, the curtain is open: one big warm chord that settles
for i in range(16): s.ton('pauke', i * .055, .06, 45, 40 + i * 4)
for i, h in enumerate([50, 54, 57, 62, 66, 69, 74, 78, 81, 86]): s.ton('harfe', .15 + i * .075, 1.5, h, 78 + i * 3)
s.ton('trommeln', .9, 2.5, 49, 74); s.ton('pauke', .9, .8, 38, 108); s.ton('geigen', .9, 2.5, [62, 69, 74, 78], 96); s.ton('celli', .9, 2.5, [38, 45, 50], 98); s.ton('solo', .9, 1.2, [57, 62], 84); s.ton('solo', 2.1, 1.3, [59, 64], 80)
s.ton('geigen', 3.4, 2, [62, 67, 71, 76], 78); s.ton('celli', 3.4, 2, [43, 50], 82); s.schwell('geigen', 3.4, 5.3, 110, 40); s.schwell('celli', 3.4, 5.3, 110, 40); s.ton('harfe', 3.4, 1.5, [55, 62, 67, 71], 60); s.schreib('ouvertuere', 5.6, -17)
s = Stueck()  # six chords of 2.4 s, the piano begins alone, from the fourth on one group more in each
for n, (k, bass, a) in enumerate([(0, 38, (62, 66, 69)), (0, 43, (59, 62, 67)), (0, 38, (62, 66, 69)), (1, 37, (61, 64, 69)), (2, 35, (59, 62, 66)), (3, 43, (59, 62, 67))]):
    t = n * 2.4
    for i in range(16): s.ton('klavier', t + i * .15, .3, (a[0], a[1], a[2], a[1] + 12 if i % 8 == 3 else a[0] + 12)[i % 4], 66 + k * 7 + (10 if i % 4 == 0 else 0)); s.ton('pizz', t + i * .15, .14, (bass + 12, a[0] - 12, a[1] - 12, a[2] - 12)[i % 4], 60 + k * 10)
    s.ton('baesse', t, 2.3, bass, 80 + k * 10); s.ton('celli', t, 2.3, [bass + 12, a[0] - 0], 72 + k * 10)
    if k: s.ton('geigen', t, 2.35, [x + 12 for x in a], 66 + k * 12)
    if k > 1:
        s.ton('blech', t, 2.3, a, 56 + k * 8)
        for i in range(8): s.ton('taiko', t + i * .3, .25, 40 if i % 4 else 35, 58 + k * 12 + (16 if i % 4 == 0 else 0))
    if k == 3: s.ton('chor', t, 2.4, [67, 71, 74], 96); s.schwell('chor', t, t + 2.3, 60, 127); s.ton('trommeln', t, 1.5, 49, 80)
for t, d, h in (0, 1.2, 69), (1.2, 1.2, 74), (2.4, 1.8, 76), (4.2, .6, 73), (4.8, 1.2, 74), (6, .6, 78), (6.6, .6, 76), (7.2, 1.2, 79), (8.4, .6, 81), (9, .6, 83): s.ton('solo', t + 4.8, d, h - 12, 92); s.ton('geigen', t + 4.8, d, h, 84 + int(t * 3))
s.schreib('aufbruch', 14.4, -16)
s = Stueck()  # comes home
for t, d, b, a, m in (0, .6, 43, (59, 62, 67), 79), (.6, .6, 45, (61, 64, 69), 81), (1.2, 3.8, 38, (62, 66, 69), 86): s.ton('baesse', t, d, b, 104); s.ton('celli', t, d, [b + 12, a[0]], 100); s.ton('blech', t, d, a, 88); s.ton('solo', t, d, [x - 12 for x in a], 92); s.ton('geigen', t, d, [m, m - 12, a[1]], 104); s.ton('chor', t, d, a, 92); s.ton('pauke', t, .5, b, 108)
s.ton('trommeln', 1.2, 3, 49, 96); s.ton('glocken', 1.2, 2, 74, 80); [s.ton('harfe', 1.25 + i * .07, 2, h, 88) for i, h in enumerate([62, 66, 69, 74, 78, 81, 86])]; s.schwell('geigen', 2.2, 5, 127, 35); s.schwell('blech', 2, 4.6, 120, 20); s.schwell('chor', 2, 5, 120, 30); s.schreib('finale', 5.6, -16)
