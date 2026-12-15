// v7 pase 2 (A): 还 + noches violetas mal usadas (谁 中 外 视 现 票) + retoques 等 跑
const K=require('./v7kit.js');const {lg,rg,shadow,spark,heart,cloud,sun,ground,floor,head,f,drop,ln,P,C,E,R,D,SK,SK2,star,fig,phead,bubble,qmark,excl}=K;
const L=require('../lib.js');
const S={};
const room=(y,fl,fl2)=>R(0,y,400,400-y,0,fl||'#E8C9A0')+'<path d="M0 '+y+' H400" stroke="'+(fl2||'#D2AE7E')+'" stroke-width="6"/>';
const clock=(x,y,r,hh,mm)=>{const a=(hh%12+mm/60)*Math.PI/6-Math.PI/2,b=mm*Math.PI/30-Math.PI/2;let t='';for(let i=0;i<12;i++){const q=i*Math.PI/6;t+='M'+f(x+Math.cos(q)*r*0.78)+' '+f(y+Math.sin(q)*r*0.78)+' L'+f(x+Math.cos(q)*r*0.88)+' '+f(y+Math.sin(q)*r*0.88)+' ';}
 return C(x,y,r+6,'#455A64')+C(x,y,r,'#fff')+ln(t,'#455A64',3)+ln('M'+x+' '+y+' L'+f(x+Math.cos(a)*r*0.5)+' '+f(y+Math.sin(a)*r*0.5),'#263238',6)+ln('M'+x+' '+y+' L'+f(x+Math.cos(b)*r*0.75)+' '+f(y+Math.sin(b)*r*0.75),'#E63946',4)+C(x,y,5,'#263238');};
const win=(x,y,w,h)=>R(x-6,y-6,w+12,h+12,6,'#fff')+R(x,y,w,h,3,'#BFE6FF')+ln('M'+(x+w/2)+' '+y+' V'+(y+h)+' M'+x+' '+(y+h/2)+' H'+(x+w),'#fff',5);
const plant=(x,y)=>R(x-16,y-30,32,30,6,'#C2703D')+E(x,y-46,14,24,'#4CAF50')+E(x-14,y-40,10,20,'#66BB6A',null,-30)+E(x+14,y-40,10,20,'#66BB6A',null,30);

// 还 todavía – sigue esperando el colectivo: 不 = el cartel de la parada (horizontal = chapa, vertical = poste), 辶 = la persona y la vereda; el reloj ya marca tarde
S['还']={bg:['#FFE9C7','#F6B98A'],art:
'<path d="M0 290 Q200 300 400 286 V400 H0Z" fill="#B9C2CC"/>'+ln('M0 284 Q160 306 320 296 T400 290','#8E99A4',8)+R(0,330,400,70,0,'#6E7781')+ln('M30 366 h50 M140 366 h50 M250 366 h50 M360 366 h40','#F5F5F5',6)+
sun(48,48,18)+
ln('M219 128 V292','#78909C',10)+R(164,96,142,40,10,'#1E6FC0')+R(176,104,40,24,5,'#fff')+R(180,108,32,12,3,'#1E6FC0')+C(186,124,3,'#1E6FC0')+C(206,124,3,'#1E6FC0')+ln('M226 116 h66','#fff',5,.7)+
R(234,180,80,50,8,'#FFF8E1')+ln('M244 196 h60 M244 210 h44','#90A4AE',4)+
shadow(110,296,40,.2)+
fig({h:[104,128],r:21,sh:[106,170],hp:[108,236],sw:26,shirt:'#7E57C2',pants:'#37474F',
 la:[[80,206],[96,224]],ra:[[134,196],[118,174]],ll:[[100,264],[96,288]],rl:[[118,264],[124,288]],prof:1,pho:{hair:'#3A2A20',eyes:'open',mouth:'flat',brows:'up'}})+
R(110,166,14,10,3,'#455A64')+
clock(336,78,30,9,50)+ln('M290 46 A50 50 0 0 1 362 30','#E63946',4)+P('M362 30 l-12 -4 l4 12Z','#E63946')+
C(60,100,4,'#9AA4AE')+C(50,88,5,'#9AA4AE')+C(38,74,6,'#9AA4AE')};

// 谁 ¿quién? – alguien toca el timbre: 隹 = la puerta con la silueta detrás del vidrio; 讠 = la nena que se pregunta quién es
S['谁']={bg:['#FFF4E3','#F3D9B5'],art:room(318)+R(170,52,160,270,6,'#8D5B3A')+R(184,66,132,252,4,'#B5763F')+
R(200,84,100,56,8,'#D6ECF5')+E(250,124,22,26,'#7D8A96',.55)+C(250,100,14,'#7D8A96',.55)+
R(200,160,100,8,3,'#9C6234')+R(200,196,100,8,3,'#9C6234')+R(200,232,100,8,3,'#9C6234')+R(200,272,100,8,3,'#9C6234')+C(292,214,7,'#FFD54F')+
R(176,318,148,10,4,'#7CB342')+
R(150,150,14,20,4,'#ECEFF1')+C(157,160,4,'#E63946')+
shadow(100,320,36,.18)+
fig({h:[86,124],r:21,sh:[90,166],hp:[94,234],sw:26,dress:'#EC407A',hem:34,shirt:'#EC407A',
 la:[[70,200],[74,226]],ra:[[118,196],[124,226]],ll:[[86,272],[82,312]],rl:[[102,272],[106,312]],prof:1,pho:{hair:'#5D3A1A',eyes:'wide',mouth:'o',brows:'up',bun:1}})+
qmark(60,58,18,'#E63946')+qmark(350,90,14,'#E63946')};

// 中 medio, centro; China – tres faroles rojos de día, el del centro grande (口 = el farol, el vertical = el cordón y la borla)
S['中']={bg:['#E8F4FF','#BFDDF5'],art:cloud(70,60,.4)+cloud(340,46,.34)+
'<path d="M0 340 L60 300 H340 L400 340Z" fill="#B71C1C"/>'+R(0,340,400,60,0,'#E0C9A6')+R(70,300,260,10,0,'#7B1D1D')+
ln('M0 54 Q200 100 400 54','#5D4037',4)+
ln('M60 66 V96 M340 66 V96','#5D4037',3)+E(60,124,26,30,'#E53935')+R(48,92,24,8,2,'#FFC107')+R(48,148,24,8,2,'#FFC107')+ln('M60 156 V180','#FFC107',4)+
E(340,124,26,30,'#E53935')+R(328,92,24,8,2,'#FFC107')+R(328,148,24,8,2,'#FFC107')+ln('M340 156 V180','#FFC107',4)+
D(rg('lan','#FF7043','#C62828',.4,.4,.8))+'<path d="M118 132 Q120 112 140 110 H260 Q280 112 282 132 V214 Q280 234 260 236 H140 Q120 234 118 214Z" fill="url(#lan)"/>'+
ln('M150 112 Q134 172 150 234 M250 112 Q266 172 250 234','#B71C1C',3,.7)+R(150,98,100,16,4,'#FFC107')+R(150,232,100,16,4,'#FFC107')+
ln('M196 248 V300','#FFC107',8)+ln('M190 300 V322 M196 300 V326 M202 300 V322','#FFB300',4)+E(160,150,14,26,'#fff',.25)};

// 外 afuera – la nena sale a jugar al jardín: 卜 = el marco y la puerta abierta de la casa; 夕 = la nena corriendo afuera
S['外']={bg:['#E4F4FF','#B7DDF5'],art:sun(56,46,18)+cloud(150,50,.36)+ground(306)+
R(222,40,190,300,0,'#F5E1C8')+P('M210 40 L420 40 L420 24 L230 24Z','#C0583A')+R(226,110,96,206,3,'#4E342E')+R(232,116,84,196,2,'#FFE0B2',.55)+
P('M232 114 L314 160 L314 330 L232 316Z','#B5763F')+C(300,240,5,'#FFD54F')+R(340,120,50,60,4,'#BFE6FF')+
E(150,250,30,40,'#66BB6A')+R(144,270,12,40,4,'#8D6E63')+
shadow(80,312,34,.18)+
fig({h:[66,120],r:20,sh:[70,160],hp:[72,228],sw:24,shirt:'#FFB300',pants:'#1E88E5',short:true,
 la:[[44,140],[30,112]],ra:[[94,182],[112,196]],ll:[[56,262],[38,300]],rl:[[90,262],[100,304]],ho:{style:'kid',hair:'#3A2A20',eyes:'smile',mouth:'grin'}})+
C(126,296,14,'#E53935')+ln('M114 292 q12 -6 24 4','#fff',3)+P('M150 330 q6 -10 12 0Z','#FFEB3B')};

// 视 ver (电视) – un nene mira la tele en el living de día: 见 = la tele y su mueble; 礻 = el nene sentado en el almohadón
S['视']={bg:['#FFF4E8','#F2D9C0'],art:room(300,'#D7B48A','#BF9563')+win(30,40,70,60)+plant(360,300)+
R(140,262,220,46,6,'#8D5B3A')+R(150,270,96,30,4,'#A86F44')+R(254,270,96,30,4,'#A86F44')+C(198,285,3,'#5D3A1A')+C(302,285,3,'#5D3A1A')+
R(176,94,108,136,10,'#263238')+R(186,104,88,116,4,'#81D4FA')+'<path d="M186 190 Q220 160 274 186 V220 H186Z" fill="#66BB6A"/>'+C(250,130,12,'#FFEE58')+ln('M200 230 L190 262 M260 230 L270 262','#37474F',6)+
E(110,300,48,12,'#E57373')+shadow(110,306,46,.2)+
fig({h:[86,130],r:20,sh:[92,172],hp:[100,236],sw:24,shirt:'#26A69A',pants:'#3949AB',short:true,
 la:[[78,206],[100,240]],ra:[[116,200],[136,226]],ll:[[150,232],[166,286]],rl:[[140,240],[150,292]],prof:1,pho:{hair:'#3A2A20',eyes:'wide',mouth:'grin'}})};

// 现 ahora (现在) – ¡se graba ahora!: 见 = la cámara sobre su trípode (las patas), 王 = la claqueta
S['现']={bg:['#EAF6FF','#C3E0F5'],art:room(318,'#CFD8DC','#B0BEC5')+R(0,40,400,8,0,'#90A4AE')+
P('M330 48 L380 48 L400 140 L310 140Z','#FFF59D',.5)+R(334,40,40,12,3,'#37474F')+
R(178,90,98,134,14,'#37474F')+R(186,98,82,82,40,'#263238')+C(227,140,30,'#4FC3F7')+C(227,140,16,'#0D47A1')+C(218,130,6,'#fff')+R(190,190,74,24,5,'#455A64')+
C(262,104,10,'#E53935')+C(262,104,16,'#E53935',.25)+
ln('M216 226 L160 318 M238 226 L244 318 M248 220 L320 260','#546E7A',7)+
R(64,108,104,26,3,'#263238')+ln('M74 108 l14 26 M100 108 l14 26 M126 108 l14 26','#fff',6)+R(64,138,104,120,6,'#37474F')+ln('M70 180 h92 M70 222 h92','#fff',3,.8)+
ln('M118 258 V318','#8D6E63',8)+shadow(118,320,40,.2)+shadow(232,322,80,.2)+star(40,70,10,'#FFB300')};

// 票 boleto – la boletería de la estación: 西 = la ventanilla con su reja, 示 = el mostrador (el horizontal) con el boleto grande
S['票']={bg:['#EAF4FF','#C5DCF2'],art:room(318,'#D7CCC8','#BCAAA4')+R(60,40,280,24,6,'#1565C0')+R(176,46,48,12,3,'#fff')+C(186,52,3,'#1565C0')+C(214,52,3,'#1565C0')+
R(96,64,208,160,8,'#5D4037')+R(110,104,176,104,4,'#B3E5FC')+P('M110 104 L150 104 L110 150Z','#fff',.5)+ln('M172 104 V208 M212 104 V208 M110 168 H286','#ECEFF1',6,.9)+R(130,196,140,10,3,'#4E342E')+
R(70,222,268,20,6,'#8D6E63')+R(90,242,228,76,4,'#A1887F')+R(110,254,190,52,4,'#8D6E63',.4)+
'<g transform="rotate(-8 300 222)">'+R(250,196,110,46,6,'#FFD54F')+ln('M280 196 V242','#F9A825',3)+C(250,219,8,'#A1887F')+C(360,219,8,'#A1887F')+star(320,219,10,'#E53935')+'</g>'+
ln('M352 236 L376 270','#FFD7B5',16)+C(350,232,10,SK)+shadow(200,322,140,.18)};
// 等 esperar – sentado en el banco bajo el reloj, mirando la hora (muslos sobre el asiento, piernas colgando)
S['等']={bg:['#EEF6FF','#CBDDF0'],art:ground(318,'#C9CED6','#B8BEC8')+shadow(200,322,140,.18)+
C(150,98,46,'#fff')+'<circle cx="150" cy="98" r="46" fill="none" stroke="#455A64" stroke-width="8"/>'+C(150,98,5,'#455A64')+ln('M150 56 v6 M150 134 v6 M108 98 h6 M186 98 h6','#455A64',3)+ln('M150 98 L150 70 M150 98 L172 108','#263238',5)+
R(230,130,100,12,5,'#B5793F')+R(230,150,100,12,5,'#B5793F')+ln('M236 142 V184 M324 142 V184','#6D4C41',7)+
R(78,180,250,16,6,'#C98B52')+ln('M110 196 V318 M296 196 V318','#6D4C41',8)+R(104,232,198,10,4,'#8D5B3A')+
fig({h:[314,94],r:20,sh:[306,134],hp:[300,174],sw:26,shirt:'#E76F51',pants:'#3B3F5C',fdir:-1,
 la:[[286,166],[262,170]],ra:[[322,164],[300,172]],ll:[[250,176],[246,308]],rl:[[262,178],[262,308]],
 prof:-1,pho:{hair:'#3A2A20',eyes:'open',mouth:'flat'}})+
C(352,62,5,'#9AA4AE')+C(366,52,5,'#9AA4AE')+C(380,42,5,'#9AA4AE')};
// 跑 correr – el aprobado + la cinta de llegada: el 乚 final es la cinta que el corredor corta y cae hasta el poste
{const base=require('./muestras6.js')['跑'];const d=L.inkData('跑').d[11];
 S['跑']={bg:base.bg,art:base.art+'<path d="'+d+'" fill="none" stroke="#FFFFFF" stroke-width="22" stroke-linecap="round"/>'+'<path d="'+d+'" fill="none" stroke="#E53935" stroke-width="8" stroke-dasharray="16 10"/>'+
 R(318,180,10,124,3,'#ECEFF1')+R(312,300,22,8,3,'#90A4AE')+R(328,180,40,26,2,'#fff')+R(328,180,10,13,0,'#222')+R(348,180,10,13,0,'#222')+R(338,193,10,13,0,'#222')+R(358,193,10,13,0,'#222')};}
module.exports=S;
