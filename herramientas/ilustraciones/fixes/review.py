# python3 review.py dir out_prefix  -> sheets of 5 chars: top with strokes, bottom without
import sys,os,io,cairosvg
from PIL import Image
d,pre=sys.argv[1],sys.argv[2]
chars=[f[:-4] for f in sorted(os.listdir(d)) if f.endswith('.svg') and not f.endswith('_hide.svg')]
if len(sys.argv)>3: chars=[c for c in sys.argv[3] if c in chars]
T=200
for k in range(0,len(chars),5):
  sub=chars[k:k+5];W=Image.new('RGB',(5*T+20,2*T+10),'white')
  for j,c in enumerate(sub):
    for row,suf in enumerate(['','_hide']):
      im=Image.open(io.BytesIO(cairosvg.svg2png(url=os.path.join(d,c+suf+'.svg'),output_width=T,output_height=T))).convert('RGBA');W.paste(im,(j*(T+4),row*(T+10)),im)
  W.save('%s%d.png'%(pre,k//5));print(pre+str(k//5),''.join(sub))
