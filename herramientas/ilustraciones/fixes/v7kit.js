// Kit v7: helpers compartidos para las escenas nuevas (fixes/v7_*.js)
const L=require('../lib.js');const {lg,rg,shadow,spark,heart,cloud,sun,ground,floor,head,f,uid,drop}=L;
const ln=(d,c,w,o)=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+(w||3)+'" fill="none" stroke-linecap="round" stroke-linejoin="round"'+(o?' opacity="'+o+'"':'')+'/>';
const P=(d,c,o)=>'<path d="'+d+'" fill="'+c+'"'+(o!=null?' opacity="'+o+'"':'')+'/>';
const C=(x,y,r,c,o)=>'<circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+f(r)+'" fill="'+c+'"'+(o!=null?' opacity="'+o+'"':'')+'/>';
const E=(x,y,rx,ry,c,o,rot)=>'<ellipse cx="'+f(x)+'" cy="'+f(y)+'" rx="'+f(rx)+'" ry="'+f(ry)+'" fill="'+c+'"'+(o!=null?' opacity="'+o+'"':'')+(rot?' transform="rotate('+rot+' '+f(x)+' '+f(y)+')"':'')+'/>';
const R=(x,y,w,h,rx,c,o)=>'<rect x="'+f(x)+'" y="'+f(y)+'" width="'+f(w)+'" height="'+f(h)+'" rx="'+rx+'" fill="'+c+'"'+(o!=null?' opacity="'+o+'"':'')+'/>';
const D=s=>'<defs>'+s+'</defs>';
const SK='#FFD7B5',SK2='#F2AE86';
const star=(x,y,r,c)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*0.45:r;d+=(i?'L':'M')+f(x+Math.cos(a)*rr)+' '+f(y+Math.sin(a)*rr);}return '<path d="'+d+'Z" fill="'+c+'"/>';};
const pts=a=>a.map(p=>f(p[0])+' '+f(p[1])).join(' L');
// figura de cuerpo completo: o={h:[x,y],r,sh:[x,y],hp:[x,y],sw, la:[[codo],[mano]], ra, ll:[[rodilla],[pie]], rl,
//   shirt,pants,dress,shoes,skin,ho:{opciones de head()}, prof:1|-1 (perfil), pho:{opciones phead}, kid}
function fig(o){const r=o.r,sw=o.sw||r*1.25,aw=o.aw||r*0.5,lw=o.lw||r*0.62,skin=o.skin||SK,shirt=o.shirt||'#4A7FC1',pants=o.pants||'#3B3F5C',shoes=o.shoes||'#2B2B2B';let s='';
 const [sx,sy]=o.sh,[hx,hy]=o.hp;const lsh=[sx-sw*0.82,sy+aw*0.45],rsh=[sx+sw*0.82,sy+aw*0.45],lhp=[hx-sw*0.42,hy],rhp=[hx+sw*0.42,hy];
 const leg=(hp,k)=>{if(!k)return '';const [kn,ft]=k;let t='';
   if(o.dress)t+=ln('M'+pts([hp,kn,ft]),skin,lw*0.8);else t+=ln('M'+pts([hp,kn,ft]),pants,lw)+ln('M'+pts([kn,ft]),pants,lw);
   if(o.socks)t+=ln('M'+pts([[ft[0]+(kn[0]-ft[0])*0.18,ft[1]+(kn[1]-ft[1])*0.18],ft]),o.socks,lw*0.85);
   const dir=o.fdir!=null?o.fdir:(ft[0]>=hx?1:-1);t+=E(ft[0]+dir*lw*0.45,ft[1]+lw*0.18,lw*0.95,lw*0.5,shoes);return t;};
 const arm=(sh,a)=>{if(!a)return '';const [el,hd]=a;return ln('M'+pts([sh,el]),o.sleeve||shirt,aw*1.12)+ln('M'+pts([el,hd]),o.short?skin:(o.sleeve||shirt),aw)+(o.short?'':ln('M'+pts([[el[0]+(hd[0]-el[0])*0.72,el[1]+(hd[1]-el[1])*0.72],hd]),skin,aw*0.9))+C(hd[0],hd[1],aw*0.82,skin);};
 s+=leg(lhp,o.ll)+leg(rhp,o.rl);
 if(o.backArm)s+=arm(o.backArm==='l'?lsh:rsh,o.backArm==='l'?o.la:o.ra);
 // torso
 const tw=sw*0.95,bw=sw*(o.dress?0.7:0.62);
 s+=P('M'+f(sx-tw)+' '+f(sy+aw*0.9)+' Q'+f(sx-tw)+' '+f(sy-aw*0.15)+' '+f(sx-tw*0.55)+' '+f(sy-aw*0.15)+' L'+f(sx+tw*0.55)+' '+f(sy-aw*0.15)+' Q'+f(sx+tw)+' '+f(sy-aw*0.15)+' '+f(sx+tw)+' '+f(sy+aw*0.9)+' L'+f(hx+bw)+' '+f(hy+4)+' L'+f(hx-bw)+' '+f(hy+4)+'Z',shirt);
 if(o.dress){const ky=((o.ll?o.ll[0][1]:hy+60)+(o.rl?o.rl[0][1]:hy+60))/2;const hw=o.hem||sw*1.25;s+=P('M'+f(hx-bw)+' '+f(hy-2)+' L'+f(hx+bw)+' '+f(hy-2)+' L'+f(hx+hw)+' '+f(ky+6)+' Q'+f(hx)+' '+f(ky+16)+' '+f(hx-hw)+' '+f(ky+6)+'Z',o.dress);}
 else s+=P('M'+f(hx-bw)+' '+f(hy-4)+' L'+f(hx+bw)+' '+f(hy-4)+' L'+f(hx+bw+2)+' '+f(hy+lw*0.7)+' L'+f(hx-bw-2)+' '+f(hy+lw*0.7)+'Z',pants);
 if(o.tie)s+=P('M'+f(sx)+' '+f(sy-aw*0.1)+' l'+f(-r*0.14)+' '+f(r*0.3)+' l'+f(r*0.14)+' '+f(r*1.2)+' l'+f(r*0.14)+' '+f(-r*1.2)+'Z',o.tie);
 if(o.collar)s+=P('M'+f(sx-r*0.4)+' '+f(sy-aw*0.15)+' L'+f(sx)+' '+f(sy+r*0.45)+' L'+f(sx+r*0.4)+' '+f(sy-aw*0.15)+'Z',o.collar);
 if(o.backArm!=='l')s+=arm(lsh,o.la);if(o.backArm!=='r')s+=arm(rsh,o.ra);
 // cuello y cabeza
 const nx=o.h[0],ny=o.h[1]+r*0.8;s+=ln('M'+f(nx)+' '+f(ny)+' L'+f(sx)+' '+f(sy),SK2,r*0.62);
 s+=o.prof?phead(o.h[0],o.h[1],r,o.prof,o.pho||{}):head(o.h[0],o.h[1],r,o.ho||{});
 if(o.extraHead)s+=o.extraHead;return s;}
// cabeza de perfil / tres cuartos
function phead(x,y,r,dir,o){o=o||{};const id=uid('ph');const hair=o.hair||'#4A2F22';const X=a=>f(x+dir*a*r),Y=b=>f(y+b*r);let s=D(rg(id,SK,SK2,dir>0?.6:.4,.35,.85));
 s+=C(x,y,r,'url(#'+id+')')+C(+X(o.three?-0.92:-0.2),+Y(0.12),r*0.2,SK2)+C(+X(o.three?-0.92:-0.2),+Y(0.12),r*0.1,'#E9A07A');
 s+=C(+X(0.96),+Y(0.18),r*0.17,SK);
 s+='<path d="M'+X(0.8)+' '+Y(-0.5)+' Q'+X(0.45)+' '+Y(-1.12)+' '+X(0)+' '+Y(-1.06)+' Q'+X(-1.12)+' '+Y(-1.0)+' '+X(-1.05)+' '+Y(0.05)+' Q'+X(-1.05)+' '+Y(0.5)+' '+X(-0.8)+' '+Y(0.62)+' L'+X(o.three?-0.62:-0.4)+' '+Y(0.15)+' Q'+X(-0.1)+' '+Y(-0.32)+' '+X(0.25)+' '+Y(-0.36)+' Q'+X(0.55)+' '+Y(-0.32)+' '+X(0.8)+' '+Y(-0.5)+'Z" fill="'+hair+'"/>';
 if(o.bun)s+=C(+X(-0.8),+Y(-0.7),r*0.4,hair);
 const eye=(ex,big)=>big?C(+X(ex),+Y(0.02),r*0.2,'#fff')+C(+X(ex+0.05),+Y(0.04),r*0.13,'#2b2b2b')+C(+X(ex+0.08),+Y(-0.02),r*0.05,'#fff'):(o.eyes==='smile'?ln('M'+X(ex-0.14)+' '+Y(0.06)+' Q'+X(ex)+' '+Y(-0.12)+' '+X(ex+0.14)+' '+Y(0.06),'#2b2b2b',r*0.08):C(+X(ex),+Y(0.02),r*0.13,'#2b2b2b')+C(+X(ex+0.05),+Y(-0.03),r*0.05,'#fff'));
 const big=o.eyes==='wide';s+=eye(0.5,big)+(o.three?eye(0.02,big):'');
 s+=ln('M'+X(0.3)+' '+Y(-0.32)+' L'+X(0.68)+' '+Y(o.brows==='up'?-0.44:-0.36)+(o.three?' M'+X(-0.18)+' '+Y(-0.42)+' L'+X(0.14)+' '+Y(-0.36):''),hair,r*0.08);
 s+=E(+X(o.three?0.35:0.22),+Y(0.42),r*0.17,r*0.1,'#F58FA8',.65);
 const mx=+X(o.three?0.32:0.6),my=+Y(0.52);
 if(o.mouth==='o')s+=E(mx,my,r*0.12,r*0.15,'#8A2E3B');
 else if(o.mouth==='grin')s+='<path d="M'+f(mx-r*0.2)+' '+f(my-r*0.06)+' h'+f(r*0.4)+' q0 '+f(r*0.26)+' '+f(-r*0.2)+' '+f(r*0.26)+' q'+f(-r*0.2)+' 0 '+f(-r*0.2)+' '+f(-r*0.26)+'Z" fill="#8A2E3B"/>';
 else s+=ln('M'+f(mx-r*0.18)+' '+f(my)+' q'+f(r*0.18)+' '+f(r*0.16)+' '+f(r*0.36)+' 0','#7a3a2a',r*0.07);
 if(o.glasses)s+=C(+X(0.5),+Y(0.02),r*0.24,'none')+ln('M'+X(0.26)+' '+Y(0.02)+' a'+f(r*0.24)+' '+f(r*0.24)+' 0 1 0 '+f(r*0.48*dir)+' 0 a'+f(r*0.24)+' '+f(r*0.24)+' 0 1 0 '+f(-r*0.48*dir)+' 0',o.glasses,r*0.06);
 return s;}
function bubble(x,y,w,h,tx,ty){return R(x,y,w,h,h/2,'#fff')+P('M'+(tx-8)+' '+(y+h-2)+' L'+tx+' '+ty+' L'+(tx+10)+' '+(y+h-2)+'Z','#fff');}
function qmark(x,y,s,c){return '<path d="M'+f(x-s*0.5)+' '+f(y-s*0.4)+' C'+f(x-s*0.5)+' '+f(y-s*1.1)+' '+f(x+s*0.55)+' '+f(y-s*1.1)+' '+f(x+s*0.5)+' '+f(y-s*0.45)+' C'+f(x+s*0.45)+' '+f(y-s*0.05)+' '+x+' '+f(y)+' '+x+' '+f(y+s*0.35)+'" stroke="'+c+'" stroke-width="'+f(s*0.28)+'" fill="none" stroke-linecap="round"/><circle cx="'+x+'" cy="'+f(y+s*0.8)+'" r="'+f(s*0.16)+'" fill="'+c+'"/>';}
function excl(x,y,s,c){return ln('M'+x+' '+f(y-s)+' L'+x+' '+f(y+s*0.3),c,s*0.3)+C(x,y+s*0.75,s*0.17,c);}
function grass(y,c1,c2){return ground(y,c1,c2);}
module.exports={L,lg,rg,shadow,spark,heart,cloud,sun,ground,floor,head,f,uid,drop,ln,P,C,E,R,D,SK,SK2,star,fig,phead,bubble,qmark,excl,pts};
