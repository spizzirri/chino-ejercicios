from pathlib import Path
RAIZ = Path(__file__).resolve().parents[3]
# antes/después 狗: arriba con trazos, abajo sin trazos
import io,sys,cairosvg
from PIL import Image,ImageDraw,ImageFont
d=str(RAIZ)+'/samples_v7/svg_v7_p12/';T=360
fz=ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc',24)
W=Image.new('RGB',(2*T+30,2*T+70),'white');dr=ImageDraw.Draw(W)
for col,(lab,b) in enumerate([('antes','antes'),('después','despues')]):
  for row,suf in enumerate(['','_hide']):
    im=Image.open(io.BytesIO(cairosvg.svg2png(url=d+b+suf+'.svg',output_width=T,output_height=T))).convert('RGBA');W.paste(im,(10+col*(T+10),40+row*(T+10)),im)
  dr.text((10+col*(T+10),5),'狗 '+lab+(' (arriba con trazos, abajo sin)' if col==0 else ''),font=fz,fill='#222')
W.save(sys.argv[1]);print('ok')
