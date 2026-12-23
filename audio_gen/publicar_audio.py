# Copia out/*.mp3 a web/audio/ y arma web/audio/manifest.json (clave → archivo).
# Claves: texto sin espacios; un carácter suelto además "字|pinyin". Si a un carácter se lo pide sin pinyin,
# se usa su lectura por defecto (la del vocabulario).
import json, os, shutil
D = os.path.dirname(os.path.abspath(__file__)); os.chdir(D)
plan = json.load(open('plan.json')); claves = json.load(open('claves.json'))
if os.path.exists('fijos.json'):
    for canon, archivo in json.load(open('fijos.json')).items():
        claves[canon] = archivo
        if '|' in canon: claves[canon.split('|')[0]] = archivo
dst = '../web/audio'; os.makedirs(dst, exist_ok=True)
usados = set(claves.values())
for f in os.listdir(dst):
    if f.endswith('.mp3') and f not in usados: os.remove(os.path.join(dst, f))
for f in usados: shutil.copy('out/' + f, os.path.join(dst, f))
man = dict(claves)
for canon, p in plan.items():
    if '|' in canon:
        c = canon.split('|')[0]
        man.setdefault(c, p['archivo'])
json.dump(dict(sorted(man.items())), open(os.path.join(dst, 'manifest.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
tot = sum(os.path.getsize(os.path.join(dst, f)) for f in os.listdir(dst))
print('mp3', len(usados), 'claves', len(man), 'MB', round(tot / 1e6, 1), 'max KB', max(os.path.getsize(os.path.join(dst, f)) for f in usados) // 1024)
