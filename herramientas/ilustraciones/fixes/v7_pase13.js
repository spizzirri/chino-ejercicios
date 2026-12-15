// v7 pase 13: personas enteras y proporcionadas (cabeza+cuello+torso+brazos+piernas) en los 23 dibujos marcados + 边.
// Los trazos (#171717) siguen siendo los reales del carácter (los pone build.js desde MakeMeAHanzi); acá el dibujo se arma
// alrededor de ellos para que formen parte de la persona u objeto.
const K=require('./v7k4.js');const {shadow,ln,P,C,E,R,U,fig,ground,floor,sun,cloud,star,heart}=K;
const S={};
const SKIN='#FFD7B5';
const grass=(y)=>R(0,y,400,400-y,0,'#8BCB73')+R(0,y,400,7,0,'#74B85E');

// 忙 ocupado – oficinista parado al lado del escritorio lleno de papeles; el vertical de 忄 es su cuerpo y los dos puntos sus brazos;
// 亡: el punto es la aguja del reloj de pared, el horizontal la tapa del escritorio y el 𠃊 su costado y el estante de abajo
S['忙']={bg:['#FFF3E0','#FFE0B2'],art:floor(300,'#E9C9A0','#D2AE7E')+shadow(200,306,150,.25)+
C(232,108,30,'#FFFFFF')+'<circle cx="232" cy="108" r="30" fill="none" stroke="#E53935" stroke-width="6"/>'+C(232,108,4,'#333')+ln('M232 108 L232 88','#333',3)+
// escritorio
R(160,166,164,18,4,'#8D6E63')+R(184,184,18,78,3,'#795548')+R(184,246,124,14,3,'#795548')+R(296,184,14,78,3,'#795548')+
// pilas de papeles
R(206,122,46,44,2,'#FFFFFF')+R(210,116,46,8,1,'#ECEFF1')+R(262,134,44,32,2,'#FFFFFF')+R(266,128,40,8,1,'#ECEFF1')+ln('M214 134 h30 M214 146 h30 M270 146 h28','#B0BEC5',3)+
// papel volando
P('M300 70 l30 -8 l6 26 l-30 8z','#FFFFFF')+
fig({h:[128,50],r:20,sh:[128,92],hp:[128,196],sw:26,shirt:'#42A5F5',pants:'#37474F',tie:'#E53935',collar:'#fff',
 la:[[100,150],[86,212]],ra:[[152,124],[178,156]],ll:[[120,256],[114,308]],rl:[[136,256],[144,308]],ho:{style:'short',mouth:'o'}})+
'<path d="M86 30 q6 -10 0 -18 M100 26 q6 -10 0 -18" stroke="#90A4AE" stroke-width="3" fill="none" stroke-linecap="round"/>'};

// 快 rápido – corredor cortando la cinta de llegada: el 撇 y el 捺 de 夬 son sus piernas, el 横折 su brazo de adelante,
// el horizontal largo la cinta; el vertical de 忄 es el poste de llegada y los puntos sus banderines
S['快']={bg:['#E3F2FD','#BBDEFB'],art:grass(296)+R(0,300,400,40,0,'#E57373')+ln('M0 318 H400','#FFFFFF',3)+
ln('M20 150 h50 M14 180 h46 M24 236 h44','#FFFFFF',5,.8)+
R(116,78,16,230,3,'#ECEFF1')+P('M132 92 l40 12 l-40 12z','#E53935')+P('M90 150 l-26 10 l26 12z','#FFC107')+P('M152 150 l26 10 l-26 12z','#43A047')+
ln('M124 214 C190 206 260 204 330 204','#E53935',7)+R(324,190,10,120,3,'#ECEFF1')+
fig({h:[214,62],r:20,sh:[212,104],hp:[210,210],sw:26,shirt:'#FF7043',pants:'#1E88E5',short:true,
 la:[[180,140],[156,120]],ra:[[262,144],[256,194]],ll:[[190,272],[148,304]],rl:[[272,262],[328,300]],ho:{style:'short',mouth:'grin'}})+
shadow(230,312,90,.25)};

// 来 venir – alguien que viene caminando hacia vos por el camino: el vertical es su eje (y la raya del medio del camino),
// el horizontal de arriba sus brazos abiertos, los dos puntos las solapas de la campera, el horizontal largo el horizonte
// y el 撇 y el 捺 los bordes del camino que se abre hacia adelante
S['来']={bg:['#E1F5FE','#B3E5FC'],art:cloud(80,70,.6)+cloud(320,50,.5)+
R(0,204,400,196,0,'#8BCB73')+P('M186 206 L198 206 L332 400 L60 400Z','#9E9E9E')+P('M186 206 L198 206 L332 400 L60 400Z','#757575',.25)+
U('来',5,'#BDBDBD',10)+U('来',6,'#BDBDBD',10)+ln('M192 270 v18 M193 300 v18','#FFFFFF',4)+
C(70,186,18,'#66BB6A')+C(330,186,16,'#66BB6A')+R(66,190,8,18,2,'#6D4C41')+R(326,190,8,18,2,'#6D4C41')+
fig({h:[188,52],r:20,sh:[188,96],hp:[189,198],sw:28,shirt:'#7E57C2',pants:'#37474F',collar:'#B39DDB',
 la:[[160,112],[138,122]],ra:[[236,108],[260,113]],ll:[[178,256],[172,312]],rl:[[200,256],[208,312]],ho:{style:'short',mouth:'grin'}})+
shadow(190,318,40,.3)};

// 走 caminar – alguien que camina por el sendero pasando junto a un cerco: el vertical de arriba es su torso, el horizontal
// de arriba sus brazos que se balancean, el horizontal largo el travesaño del cerco y el corto otro travesaño entre dos postes;
// el vertical de abajo su pierna de adelante, el 撇 su pierna de atrás y el 捺 el sendero
S['走']={bg:['#E8F5E9','#C8E6C9'],art:sun(330,60,22)+R(0,190,400,210,0,'#A5D6A7')+
P('M150 240 C210 290 260 306 400 314 L400 340 C250 336 190 316 120 262Z','#D7CCC8')+
R(104,170,10,110,2,'#A1887F')+R(206,166,10,104,2,'#A1887F')+R(262,166,10,104,2,'#A1887F')+R(300,164,10,106,2,'#A1887F')+
U('走',2,'#BCAAA4',10)+U('走',4,'#BCAAA4',10)+
fig({h:[196,50],r:20,sh:[194,92],hp:[198,190],sw:26,shirt:'#26A69A',pants:'#5D4037',prof:1,
 la:[[166,118],[142,134]],ra:[[226,114],[252,122]],ll:[[150,252],[96,308]],rl:[[204,256],[226,300]]})+
shadow(170,318,80,.25)};

// 太 demasiado – alguien con DEMASIADO helado: 大 es la persona con los brazos abiertos (horizontal) y las piernas abiertas
// (撇 y 捺); el punto es la bocha que se le cayó al piso
const scoops=[['#F48FB1',0],['#FFF59D',1],['#A5D6A7',2],['#CE93D8',3],['#FFCC80',4],['#80DEEA',5]];
S['太']={bg:['#FCE4EC','#F8BBD0'],art:grass(306)+
P('M286 170 L306 170 L296 196Z','#E0A458')+scoops.map(([c,i])=>C(296,158-i*20,13,c)).join('')+C(296,40,6,'#E53935')+
fig({h:[186,52],r:20,sh:[186,94],hp:[184,212],sw:28,shirt:'#FFB74D',pants:'#5C6BC0',short:true,
 la:[[146,168],[110,172]],ra:[[240,164],[292,160]],ll:[[140,262],[92,304]],rl:[[240,264],[318,302]],ho:{style:'short',mouth:'o'}})+
E(182,284,16,9,'#F48FB1')+ln('M168 280 l-8 6 M196 278 l8 6','#F48FB1',4)+shadow(200,312,140,.25)};

// 天 cielo – alguien que salta con los brazos abiertos bajo el cielo: 大 es la persona y el horizontal de arriba la estela de un avión
S['天']={bg:['#BBDEFB','#E3F2FD'],art:sun(330,60,24)+cloud(80,150,.55)+grass(300)+
P('M268 92 l18 -6 l10 4 l-18 8z','#ECEFF1')+P('M282 88 l-4 -12 l6 0 l8 10z','#B0BEC5')+U('天',0,'#FFFFFF',14,.9)+
fig({h:[184,136],r:18,sh:[184,172],hp:[184,240],sw:24,shirt:'#EF5350',pants:'#3949AB',short:true,
 la:[[140,182],[102,190]],ra:[[240,180],[296,176]],ll:[[150,270],[92,296]],rl:[[226,276],[322,302]],ho:{style:'short',mouth:'grin'}})+
shadow(200,316,90,.22)};

// 好 bueno – mamá (女) y su hijo (子) de la mano: el 撇点 y el 撇 de 女 son el vestido de la mamá y el horizontal su brazo;
// en 子 el 横撇 es el pelo del chico, el 竖钩 su cuerpo y pierna y el horizontal sus brazos abiertos
S['好']={bg:['#FCE4EC','#F8BBD0'],art:floor(300,'#F8BBD0','#F48FB1')+heart(200,50,10,'#E91E63')+
fig({h:[122,56],r:21,sh:[124,98],hp:[126,170],sw:28,shirt:'#EC407A',dress:'#D81B60',hem:60,
 la:[[100,140],[90,182]],ra:[[146,150],[172,186]],ll:[[112,250],[108,300]],rl:[[136,250],[142,300]],ho:{style:'bun',mouth:'smile'}})+
fig({h:[240,132],r:20,sh:[240,170],hp:[242,238],sw:22,shirt:'#FFC107',pants:'#1976D2',short:true,
 la:[[206,190],[180,196]],ra:[[290,194],[330,192]],ll:[[234,272],[228,304]],rl:[[252,272],[260,304]],ho:{style:'kid',mouth:'grin'}})+
shadow(180,306,130,.22)};

// 友 amigo – dos amigos abrazados por los hombros: el horizontal es el brazo que cruza por arriba; el 撇 es el costado y la
// pierna de afuera del de la izquierda, el 捺 la del de la derecha y el 横撇 sus piernas de adentro
S['友']={bg:['#E8F5E9','#C8E6C9'],art:grass(304)+heart(200,40,9,'#E91E63')+
fig({h:[120,64],r:21,sh:[124,108],hp:[126,212],sw:28,shirt:'#42A5F5',pants:'#37474F',
 la:[[96,160],[92,206]],ra:[[180,124],[262,122]],ll:[[108,258],[78,296]],rl:[[140,258],[150,300]],ho:{style:'short',mouth:'grin'}})+
fig({h:[268,60],r:21,sh:[266,104],hp:[262,212],sw:28,shirt:'#FF7043',pants:'#4E342E',
 la:[[220,124],[136,130]],ra:[[292,156],[298,204]],ll:[[246,258],[232,300]],rl:[[278,258],[318,300]],ho:{style:'curly',mouth:'smile'},backArm:'l'})+
shadow(200,312,140,.22)};

// 大 grande – una persona grandota con brazos y piernas bien abiertos al lado de un gatito: el horizontal son sus brazos,
// el 撇 su cuerpo y pierna izquierda y el 捺 su pierna derecha
S['大']={bg:['#FFF8E1','#FFECB3'],art:sun(60,60,20)+grass(304)+
fig({h:[182,52],r:22,sh:[180,98],hp:[180,222],sw:32,aw:12,lw:15,shirt:'#29B6F6',pants:'#3949AB',
 la:[[144,170],[110,180]],ra:[[236,166],[288,164]],ll:[[142,266],[92,302]],rl:[[244,266],[326,302]],ho:{style:'short',mouth:'grin'}})+
E(352,296,16,11,'#FFB74D')+C(340,282,10,'#FFB74D')+P('M333 276 l2 -10 l6 7z M342 274 l5 -9 l3 9z','#FFB74D')+C(337,281,1.6,'#333')+C(344,281,1.6,'#333')+ln('M367 292 q12 -8 6 -18','#FFB74D',4)+
shadow(200,312,140,.25)};

// 们 (plural) – una familia en la puerta de su casa: 亻 es la persona de la izquierda (el 撇 es el toldito sobre su cabeza);
// 门 es el marco de la puerta (el punto es la lamparita) y adentro están los otros dos
S['们']={bg:['#FFF3E0','#FFE0B2'],art:floor(304,'#D7CCC8','#BCAAA4')+R(150,100,160,210,0,'#FFCC80')+
R(162,124,124,172,2,'#5D4037')+R(150,116,16,188,3,'#8D6E63')+R(150,112,150,16,3,'#8D6E63')+R(284,116,16,188,3,'#8D6E63')+C(194,118,9,'#FFEB3B')+
P('M140 66 L56 214 L76 222 L150 82Z','#E53935')+ln('M126 92 L66 200','#FFFFFF',5,.7)+
fig({h:[208,150],r:17,sh:[208,184],hp:[208,248],sw:22,shirt:'#66BB6A',pants:'#37474F',la:[[192,214],[186,240]],ra:[[226,212],[240,226]],ll:[[202,274],[200,296]],rl:[[214,274],[218,296]],ho:{style:'short',mouth:'smile'}})+
fig({h:[256,196],r:14,sh:[256,222],hp:[257,266],sw:18,shirt:'#FFCA28',pants:'#1E88E5',short:true,la:[[244,236],[238,228]],ra:[[268,240],[274,254]],ll:[[252,282],[250,296]],rl:[[262,282],[264,296]],ho:{style:'kid',mouth:'grin'}})+
fig({h:[112,146],r:17,sh:[112,180],hp:[113,246],sw:22,shirt:'#AB47BC',pants:'#4E342E',la:[[94,210],[90,240]],ra:[[132,166],[140,142]],ll:[[106,276],[102,306]],rl:[[120,276],[124,306]],ho:{style:'pony',mouth:'smile'}})+
shadow(190,310,140,.22)};

// 住 vivir – alguien parado bajo el alero de su casa: el vertical de 亻 es su cuerpo y el 撇 el alero;
// en 主 el punto es la ventanita redonda del techo, el primer horizontal la base del techo, el segundo el borde de las
// ventanas sobre la puerta, el vertical el centro de la puerta doble y el último la vereda
S['住']={bg:['#E3F2FD','#BBDEFB'],art:grass(290)+R(140,282,200,12,3,'#BDBDBD')+
R(172,146,128,142,0,'#FFE0B2')+P('M154 152 L232 70 L310 142Z','#C62828')+C(228,104,17,'#FFF9C4')+
R(184,166,30,40,3,'#81D4FA')+R(240,164,36,40,3,'#81D4FA')+R(200,226,54,62,3,'#8D6E63')+C(218,258,3,'#FFD54F')+C(236,258,3,'#FFD54F')+
P('M152 78 L64 214 L84 222 L170 92Z','#1E88E5')+R(164,90,8,196,2,'#8D6E63')+
fig({h:[124,150],r:17,sh:[125,184],hp:[126,250],sw:22,shirt:'#FF7043',pants:'#37474F',la:[[106,214],[102,244]],ra:[[148,172],[156,150]],ll:[[120,280],[116,312]],rl:[[132,280],[136,312]],ho:{style:'short',mouth:'grin'}})+
shadow(130,318,40,.25)};

// 候 esperar – alguien esperando el colectivo con su valija: el 撇 de 亻 es el techito de la parada, el vertical su cuerpo y
// el otro vertical la manija de la valija; la parte derecha es el cartel con los horarios (sus horizontales son los renglones)
// parado sobre dos patas (el 撇 y el 捺 de abajo)
S['候']={bg:['#E0F7FA','#B2EBF2'],art:floor(302,'#CFD8DC','#B0BEC5')+
P('M140 70 L54 220 L74 228 L156 84Z','#00897B')+
R(172,86,144,154,8,'#FFFFFF')+R(172,86,144,46,8,'#FFCA28')+R(286,96,22,14,3,'#1E88E5')+C(290,112,3,'#333')+C(304,112,3,'#333')+
R(140,250,40,52,6,'#E53935')+C(150,304,5,'#333')+C(170,304,5,'#333')+
fig({h:[117,140],r:17,sh:[117,176],hp:[118,244],sw:22,shirt:'#5C6BC0',pants:'#4E342E',la:[[100,206],[106,226]],ra:[[138,194],[156,168]],ll:[[112,276],[110,306]],rl:[[124,276],[128,306]],ho:{style:'short',mouth:'smile'}})+
ln('M190 144 H300 M190 184 H296 M188 226 H300','#B0BEC5',5)+ln('M196 164 H260 M200 204 H280','#CFD8DC',4)+R(212,236,14,30,2,'#90A4AE')+shadow(150,312,70,.22)};

// 课 clase – maestra señalando el pizarrón: en 讠 el punto es su flequillo y el 横折提 su brazo con el libro, su cuerpo y su pie;
// en 果 el 田 es el marco del pizarrón, el horizontal largo la bandejita de la tiza y el vertical, el 撇 y el 捺 las patas del atril
S['课']={bg:['#FFF8E1','#FFECB3'],art:floor(306,'#D7CCC8','#BCAAA4')+
R(166,88,132,104,6,'#2E7D32')+'<rect x="166" y="88" width="132" height="104" rx="6" fill="none" stroke="#8D6E63" stroke-width="8"/>'+
'<text x="186" y="128" font-size="22" fill="#FFFFFF" font-family="sans-serif">1+1=2</text>'+ln('M186 160 q20 -12 40 0','#FFFFFF',3,.8)+
U('课',6,'#A1887F',12)+U('课',7,'#A1887F',12)+U('课',8,'#A1887F',12)+U('课',9,'#A1887F',12)+
fig({h:[130,98],r:19,sh:[130,138],hp:[130,230],sw:24,shirt:'#EC407A',pants:'#5D4037',dress:'#AD1457',hem:36,
 la:[[94,170],[72,184]],ra:[[156,154],[172,136]],ll:[[124,268],[120,306]],rl:[[138,268],[150,306]],ho:{style:'bun',mouth:'smile'}})+
R(52,170,30,26,3,'#1E88E5')+ln('M174 136 L232 112','#6D4C41',4)+shadow(140,312,50,.22)};

// 休 descansar – alguien descansando bajo un sauce: el vertical de 亻 es su cuerpo (el 撇 una rama de la copa);
// en 木 el horizontal es la rama grande, el vertical el tronco y el 撇 y el 捺 las ramas colgantes
S['休']={bg:['#E8F5E9','#C8E6C9'],art:grass(300)+
E(196,92,150,72,'#66BB6A')+E(150,70,70,44,'#81C784')+E(260,66,80,46,'#81C784')+
R(204,120,22,188,6,'#8D6E63')+U('休',2,'#6D4C41',10)+U('休',4,'#43A047',9)+U('休',5,'#43A047',9)+
fig({h:[120,142],r:17,sh:[120,176],hp:[120,246],sw:22,shirt:'#FFA726',pants:'#3949AB',la:[[96,158],[110,128]],ra:[[144,158],[130,128]],ll:[[114,278],[112,306]],rl:[[126,278],[130,306]],ho:{style:'short',eyes:'wink',mouth:'smile'}})+
'<text x="146" y="128" font-size="18" fill="#2E7D32" font-family="sans-serif" font-weight="bold">z z</text>'+shadow(130,312,50,.22)};

// 奶 leche – mamá (女) con un vaso de leche al lado del cartón: 女 es la mujer (vestido y brazo);
// 乃 es el cartón de leche (el 横折折折钩 su tapa y su costado derecho, el 撇 su borde)
S['奶']={bg:['#E3F2FD','#BBDEFB'],art:floor(300,'#BBDEFB','#90CAF9')+
P('M198 150 L246 118 L296 150 L300 298 L194 298Z','#FFFFFF')+P('M198 150 L246 118 L296 150Z','#42A5F5')+R(238,106,18,14,3,'#1565C0')+
E(232,220,14,10,'#37474F')+E(268,250,10,8,'#37474F')+'<text x="210" y="190" font-size="18" fill="#1565C0" font-family="sans-serif" font-weight="bold">LECHE</text>'+
fig({h:[122,56],r:21,sh:[124,98],hp:[126,170],sw:28,shirt:'#7E57C2',dress:'#5E35B1',hem:60,
 la:[[100,140],[90,182]],ra:[[146,150],[168,168]],ll:[[112,250],[108,300]],rl:[[136,250],[142,300]],ho:{style:'pony',mouth:'smile'}})+
R(160,140,20,30,3,'#FFFFFF')+'<rect x="160" y="140" width="20" height="30" rx="3" fill="none" stroke="#90CAF9" stroke-width="2"/>'+shadow(200,306,130,.22)};

// 安 tranquilidad – una mujer tomando té tranquila en su casa: 宀 es el techo (el punto es la chimenea);
// en 女 el horizontal es la mesa y el 撇点 y el 撇 se cruzan como sus patas en X
S['安']={bg:['#FFF3E0','#FFE0B2'],art:R(72,160,256,160,0,'#FFE0B2')+R(72,316,256,6,0,'#BCAAA4')+
P('M54 182 L136 104 L274 100 L346 172Z','#D84315')+R(188,52,22,40,3,'#8D6E63')+
R(94,214,40,40,3,'#81D4FA')+R(266,210,40,40,3,'#81D4FA')+
fig({h:[200,152],r:17,sh:[200,186],hp:[200,250],sw:22,shirt:'#26A69A',dress:'#00897B',la:[[176,200],[184,206]],ra:[[224,198],[222,204]],ho:{style:'bun',eyes:'wink',mouth:'smile'}})+
P('M68 214 L306 189 L334 197 L334 209 L306 203 L68 228Z','#8D6E63')+U('安',3,'#795548',10)+U('安',4,'#795548',10)+
R(212,186,16,16,3,'#FFFFFF')+'<path d="M216 180 q4 -8 0 -14" stroke="#B0BEC5" stroke-width="2" fill="none"/>'};

// 小 pequeño – un brotecito chiquito con dos hojitas y una vaquita de San Antonio: el 竖钩 es el tallo, que se curva abajo,
// y los dos puntos son las hojitas
S['小']={bg:['#F1F8E9','#DCEDC8'],art:R(0,296,400,104,0,'#A1887F')+E(200,298,90,14,'#8D6E63')+
U('小',0,'#7CB342',12)+P('M128 172 C150 180 140 230 96 238 C92 210 104 182 128 172Z','#8BC34A')+P('M260 166 C300 176 316 210 312 226 C280 224 254 196 260 166Z','#8BC34A')+
E(286,290,12,9,'#E53935')+ln('M286 281 v18','#333',2)+C(282,288,2,'#333')+C(291,293,2,'#333')+C(276,286,4,'#333')+C(80,70,6,'#FFEB3B')+[0,72,144,216,288].map(a=>C(80+Math.cos(a*Math.PI/180)*9,70+Math.sin(a*Math.PI/180)*9,6,'#F48FB1')).join('')+C(80,70,5,'#FFEB3B')};

// 钟 reloj – un reloj de pie: en 中 el rectángulo es el cuadrante y el vertical largo las agujas y el péndulo (marca las 6);
// 钅 es el estante de al lado (los horizontales son los estantes, el 竖提 el costado) y el 撇 la escoba apoyada
S['钟']={bg:['#FFF8E1','#FFECB3'],art:floor(318,'#D7CCC8','#BCAAA4')+
R(180,70,136,252,10,'#8D6E63')+P('M174 76 L248 46 L322 76Z','#6D4C41')+R(188,136,118,82,8,'#FFFDE7')+
ln('M196 177 h8 M290 175 h8 M247 144 v8 M248 200 v8','#5D4037',3)+ln('M244 150 L247 210','#5D4037',4)+ln('M248 210 L250 284','#B8860B',4)+R(206,228,84,84,6,'#5D4037')+C(250,292,13,'#FFC107')+
R(100,120,90,10,2,'#A1887F')+R(94,160,86,10,2,'#A1887F')+R(88,206,96,10,2,'#A1887F')+R(126,124,14,152,3,'#8D6E63')+
P('M158 112 q12 -18 24 0z','#FFC107')+C(170,114,3,'#FF8F00')+R(104,180,22,26,2,'#42A5F5')+R(146,186,20,20,2,'#EF5350')+
ln('M138 73 L74 196','#A1887F',6)+P('M58 190 L86 198 L80 228 L48 218Z','#FFCA28')};

// 晚 noche – un conejo dormido de noche junto a la ventana: 日 es la ventana con la luna; 免 es el conejo
// (el 撇 y el 横撇 de arriba son sus orejas, el 横折 y el horizontal su cabeza, el 撇 largo su pata y el 竖弯钩 su lomo y su cola)
S['晚']={bg:['#283593','#1A237E'],art:R(0,300,400,100,0,'#3949AB')+
R(70,110,76,172,6,'#0D47A1')+'<rect x="70" y="110" width="76" height="172" rx="6" fill="none" stroke="#D7CCC8" stroke-width="8"/>'+ln('M70 194 H146 M108 110 V282','#D7CCC8',6)+
C(96,146,14,'#FFF59D')+C(102,142,12,'#0D47A1')+star(128,236,5,'#FFF59D')+star(88,250,4,'#FFF59D')+star(320,60,6,'#FFF59D')+star(360,120,4,'#FFF59D')+
E(240,272,80,38,'#ECEFF1')+C(316,258,12,'#FFFFFF')+
U('晚',4,'#ECEFF1',18)+U('晚',5,'#ECEFF1',18)+U('晚',4,'#F8BBD0',6)+
E(216,194,58,40,'#ECEFF1')+E(176,206,10,6,'#F8BBD0')+'<path d="M196 190 q6 6 12 0 M232 186 q6 6 12 0" stroke="#37474F" stroke-width="3" fill="none"/>'+C(220,206,4,'#F48FB1')+
E(160,296,22,9,'#ECEFF1')+'<text x="290" y="170" font-size="20" fill="#FFF59D" font-family="sans-serif" font-weight="bold">z z</text>'};

// 那 aquel – un chico señala aquella bandera sobre el edificio: 冄 es el edificio (el 横折钩 su techo y pared derecha,
// los horizontales sus pisos y el 撇 la pared izquierda y la escalera); ⻏ es la bandera flameando en su mástil (el vertical)
S['那']={bg:['#E1F5FE','#B3E5FC'],art:grass(300)+cloud(320,40,.5)+
P('M100 96 L190 94 L176 240 L84 240Z','#FFCC80')+R(94,92,100,12,2,'#E65100')+R(104,112,26,24,2,'#81D4FA')+R(142,112,26,24,2,'#81D4FA')+R(100,152,26,24,2,'#81D4FA')+R(140,152,26,24,2,'#81D4FA')+R(128,196,26,44,2,'#8D6E63')+
P('M84 240 L62 290 L176 290 L176 240Z','#BCAAA4')+ln('M80 252 h96 M72 268 h104','#A1887F',3)+
R(214,92,12,234,3,'#9E9E9E')+C(220,90,7,'#FFC107')+P('M226 102 L276 88 L292 96 L272 150 L308 204 L296 238 L256 226 L226 212Z','#E53935')+
fig({h:[318,232],r:13,sh:[318,258],hp:[318,294],sw:17,shirt:'#66BB6A',pants:'#1E88E5',short:true,la:[[300,254],[286,236]],ra:[[330,276],[332,292]],ll:[[314,306],[312,316]],rl:[[322,306],[324,316]],ho:{style:'kid',mouth:'o'}})};

// 少 poco – un árbol con poquitas hojas en otoño: el vertical es el tronco, los puntos sus dos ramitas y el 撇 largo la ladera
S['少']={bg:['#FFF3E0','#FFE0B2'],art:P('M101 323 L200 264 L248 172 L400 200 L400 400 L0 400 L0 340Z','#C5A572')+P('M101 323 L200 264 L248 172 L262 168 L240 186 L208 270 L110 330Z','#A1887F',.5)+
R(186,74,18,196,6,'#6D4C41')+U('少',1,'#6D4C41',10)+U('少',2,'#6D4C41',10)+
P('M114 206 c-14 -4 -20 -18 -14 -28 c12 4 18 16 14 28z','#FB8C00')+P('M300 180 c14 -2 22 10 18 22 c-12 0 -20 -10 -18 -22z','#FB8C00')+P('M198 70 c-4 -14 6 -24 16 -24 c2 12 -6 22 -16 24z','#F4511E')+
P('M300 260 c8 -6 18 0 16 10 c-8 4 -16 0 -16 -10z','#FFB300')+P('M60 250 c8 -4 16 2 14 10 c-8 2 -14 -2 -14 -10z','#F4511E')};

// 午 mediodía – a las 12 en punto, el sol bien arriba: el vertical es el poste del cartel, el horizontal de arriba el cartel
// con el reloj, el horizontal largo el horizonte y el 撇 un rayo del sol
S['午']={bg:['#FFF8E1','#FFE082'],art:R(0,200,400,200,0,'#9CCC65')+R(0,200,400,8,0,'#7CB342')+
C(130,110,30,'#FFD54F')+[0,45,90,135,180,225,270,315].map(a=>{const c=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.PI/180);return ln('M'+(130+c*38).toFixed(1)+' '+(110+s*38).toFixed(1)+' L'+(130+c*52).toFixed(1)+' '+(110+s*52).toFixed(1),'#FFB300',5);}).join('')+
R(192,100,16,226,3,'#8D6E63')+R(160,92,112,52,8,'#FFFFFF')+'<rect x="160" y="92" width="112" height="52" rx="8" fill="none" stroke="#5D4037" stroke-width="4"/>'+
'<text x="236" y="130" font-size="24" fill="#E53935" font-family="sans-serif" font-weight="bold" text-anchor="middle">12:00</text>'+E(200,328,26,6,'#558B2F',.6)};

// 他 él – un chico con su patineta al hombro junto a la rampa: el vertical de 亻 es su cuerpo y el 撇 la patineta;
// en 也 el 竖弯钩 es la rampa, el vertical un farol y el 横折钩 la guirnalda de banderines
S['他']={bg:['#E8EAF6','#C5CAE9'],art:floor(300,'#CFD8DC','#B0BEC5')+
P('M172 148 C178 220 186 262 204 272 L312 272 C320 262 322 240 322 218 L338 218 L338 300 L160 300 L160 148Z','#90A4AE')+U('他',4,'#607D8B',12)+
R(210,84,12,160,3,'#616161')+E(216,82,14,8,'#FFEB3B')+
U('他',2,'#E0E0E0',3)+P('M160 196 l14 -6 l-2 16z M200 180 l14 -6 l-2 16z M240 164 l14 -6 l-2 16z','#E53935')+P('M180 188 l14 -6 l-2 16z M220 172 l14 -6 l-2 16z M262 156 l14 -6 l-2 16z','#FFC107')+
P('M140 78 L72 208 L82 214 L150 84Z','#FF7043')+C(92,198,6,'#333')+C(132,108,6,'#333')+
fig({h:[123,140],r:17,sh:[123,174],hp:[124,240],sw:22,shirt:'#42A5F5',pants:'#37474F',la:[[104,170],[110,148]],ra:[[142,206],[146,236]],ll:[[118,272],[114,304]],rl:[[130,272],[134,304]],ho:{style:'short',mouth:'grin'}})+shadow(124,310,40,.22)};

// 边 orilla – alguien camina por la orilla del lago y en el agua hay un velero: 辶 es la persona y el camino
// (el punto es la visera de su gorra, el 横折折撇 su brazo y su pierna y el 平捺 el sendero de la orilla);
// 力 es el velero (el 横折钩 la vela y el casco, el 撇 el mástil)
S['边']={bg:['#E1F5FE','#B3E5FC'],art:cloud(90,50,.5)+R(150,196,250,110,0,'#4FC3F7')+ln('M240 220 h40 M300 240 h50','#FFFFFF',3,.7)+
R(0,196,150,110,0,'#A5D6A7')+P('M0 262 L77 268 L142 265 L269 304 L319 296 L400 300 L400 400 L0 400Z','#E6CF9F')+U('边',4,'#D7B98A',14)+
R(219,84,10,170,2,'#795548')+P('M232 92 L232 162 L284 158Z','#FFFFFF')+P('M216 100 L216 166 L176 166Z','#FFF59D')+
P('M170 246 L290 246 L270 272 L188 272Z','#8D6E63')+R(170,240,120,8,3,'#6D4C41')+
fig({h:[112,104],r:17,sh:[110,138],hp:[112,204],sw:22,shirt:'#EF5350',pants:'#3949AB',prof:1,
 la:[[90,166],[80,178]],ra:[[136,172],[140,196]],ll:[[100,236],[82,266]],rl:[[124,236],[138,262]]})+
P('M98 92 Q112 76 128 90 L150 108 L126 104Z','#E53935')+shadow(110,272,40,.22)};
module.exports=S;
