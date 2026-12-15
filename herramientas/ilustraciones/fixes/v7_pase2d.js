// v7 pase 2 (D): tarjetas con objeto chico y fondo vacío -> se les agrega escena completa (pared, mueble/suelo, sombra, utilería)
// conservando el objeto original (ya calzado sobre los trazos). Tabla: [tema, y de apoyo, x centro, semiancho]
const K=require('./v7kit.js');const {lg,rg,shadow,spark,heart,cloud,sun,ground,floor,head,f,drop,ln,P,C,E,R,D,SK,SK2,star}=K;
const OLD={};for(const m of ['../approved10.js','../batch1.js','../batch2.js','../batch3.js','../batch4.js'])Object.assign(OLD,require(m));
const win=(x,y,w,h)=>R(x-6,y-6,w+12,h+12,6,'#fff')+R(x,y,w,h,3,'#BFE6FF')+ln('M'+(x+w/2)+' '+y+' V'+(y+h)+' M'+x+' '+(y+h/2)+' H'+(x+w),'#fff',5);
const plant=(x,y)=>R(x-16,y-30,32,30,6,'#C2703D')+E(x,y-46,14,24,'#4CAF50')+E(x-14,y-40,10,20,'#66BB6A',null,-30)+E(x+14,y-40,10,20,'#66BB6A',null,30);
const frame=(x,y)=>R(x,y,64,50,4,'#A1887F')+R(x+6,y+6,52,38,2,'#E3F2FD')+P('M'+(x+6)+' '+(y+44)+' l18 -18 l12 10 l10 -8 l12 16Z','#81C784')+C(x+44,y+16,5,'#FFD54F');
const shelf=(x,y)=>R(x,y,90,8,3,'#8D6E63')+R(x+8,y-26,16,26,4,'#EF9A9A')+R(x+30,y-34,18,34,4,'#90CAF9')+R(x+54,y-22,26,22,10,'#FFE082');
const board=(x,y)=>R(x,y,110,64,6,'#8D6E63')+R(x+6,y+6,98,52,3,'#2E7D32')+ln('M'+(x+18)+' '+(y+24)+' h50 M'+(x+18)+' '+(y+40)+' h34','#fff',3,.7);
const tiles=(y1,y2)=>{let s='';for(let x=0;x<=400;x+=40)s+='M'+x+' '+y1+' V'+y2+' ';for(let y=y1;y<=y2;y+=40)s+='M0 '+y+' H400 ';return R(0,y1,400,y2-y1,0,'#fff',.35)+ln(s,'#fff',2,.6);};
const table=(y,cx,w,c1,c2)=>{const x1=Math.max(-10,cx-w),x2=Math.min(410,cx+w);return R(0,y+40,400,400-y-40,0,'#E8C9A0')+ln('M0 '+(y+40)+' H400','#D2AE7E',5)+ln('M'+(x1+20)+' '+(y+14)+' V400 M'+(x2-20)+' '+(y+14)+' V400','#6D4C41',10)+R(x1,y,x2-x1,16,6,c1||'#A86F44')+R(x1+6,y+16,x2-x1-12,10,3,c2||'#8D5B3A');};
function back(t,y,cx,w){
 if(t==='kitchen')return tiles(30,y)+win(30,40,74,60)+shelf(296,96)+R(0,y,400,400-y,0,'#B0BEC5')+R(0,y,400,14,4,'#ECEFF1')+R(0,y+14,400,8,0,'#90A4AE')+ln('M100 '+(y+40)+' V400 M300 '+(y+40)+' V400','#90A4AE',3)+C(130,y+60,5,'#78909C')+C(270,y+60,5,'#78909C');
 if(t==='table')return win(30,40,74,60)+frame(306,46)+table(y,cx,Math.max(w*1.5,140));
 if(t==='desk')return board(274,36)+R(30,40,60,74,4,'#FFF8E1')+ln('M40 60 h40 M40 76 h30 M40 92 h36','#B0BEC5',3)+table(y,cx,Math.max(w*1.5,150),'#C98B52','#A86F44');
 if(t==='room')return frame(30,46)+plant(360,y)+R(0,y,400,400-y,0,'#E8C9A0')+ln('M0 '+y+' H400','#D2AE7E',6)+E(cx,y+30,w*1.4,16,'#E57373',.35);
 if(t==='shop')return R(0,30,400,26,0,'#EF5350')+ln('M0 56 q20 14 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0','#fff',6)+shelf(20,130)+shelf(290,130)+R(0,y,400,400-y,0,'#D7CCC8')+R(0,y,400,12,3,'#A1887F');
 if(t==='work')return R(0,40,400,8,0,'#A1887F')+ln('M30 48 v40 M60 48 v30 M340 48 v36 M370 48 v26','#757575',4)+R(22,88,16,20,3,'#FFB300')+R(334,84,12,22,3,'#E53935')+table(y,cx,Math.max(w*1.5,160),'#BCAAA4','#8D6E63');
 if(t==='out')return cloud(70,54,.4)+cloud(330,80,.32)+ground(y)+R(340,y-64,12,64,4,'#8D6E63')+C(346,y-80,26,'#66BB6A')+C(330,y-66,16,'#4CAF50')+P('M50 '+(y+20)+' q6 -12 12 0Z','#FFB7D5');
 if(t==='snow')return cloud(320,60,.4)+'<path d="M0 '+y+' Q200 '+(y-24)+' 400 '+y+' V400 H0Z" fill="#F5F9FC"/>'+'<path d="M0 '+(y+30)+' Q200 '+(y+10)+' 400 '+(y+34)+' V400 H0Z" fill="#E3EEF6"/>'+P('M330 '+y+' L350 '+(y-70)+' L370 '+y+'Z','#2E7D32')+P('M336 '+(y-30)+' L350 '+(y-90)+' L364 '+(y-30)+'Z','#388E3C');
 if(t==='wall')return frame(30,46)+R(0,y,400,400-y,0,'#E8C9A0')+ln('M0 '+y+' H400','#D2AE7E',6)+R(150,y-16,100,16,4,'#8D6E63')+plant(360,y);
 return '';}
const T={
 '少':['kitchen',294,200,70],'贵':['shop',300,200,80],'白':['kitchen',300,200,60],'红':['room',300,200,70],'真':['desk',300,200,90],'错':['desk',318,200,90],
 '没':['room',300,210,80],'有':['room',310,200,70],'读':['desk',300,200,100],'写':['desk',322,210,90],'学':['desk',320,200,90],
 '吃':['table',300,210,90],'喝':['table',312,200,70],'买':['shop',320,200,80],'能':['room',304,200,80],'喜':['room',316,200,80],'请':['table',322,200,80],
 '问':['room',330,200,80],'打':['work',300,200,110],'给':['room',322,200,80],'用':['work',320,200,100],'穿':['room',320,200,80],
 '零':['snow',330,200,80],'日':['out',344,200,90],'期':['wall',334,200,80],'点':['room',318,200,80],'分':['kitchen',312,200,90],'钟':['out',330,200,80],
 '岁':['table',300,200,90],'半':['kitchen',322,200,80],'钱':['table',322,200,90],'块':['table',300,200,90],'杯':['table',310,200,70],'些':['table',310,200,90],
 '北':['table',322,200,80],'面':['table',322,200,90],'电':['room',320,200,80],'脑':['desk',320,200,90],'衣':['room',320,200,90],'服':['room',322,200,90],
 '饭':['table',322,200,80],'米':['kitchen',322,200,80],'茶':['table',300,200,90],'菜':['kitchen',300,200,80],'蛋':['kitchen',300,200,80],'色':['desk',322,200,90]};
const S={};
for(const h in T){const o=OLD[h];if(!o)throw new Error('sin escena vieja '+h);const [t,y,cx,w]=T[h];S[h]={bg:o.bg,defs:o.defs,art:back(t,y,cx,w)+(h==='日'||h==='零'?'':shadow(cx,y+2,w,.22))+o.art};}
module.exports=S;
