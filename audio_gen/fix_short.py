# Rehace los audios TTS sospechosos probando otras voces/velocidades y deja el primero que el ASR confirma (o el mejor).
import json, os, sys, asyncio, subprocess, re
sys.path.insert(0, '/workspace/apunte-hsk1/audio_gen')
os.chdir(os.path.dirname(os.path.abspath(__file__)))
import asr, edge_tts
from faster_whisper import WhisperModel
asr.M = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=3)
from juez import judge
plan = json.load(open('plan.json'))
objetivos = sys.argv[1:]
TRIM = "silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.08,areverse,silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.25,areverse"
OVR = json.load(open('override.json')) if os.path.exists('override.json') else {}
VOCES = [('zh-CN-XiaoyiNeural', '-5%'), ('zh-CN-YunxiNeural', '-5%'), ('zh-CN-XiaoxiaoNeural', '+0%'), ('zh-CN-XiaoxiaoNeural', '-20%'), ('zh-CN-YunjianNeural', '-5%')]
RANK = ['ok', 'ok-pinyin', 'aprox', 'tono', 'NO']
async def gen(txt, voz, rate, dst):
    for a in range(4):
        try:
            await edge_tts.Communicate(txt, voz, rate=rate).save(dst)
            if os.path.getsize(dst) > 1500: return True
        except Exception: await asyncio.sleep(2)
    return False
def proc(s, o):
    mx = subprocess.run(['ffmpeg', '-v', 'info', '-i', s, '-af', TRIM + ',volumedetect', '-f', 'null', '-'], capture_output=True, text=True).stderr
    m = re.search(r'max_volume: (-?[\d.]+) dB', mx); g = -1.5 - float(m.group(1)) if m else 0
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', s, '-af', TRIM + ',volume=%.2fdB,adelay=60:all=1' % g, '-ac', '1', '-ar', '24000', '-c:a', 'libmp3lame', '-b:a', '48k', o], check=True)
os.makedirs('fix', exist_ok=True)
with open('asr_fix.jsonl', 'a') as out:
    for canon in objetivos:
        p = dict(plan[canon]); texto = p['texto']; mejor = None
        for i, (voz, rate) in enumerate(VOCES):
            src = 'fix/%s_%d.mp3' % (p['archivo'][:-4], i); dst = 'fix/%s_%d_p.mp3' % (p['archivo'][:-4], i)
            txt = OVR.get(texto, {}).get('texto', texto)
            if not asyncio.run(gen(txt, voz, rate, src)): continue
            proc(src, dst)
            a = asr.tr2(dst, None, 5, 1.0); e, ap, m = judge(p, a)
            if mejor is None or RANK.index(m) < RANK.index(mejor[0]): mejor = (m, dst, a, e, ap, voz, rate)
            if m in ('ok', 'ok-pinyin'): break
        if mejor:
            m, dst, a, e, ap, voz, rate = mejor
            if m in ('ok', 'ok-pinyin', 'aprox'): subprocess.run(['cp', dst, 'out/' + p['archivo']])
            out.write(json.dumps({'archivo': p['archivo'], 'canon': canon, 'src': 'tts', 'asr': a, 'esp': e, 'oido': ap, 'm': m, 'voz': voz, 'rate': rate}, ensure_ascii=False) + '\n'); out.flush()
