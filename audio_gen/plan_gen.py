# Plan + generación de audios de Chinito App (mismo enfoque que Apunte HSK 1, audio_gen/build_v2.py):
#  - carácter suelto: grabación humana de la sílaba con su tono (Audio-CMN, CC BY-SA 4.0), elegida por el pinyin de los datos
#  - palabra HSK con grabación humana en Audio-CMN: esa grabación
#  - si Apunte HSK 1 ya tiene el mismo texto (verificado con ASR): se reutiliza
#  - resto: TTS neural (edge-tts zh-CN-XiaoxiaoNeural) a -5 %
import json, os, re, sys, hashlib, shutil, subprocess, asyncio, urllib.parse, urllib.request
from pypinyin import pinyin as ppy, Style
D = os.path.dirname(os.path.abspath(__file__)); os.chdir(D)
AP = '/workspace/apunte-hsk1/audio_gen'
for d in ('dl', 'src', 'out'): os.makedirs(d, exist_ok=True)
INV = json.load(open('inventario.json'))
FIJOS = json.load(open('fijos.json')) if os.path.exists('fijos.json') else {}
L = json.load(open(AP + '/cmn/lists.json'))
S = set(p.split('cmn-')[1][:-4] for p in L['s']); H = set(p.split('cmn-', 1)[1][:-4] for p in L['h'])
TM = {'ā':'a1','á':'a2','ǎ':'a3','à':'a4','ē':'e1','é':'e2','ě':'e3','è':'e4','ī':'i1','í':'i2','ǐ':'i3','ì':'i4','ō':'o1','ó':'o2','ǒ':'o3','ò':'o4','ū':'u1','ú':'u2','ǔ':'u3','ù':'u4','ǖ':'v1','ǘ':'v2','ǚ':'v3','ǜ':'v4'}
def num(p):
    t = '5'; o = ''
    for c in p.strip().lower():
        if c in TM: o += TM[c][0]; t = TM[c][1]
        elif c == 'ü': o += 'v'
        elif c.isalpha(): o += c
    return o + t
fn = lambda t: '-'.join('%x' % ord(c) for c in t)
clean = lambda e: re.sub(r'[？！。，、：；“”‘’?!.,:;\s…]', '', e)
nombre = lambda canon: hashlib.sha1(canon.encode()).hexdigest()[:12] + '.mp3'
# pinyin por defecto de cada carácter: el del vocabulario (palabra de 1 carácter), si no pypinyin
VOC = {}
for n in range(1, 16):
    for v in json.load(open('data/u-%d.json' % n))['vocabulario']:
        if len(v['hanzi']) == 1 and v['hanzi'] not in VOC: VOC[v['hanzi']] = v['pinyin'].lower()
def defecto(c): return VOC.get(c) or ppy(c, style=Style.TONE)[0][0]
def plan_de(texto, py):
    if len(texto) == 1 and re.match(r'[\u4e00-\u9fff]', texto):
        py = (py or defecto(texto)).lower(); s = num(py)
        canon = texto + '|' + py
        if s in S: return canon, ('syl', s)
        if s.endswith('5'):  # neutro aislado: se dice con el tono de cita
            for r in ppy(texto, style=Style.TONE3, heteronym=True)[0]:
                if r[-1].isdigit() and r in S: return canon, ('syl', r)
        if texto in H: return canon, ('hsk', texto)
        return canon, ('tts', texto)
    c = clean(texto)
    if len(c) > 1 and c in H and len(c) <= 4: return texto, ('hsk', c)
    for cand in (texto, c):
        if os.path.exists(AP + '/../site/audio/' + fn(cand) + '.mp3'): return texto, ('apunte', fn(cand))
    return texto, ('tts', texto)
plan = {}; claves = {}
for it in INV:
    canon, src = plan_de(it['texto'], it.get('pinyin'))
    plan.setdefault(canon, {'texto': it['texto'], 'src': src, 'archivo': nombre(canon), 'tipos': []})
    if canon in FIJOS:
        plan[canon]['archivo'] = FIJOS[canon]
        plan[canon]['src'] = ('tts', plan[canon]['texto'])
    for t in it['tipos']:
        if t not in plan[canon]['tipos']: plan[canon]['tipos'].append(t)
    claves[it['clave']] = plan[canon]['archivo']
    if '|' in canon and it['clave'] == it['texto']: pass
# las claves de 1 carácter sin pinyin también se resuelven al archivo canónico (ya hecho arriba)
def dl(rel, dst):
    if os.path.exists(dst) and os.path.getsize(dst) > 1000: return True
    try: urllib.request.urlretrieve('https://raw.githubusercontent.com/hugolpz/audio-cmn/master/64k/' + urllib.parse.quote(rel), dst); return os.path.getsize(dst) > 1000
    except Exception as e: print('dl fail', rel, e); return False
for canon, p in plan.items():
    k, v = p['src']
    ok = True
    if k == 'syl': ok = dl('syllabs/cmn-%s.mp3' % v, 'dl/syl-%s.mp3' % v)
    elif k == 'hsk': ok = dl('hsk/cmn-%s.mp3' % v, 'dl/hsk-%s.mp3' % fn(v))
    if not ok: p['src'] = ('tts', p['texto'])
def fuente(p):
    k, v = p['src']
    return {'syl': 'dl/syl-%s.mp3' % v, 'hsk': 'dl/hsk-%s.mp3' % fn(v), 'apunte': AP + '/../site/audio/' + v + '.mp3', 'tts': 'src/tts-' + p['archivo']}[k]
OVR = json.load(open('override.json')) if os.path.exists('override.json') else {}
async def main():
    import edge_tts
    sem = asyncio.Semaphore(4)
    async def one(p):
        if p['src'][0] != 'tts': return
        dst = fuente(p)
        if os.path.exists(dst) and os.path.getsize(dst) > 1500 and not p.get('force'): return
        voz = OVR.get(p['texto'], {}).get('voz', 'zh-CN-XiaoxiaoNeural'); txt = OVR.get(p['texto'], {}).get('texto', p['texto'])
        async with sem:
            for a in range(6):
                try:
                    await edge_tts.Communicate(txt, voz, rate='-5%').save(dst)
                    if os.path.getsize(dst) > 1500: return
                except Exception: await asyncio.sleep(2 + a * 2)
            print('TTS FAIL', p['texto'])
    await asyncio.gather(*[one(p) for p in plan.values()])
asyncio.run(main())
TRIM = "silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.08,areverse,silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.25,areverse"
for p in plan.values():
    s = fuente(p); o = 'out/' + p['archivo']
    if p['archivo'] in FIJOS.values() and os.path.exists(o): continue  # no pisar un mp3 fijado a mano
    if os.path.exists(o) and not p.get('force') and (len(sys.argv) < 2 or p['texto'] not in sys.argv[1:]): continue
    if p['src'][0] == 'apunte': shutil.copy(s, o); continue  # ya procesado y verificado en Apunte HSK 1
    mx = subprocess.run(['ffmpeg', '-v', 'info', '-i', s, '-af', TRIM + ',volumedetect', '-f', 'null', '-'], capture_output=True, text=True).stderr
    m = re.search(r'max_volume: (-?[\d.]+) dB', mx); g = -1.5 - float(m.group(1)) if m else 0
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', s, '-af', TRIM + ',volume=%.2fdB,adelay=60:all=1' % g, '-ac', '1', '-ar', '24000', '-c:a', 'libmp3lame', '-b:a', '48k', o], check=True)
json.dump(plan, open('plan.json', 'w'), ensure_ascii=False, indent=0)
json.dump(claves, open('claves.json', 'w'), ensure_ascii=False)
from collections import Counter
print('archivos', len(plan), 'claves', len(claves), Counter(p['src'][0] for p in plan.values()))
