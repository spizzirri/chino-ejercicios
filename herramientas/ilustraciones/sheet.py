from pathlib import Path
RAIZ = Path(__file__).resolve().parents[2]
import cairosvg, json, io, sys
from PIL import Image, ImageDraw, ImageFont
d=str(RAIZ)+'/sheets_v6/'
L=json.load(open(d+'labels.json'))
fz=ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc',26)
fs=ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc',18)
# uso: sheet.py nombre desde hasta [cols] [hide]
name=sys.argv[1];a=int(sys.argv[2]);b=int(sys.argv[3]);cols=int(sys.argv[4]) if len(sys.argv)>4 else 6;hide=len(sys.argv)>5
T=300;idx=list(range(a,b+1));rows=(len(idx)+cols-1)//cols
im=Image.new('RGB',(cols*(T+16)+16,rows*(T+70)+16),'#FDF5E6');dr=ImageDraw.Draw(im)
for j,i in enumerate(idx):
    png=cairosvg.svg2png(url=d+'svg/%03d%s.svg'%(i,'_hide' if hide else ''),output_width=T,output_height=T)
    t=Image.open(io.BytesIO(png)).convert('RGBA');x=16+(j%cols)*(T+16);y=16+(j//cols)*(T+70)
    im.paste(t,(x,y),t);dr.text((x+4,y+T+2),'%d %s %s'%(i,L[i][0],L[i][1]),font=fz,fill='#222');dr.text((x+4,y+T+36),L[i][2][:34],font=fs,fill='#666')
im.save(d+name+'.png');print('ok',name,len(idx))
