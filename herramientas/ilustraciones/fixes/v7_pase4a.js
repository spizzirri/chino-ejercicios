// v7 pase 4 (A): los trazos forman el objeto – 少 贵 白 红 真 错 没 有 读 写 学
const K=require('./v7k4.js');const {shadow,spark,heart,cloud,sun,ground,f,drop,ln,P,C,E,R,D,lg,rg,star,fig,U,room}=K;
const S={};
const leaf=(x,y,r,c,a)=>'<path d="M'+x+' '+(y-r)+' Q'+(x+r*0.9)+' '+y+' '+x+' '+(y+r)+' Q'+(x-r*0.9)+' '+y+' '+x+' '+(y-r)+'Z" fill="'+c+'" transform="rotate('+(a||0)+' '+x+' '+y+')"/>';
const apple=(x,y,r)=>C(x,y,r,'#E53935')+E(x-r*0.35,y-r*0.3,r*0.22,r*0.3,'#fff',.45)+E(x+r*0.3,y-r*1.05,r*0.3,r*0.15,'#43A047');
const coin=(x,y,r)=>C(x,y,r,'#FFC107')+C(x,y,r*0.7,'#FFD54F');

// 少 poco – un árbol de otoño al que le quedan poquitas hojas: el vertical es el tronco, los puntos y la barrida son sus ramas
S['少']={bg:['#FFE0B2','#FFB880'],art:sun(330,60,22)+ground(318,'#D7A35A','#C38A42')+shadow(196,322,110,.22)+
U('少',3,'#7B4F2C',26)+U('少',0,'#7B4F2C',34)+U('少',1,'#7B4F2C',18)+U('少',2,'#7B4F2C',18)+R(178,200,34,124,10,'#7B4F2C')+ln('M186 230 v60 M200 250 v50','#5D3A1F',3,.6)+
leaf(104,214,16,'#E65100',30)+leaf(304,184,15,'#FFA000',-30)+leaf(96,330,13,'#D84315',70)+
leaf(60,350,12,'#E65100',20)+leaf(280,352,11,'#FFB300',-40)+leaf(330,340,10,'#D84315',60)+ln('M140 250 q10 20 0 40','#FFA000',0)+
leaf(150,262,10,'#FFA000',40,)};

// 贵 caro – el cofre del tesoro: 贝 = el cofre con sus patas, el horizontal = la tapa dorada, arriba la gema enorme
S['贵']={bg:['#4A148C','#7B1FA2'],art:R(0,320,400,80,0,'#5D2A82')+E(200,322,170,22,'#3E1A5C',.5)+
P('M140 100 L150 160 L260 140 L248 98Z','#4FC3F7')+P('M156 106 L240 100 L196 72Z','#B3E5FC')+P('M150 160 L196 72 L260 140Z','#29B6F6',.6)+spark(250,84,10,'#fff')+spark(136,140,6,'#fff')+
U('贵',4,'#FFB300',26)+R(146,190,96,104,8,'#8D5B3A')+U('贵',5,'#FFC107',16)+U('贵',6,'#FFC107',16)+R(176,226,40,30,4,'#FFC107')+C(196,240,6,'#5D4037')+
U('贵',7,'#6D4C41',16)+U('贵',8,'#6D4C41',16)+
coin(106,306,14)+coin(130,314,12)+coin(280,310,14)+coin(300,300,10)+coin(300,318,12)+shadow(196,330,110,.3)};

// 白 blanco – el vaso de leche: 白 = el vaso (el horizontal del medio = el nivel de la leche) y el punto de arriba = el sorbete
S['白']={bg:['#E3F2FD','#B3D6F2'],art:R(0,300,400,100,0,'#90CAF9')+R(0,296,400,10,4,'#E3F2FD')+shadow(190,302,100,.22)+
'<path d="M110 156 L270 150 L258 300 Q256 306 248 306 H142 Q134 306 132 300Z" fill="#E1F5FE" fill-opacity=".65"/>'+'<path d="M126 216 L262 210 L256 296 Q254 302 246 302 H144 Q138 302 136 296Z" fill="#FFFFFF"/>'+
E(194,214,68,7,'#F5F5F5')+E(150,250,6,30,'#fff',.8)+
U('白',0,'#EF5350',12)+ln('M150 156 L160 128','#EF5350',12)+
C(320,280,22,'#D7A15E')+C(312,274,3,'#5D4037')+C(326,286,3,'#5D4037')+C(318,292,3,'#5D4037')+C(66,286,16,'#D7A15E')+C(62,282,2.5,'#5D4037')+C(70,290,2.5,'#5D4037')+drop(290,236,8,'#fff')};

// 红 rojo – la boca de incendio roja (工) y su manguera enrollada (纟)
S['红']={bg:['#FFF3E0','#FFD8B0'],art:R(0,286,400,114,0,'#BDBDBD')+ln('M0 286 H400','#9E9E9E',6)+ln('M120 340 v60 M300 340 v60','#9E9E9E',3)+shadow(250,290,90,.24)+shadow(120,290,70,.2)+
U('红',3,'#C62828',30)+R(232,170,42,104,10,'#E53935')+U('红',4,'#E53935',40)+C(250,212,12,'#B71C1C')+R(226,190,52,14,4,'#C62828')+ln('M220 222 h-20 M280 222 h20','#C62828',16)+U('红',5,'#B71C1C',28)+E(236,180,12,24,'#fff',.25)+
U('红',0,'#D32F2F',24)+U('红',1,'#D32F2F',24)+U('红',2,'#D32F2F',24)+ln('M186 248 Q200 236 220 224','#D32F2F',20)+R(80,284,14,8,3,'#9E9E9E')+
C(340,120,0,'#fff')};

// 真 verdadero – la vitrina del museo: 目 = la vitrina de vidrio con sus estantes, el horizontal largo = el pedestal, abajo sus patas; 十 = la lámpara
S['真']={bg:['#3E2723','#6D4C41'],art:R(0,320,400,80,0,'#4E342E')+P('M196 136 L120 320 H280Z','#FFF59D',.12)+
ln('M194 0 V80','#455A64',4)+P('M134 108 Q196 60 276 98 Z','#263238')+E(204,104,30,6,'#FFF59D',.8)+
R(152,144,84,104,6,'#E1F5FE',.35)+U('真',2,'#B0BEC5',10)+U('真',3,'#B0BEC5',10)+U('真',4,'#8D6E63',8)+U('真',5,'#8D6E63',8)+
P('M168 176 L174 154 L184 166 L194 150 L204 166 L214 154 L220 176Z','#FFC107')+R(168,174,52,6,2,'#FFA000')+coin(180,198,7)+coin(198,200,7)+coin(214,198,7)+R(170,226,48,10,3,'#E53935')+star(194,231,5,'#FFF59D')+
U('真',7,'#ECEFF1',26)+R(110,258,180,52,4,'#CFD8DC')+P('M170 300 L190 300 L160 330 L132 330Z','#90A4AE')+P('M224 300 L244 300 L280 330 L254 330Z','#90A4AE')+shadow(200,328,130,.3)+spark(226,152,7,'#fff')};

// 错 equivocado – vista desde arriba del pupitre: la prueba (昔) con la respuesta tachada en rojo en el recuadro (日), el lápiz y la goma (钅)
S['错']={bg:['#D7B48A','#C29A6B'],art:ln('M0 80 H400 M0 200 H400 M0 320 H400','#B98E5E',3,.6)+
'<g transform="rotate(-3 250 200)">'+shadow(252,330,90,.3)+R(170,64,166,266,6,'#FFFFFF')+'</g>'+
U('错',5,'#90A4AE',6)+U('错',8,'#90A4AE',6)+R(204,232,76,84,4,'#FFEBEE')+ln('M214 248 h10 M219 243 v10 M232 248 h10 M248 244 h10 M248 252 h10','#37474F',3)+ln('M214 270 L268 306 M268 270 L214 306','#E53935',7)+
'<g transform="rotate(-6 130 226)">'+R(118,170,22,100,4,'#FFC107')+R(118,170,22,16,3,'#F48FB1')+R(118,186,22,6,0,'#B0BEC5')+P('M118 270 L129 296 L140 270Z','#FFE0B2')+P('M125 286 L129 296 L133 286Z','#37474F')+'</g>'+'<g transform="rotate(20 100 150)">'+R(70,128,60,40,6,'#F48FB1')+R(70,128,24,40,4,'#64B5F6')+'</g>'+
C(84,240,4,'#F8BBD0')+C(96,252,3,'#F8BBD0')};

// 没 no tener – la caja de cartón vacía vista desde arriba: 殳 = las solapas abiertas y el pliegue en cruz del fondo; 氵 = pelusas de polvo
S['没']={bg:['#D7CCC8','#BCAAA4'],art:ln('M0 100 H400 M0 220 H400 M0 340 H400','#A1887F',3,.5)+shadow(240,320,110,.3)+
P('M150 120 L320 110 L330 310 L148 316Z','#C69C6D')+P('M164 134 L306 126 L314 296 L162 300Z','#A97D50')+
P('M150 122 L178 90 L196 140 L158 194 L148 184Z','#D7A86E')+P('M198 96 L322 104 L318 172 L246 160Z','#D7A86E')+
U('没',5,'#8D6440',8)+U('没',6,'#8D6440',8)+R(220,186,36,10,3,'#E9D7B8',.6)+
C(126,90,12,'#9E9E9E',.6)+C(100,152,10,'#9E9E9E',.6)+C(118,240,12,'#9E9E9E',.6)+ln('M60 300 q10 -10 20 0','#9E9E9E',2)};

// 有 tener – el manzano (el tronco inclinado y la rama larga) y la canasta llena de manzanas colgada (月)
S['有']={bg:['#FFE0B2','#FFC08A'],art:sun(330,320,30)+ground(318,'#9CCC65','#7CB342')+
C(130,90,36,'#66BB6A')+C(200,80,40,'#4CAF50')+C(270,90,36,'#66BB6A')+C(320,110,24,'#43A047')+
U('有',1,'#7B4F2C',30)+U('有',0,'#8D6E63',16)+apple(150,104,10)+apple(250,106,10)+apple(300,124,9)+apple(110,110,9)+
ln('M172 140 L190 172 M246 140 L230 172','#8D6E63',3)+
R(156,170,94,140,14,'#C68642')+U('有',2,'#A0522D',12)+U('有',3,'#A0522D',12)+U('有',4,'#A0522D',8)+U('有',5,'#A0522D',8)+
apple(176,166,14)+apple(204,160,15)+apple(232,166,14)+apple(190,146,11)+apple(220,146,11)+shadow(200,322,90,.24)};

// 读 leer en voz alta – el micrófono (讠: el punto = la cabeza, el gancho = el brazo) y el libro abierto sobre el atril (卖)
S['读']={bg:['#E8EAF6','#C5CAE9'],art:R(0,300,400,100,0,'#7986CB')+R(0,296,400,10,4,'#9FA8DA')+
U('读',1,'#455A64',14)+U('读',0,'#37474F',30)+E(140,98,14,10,'#90A4AE')+ln('M120 90 l30 10 M118 102 l28 10','#B0BEC5',2)+R(140,236,46,64,6,'#37474F')+E(162,300,44,8,'#263238')+
ln('M106 72 q-14 -10 -10 -30 M92 82 q-20 -14 -14 -40','#7E57C2',4,.8)+
P('M160 230 L310 228 L300 256 L170 258Z','#8D5B3A')+U('读',8,'#5D4037',9)+U('读',9,'#5D4037',9)+
P('M174 162 Q226 146 236 160 L236 238 Q220 226 172 240Z','#FFFFFF')+P('M236 160 Q250 144 290 150 L304 232 Q258 226 236 238Z','#FAFAFA')+ln('M236 160 V238','#BDBDBD',3)+
U('读',2,'#E57373',6)+U('读',4,'#90A4AE',4)+ln('M250 176 h40 M252 192 h36 M252 206 h40','#90A4AE',3)+shadow(240,304,90,.25)};

// 写 escribir – vista desde arriba del cuaderno espiralado (冖 = su borde y el espiral) con la lapicera que escribe la última línea
S['写']={bg:['#FFF8E1','#F5E3B5'],art:ln('M0 120 H400 M0 260 H400','#EAD7A6',3)+
'<g transform="rotate(-2 190 200)">'+shadow(192,318,110,.3)+R(100,96,190,214,8,'#FFFFFF')+'</g>'+
U('写',1,'#1E88E5',14)+U('写',0,'#1E88E5',14)+(function(){let s='';for(let x=150;x<260;x+=18)s+=C(x,98,5,'#90A4AE');return s;})()+
U('写',2,'#90CAF9',5)+ln('M122 196 H270 M122 224 H270','#BBDEFB',3)+U('写',4,'#3949AB',7)+
'<path d="M266 201 L212 288" stroke="#FF7043" stroke-width="26" stroke-linecap="round"/>'+'<path d="M278 182 L262 207" stroke="#455A64" stroke-width="26" stroke-linecap="round"/>'+P('M212 288 L200 312 L222 296Z','#37474F')+ln('M240 238 L226 260','#fff',4,.5)};

// 学 estudiar – el birrete (el horizontal y el 冖 = el tablero negro, el punto = la borla) apoyado sobre la pila de libros (子)
S['学']={bg:['#E0F2F1','#B2DFDB'],art:R(0,300,400,100,0,'#80CBC4')+shadow(206,304,120,.25)+
P('M96 160 L196 120 L296 156 L196 196Z','#212121')+U('学',4,'#212121',18)+U('学',3,'#212121',14)+R(160,170,72,30,4,'#37474F')+
U('学',2,'#FFC107',8)+C(222,124,8,'#FFC107')+P('M216 128 l-6 34 l14 0Z','#FFC107')+star(150,92,9,'#FFD54F')+star(184,78,7,'#FFD54F')+
R(130,200,150,30,6,'#43A047')+R(110,230,190,30,6,'#E53935')+R(126,260,170,36,6,'#1E88E5')+ln('M140 216 h120 M124 278 h150','#fff',3,.6)+U('学',6,'#FFB300',5)};
module.exports=S;
