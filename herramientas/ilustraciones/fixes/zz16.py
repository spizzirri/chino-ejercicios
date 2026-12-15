from pathlib import Path
RAIZ = Path(__file__).resolve().parents[3]
import sys,io,cairosvg
from PIL import Image
chars=sys.argv[2];T=330;d=str(RAIZ)+'/samples_v7/svg_p16/'
im=Image.new('RGB',(4*(T+6),((len(chars)*2+3)//4)*(T+6)),'white')
k=0
for ch in chars:
  n=''.join('%x'%ord(c) for c in ch)
  for s in ['_d','_dh']:
    t=Image.open(io.BytesIO(cairosvg.svg2png(url=d+n+s+'.svg',output_width=T,output_height=T))).convert('RGBA');im.paste(t,((k%4)*(T+6),(k//4)*(T+6)),t);k+=1
im.save(sys.argv[1])