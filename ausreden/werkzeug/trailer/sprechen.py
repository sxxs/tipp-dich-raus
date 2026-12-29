"""Speaks the sentences of the trailers. Needs the same packages and models as ../stimmen.py.

  python sprechen.py <folder with models> [name …]        # five takes each of what is missing in stimmen/, or of the names given
  python sprechen.py <folder with models> nimm eltern-schon=2 …   # keeps take 2: goes to stimmen/ as mp3

Sentences and figures: stimmen.json. SPRECHER is the narrator of the film for children, the others are figures of the game. The takes are in aus/stimmen/;
the last column is what a speech recogniser understands. Listen before you keep one.
"""
import json, os, subprocess, sys
HIER = os.path.dirname(os.path.abspath(__file__)); ROH = HIER + '/aus/stimmen'; os.makedirs(ROH, exist_ok=True); modelle, *namen = sys.argv[1:]; L = json.load(open(HIER + '/stimmen.json'))
SPRECHER = 'Eine Nacht. Ein Museum. Und jemand, der auf keinen Fall hier ist.'  # said in stimmen/vorlage-sprecher.flac
RAND = 'silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.12,areverse,loudnorm=I=-18:TP=-2:LRA=11'
if namen[:1] == ['nimm']:
    for n, k in (x.split('=') for x in namen[1:]): subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', f'{ROH}/{n}-{k}.wav', '-af', RAND, '-ar', '24000', '-ac', '1', '-b:a', '96k', f'{HIER}/stimmen/{n}.mp3'], check=True)
    sys.exit()
sys.path.insert(0, HIER + '/..'); open(ROH + '/leer.json', 'w').write('[]'); sys.argv = ['stimmen.py', ROH + '/leer.json', modelle, ROH]
import stimmen as s, soundfile as sf, torch, numpy as np, scipy.signal as sig
from faster_whisper import WhisperModel
namen = namen or [n for n in L if not os.path.exists(f'{HIER}/stimmen/{n}.mp3')]; m = s.modell('base'); w = WhisperModel('small', device='cpu', compute_type='int8')
for wer in dict.fromkeys(L[n][0] for n in namen):
    v = HIER + '/stimmen/vorlage-sprecher.flac' if wer == 'SPRECHER' else f"{HIER}/../vorlagen/{wer.lower().replace('ö', 'oe').replace('ä', 'ae').replace('ü', 'ue')}.flac"
    x, sr = sf.read(v); sf.write(s.ref(wer), x, sr); art = m.create_voice_clone_prompt(ref_audio=s.ref(wer), ref_text=SPRECHER if wer == 'SPRECHER' else s.FIGUREN[wer][1])
    for n in (n for n in namen if L[n][0] == wer):
        t = L[n][1]; torch.manual_seed(5); W, sr = m.generate_voice_clone(text=[s.laut(t)] * 5, language=['German'] * 5, voice_clone_prompt=art * 5, max_new_tokens=40 + 2 * len(t))
        for k, a in enumerate(W): sf.write(f'{ROH}/{n}-{k}.wav', a, sr); e = np.abs(a) > .02 * np.abs(a).max(); i = np.where(e)[0]; print(f'{n}-{k}  {(i[-1] - i[0]) / sr:.2f} s  {t}  ->', ' '.join(q.text for q in w.transcribe(sig.resample_poly(a, 2, 3).astype(np.float32), language='de', beam_size=2)[0]), flush=True)
