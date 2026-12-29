"""The narrator of the film for children: one recording (stimmen/sprecher.mp3, made with ElevenLabs, see LIESMICH.md) is cut into stimmen/kinder-*.mp3.
  python3 sprecher.py            after a new recording: put in the times below, ffmpeg -af silencedetect=noise=-38dB:d=0.25 shows the pauses"""
import os, subprocess
HIER = os.path.dirname(os.path.abspath(__file__)) + '/stimmen/'
ZEITEN = {'nacht': (0,1.377), 'museum': (1.937,3.157), 'kind': (3.687,8.369), 'schnell': (8.873,11.279), 'geglaubt': (11.708,12.996), 'dino': (13.389,14.599), 'undicht': (15.487,16.631), 'statue': (17.094,18.397), 'fieber': (19.268,20.338), 'decke': (20.766,21.988), 'loch': (22.875,23.865), 'niemand': (24.394,29.184), 'verzeihung': (29.722,30.632), 'raus': (31.173,33.645)}
for name, (a, b) in ZEITEN.items():
    a = max(0, a - .04); d = b + .14 - a
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-ss', str(a), '-t', f'{d:.3f}', '-i', HIER + 'sprecher.mp3', '-af', f'afade=t=in:d=0.015,afade=t=out:st={d - .06:.3f}:d=0.06,loudnorm=I=-18:TP=-2:LRA=14', '-ar', '44100', '-ac', '1', '-b:a', '128k', f'{HIER}kinder-{name}.mp3'], check=True)
