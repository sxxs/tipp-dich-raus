"""The narrator of the film for parents: one finished recording (stimmen/erzaehler.flac) is cut into stimmen/eltern-*.mp3. Nothing is done to the sound: no filter, no compressor, no level. The film only turns it up (LAUTER in eltern.py).
  python3 erzaehler.py           after a new recording: put in the times below, ffmpeg -af silencedetect=noise=-45dB:d=0.3 shows the pauses"""
import os, subprocess
HIER = os.path.dirname(os.path.abspath(__file__)) + '/stimmen/'
ZEITEN = {'informatik': (7.79, 13.74), 'uebung': (15.01, 16.87), 'lust': (17.98, 22.46), 'grund': (23.95, 27.11), 'museum': (28.59, 31.52), 'schriftlich': (32.47, 33.12), 'saetze': (35.15, 42.01), 'tempo': (44.41, 49.1), 'zehn': (52.43, 53.2), 'verwaltung': (54.66, 57.35), 'buchstaben': (59.11, 62.12), 'statistik': (63.09, 64.83), 'adresse': (66.73, 71.07)}  # first and last sound
for name, (a, b) in ZEITEN.items():
    a -= .05; d = b + .1 - a  # the short fades lie in the silence around the words
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-ss', f'{a:.3f}', '-t', f'{d:.3f}', '-i', HIER + 'erzaehler.flac', '-af', f'afade=t=in:d=0.02,afade=t=out:st={d - .06:.3f}:d=0.06', '-ar', '48000', '-ac', '1', '-b:a', '320k', f'{HIER}eltern-{name}.mp3'], check=True); print(name, round(d, 2))
