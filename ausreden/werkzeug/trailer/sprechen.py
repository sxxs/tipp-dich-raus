"""Speaks the sentences of the trailers. Needs the same packages and models as ../stimmen.py.

  python sprechen.py <folder with models> [name …]        # five takes each of what is missing in stimmen/, or of the names given
  python sprechen.py <folder with models> nimm eltern-schon=2 …   # keeps take 2: goes to stimmen/ as mp3

Sentences: stimmen.json, [figure, sentence]. ERKLÄRER explains to parents, the figures of the game speak with their own voices: both are cloned.
The takes are in aus/stimmen/, the last column is what a speech recogniser understands. Listen before you keep one. The narrator of the film for children (SPRECHER) comes from outside, see sprecher.py.
"""
import json, os, subprocess, sys
HIER = os.path.dirname(os.path.abspath(__file__)); ROH = HIER + '/aus/stimmen'; os.makedirs(ROH, exist_ok=True); modelle, *namen = sys.argv[1:]; L = json.load(open(HIER + '/stimmen.json'))
TEXT = {'ERKLÄRER': 'Kinder sollen tippen lernen. Für die Schule. Normale Tipptrainer sind für sie wie Hausaufgaben. Sie machen keinen Spaß, sind aber freiwillig.'}  # said in stimmen/vorlage-*.flac
RAND = 'silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.12,areverse,loudnorm=I=-18:TP=-2:LRA=11'
if namen[:1] == ['nimm']:
    for n, k in (x.split('=') for x in namen[1:]): subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', f'{ROH}/{n}-{k}.wav', '-af', RAND, '-ar', '24000', '-ac', '1', '-b:a', '96k', f'{HIER}/stimmen/{n}.mp3'], check=True)
    sys.exit()
sys.path.insert(0, HIER + '/..'); open(ROH + '/leer.json', 'w').write('[]'); sys.argv = ['stimmen.py', ROH + '/leer.json', modelle, ROH]
import stimmen as s, soundfile as sf, torch, numpy as np, scipy.signal as sig
from faster_whisper import WhisperModel
torch.set_num_threads(int(os.environ.get('FADEN', 4))); namen = namen or [n for n in L if L[n][0] != 'SPRECHER' and not os.path.exists(f'{HIER}/stimmen/{n}.mp3')]; w = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=2); m = s.modell('base')
def art(wer):
    x, sr = sf.read(f'{HIER}/stimmen/vorlage-{wer.lower().replace("ä", "ae")}.flac' if wer in TEXT else f"{HIER}/../vorlagen/{wer.lower().replace('ö', 'oe').replace('ä', 'ae').replace('ü', 'ue')}.flac"); sf.write(s.ref(wer), x, sr); return m.create_voice_clone_prompt(ref_audio=s.ref(wer), ref_text=TEXT.get(wer) or s.FIGUREN[wer][1])
def hoehe(a, sr):
    v = []
    for i in range(0, len(a) - 1920, 720):
        y = a[i:i + 1920]
        if np.sqrt((y ** 2).mean()) > .015:
            c = np.correlate(y, y, 'full')[1919:]; l = np.argmax(c[60:400]) + 60
            if c[l] > .45 * c[0]: v.append(sr / l)
    return '%.0f-%.0f' % tuple(np.percentile(v, [10, 90])) if v else '-'
def zeig(n, W, sr):
    for k, a in enumerate(W): sf.write(f'{ROH}/{n}-{k}.wav', a, sr); i = np.where(np.abs(a) > .02 * np.abs(a).max())[0]; print(f'{n}-{k}  {(i[-1] - i[0]) / sr:.2f} s  Hz {hoehe(a, sr)}  ->', ' '.join(q.text for q in w.transcribe(sig.resample_poly(a, 2, 3).astype(np.float32), language='de', beam_size=2)[0]), flush=True)
for wer in dict.fromkeys(L[n][0] for n in namen):
    p = art(wer); meine = [n for n in namen if L[n][0] == wer]
    for n in meine: t = L[n][1]; torch.manual_seed(5); zeig(n, *m.generate_voice_clone(text=[s.laut(t)] * 5, language=['German'] * 5, voice_clone_prompt=p * 5, max_new_tokens=40 + 2 * len(t)))
