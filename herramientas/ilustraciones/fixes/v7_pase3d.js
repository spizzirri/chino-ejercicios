// v7 pase 3 (D): rehechas desde cero – 北 面 电 脑 衣 服 饭 米 茶 菜 蛋 色
const K=require('./v7kit.js');const {lg,rg,shadow,spark,heart,cloud,sun,ground,floor,head,f,drop,ln,P,C,E,R,D,SK,SK2,star,fig,phead,bubble,qmark,excl}=K;
const S={};
const room=(y,fl,fl2)=>R(0,y,400,400-y,0,fl||'#E8C9A0')+'<path d="M0 '+y+' H400" stroke="'+(fl2||'#D2AE7E')+'" stroke-width="6"/>';
const win=(x,y,w,h)=>R(x-6,y-6,w+12,h+12,6,'#fff')+R(x,y,w,h,3,'#BFE6FF')+ln('M'+(x+w/2)+' '+y+' V'+(y+h)+' M'+x+' '+(y+h/2)+' H'+(x+w),'#fff',5);
const tbl=(x1,x2,y,c)=>R(x1,y,x2-x1,16,6,c||'#A86F44')+R(x1+8,y+16,x2-x1-16,10,3,'#8D5B3A')+ln('M'+(x1+20)+' '+(y+26)+' V'+(y+100)+' M'+(x2-20)+' '+(y+26)+' V'+(y+100),'#6D4C41',9);

// 北 norte – la exploradora camina hacia el norte nevado (北 = el camino entre las dos laderas); el cartel con la N
S['北']={bg:['#E1F5FE','#B3E0F2'],art:P('M0 230 L90 120 L170 230Z','#90A4AE')+P('M60 160 L90 120 L118 160 L100 170 L90 156 L78 170Z','#fff')+P('M220 230 L310 100 L400 230Z','#78909C')+P('M282 140 L310 100 L340 142 L320 150 L310 136 L296 150Z','#fff')+
'<path d="M0 230 Q200 210 400 230 V400 H0Z" fill="#F5F9FC"/>'+'<path d="M150 400 Q180 300 186 230 L208 230 Q230 300 260 400Z" fill="#E3EEF6"/>'+
R(40,250,10,80,3,'#8D6E63')+P('M20 238 H76 L88 252 L76 266 H20Z','#E53935')+P('M40 262 V242 L56 258 V242','none')+ln('M38 260 V244 L54 260 V244','#fff',4)+
shadow(184,328,40,.2)+
fig({h:[184,58],r:16,sh:[186,94],hp:[188,200],sw:28,shirt:'#E53935',pants:'#37474F',aw:12,lw:15,
 la:[[150,140],[130,180]],ra:[[224,140],[246,176]],ll:[[176,264],[170,320]],rl:[[200,264],[206,320]],ho:{style:'short',hair:'#5D4037',eyes:'smile',mouth:'smile'}})+
P('M166 52 Q184 26 202 52Z','#1E88E5')+C(184,30,5,'#fff')+
E(352,300,34,22,'#FAFAFA')+C(380,284,14,'#FAFAFA')+C(386,280,2.5,'#222')+C(372,272,4,'#ECEFF1')+ln('M330 318 v8 M346 320 v8 M362 320 v8','#ECEFF1',7)};

// 面 fideos – la gran olla de fideos humeantes (面 = la olla con los fideos), el cocinero los levanta con los palitos
S['面']={bg:['#FFF3E0','#F6D2AA'],art:room(330,'#B0BEC5','#90A4AE')+R(0,300,400,30,0,'#78909C')+
R(80,90,200,12,4,'#8D6E63')+R(90,62,24,28,4,'#E57373')+R(124,56,20,34,4,'#FFE082')+R(240,66,30,24,10,'#A5D6A7')+
P('M84 150 H292 V284 Q292 300 276 300 H100 Q84 300 84 284Z','#90A4AE')+R(76,140,224,16,6,'#B0BEC5')+E(188,156,98,10,'#FFF59D')+
ln('M110 158 q14 40 0 80 M150 158 q14 50 -4 100 M200 158 q-14 40 6 90 M240 158 q14 40 0 90','#FFE082',5)+
ln('M60 176 h24 M292 176 h24','#78909C',8)+P('M120 300 q8 -18 16 0 q8 -18 16 0 q8 -18 16 0 q8 -18 16 0 q8 -18 16 0Z','#FF7043')+
ln('M150 132 q-10 -20 0 -40 M200 130 q-10 -20 0 -40 M250 132 q-10 -20 0 -40','#fff',4,.7)+
shadow(344,334,26,.2)+
fig({h:[344,130],r:20,sh:[344,170],hp:[344,250],sw:24,shirt:'#FFFFFF',pants:'#37474F',
 la:[[316,160],[282,140]],ra:[[366,204],[362,242]],ll:[[336,292],[332,330]],rl:[[352,292],[356,330]],prof:-1,pho:{hair:'#3A2A20',eyes:'smile',mouth:'smile'}})+
R(326,94,36,26,8,'#fff')+E(344,94,22,12,'#fff')+ln('M282 140 L232 120 M284 144 L234 132','#8D6E63',4)+ln('M234 124 q-6 20 -2 40 M240 130 q-4 20 0 36','#FFE082',3)};

// 电 electricidad – la tablet se carga: 日 = la pantalla con la batería, el gancho = el cable que baja al enchufe
S['电']={bg:['#FFFDE7','#FFF0B0'],art:room(320)+win(40,30,62,52)+tbl(60,300,262,'#A1887F')+
R(104,140,168,124,14,'#263238')+R(116,152,144,100,6,'#80DEEA')+R(150,176,72,46,6,'#fff')+R(222,190,8,18,2,'#fff')+R(156,182,40,34,3,'#66BB6A')+P('M196 170 L184 200 H196 L190 226 L212 192 H200 L208 170Z','#FFC107')+
'<path d="M196 264 C198 290 210 300 240 298 C280 296 300 270 318 250" stroke="#455A64" stroke-width="6" fill="none"/>'+
R(310,226,30,36,6,'#ECEFF1')+C(320,240,3,'#90A4AE')+C(330,240,3,'#90A4AE')+R(306,244,16,14,3,'#37474F')+
shadow(362,324,22,.2)+
fig({h:[362,140],r:18,sh:[362,176],hp:[362,248],sw:22,shirt:'#FF7043',pants:'#37474F',short:true,
 la:[[340,196],[332,170]],ra:[[380,206],[376,240]],ll:[[356,288],[352,320]],rl:[[370,288],[374,320]],prof:-1,pho:{hair:'#3A2A20',eyes:'wide',mouth:'grin'}})};

// 脑 cerebro – en la clase de ciencias, el modelo de cerebro sobre su pedestal (凶) y la profesora que lo explica; 月 = la biblioteca
S['脑']={bg:['#EDE7F6','#CDBFE7'],art:room(326,'#B39DDB','#9575CD')+
R(60,90,108,236,4,'#8D6E63')+(function(){let s='';const cs=['#E53935','#1E88E5','#43A047','#FFB300','#8E24AA'];for(let r=0;r<4;r++){s+=R(66,134+r*48,96,6,2,'#5D4037');for(let i=0;i<6;i++)s+=R(70+i*15,104+r*48,12,30,2,cs[(i+r)%5]);}return s;})()+
E(250,190,62,48,'#F48FB1')+ln('M200 180 q20 -20 40 0 t40 -4 M196 204 q24 14 48 0 t50 4 M250 146 q-10 30 4 88','#EC407A',4)+C(230,170,6,'#F8BBD0')+
R(238,238,24,40,3,'#90A4AE')+R(206,276,88,14,4,'#78909C')+R(214,290,72,36,3,'#B0BEC5')+
shadow(350,330,26,.2)+
fig({h:[352,150],r:20,sh:[350,190],hp:[348,262],sw:24,dress:'#26A69A',hem:28,shirt:'#26A69A',
 la:[[322,180],[306,160]],ra:[[370,222],[366,256]],ll:[[342,298],[338,326]],rl:[[356,298],[360,326]],prof:-1,pho:{hair:'#4A2F22',eyes:'open',mouth:'smile',glasses:'#37474F',bun:1}})+ln('M306 160 L290 150','#8D6E63',4)};

// 衣 ropa – la ropa colgada al sol (el horizontal = la soga) y la mamá que la tiende
S['衣']={bg:['#E3F4FF','#BADCF5'],art:sun(46,40,16)+ground(300)+R(84,100,10,206,3,'#8D6E63')+R(300,96,10,210,3,'#8D6E63')+
'<path d="M90 120 Q200 140 304 112" stroke="#757575" stroke-width="3" fill="none"/>'+
P('M110 126 L150 126 L162 146 L150 152 V206 H112 V152 L100 146Z','#42A5F5')+P('M176 132 H214 L230 220 H160Z','#EC407A')+P('M240 126 H262 V170 Q262 182 276 182 V194 H246 Q240 194 240 182Z','#FFB300')+
C(130,126,3,'#8D6E63')+C(196,132,3,'#8D6E63')+C(250,126,3,'#8D6E63')+
shadow(346,304,30,.2)+
fig({h:[346,124],r:20,sh:[346,164],hp:[346,240],sw:24,dress:'#7E57C2',hem:28,shirt:'#7E57C2',
 la:[[320,140],[300,116]],ra:[[366,196],[362,232]],ll:[[340,276],[336,300]],rl:[[354,276],[358,300]],prof:-1,pho:{hair:'#5D4037',eyes:'smile',mouth:'smile',bun:1}})+
R(310,270,60,26,8,'#A1887F')+R(318,258,30,14,4,'#E0F7FA')};

// 服 ropa – la sastrería: el maniquí con el saco (又 = el soporte), el espejo alto (月) y la sastre con su centímetro
S['服']={bg:['#FFF8E1','#F2E0B8'],art:room(318,'#C8A97E','#A1887F')+
R(70,90,94,228,8,'#8D6E63')+R(80,100,74,208,4,'#B3E5FC')+P('M86 110 L120 110 L86 160Z','#fff',.5)+
R(232,90,12,22,4,'#5D4037')+P('M200 112 H276 L286 230 H190Z','#37474F')+P('M228 112 L238 160 L248 112Z','#fff')+P('M234 120 l4 30 l4 -30Z','#E53935')+C(238,180,3,'#90A4AE')+C(238,200,3,'#90A4AE')+
ln('M238 230 V300','#5D4037',6)+E(238,304,40,8,'#5D4037')+
shadow(352,322,26,.2)+
fig({h:[354,122],r:18,sh:[354,158],hp:[354,232],sw:22,shirt:'#EC407A',pants:'#37474F',
 la:[[330,176],[300,170]],ra:[[372,194],[368,226]],ll:[[346,278],[342,318]],rl:[[362,278],[366,318]],prof:-1,pho:{hair:'#3A2A20',eyes:'open',mouth:'smile',glasses:'#5D4037'}})+
ln('M300 170 Q280 196 290 230','#FFEB3B',4)};

// 饭 arroz cocido – la arrocera grande humeante (反) y la mamá que sirve el tazón (饣)
S['饭']={bg:['#FFF3E0','#F7D6B0'],art:room(326,'#B0BEC5','#90A4AE')+R(150,280,250,46,0,'#ECEFF1')+R(150,276,250,10,4,'#CFD8DC')+
P('M180 160 Q180 140 200 140 H300 Q320 140 320 160 V270 Q320 280 310 280 H190 Q180 280 180 270Z','#FAFAFA')+E(250,140,70,22,'#ECEFF1')+R(240,110,20,14,6,'#90A4AE')+R(210,200,80,30,6,'#B0BEC5')+C(230,215,5,'#43A047')+C(270,215,5,'#E53935')+
ln('M220 104 q-10 -20 0 -40 M250 98 q-10 -20 0 -40 M280 104 q-10 -20 0 -40','#fff',5,.8)+
shadow(44,330,28,.2)+
fig({h:[40,104],r:18,sh:[44,142],hp:[46,222],sw:22,shirt:'#EF5350',pants:'#37474F',
 la:[[70,170],[96,172]],ra:[[66,190],[100,190]],ll:[[40,274],[36,326]],rl:[[54,274],[58,326]],prof:1,pho:{hair:'#4A2F22',eyes:'smile',mouth:'smile',bun:1}})+
P('M92 176 Q92 204 116 204 Q140 204 140 176Z','#1E88E5')+E(116,176,24,7,'#fff')+C(110,170,8,'#fff')+C(122,170,8,'#fff')};

// 米 arroz – la planta de arroz cargada de granos (el vertical = el tallo, las diagonales = las espigas) y el campesino en el arrozal
S['米']={bg:['#E8F5E9','#BFE2C1'],art:P('M0 220 L80 160 L160 220Z','#A5D6A7')+P('M240 220 L330 150 L400 220Z','#81C784')+R(0,220,400,180,0,'#9CCC65')+R(0,250,400,150,0,'#80CBC4',.7)+ln('M0 290 H400 M0 340 H400','#B2DFDB',3)+
'<path d="M194 80 C196 180 192 260 192 330" stroke="#689F38" stroke-width="10" fill="none"/>'+'<path d="M100 186 Q196 170 290 172" stroke="#7CB342" stroke-width="8" fill="none"/>'+
(function(){let s='';for(const [x0,y0,dx,dy] of [[188,190,-100,96],[204,190,120,90]]){for(let i=1;i<=7;i++){const x=x0+dx*i/8,y=y0+dy*i/8;s+=E(x,y-8,6,10,'#FBC02D');}}return s;})()+
'<path d="M188 190 Q140 250 86 290" stroke="#AFB42B" stroke-width="5" fill="none"/>'+'<path d="M204 190 Q260 250 330 280" stroke="#AFB42B" stroke-width="5" fill="none"/>'+
E(140,130,8,14,'#FBC02D')+E(250,120,8,14,'#FBC02D')+
shadow(350,304,26,.2)+
fig({h:[352,148],r:18,sh:[352,184],hp:[352,252],sw:22,shirt:'#5C6BC0',pants:'#37474F',
 la:[[332,212],[320,236]],ra:[[370,216],[372,246]],ll:[[346,282],[342,300]],rl:[[360,282],[364,300]],ho:{style:'short',hair:'#3A2A20',eyes:'smile',mouth:'smile'}})+P('M318 140 L352 116 L386 140Z','#E0C27A')};

// 茶 té – la abuela sirve té de la tetera grande (人 = la tapa, 木 = la mesita) en las tazas
S['茶']={bg:['#F1F8E9','#D3E8C0'],art:room(330,'#C5E1A5','#9CCC65')+win(40,30,70,54)+tbl(70,330,280,'#8D6E63')+
'<path d="M130 196 Q130 270 200 272 Q270 270 270 196Z" fill="#4DB6AC"/>'+P('M120 196 H280 L262 176 H138Z','#26A69A')+C(200,166,10,'#00897B')+
'<path d="M270 210 Q310 206 300 240" stroke="#26A69A" stroke-width="10" fill="none"/>'+'<path d="M134 214 Q96 196 88 160" stroke="#26A69A" stroke-width="12" fill="none" stroke-linecap="round"/>'+ln('M150 230 h100','#B2DFDB',4,.7)+
ln('M88 160 Q80 200 80 250','#A1887F',3,.7)+P('M60 258 H104 L100 278 H64Z','#fff')+E(82,258,22,5,'#A1887F')+
P('M300 258 H336 L332 278 H304Z','#fff')+E(318,258,18,4,'#A1887F')+
ln('M170 140 q-8 -16 0 -32 M230 140 q-8 -16 0 -32','#B0BEC5',4)+
shadow(356,334,24,.2)+
fig({h:[358,150],r:18,sh:[358,186],hp:[358,260],sw:22,dress:'#8D6E63',hem:26,shirt:'#8D6E63',
 la:[[334,206],[304,222]],ra:[[376,220],[372,254]],ll:[[352,300],[348,330]],rl:[[366,300],[370,330]],prof:-1,pho:{hair:'#E0E0E0',eyes:'smile',mouth:'smile',bun:1}})};

// 菜 verdura – la huerta: el nene cosecha y llena la canasta grande (采) de verduras (艹 = las hojas)
S['菜']={bg:['#E3F4FF','#BEE0F5'],art:cloud(70,40,.36)+sun(330,40,14)+R(0,240,400,160,0,'#8D6E63')+ln('M0 270 Q200 260 400 274 M0 320 Q200 310 400 324','#6D4C41',6)+
P('M60 252 q10 -24 20 0Z','#7CB342')+P('M300 256 q10 -24 20 0Z','#7CB342')+
P('M100 200 H300 L284 320 H116Z','#C68642')+ln('M106 240 h188 M110 280 h180 M160 200 l-6 120 M200 200 v120 M240 200 l6 120','#A0522D',3)+
C(150,180,30,'#7CB342')+C(150,180,18,'#AED581')+P('M210 200 L230 110 L246 200Z','#FB8C00')+P('M222 110 l-10 -24 M232 110 l10 -24','#43A047')+ln('M222 112 l-10 -24 M232 112 l10 -24','#43A047',5)+C(270,186,18,'#E53935')+C(190,190,14,'#8E24AA')+
P('M120 120 q20 -40 40 0 q20 -50 40 0 q20 -40 40 0 q20 -50 40 0 L280 140 H120Z','#66BB6A',.0)+
shadow(350,330,26,.2)+
fig({h:[352,146],r:18,sh:[352,182],hp:[352,256],sw:22,shirt:'#FFCA28',pants:'#1565C0',short:true,
 la:[[326,198],[300,200]],ra:[[370,216],[366,250]],ll:[[344,296],[340,330]],rl:[[360,296],[364,330]],prof:-1,pho:{hair:'#3A2A20',eyes:'smile',mouth:'grin'}})+P('M322 136 Q352 100 382 136Z','#E0C27A')};

// 蛋 huevo – el nido grande con tres huevos (虫 = el nido) y la gallina orgullosa al lado, en el granero
S['蛋']={bg:['#FFF8E1','#F6DFAE'],art:R(0,0,400,240,0,'#E57373',.25)+ln('M0 60 H400 M0 120 H400 M0 180 H400','#C62828',2,.25)+R(0,240,400,160,0,'#E9C46A')+
ln('M20 270 l20 -10 M80 300 l20 -6 M300 280 l20 -8 M340 320 l14 -10','#C9A13B',3)+
E(196,286,110,36,'#A1887F')+ln('M96 282 q100 30 200 0 M100 296 q96 26 192 0','#8D6E63',4)+E(196,272,90,22,'#6D4C41')+
E(150,250,30,38,'#FFF8E1')+E(200,240,32,42,'#FFFDE7')+E(250,252,30,38,'#FFF3E0')+E(190,226,8,14,'#fff',.8)+
shadow(346,320,34,.2)+
E(340,270,44,40,'#FFFFFF')+P('M300 250 Q290 220 312 230 Z','#fff')+C(360,216,24,'#FFFFFF')+P('M350 194 q6 -16 12 0 q6 -16 12 0 l-4 6 h-16Z','#E53935')+C(368,212,3.5,'#222')+P('M382 218 l14 4 l-14 6Z','#FFB300')+P('M370 232 q6 14 -4 14 q-8 -6 4 -14Z','#E53935')+
ln('M330 308 v14 M350 308 v14','#FFB300',4)+P('M296 260 q-22 -10 -26 -36 q22 10 30 30Z','#ECEFF1')};

// 色 color – la caja gigante de lápices de colores (巴 = la caja, arriba = las puntas) y la nena que colorea
S['色']={bg:['#FCE4EC','#F7CADB'],art:room(318,'#F8BBD0','#F48FB1')+
(function(){let s='';const cs=['#E53935','#FB8C00','#FDD835','#43A047','#1E88E5','#8E24AA'];for(let i=0;i<6;i++){const x=128+i*28,h=60+(i%3)*18;s+=R(x,160-h,22,h+20,2,cs[i])+P('M'+x+' '+(160-h)+' L'+(x+11)+' '+(136-h)+' L'+(x+22)+' '+(160-h)+'Z','#FFE0B2')+P('M'+(x+7)+' '+(146-h)+' L'+(x+11)+' '+(136-h)+' L'+(x+15)+' '+(146-h)+'Z',cs[i]);}return s;})()+
R(116,160,184,140,8,'#1E88E5')+R(116,160,184,22,6,'#1565C0')+R(140,200,136,70,6,'#FFF')+P('M150 260 Q180 210 210 250 T266 230','none')+ln('M150 256 Q180 206 210 246 T266 226','#E53935',5)+ln('M150 266 Q180 216 210 256 T266 236','#FDD835',5)+
shadow(208,304,100,.2)+
P('M60 318 L160 306 L176 330 L76 342Z','#fff',.0)+
shadow(58,322,28,.2)+
fig({h:[56,120],r:20,sh:[58,160],hp:[60,236],sw:24,dress:'#AB47BC',hem:28,shirt:'#AB47BC',
 la:[[80,186],[100,206]],ra:[[40,196],[44,230]],ll:[[52,276],[48,318]],rl:[[66,276],[70,318]],ho:{style:'pony',hair:'#5D4037',eyes:'smile',mouth:'grin'}})+
R(96,198,30,8,3,'#43A047')+P('M126 198 l8 4 l-8 4Z','#FFE0B2')};
module.exports=S;
