// v7 pase 3 (A): rehechas desde cero – 少 贵 白 红 真 错 没 有 读 写 学
const K=require('./v7kit.js');const {lg,rg,shadow,spark,heart,cloud,sun,ground,floor,head,f,drop,ln,P,C,E,R,D,SK,SK2,star,fig,phead,bubble,qmark,excl}=K;
const S={};
const room=(y,fl,fl2)=>R(0,y,400,400-y,0,fl||'#E8C9A0')+'<path d="M0 '+y+' H400" stroke="'+(fl2||'#D2AE7E')+'" stroke-width="6"/>';
const win=(x,y,w,h)=>R(x-6,y-6,w+12,h+12,6,'#fff')+R(x,y,w,h,3,'#BFE6FF')+ln('M'+(x+w/2)+' '+y+' V'+(y+h)+' M'+x+' '+(y+h/2)+' H'+(x+w),'#fff',5);
const cookie=(x,y,r)=>C(x,y,r,'#D7A15E')+C(x-r*0.3,y-r*0.2,r*0.15,'#5D4037')+C(x+r*0.35,y+r*0.1,r*0.15,'#5D4037')+C(x,y+r*0.4,r*0.12,'#5D4037');
const apple=(x,y,r)=>C(x,y,r,'#E53935')+E(x-r*0.35,y-r*0.3,r*0.22,r*0.3,'#fff',.45)+E(x+r*0.3,y-r*1.05,r*0.3,r*0.15,'#43A047');

// 少 poco – en el frasco de galletitas quedan apenas dos; el nene mira triste
S['少']={bg:['#FFF4E3','#F6D9B0'],art:room(312)+win(30,36,70,56)+R(0,250,300,62,0,'#B0BEC5')+R(0,244,300,12,4,'#ECEFF1')+
shadow(196,250,100,.2)+'<path d="M124 112 Q118 100 132 96 H264 Q278 100 272 112 V230 Q272 248 252 248 H144 Q124 248 124 230Z" fill="#E1F5FE" fill-opacity=".75" stroke="#90CAF9" stroke-width="5"/>'+
R(130,74,136,26,8,'#EF6C00')+R(150,66,96,12,5,'#F57C00')+E(156,140,8,40,'#fff',.6)+cookie(170,228,16)+cookie(212,232,15)+C(240,238,4,'#D7A15E')+C(150,240,3,'#D7A15E')+
shadow(342,316,32,.2)+
fig({h:[340,150],r:21,sh:[340,192],hp:[340,258],sw:26,shirt:'#7E57C2',pants:'#37474F',short:true,
 la:[[312,220],[300,240]],ra:[[366,222],[362,252]],ll:[[332,286],[326,312]],rl:[[350,286],[356,312]],ho:{style:'kid',hair:'#3A2A20',eyes:'open',mouth:'sad',brows:'sad'}})};

// 贵 caro – la joyería: un diamante enorme sobre la vitrina (贝) y el cliente asombrado por la etiqueta
S['贵']={bg:['#F3E5F5','#D9C2E6'],art:room(330,'#B39DDB','#9575CD')+
P('M150 100 L176 70 H226 L250 100 L200 160Z','#B3E5FC')+P('M150 100 H250 L200 160Z','#81D4FA')+ln('M176 70 L186 100 L200 160 L214 100 L226 70 M150 100 H250','#4FC3F7',3)+spark(240,72,10,'#fff')+spark(156,140,7,'#fff')+
R(70,164,260,18,6,'#CFD8DC')+R(140,182,120,110,6,'#5D4037')+R(150,192,100,90,4,'#E1F5FE',.8)+C(200,236,14,'#FFC107')+C(200,236,8,'#FFE082')+
ln('M170 292 L130 330 M230 292 L262 330','#4E342E',8)+ln('M250 120 L290 150','#9E9E9E',2)+R(282,146,30,40,4,'#FFF59D')+C(297,158,5,'#FFB300')+C(297,172,5,'#FFB300')+
shadow(350,334,30,.2)+
fig({h:[352,118],r:20,sh:[352,158],hp:[352,240],sw:24,shirt:'#26A69A',pants:'#37474F',tie:'#E53935',
 la:[[330,140],[330,112]],ra:[[372,194],[368,232]],ll:[[344,286],[340,330]],rl:[[360,286],[364,330]],ho:{style:'short',hair:'#5D4037',eyes:'wide',mouth:'o',brows:'up'}})};

// 白 blanco – el pintor deja la pared blanca con el rodillo (白 = el paño recién pintado)
S['白']={bg:['#E3F2FD','#BBDEFB'],art:R(0,0,400,320,0,'#64B5F6')+R(108,150,162,152,0,'#FFFFFF')+R(270,150,20,152,0,'#fff',.5)+room(318,'#BCAAA4','#A1887F')+
ln('M120 300 v14 M180 300 v10 M240 300 v14','#fff',6)+
ln('M150 154 L182 84','#8D6E63',6)+R(156,66,52,22,9,'#FAFAFA')+R(160,70,44,14,6,'#ECEFF1')+
R(250,300,60,46,6,'#ECEFF1')+E(280,300,30,7,'#fff')+ln('M250 312 Q280 290 310 312','#90A4AE',3)+
shadow(60,322,30,.2)+
fig({h:[56,120],r:20,sh:[60,160],hp:[62,240],sw:24,shirt:'#FFFFFF',pants:'#90A4AE',
 la:[[86,140],[150,154]],ra:[[40,196],[46,232]],ll:[[54,280],[50,318]],rl:[[70,280],[74,318]],ho:{style:'short',hair:'#3A2A20',eyes:'smile',mouth:'smile'}})+
P('M36 104 Q56 86 78 104Z','#FFFFFF')+C(130,200,4,'#fff')};

// 红 rojo – todo rojo en la vereda: la nena de piloto rojo con su globo y la boca de incendio (工)
S['红']={bg:['#FFEBEE','#F8C4CB'],art:R(0,290,400,110,0,'#BDBDBD')+ln('M0 290 H400','#9E9E9E',6)+ln('M100 340 v60 M260 340 v60','#9E9E9E',3)+
R(204,154,104,20,8,'#C62828')+R(240,174,32,92,8,'#E53935')+C(256,190,10,'#B71C1C')+R(224,206,64,16,6,'#C62828')+R(196,262,112,18,6,'#B71C1C')+shadow(252,286,70,.2)+
ln('M70 150 Q96 100 120 46','#757575',2)+E(122,40,22,26,'#E53935')+P('M118 64 l4 6 l4 -6Z','#B71C1C')+E(114,32,6,10,'#fff',.5)+
shadow(60,296,32,.2)+
fig({h:[56,104],r:20,sh:[60,146],hp:[62,224],sw:26,dress:'#E53935',hem:32,shirt:'#E53935',shoes:'#B71C1C',
 la:[[78,154],[70,150]],ra:[[42,186],[46,220]],ll:[[54,262],[52,290]],rl:[[70,262],[72,290]],ho:{style:'pony',hair:'#5D4037',eyes:'smile',mouth:'grin'}})+
P('M34 98 Q56 70 80 98Z','#C62828')};

// 真 verdadero – el museo: la corona de verdad en la vitrina (目) sobre su pedestal; el visitante la examina con lupa
S['真']={bg:['#FFF8E1','#F2DFB5'],art:room(332,'#C8A97E','#A1887F')+R(0,40,400,8,0,'#A1887F')+ln('M196 48 V70','#37474F',4)+P('M180 70 H212 L220 84 H172Z','#37474F')+P('M176 84 L130 150 H262 L216 84Z','#FFF59D',.35)+
R(144,140,104,112,6,'#E1F5FE',.85)+ln('M144 140 h104 v112 h-104z','#90A4AE',5)+
P('M162 226 L168 180 L184 200 L196 170 L208 200 L224 180 L230 226Z','#FFC107')+C(196,170,6,'#E53935')+C(168,180,5,'#42A5F5')+C(224,180,5,'#42A5F5')+R(162,224,68,10,3,'#FFA000')+spark(236,156,8,'#fff')+
R(80,252,236,16,4,'#ECEFF1')+R(108,268,180,64,4,'#CFD8DC')+ln('M140 300 L110 330 M250 300 L276 330','#90A4AE',8)+shadow(200,336,120,.2)+
shadow(346,338,30,.2)+
fig({h:[348,160],r:20,sh:[346,200],hp:[344,268],sw:24,shirt:'#5C6BC0',pants:'#37474F',
 la:[[320,214],[296,200]],ra:[[366,232],[362,262]],ll:[[338,302],[334,334]],rl:[[352,302],[356,334]],prof:-1,pho:{hair:'#9E9E9E',eyes:'wide',mouth:'o',glasses:'#37474F'}})+
'<circle cx="280" cy="192" r="16" fill="#E1F5FE" fill-opacity=".6" stroke="#5D4037" stroke-width="5"/>'+ln('M292 202 L300 210','#5D4037',6)};

// 错 equivocado – el nene se equivocó en el pizarrón: 2+2=5 tachado en rojo (日 = el pizarrón)
S['错']={bg:['#FFEBEE','#F6CACF'],art:room(324,'#D7CCC8','#BCAAA4')+R(200,40,180,10,3,'#8D6E63')+R(214,18,22,22,3,'#90CAF9')+R(244,22,18,18,3,'#EF9A9A')+R(270,14,26,26,3,'#A5D6A7')+
R(192,222,100,104,6,'#8D6E63')+R(200,230,84,88,3,'#2E7D32')+ln('M210 258 h10 M215 253 v10 M226 258 h10 M244 254 h10 M244 262 h10 M260 252 h12 v8 h-12 v8 h12','#fff',3)+ln('M212 280 L272 308 M272 280 L212 308','#E53935',6)+
ln('M206 326 L196 360 M278 326 L288 360','#6D4C41',6)+
shadow(48,328,26,.2)+
fig({h:[44,104],r:18,sh:[48,142],hp:[50,220],sw:22,shirt:'#29B6F6',pants:'#3949AB',short:true,
 la:[[32,170],[40,108]],ra:[[66,170],[66,196]],ll:[[44,270],[40,322]],rl:[[58,270],[62,322]],ho:{style:'kid',hair:'#3A2A20',eyes:'open',mouth:'sad',brows:'sad'}})+drop(68,84,7,'#64B5F6')};

// 没 no tener – la heladera abierta… ¡y vacía! (殳 = la heladera, 氵 = el nene que mira)
S['没']={bg:['#E8F4FA','#C2DCE8'],art:room(318,'#CFD8DC','#B0BEC5')+
shadow(244,322,90,.2)+R(170,92,150,226,10,'#ECEFF1')+R(180,102,130,206,4,'#FFFFFF')+ln('M180 170 H310 M180 240 H310','#B0BEC5',4)+E(245,100,30,6,'#FFF9C4',.8)+
P('M320 98 L376 118 L376 320 L320 314Z','#E0E0E0')+R(330,150,10,60,4,'#9E9E9E')+R(346,240,20,20,4,'#B0BEC5')+
C(200,290,3,'#CFD8DC')+ln('M248 140 l10 10 M258 140 l-10 10','#B0BEC5',3)+
shadow(56,322,30,.2)+
fig({h:[54,112],r:20,sh:[58,152],hp:[60,232],sw:24,shirt:'#FFB300',pants:'#455A64',short:true,
 la:[[80,170],[100,150]],ra:[[40,190],[44,226]],ll:[[52,274],[48,318]],rl:[[68,274],[72,318]],prof:1,pho:{hair:'#3A2A20',eyes:'wide',mouth:'o',brows:'up'}})};

// 有 tener – ¡tengo un montón de manzanas!: el manzano (los dos primeros trazos = rama y tronco) y la canasta llena (月)
S['有']={bg:['#E8F6FF','#C4E4F5'],art:cloud(330,44,.36)+ground(316)+
'<path d="M196 64 C170 140 120 220 80 316" stroke="#8D6E63" stroke-width="18" fill="none" stroke-linecap="round"/>'+'<path d="M90 130 Q200 110 310 118" stroke="#8D6E63" stroke-width="12" fill="none" stroke-linecap="round"/>'+
C(110,110,30,'#66BB6A')+C(170,96,30,'#4CAF50')+C(240,100,30,'#66BB6A')+C(290,110,24,'#43A047')+apple(130,124,9)+apple(220,124,9)+apple(286,128,8)+
shadow(200,316,70,.22)+R(150,170,100,140,14,'#C68642')+ln('M150 214 h100 M150 258 h100 M184 170 v140 M218 170 v140','#A0522D',3)+'<path d="M160 172 Q200 120 240 172" stroke="#A0522D" stroke-width="7" fill="none"/>'+
apple(168,166,13)+apple(196,160,13)+apple(226,166,13)+apple(182,148,11)+apple(212,148,11)+
shadow(348,320,30,.2)+
fig({h:[348,146],r:20,sh:[348,186],hp:[348,258],sw:24,dress:'#AB47BC',hem:28,shirt:'#AB47BC',
 la:[[320,200],[268,210]],ra:[[372,170],[380,136]],ll:[[340,290],[336,316]],rl:[[356,290],[360,316]],ho:{style:'long',hair:'#5D4037',eyes:'smile',mouth:'grin'}})};

// 读 leer en voz alta – la nena le lee un cuento en voz alta a su hermanito (讠 = la lectora, 卖 = el sillón y el oyente)
S['读']={bg:['#FFF3E0','#F7D6B0'],art:room(320)+win(300,36,70,56)+
R(160,150,140,24,10,'#8E24AA')+R(150,170,170,110,14,'#AB47BC')+R(150,250,170,30,8,'#7B1FA2')+ln('M170 280 v40 M300 280 v40','#5D4037',8)+
shadow(70,324,34,.2)+
fig({h:[70,118],r:20,sh:[72,160],hp:[74,236],sw:24,shirt:'#26A69A',pants:'#37474F',
 la:[[96,186],[120,176]],ra:[[94,200],[124,196]],ll:[[66,276],[62,320]],rl:[[82,276],[86,320]],prof:1,pho:{hair:'#5D4037',eyes:'smile',mouth:'o',bun:1}})+
P('M118 164 L148 152 L150 206 L120 214Z','#fff')+P('M148 152 L176 162 L172 214 L150 206Z','#F5F5F5')+ln('M150 152 V206','#90A4AE',2)+R(116,162,4,54,2,'#E53935')+
ln('M120 110 q8 -6 4 -16 M134 120 q10 -8 6 -20','#FB8C00',3)+C(118,92,5,'#FB8C00')+C(132,98,5,'#FB8C00')+
shadow(344,324,26,.2)+
fig({h:[346,214],r:17,sh:[346,248],hp:[346,292],sw:20,shirt:'#FFCA28',pants:'#1565C0',short:true,
 la:[[330,268],[336,286]],ra:[[362,268],[358,286]],ll:[[340,310],[336,320]],rl:[[352,310],[356,320]],ho:{style:'kid',hair:'#3A2A20',eyes:'wide',mouth:'grin'}})};

// 写 escribir – el nene escribe en su cuaderno sobre el escritorio (el horizontal de abajo = el escritorio)
S['写']={bg:['#E8F5E9','#C3E3C5'],art:room(330,'#C8A97E','#A1887F')+win(40,36,72,56)+R(230,40,80,60,4,'#FFF8E1')+ln('M240 58 h56 M240 74 h40','#B0BEC5',3)+
R(80,250,250,16,6,'#A86F44')+R(90,266,230,10,3,'#8D5B3A')+ln('M100 276 V330 M300 276 V330','#6D4C41',9)+
P('M118 248 L130 212 L230 212 L222 248Z','#fff')+ln('M136 222 h80 M132 234 h80','#90CAF9',2)+ln('M148 228 q8 -8 14 0 t14 0','#3949AB',2)+
R(160,236,30,10,3,'#FFCA28')+
shadow(320,334,40,.2)+R(300,260,60,10,4,'#5D4037')+ln('M306 270 V330 M354 270 V330','#5D4037',6)+
fig({h:[322,132],r:21,sh:[322,176],hp:[324,252],sw:26,shirt:'#EF5350',pants:'#37474F',
 la:[[290,210],[232,236]],ra:[[346,210],[340,246]],ll:[[290,262],[290,326]],rl:[[300,264],[304,326]],prof:-1,pho:{hair:'#3A2A20',eyes:'open',mouth:'smile'}})+
ln('M232 236 L210 252','#FFCA28',6)+P('M210 252 l-4 6 l8 -2Z','#5D4037')};

// 学 estudiar – la estudiante con su pila de libros sobre el pupitre (子 = el pupitre y el libro abierto)
S['学']={bg:['#EDE7F6','#CBBDE6'],art:room(330,'#B39DDB','#9575CD')+R(30,30,130,74,6,'#5D4037')+R(36,36,118,62,3,'#2E7D32')+ln('M50 56 h60 M50 76 h40','#fff',3,.7)+
R(90,232,240,16,6,'#C98B52')+R(100,248,220,10,3,'#A86F44')+ln('M110 258 V330 M310 258 V330','#6D4C41',9)+
R(130,198,110,18,3,'#E53935')+R(136,180,100,18,3,'#1E88E5')+R(126,162,114,18,3,'#43A047')+R(140,144,90,18,3,'#FFB300')+ln('M134 207 h100 M140 189 h90','#fff',2,.6)+
P('M150 230 L196 222 L242 230 L242 216 L196 210 L150 216Z','#fff')+
shadow(346,334,30,.2)+R(320,250,56,10,4,'#5D4037')+ln('M326 260 V330 M370 260 V330','#5D4037',6)+
fig({h:[346,150],r:21,sh:[346,192],hp:[348,256],sw:26,dress:'#29B6F6',hem:26,shirt:'#29B6F6',
 la:[[316,214],[262,222]],ra:[[372,220],[366,250]],ll:[[322,266],[322,326]],rl:[[334,268],[338,326]],ho:{style:'pony',hair:'#4A2F22',eyes:'smile',mouth:'smile',glasses:'#37474F'}})};
module.exports=S;
