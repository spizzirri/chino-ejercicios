# ASR (faster-whisper medium, CPU) de todos los audios de out/ y veredicto: ok / ok-pinyin / aprox / tono / NO.
import json, os, re, sys, difflib
sys.path.insert(0, '/workspace/apunte-hsk1/audio_gen')
import asr
from asr import tr2
from faster_whisper import WhisperModel
asr.M = WhisperModel('medium', device='cpu', compute_type='int8', cpu_threads=6)
from pypinyin import pinyin, lazy_pinyin, Style
os.chdir(os.path.dirname(os.path.abspath(__file__)))
plan = json.load(open('plan.json'))
out = sys.argv[1] if len(sys.argv) > 1 else 'asr.jsonl'
solo = set(sys.argv[2].split(',')) if len(sys.argv) > 2 else None
TM = {'ā':'a1','á':'a2','ǎ':'a3','à':'a4','ē':'e1','é':'e2','ě':'e3','è':'e4','ī':'i1','í':'i2','ǐ':'i3','ì':'i4','ō':'o1','ó':'o2','ǒ':'o3','ò':'o4','ū':'u1','ú':'u2','ǔ':'u3','ù':'u4','ǖ':'v1','ǘ':'v2','ǚ':'v3','ǜ':'v4'}
def num(p):
    t = '5'; o = ''
    for c in p.strip().lower():
        if c in TM: o += TM[c][0]; t = TM[c][1]
        elif c == 'ü': o += 'v'
        elif c.isalpha(): o += c
    return o + t
DG = '零一二三四五六七八九'
def cn(v):
    if v == 0: return '零'
    s = ''; u = [(1000, '千'), (100, '百'), (10, '十')]; cero = False
    for b, w in u:
        d = v // b; v %= b
        if d: s += ('零' if cero and s else '') + ('' if (b == 10 and d == 1 and not s) else DG[d]) + w; cero = False
        elif s: cero = True
    if v: s += ('零' if cero else '') + DG[v]
    return s
def cnum(m):
    n = m.group(0)
    if len(n) > 4: return ''.join(DG[int(c)] for c in n)
    return cn(int(n))
hz = lambda s: ''.join(re.findall(r'[\u4e00-\u9fff]', re.sub(r'\d+', cnum, re.sub(r'(?<=\d)[,，](?=\d)', '', s))))
SANDHI = {'yi2': 'yi1', 'yi4': 'yi1', 'bu2': 'bu4'}
t3 = lambda s: [SANDHI.get(y, y) for y in (x if x[-1].isdigit() else x + '5' for x in lazy_pinyin(s, style=Style.TONE3, neutral_tone_with_five=True))]
f = lambda c: c.replace('v', 'u') if c[0] in 'jqxy' else c
def judge(p, asr):
    a = hz(asr); t = p['texto']
    if '|' in [k for k in [p['archivo']]][0] or (len(t) == 1):
        exp = p['src'][1] if p['src'][0] == 'syl' else num(p.get('py') or '')
        cands = set()
        for ch in a[:2]:
            for r in pinyin(ch, style=Style.TONE3, heteronym=True, neutral_tone_with_five=True)[0]: cands.add(f(r if r[-1].isdigit() else r + '5'))
        e = f(exp)
        return e, ' '.join(sorted(cands)), ('ok' if e in cands else ('tono' if e[:-1] in {c[:-1] for c in cands} else 'NO'))
    e = t3(hz(t)); ap = t3(a); ns = lambda l: [re.sub(r'\d', '', x) for x in l]
    if hz(t) == a: m = 'ok'
    elif e == ap: m = 'ok-pinyin'
    elif len(e) > 6 and difflib.SequenceMatcher(None, e, ap).ratio() >= 0.9: m = 'aprox'
    elif ns(e) == ns(ap): m = 'tono'
    else: m = 'NO'
    return ' '.join(e), ' '.join(ap), m
hechos = set()
if os.path.exists(out):
    for l in open(out): hechos.add(json.loads(l)['archivo'])
with open(out, 'a') as o:
    for canon, p in plan.items():
        if p['archivo'] in hechos or (solo and p['archivo'] not in solo): continue
        if '|' in canon: p['py'] = canon.split('|')[1]
        path = 'out/' + p['archivo']; mejor = None
        for pr, b, pd in [(None, 5, 1.0), ('以下是普通话。', 5, 1.0), (None, 1, 0.3)]:
            a = tr2(path, pr, b, pd); e, ap, m = judge(p, a)
            if mejor is None or ['ok', 'ok-pinyin', 'aprox', 'tono', 'NO'].index(m) < ['ok', 'ok-pinyin', 'aprox', 'tono', 'NO'].index(mejor['m']): mejor = {'archivo': p['archivo'], 'canon': canon, 'src': p['src'][0], 'asr': a, 'esp': e, 'oido': ap, 'm': m}
            if m in ('ok', 'ok-pinyin', 'aprox'): break
        o.write(json.dumps(mejor, ensure_ascii=False) + '\n'); o.flush()
