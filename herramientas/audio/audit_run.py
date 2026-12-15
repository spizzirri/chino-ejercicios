import json,os,sys,time
from asr import tr
plan=json.load(open('plan_v2.json'));fn=lambda t:'-'.join('%x'%ord(c) for c in t)
sets=sys.argv[1].split(',');out=sys.argv[2]
done=set()
if os.path.exists(out):
    for l in open(out): d=json.loads(l);done.add((d['set'],d['file']))
with open(out,'a') as o:
    for t in plan:
        for st in sets:
            f=fn(t)+'.mp3';p={'new':'out_v2/','old':'../../web/audio/caracteres/','raw':'raw/'}[st]+f
            if (st,f) in done: continue
            o.write(json.dumps({'set':st,'file':f,'text':t,'asr':tr(p)},ensure_ascii=False)+'\n');o.flush()
