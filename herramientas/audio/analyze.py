import json,re,csv,subprocess,sys
from pypinyin import pinyin, lazy_pinyin, Style
D=json.loads(subprocess.run(['node','-e',"global.window={};require('../fuentes/data.js');console.log(JSON.stringify(window.HSK_CARACTERES.map(d=>[d.h,d.p])))"],capture_output=True,text=True).stdout)
P=dict(D)
TM={'ā':'a1','á':'a2','ǎ':'a3','à':'a4','ē':'e1','é':'e2','ě':'e3','è':'e4','ī':'i1','í':'i2','ǐ':'i3','ì':'i4','ō':'o1','ó':'o2','ǒ':'o3','ò':'o4','ū':'u1','ú':'u2','ǔ':'u3','ù':'u4','ǖ':'v1','ǘ':'v2','ǚ':'v3','ǜ':'v4'}
def num(p):
    t='5';o=''
    for c in p.strip().lower():
        if c in TM: o+=TM[c][0];t=TM[c][1]
        elif c=='ü': o+='v'
        else: o+=c
    return o+t
DG='零一二三四五六七八九'
def cnum(m):
    n=m.group(0)
    if len(n)==4: return ''.join(DG[int(c)] for c in n)
    v=int(n)
    if v<10: return DG[v]
    if v<20: return '十'+(DG[v%10] if v%10 else '')
    if v<100: return DG[v//10]+'十'+(DG[v%10] if v%10 else '')
    if v%100==0 and v<1000: return DG[v//100]+'百'
    return ''.join(DG[int(c)] for c in n)
hz=lambda s:''.join(re.findall(r'[\u4e00-\u9fff]',re.sub(r'\d+',cnum,s)))
def t3(s): return [x if x[-1].isdigit() else x+'5' for x in lazy_pinyin(s,style=Style.TONE3,neutral_tone_with_five=True,v_to_u=False)]

def judge(t,asr):
    a=hz(asr)
    if len(t)==1:
        exp=num(P[t]);cands=set()
        for ch in a[:2]:
            for r in pinyin(ch,style=Style.TONE3,heteronym=True,neutral_tone_with_five=True)[0]: cands.add(r if r[-1].isdigit() else r+'5')
        f=lambda c:c.replace('v','u') if c[0] in 'jqxy' else c
        exp_n=f(exp);cands={f(c) for c in cands}
        return exp,' '.join(sorted(cands)),('ok' if exp_n in cands else ('tono' if exp_n[:-1] in {c[:-1] for c in cands} else 'NO'))
    exp=' '.join(t3(hz(t)));ap=' '.join(t3(a));ns=lambda s:re.sub(r'\d','',s)
    return exp,ap,('ok' if hz(t)==a else ('ok-pinyin' if exp==ap else ('tono' if ns(exp)==ns(ap) else 'NO')))
RANK={'ok':0,'ok-pinyin':1,'tono':2,'NO':3}
if __name__=='__main__':
    plan=json.load(open('plan_v2.json'))
    rows=[json.loads(l) for f in sys.argv[1].split(',') for l in open(f) if l.strip()]
    best={}
    for d in rows:
        st=d['set'].split('_')[0];key=(st,d['file'])
        e,ap,m=judge(d['text'],d['asr'])
        if key not in best or RANK[m]<RANK[best[key][6]]: best[key]=[st,d['file'],d['text'],d['asr'],e,ap,m,plan[d['text']][0]]
    out=list(best.values());stats={}
    for o in out:
        k=(o[0],'char' if len(o[2])==1 else 'ej');stats.setdefault(k,{});stats[k][o[6]]=stats[k].get(o[6],0)+1
    with open(sys.argv[2],'w',newline='') as f:
        w=csv.writer(f);w.writerow(['set','file','expected','asr','expected_pinyin','asr_pinyin','match','source']);w.writerows(out)
    for k in sorted(stats): print(k,stats[k])
