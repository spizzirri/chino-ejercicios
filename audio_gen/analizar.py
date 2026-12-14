# Re-juzga asr.jsonl (+ asr_fix.jsonl si existe) con juez.py y resume. Uso: python3 analizar.py
import json, os, collections
from juez import judge
os.chdir(os.path.dirname(os.path.abspath(__file__)))
plan = json.load(open('plan.json'))
filas = {}
for f in ('asr.jsonl', 'asr_fix.jsonl'):
    if os.path.exists(f):
        for l in open(f): d = json.loads(l); filas[d['archivo']] = d  # el último gana (re-generados)
res = []
for d in filas.values():
    p = dict(plan[d['canon']]);
    if '|' in d['canon']: p['py'] = d['canon'].split('|')[1]
    e, ap, m = judge(p, d['asr']); d.update(esp=e, oido=ap, m=m); res.append(d)
json.dump(res, open('asr_final.json', 'w'), ensure_ascii=False, indent=0)
print('total', len(res), collections.Counter(d['m'] for d in res))
print(collections.Counter((d['src'], d['m']) for d in res))
