# genera site/ejemplos.js desde audio_gen/oraciones.txt con pinyin (pypinyin + jieba + correcciones)
import re,json,jieba,logging
jieba.setLogLevel(logging.ERROR)
from pypinyin import pinyin, Style, load_phrases_dict
WORDS=['怎么样','出租车','电影院','服务员','天安门','好朋友','男朋友','女孩子','男孩子','王老师','王先生','对不起','没关系','不用谢','听不懂','听得懂','慢点儿','快点儿','哪儿','玩儿','这儿','门口','星期日','星期天','星期一','星期三','星期五','星期六','星期几','面条','鸡蛋','鸡肉','牛肉','牛奶','苹果','水果','米饭','手机','飞机','电脑','电视','电影','电话','商店','饭店','书店','医院','学校','大学','房间','房子','时候','时间','小时','分钟','上午','下午','中午','晚上','早上','以后','前面','后面','外面','左边','右边','旁边','北边','东边','西边','那边','下雨','下雪','起床','睡觉','跑步','走路','打球','开门','出门','上课','下课','生日','生病','生气','休息','认识','知道','喜欢','漂亮','高兴','工作','学习','汉语','汉字','英语','中文','中国','北京','外国人','阿根廷人','一起','一下','一样','一些','一点儿','多少','什么','怎么','这个','那个','哪个','衣服','东西','名字','朋友','学生','同学','老师','先生','医生','客人','孩子','儿子','女儿','爸爸','妈妈','哥哥','姐姐','弟弟','妹妹','奶奶','谢谢','桌子','椅子','杯子','问题','好听','好吃','好看','好喝','天气','今天','明天','昨天','今年','明年','现在','安全','以后','还是']
for w in WORDS: jieba.add_word(w,freq=200000)
NEU={'爸爸':'bàba','妈妈':'māma','哥哥':'gēge','姐姐':'jiějie','弟弟':'dìdi','妹妹':'mèimei','奶奶':'nǎinai','谢谢':'xièxie','儿子':'érzi','孩子':'háizi','女孩子':'nǚháizi','男孩子':'nánháizi','桌子':'zhuōzi','椅子':'yǐzi','杯子':'bēizi','房子':'fángzi','朋友':'péngyou','好朋友':'hǎo péngyou','男朋友':'nán péngyou','先生':'xiānsheng','王先生':'Wáng xiānsheng','学生':'xuésheng','认识':'rènshi','时候':'shíhou','衣服':'yīfu','喜欢':'xǐhuan','漂亮':'piàoliang','名字':'míngzi','东西':'dōngxi','什么':'shénme','怎么':'zěnme','怎么样':'zěnmeyàng','这个':'zhège','那个':'nàge','哪个':'nǎge','多少':'duōshao','休息':'xiūxi','关系':'guānxi','没关系':'méi guānxi','知道':'zhīdao','晚上':'wǎnshang','早上':'zǎoshang','对不起':'duìbuqǐ','听不懂':'tīng bu dǒng','听得懂':'tīng de dǒng','不用谢':'búyòng xiè','还是':'háishi','王老师':'Wáng lǎoshī','哪儿':'nǎr','这儿':'zhèr','玩儿':'wánr','快点儿':'kuài diǎnr','慢点儿':'màn diǎnr','一点儿':'yìdiǎnr','一起':'yìqǐ','一下':'yíxià','一样':'yíyàng','一些':'yìxiē','女儿':"nǚ'ér",'天安门':"Tiān'ānmén",'北京':'Běijīng','中国':'Zhōngguó','汉语':'Hànyǔ','汉字':'Hànzì','英语':'Yīngyǔ','中文':'Zhōngwén','外国人':'wàiguórén','阿根廷人':'Āgēntíngrén','睡觉':'shuìjiào','小王':'Xiǎo Wáng','王明':'Wáng Míng','星期日':'xīngqīrì','星期天':'xīngqītiān','星期一':'xīngqīyī','星期三':'xīngqīsān','星期五':'xīngqīwǔ','星期六':'xīngqīliù','星期几':'xīngqī jǐ','服务员':'fúwùyuán','门口':'ménkǒu','长':'cháng','了':'le','的':'de','吗':'ma','呢':'ne','吧':'ba','啊':'a','们':'men','个':'ge','得':'de','觉':'jiào','还':'hái'}
NEU.update({'我们':'wǒmen','你们':'nǐmen','他们':'tāmen','她们':'tāmen','孩子们':'háizimen','没有':'méiyǒu','男人':'nánrén','慢慢':'mànmàn','一个':'yí ge','这些':'zhèxiē','那些':'nàxiē','以后':'yǐhòu','下面':'xiàmian','前面':'qiánmiàn','后面':'hòumiàn','外面':'wàimiàn','星期':'xīngqī','谁':'shéi','小时候':'xiǎoshíhou','晚安':"wǎn'ān",'音乐':'yīnyuè','下个':'xià ge','都':'dōu','吃饭':'chīfàn','做饭':'zuòfàn','回家':'huíjiā','开车':'kāichē','打电话':'dǎ diànhuà','说得对':'shuō de duì'})
for w in ['音乐','小狗','小猫','白色','红色','出去','进来','进去','回来','吃饭','做饭','回家','开车','一百','二十','十八','五十','八十','二零二六','一百零八','手机','小时候','晚安','电影票','汉语课']: WORDS.append(w)
MARK={'ā':1,'á':2,'ǎ':3,'à':4,'ē':1,'é':2,'ě':3,'è':4,'ī':1,'í':2,'ǐ':3,'ì':4,'ō':1,'ó':2,'ǒ':3,'ò':4,'ū':1,'ú':2,'ǔ':3,'ù':4,'ǖ':1,'ǘ':2,'ǚ':3,'ǜ':4}
def tone_of(s):
    for ch in s:
        if ch in MARK: return MARK[ch]
    return 0
PUN={'，':', ','。':'. ','？':'? ','！':'! ','、':', '}
NUM=set('零一二三四五六七八九十百两')
DICT=set(k for k in NEU if len(k)>1)|set(w for w in WORDS if len(w)>1)
MAXL=max(len(w) for w in DICT)
def convert(sent):
    hz=[ch for ch in sent if '\u4e00'<=ch<='\u9fff']
    base=[x[0] for x in pinyin(''.join(hz),style=Style.TONE)]
    # overrides por carácter
    for k,ch in enumerate(hz):
        if ch in ('了','的','吗','呢','吧','们','个','得','啊','还','觉','长','谁','都'):
            base[k]={'啊':'a'}.get(ch,NEU.get(ch,base[k]))
        if ch=='觉' and not (k>0 and hz[k-1]=='睡'): base[k]='jiào'
    # sandhi 一 / 不
    for k,ch in enumerate(hz):
        nx=base[k+1] if k+1<len(hz) else None; nc=hz[k+1] if k+1<len(hz) else None; pc=hz[k-1] if k>0 else None
        if ch=='一':
            if nx is None or nc in ('月','号') or pc in ('期','十','第','零') or (nc in NUM and nc!='百'): base[k]='yī'
            elif nc=='个' or tone_of(nx)==4: base[k]='yí'
            elif tone_of(nx) in (1,2,3): base[k]='yì'
        if ch=='不':
            base[k]='bú' if (nx and tone_of(nx)==4) else 'bù'
    # agrupar en palabras (máxima coincidencia) recorriendo la oración con puntuación
    out='';k=0;idx=0;s=sent
    while idx<len(s):
        ch=s[idx]
        if not ('\u4e00'<=ch<='\u9fff'):
            out=out.rstrip()+PUN.get(ch,ch);idx+=1;continue
        m=1
        for L in range(min(MAXL,len(s)-idx),1,-1):
            if s[idx:idx+L] in DICT: m=L;break
        if m==1 and ch in NUM:  # números seguidos
            while idx+m<len(s) and s[idx+m] in NUM and not (s[idx+m]=='两'): m+=1
            if m>1 and s[idx:idx+m][-1]=='一' and False: pass
        w=s[idx:idx+m]
        sy=base[k:k+m]
        if w in NEU and w not in ('都','个','了','的','吗','呢','吧','们','得','啊','还','觉','长','谁'):
            wp=NEU[w]
            # respetar sandhi calculado para 一/不 dentro de NEU con número
        else:
            parts=[];
            for q,y in enumerate(sy):
                if w[q]=='儿' and q>0 and w[q-1] in '哪这那点玩': parts[-1]+='r';continue
                if q>0 and y[0] in 'aāáǎàoōóǒòeēéěè': y="'"+y
                parts.append(y)
            wp=(' '.join(x.lstrip("'") for x in parts)) if (all(ch in NUM for ch in w) and '零' in w) else ''.join(parts)
        if out and not out.endswith(' '): out+=' '
        out+=wp;idx+=m;k+=m
    out=re.sub(r'\s+',' ',out).strip()
    out=re.sub(r'(^|[.?!] )([a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ])',lambda mm:mm.group(1)+mm.group(2).upper(),out)
    return out
data={}
for line in open('oraciones.txt',encoding='utf-8'):
    line=line.strip()
    if not line: continue
    parts=line.split('|');h=parts[0];L=[]
    for p in parts[1:]:
        zh,es=p.split('/',1)
        assert h in zh,(h,zh)
        L.append([zh,convert(zh),es])
    data[h]=L
js='/* Tres oraciones de ejemplo por carácter: [hanzi, pinyin, español]. Generado desde audio_gen/oraciones.txt (build_ejemplos.py) */\nwindow.HSK_EJEMPLOS = '+'{\n'+',\n'.join(json.dumps(h,ensure_ascii=False)+':'+json.dumps(v,ensure_ascii=False,separators=(',',':')) for h,v in data.items())+'\n}'+';\n'
open('../fuentes/ejemplos.js','w',encoding='utf-8').write(js)
for h,L in data.items(): print(h,' | '.join(x[0]+' '+x[1] for x in L))
