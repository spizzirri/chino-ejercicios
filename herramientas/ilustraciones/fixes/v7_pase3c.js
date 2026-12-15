// v7 pase 3 (C): rehechas desde cero – 零 日 期 点 分 钟 岁 半 钱 块 杯 些
const K=require('./v7kit.js');const {lg,rg,shadow,spark,heart,cloud,sun,ground,floor,head,f,drop,ln,P,C,E,R,D,SK,SK2,star,fig,phead,bubble,qmark,excl}=K;
const S={};
const room=(y,fl,fl2)=>R(0,y,400,400-y,0,fl||'#E8C9A0')+'<path d="M0 '+y+' H400" stroke="'+(fl2||'#D2AE7E')+'" stroke-width="6"/>';
const win=(x,y,w,h)=>R(x-6,y-6,w+12,h+12,6,'#fff')+R(x,y,w,h,3,'#BFE6FF')+ln('M'+(x+w/2)+' '+y+' V'+(y+h)+' M'+x+' '+(y+h/2)+' H'+(x+w),'#fff',5);
const tbl=(x1,x2,y,c)=>R(x1,y,x2-x1,16,6,c||'#A86F44')+R(x1+8,y+16,x2-x1-16,10,3,'#8D5B3A')+ln('M'+(x1+20)+' '+(y+26)+' V'+(y+100)+' M'+(x2-20)+' '+(y+26)+' V'+(y+100),'#6D4C41',9);
const zero=(x,y,s,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+(s*0.42)+'" ry="'+(s*0.62)+'" fill="none" stroke="'+c+'" stroke-width="'+(s*0.16)+'"/>';
const coin=(x,y,r)=>C(x,y,r,'#FFC107')+C(x,y,r*0.7,'#FFD54F')+ln('M'+x+' '+(y-r*0.35)+' v'+(r*0.7),'#FFA000',r*0.18);

// 零 cero – el tablero del partido marca 0 a 0 (雨 = el tablero con sus luces, 令 = la tribuna y la cancha)
S['零']={bg:['#E3F2FD','#B3D4F0'],art:R(0,250,400,150,0,'#66BB6A')+ln('M0 300 H400 M200 250 V400','#fff',4,.7)+'<ellipse cx="200" cy="330" rx="50" ry="16" fill="none" stroke="#fff" stroke-width="4" opacity=".7"/>'+
R(70,64,270,120,10,'#263238')+R(84,96,100,76,6,'#37474F')+R(226,96,100,76,6,'#37474F')+zero(134,134,56,'#FFEB3B')+zero(276,134,56,'#FFEB3B')+C(205,124,5,'#FFEB3B')+C(205,146,5,'#FFEB3B')+
C(100,80,5,'#E53935')+C(310,80,5,'#43A047')+R(150,70,110,18,4,'#455A64')+
ln('M120 184 V250 M290 184 V250','#455A64',10)+
P('M130 250 L200 196 L270 250Z','#90A4AE',.0)+
C(200,330,14,'#fff')+P('M194 324 l6 -4 l6 4 l-2 7 h-8Z','#222')+shadow(200,346,20,.2)+
R(20,206,60,44,4,'#fff',.0)+P('M10 250 V200 H60 V250','none')+ln('M20 250 V214 H66 V250 M360 250 V214 H390','#fff',5)};

// 日 sol, día – a la mañana el nene abre las cortinas: el sol entra por la ventana (日 = el marco y su travesaño)
S['日']={bg:['#FFF8E1','#FFE7B0'],art:room(320)+
R(126,104,136,206,6,'#FFFFFF')+R(138,116,112,182,3,'#81D4FA')+'<path d="M138 250 Q190 230 250 248 V298 H138Z" fill="#81C784"/>'+sun(194,156,26)+ln('M138 192 H250 M194 116 V298','#fff',6)+
P('M96 92 Q130 200 112 316 L84 316 Q70 200 84 92Z','#EF5350')+P('M292 92 Q300 200 324 316 L302 316 Q270 200 270 92Z','#EF5350')+R(80,84,230,10,4,'#8D6E63')+
P('M262 200 L320 300 H200Z','#FFF59D',.35)+
shadow(340,324,30,.2)+
fig({h:[344,150],r:20,sh:[342,190],hp:[340,262],sw:24,shirt:'#64B5F6',pants:'#64B5F6',short:true,
 la:[[316,170],[300,140]],ra:[[364,222],[360,256]],ll:[[332,296],[328,320]],rl:[[348,296],[352,320]],ho:{style:'kid',hair:'#3A2A20',eyes:'smile',mouth:'grin'}})};

// 期 período, semana – el calendario grande de la pared (月 = la hoja con las semanas) y el nene que tacha un día
S['期']={bg:['#E8EAF6','#C5CAE9'],art:room(322,'#C8A97E','#A1887F')+
R(40,240,120,82,6,'#8D6E63')+R(50,250,100,26,3,'#A1887F')+R(50,284,100,26,3,'#A1887F')+R(70,206,30,34,6,'#C2703D')+E(85,196,14,20,'#66BB6A')+
R(166,98,138,214,6,'#FFFFFF')+R(166,98,138,36,6,'#E53935')+C(196,96,6,'#455A64')+C(274,96,6,'#455A64')+
(function(){let s='';for(let r=0;r<5;r++)for(let c=0;c<5;c++)s+=R(176+c*25,146+r*32,20,24,3,(r===2&&c===3)?'#FFF59D':'#ECEFF1');return s;})()+ln('M253 212 l18 20 M271 212 l-18 20','#E53935',4)+
shadow(346,326,30,.2)+
fig({h:[348,150],r:20,sh:[346,190],hp:[344,262],sw:24,shirt:'#FFB300',pants:'#37474F',short:true,
 la:[[316,206],[284,220]],ra:[[368,222],[364,256]],ll:[[336,296],[332,322]],rl:[[352,296],[356,322]],prof:-1,pho:{hair:'#3A2A20',eyes:'open',mouth:'smile'}})+ln('M284 220 L272 222','#1E88E5',6)};

// 点 punto – la pintora pinta con puntitos (占 = el lienzo sobre el atril, 灬 = los potes de pintura)
S['点']={bg:['#FFF3E0','#F8D6B4'],art:room(322,'#C8A97E','#A1887F')+win(40,30,70,54)+
ln('M196 80 V300 M150 300 L176 230 M246 300 L222 230','#8D5B3A',8)+R(136,156,128,90,4,'#fff')+R(140,160,120,82,2,'#E3F2FD')+
(function(){let s='';const cs=['#E53935','#FFB300','#43A047','#1E88E5','#8E24AA'];for(let i=0;i<26;i++){s+=C(150+((i*37)%104),168+((i*53)%68),4+(i%3),cs[i%5]);}return s;})()+R(130,244,140,10,3,'#8D5B3A')+
R(100,286,30,30,6,'#E53935')+R(150,290,30,26,6,'#FFB300')+R(210,290,30,26,6,'#43A047')+R(270,286,30,30,6,'#1E88E5')+E(115,286,15,4,'#B71C1C')+E(285,286,15,4,'#0D47A1')+
shadow(340,326,30,.2)+
fig({h:[340,128],r:20,sh:[338,168],hp:[336,246],sw:24,dress:'#7E57C2',hem:28,shirt:'#7E57C2',
 la:[[306,180],[270,186]],ra:[[358,202],[356,240]],ll:[[330,286],[326,322]],rl:[[344,286],[348,322]],prof:-1,pho:{hair:'#4A2F22',eyes:'open',mouth:'smile',bun:1}})+ln('M270 186 L250 196','#8D6E63',4)+C(248,197,4,'#E53935')+P('M318 116 Q340 96 362 116Z','#E53935')};

// 分 dividir – los dos chicos se reparten la pizza: cada uno tira de su mitad (八 = las mitades, 刀 = la mesa)
S['分']={bg:['#FFF8E1','#FFE0A8'],art:room(330)+tbl(70,330,262)+
'<path d="M190 150 A70 70 0 0 0 190 260 Z" fill="#F4A261"/>'+'<path d="M186 158 A62 62 0 0 0 186 254 Z" fill="#FFD166"/>'+'<path d="M214 140 A70 70 0 0 1 214 250 Z" fill="#F4A261"/>'+'<path d="M218 148 A62 62 0 0 1 218 244 Z" fill="#FFD166"/>'+
C(160,190,8,'#E53935')+C(170,230,7,'#E53935')+C(240,180,8,'#E53935')+C(246,220,7,'#E53935')+C(150,214,4,'#43A047')+C(256,200,4,'#43A047')+ln('M188 190 q14 6 28 -4 M188 220 q14 8 28 -2','#FFE082',3)+
shadow(52,334,30,.2)+shadow(348,334,30,.2)+
fig({h:[50,110],r:20,sh:[54,150],hp:[56,230],sw:24,shirt:'#42A5F5',pants:'#37474F',short:true,
 la:[[90,176],[128,196]],ra:[[34,190],[38,226]],ll:[[48,280],[44,330]],rl:[[64,280],[68,330]],ho:{style:'kid',hair:'#3A2A20',eyes:'smile',mouth:'grin'}})+
fig({h:[352,110],r:20,sh:[348,150],hp:[346,230],sw:24,dress:'#EC407A',hem:28,shirt:'#EC407A',
 la:[[310,176],[272,196]],ra:[[366,190],[362,226]],ll:[[340,280],[336,330]],rl:[[354,280],[358,330]],ho:{style:'pony',hair:'#5D4037',eyes:'smile',mouth:'grin'}})};

// 钟 reloj – la torre del reloj en la plaza (中 = la esfera y la torre); 钅 = el nene que señala la hora
S['钟']={bg:['#E3F2FD','#B8D8F2'],art:cloud(330,40,.34)+R(0,320,400,80,0,'#BCAAA4')+ln('M0 340 H400 M0 366 H400 M60 320 v80 M140 320 v80 M220 320 v80 M300 320 v80','#A1887F',3)+
R(214,210,76,110,0,'#BC8F6A')+R(236,260,32,60,14,'#5D4037')+P('M196 132 L250 70 L306 132Z','#8D6E63')+R(184,130,132,94,6,'#D7B48A')+
C(250,178,40,'#fff')+'<circle cx="250" cy="178" r="40" fill="none" stroke="#5D4037" stroke-width="6"/>'+ln('M250 178 V152 M250 178 L270 186','#263238',5)+C(250,178,4,'#263238')+
shadow(250,322,70,.2)+shadow(46,326,26,.2)+
fig({h:[46,110],r:18,sh:[50,148],hp:[52,226],sw:22,shirt:'#EF5350',pants:'#1565C0',short:true,
 la:[[76,126],[104,100]],ra:[[34,184],[38,220]],ll:[[46,272],[42,322]],rl:[[60,272],[64,322]],ho:{style:'kid',hair:'#3A2A20',eyes:'open',mouth:'o'}})};

// 岁 años – el cumpleaños: el nene sopla las velitas (山 = las tres velas) de su torta
S['岁']={bg:['#FCE4EC','#F7C5D6'],art:room(330,'#F48FB1','#EC407A')+ln('M0 40 Q100 70 200 40 T400 40','#795548',3)+P('M60 52 l10 22 l10 -22Z','#FFC107')+P('M300 52 l10 22 l10 -22Z','#42A5F5')+
ln('M50 160 L44 90 M84 150 L96 84','#9E9E9E',2)+E(44,80,16,20,'#42A5F5')+E(96,74,16,20,'#FFCA28')+
tbl(60,320,250,'#A1887F')+
R(110,160,170,90,12,'#FFFFFF')+R(110,160,170,24,12,'#F8BBD0')+ln('M110 210 q20 12 42 0 t42 0 t42 0 t44 0','#F48FB1',6)+
R(186,96,10,64,3,'#42A5F5')+R(140,120,10,40,3,'#FFCA28')+R(254,108,10,52,3,'#66BB6A')+E(191,88,6,10,'#FF7043')+E(145,112,6,10,'#FF7043')+E(259,100,6,10,'#FF7043')+
shadow(326,334,30,.2)+
fig({h:[326,196],r:22,sh:[326,238],hp:[326,300],sw:26,shirt:'#7E57C2',pants:'#37474F',short:true,
 la:[[300,262],[286,252]],ra:[[352,262],[358,290]],ll:[[318,316],[314,330]],rl:[[334,316],[338,330]],prof:-1,pho:{hair:'#3A2A20',eyes:'smile',mouth:'o'}})+
P('M314 178 L330 140 L344 180Z','#FFC107')+ln('M292 196 q-10 -4 -20 0 M292 206 q-10 0 -20 4','#90CAF9',3)};

// 半 mitad – la sandía cortada al medio (el vertical = el corte) sobre la mesa (el horizontal largo); el nene con el cuchillo
S['半']={bg:['#E8F5E9','#C1E3C3'],art:room(330)+win(40,30,70,54)+tbl(60,330,214)+
'<path d="M110 212 A80 80 0 0 1 186 132 V212Z" fill="#43A047"/>'+'<path d="M120 212 A70 70 0 0 1 186 142 V212Z" fill="#EF5350"/>'+
'<path d="M290 212 A80 80 0 0 0 214 132 V212Z" fill="#43A047"/>'+'<path d="M280 212 A70 70 0 0 0 214 142 V212Z" fill="#EF5350"/>'+
C(150,186,3,'#222')+C(166,166,3,'#222')+C(170,196,3,'#222')+C(234,170,3,'#222')+C(248,190,3,'#222')+C(232,198,3,'#222')+
shadow(200,216,90,.2)+
shadow(352,334,26,.2)+
fig({h:[352,116],r:18,sh:[352,152],hp:[352,226],sw:22,shirt:'#FFB300',pants:'#37474F',short:true,
 la:[[330,178],[314,196]],ra:[[372,186],[368,220]],ll:[[344,276],[340,330]],rl:[[360,276],[364,330]],ho:{style:'kid',hair:'#3A2A20',eyes:'smile',mouth:'grin'}})+
R(296,190,20,8,3,'#5D4037')+P('M296 190 L272 194 L296 198Z','#CFD8DC')};

// 钱 dinero – el nene mete una moneda en su chanchito (戋 = el chanchito); 钅 = la pila de monedas
S['钱']={bg:['#FFFDE7','#FFEFB0'],art:room(330)+tbl(40,330,282)+
E(246,226,70,54,'#F48FB1')+C(304,212,24,'#F48FB1')+E(318,216,10,8,'#EC407A')+C(314,214,2.5,'#AD1457')+C(322,214,2.5,'#AD1457')+C(298,200,3,'#222')+P('M286 178 l8 -20 l10 18Z','#F06292')+ln('M210 276 v8 M280 276 v8','#EC407A',10)+R(226,172,40,8,4,'#AD1457')+ln('M176 222 q-14 -6 -10 -20','#F48FB1',4)+
coin(80,270,14)+coin(80,256,14)+coin(80,242,14)+coin(116,270,14)+coin(116,256,14)+
shadow(350,334,26,.2)+
fig({h:[352,130],r:18,sh:[352,166],hp:[352,240],sw:22,shirt:'#26A69A',pants:'#37474F',short:true,
 la:[[322,150],[270,150]],ra:[[372,200],[368,234]],ll:[[344,286],[340,330]],rl:[[360,286],[364,330]],prof:-1,pho:{hair:'#3A2A20',eyes:'smile',mouth:'smile'}})+coin(258,152,12)};

// 块 pedazo – la nena se lleva un pedazo de la barra gigante de chocolate (夬) que está sobre la mesa
S['块']={bg:['#EFEBE9','#D7CCC8'],art:room(330,'#BCAAA4','#A1887F')+win(300,30,70,54)+tbl(150,340,212)+
P('M170 130 H300 L300 212 H170Z','#6D4C41')+(function(){let s='';for(let r=0;r<3;r++)for(let c=0;c<4;c++)s+=R(176+c*31,136+r*25,26,20,3,'#8D6E63');return s;})()+P('M262 130 H300 V156 H262Z','#EFEBE9')+R(160,184,150,28,4,'#E53935')+
shadow(48,334,28,.2)+
fig({h:[44,110],r:18,sh:[48,148],hp:[50,226],sw:22,dress:'#FFB300',hem:26,shirt:'#FFB300',
 la:[[72,170],[100,152]],ra:[[32,186],[36,222]],ll:[[44,276],[40,330]],rl:[[58,276],[62,330]],ho:{style:'pony',hair:'#5D4037',eyes:'smile',mouth:'grin'}})+
R(98,136,30,22,3,'#6D4C41')+R(102,140,22,14,2,'#8D6E63')};

// 杯 taza – en el café, el nene sostiene con las dos manos la taza enorme de chocolate caliente (不 = la taza y su asa)
S['杯']={bg:['#FFF3E0','#F2D2B0'],art:room(330,'#A1887F','#8D6E63')+R(260,40,120,10,3,'#8D6E63')+R(272,14,24,26,4,'#FFF')+R(306,18,20,22,4,'#90CAF9')+R(336,10,26,30,4,'#FFCC80')+tbl(150,380,300)+
'<path d="M176 140 H300 V262 Q300 298 264 298 H212 Q176 298 176 262Z" fill="#FFFFFF"/>'+'<path d="M300 170 Q340 170 340 210 Q340 250 300 250" stroke="#FFFFFF" stroke-width="14" fill="none"/>'+E(238,142,62,12,'#6D4C41')+E(238,142,54,8,'#8D6E63')+
heart(238,214,20,'#EF9A9A')+ln('M210 120 q-10 -16 0 -32 M238 116 q-10 -16 0 -32 M266 120 q-10 -16 0 -32','#B0BEC5',4)+
shadow(238,302,70,.2)+
shadow(48,334,28,.2)+
fig({h:[42,110],r:18,sh:[46,148],hp:[48,226],sw:22,shirt:'#42A5F5',pants:'#37474F',short:true,
 la:[[90,170],[176,200]],ra:[[90,200],[176,240]],ll:[[42,276],[38,330]],rl:[[56,276],[60,330]],ho:{style:'kid',hair:'#3A2A20',eyes:'smile',mouth:'grin'}})};

// 些 algunos – algunas macetas en los dos estantes (二 = los estantes) y una enredadera (此); la nena las riega
S['些']={bg:['#E8F5E9','#C3E4C2'],art:room(330,'#C8A97E','#A1887F')+
R(150,240,100,12,4,'#8D6E63')+R(100,294,214,12,4,'#8D6E63')+ln('M112 306 V330 M302 306 V330','#6D4C41',6)+
R(160,212,26,28,5,'#E57373')+E(173,204,12,14,'#66BB6A')+R(210,214,24,26,5,'#64B5F6')+C(222,204,10,'#FFEB3B')+
R(116,264,30,30,5,'#FFB74D')+E(131,254,14,16,'#43A047')+R(170,266,26,28,5,'#BA68C8')+C(183,254,10,'#EC407A')+R(260,262,30,32,5,'#4DB6AC')+E(275,250,12,18,'#7CB342')+
ln('M150 0 V60 M216 0 V46','#8D6E63',2)+P('M134 60 H166 L160 92 H140Z','#8D6E63')+P('M200 46 H232 L226 78 H206Z','#C2703D')+'<path d="M150 90 C160 130 160 170 158 200" stroke="#558B2F" stroke-width="6" fill="none"/>'+E(140,120,10,6,'#7CB342',null,-30)+E(170,150,10,6,'#7CB342',null,30)+E(146,180,10,6,'#7CB342',null,-30)+
E(232,110,10,6,'#7CB342',null,30)+'<path d="M216 74 C230 140 250 200 300 172" stroke="#558B2F" stroke-width="6" fill="none"/>'+E(260,190,10,6,'#7CB342')+
shadow(350,334,26,.2)+
fig({h:[352,120],r:18,sh:[352,156],hp:[352,230],sw:22,dress:'#29B6F6',hem:26,shirt:'#29B6F6',
 la:[[330,180],[314,196]],ra:[[372,190],[368,226]],ll:[[344,280],[340,330]],rl:[[360,280],[364,330]],prof:-1,pho:{hair:'#5D4037',eyes:'smile',mouth:'smile',bun:1}})+
P('M290 196 H318 L314 222 H294Z','#FFA726')+ln('M290 200 L270 190','#FFA726',5)+drop(262,204,5,'#64B5F6')};
module.exports=S;
