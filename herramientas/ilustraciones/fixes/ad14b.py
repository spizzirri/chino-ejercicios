from pathlib import Path
RAIZ = Path(__file__).resolve().parents[3]
# lámina antes/después: por carácter 4 imágenes (antes con/sin trazos | después con/sin trazos)
import sys,io,cairosvg
from PIL import Image,ImageDraw,ImageFont
chars=sys.argv[2];T=int(sys.argv[3]) if len(sys.argv)>3 else 200;d=str(RAIZ)+'/samples_v7/svg_p14b/'
fz=ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc',24);fs=ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc',17)
cols=2;rows=(len(chars)+cols-1)//cols;CW=4*T+50;CH=T+40
im=Image.new('RGB',(cols*CW+20,rows*CH+40),'white');dr=ImageDraw.Draw(im)
dr.text((10,6),'Cada fila: ANTES con / sin trazos  |  DESPUÉS con / sin trazos',font=fs,fill='#444')
for j,ch in enumerate(chars):
  n=''.join('%x'%ord(c) for c in ch);x=10+(j%cols)*CW;y=34+(j//cols)*CH
  for k,s in enumerate(['_a','_ah','_d','_dh']):
    t=Image.open(io.BytesIO(cairosvg.svg2png(url=d+n+s+'.svg',output_width=T,output_height=T))).convert('RGBA');im.paste(t,(x+k*(T+4)+(18 if k>1 else 0),y),t)
  dr.text((x,y+T+4),'%d. %s'%(j+1,ch),font=fz,fill='#111');dr.text((x+2*T+26,y+T+8),'después →',font=fs,fill='#2E7D32')
im.save(sys.argv[1]);print('ok')