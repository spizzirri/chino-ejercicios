// v7 pase 4 (D): 北 面 电 脑 衣 服 饭 米 茶 菜 蛋 色
const K=require('./v7k4.js');const {shadow,spark,heart,cloud,sun,ground,f,drop,ln,P,C,E,R,D,lg,rg,star,U,room}=K;
const A0=require('../approved10.js');const A=A0.S||A0;
const S={};
// 饭 茶 电: vuelven las versiones aprobadas de muestras_10_v6 (el modelo del principio “los trazos forman el objeto”)
for(const h of ['饭','茶','电'])S[h]=A[h];

// 北 norte – el oso polar sobre el témpano: la curva larga del 匕 es su lomo y el trazo corto, la pata que saluda; 丬 = el cartel que apunta al norte
S['北']={bg:['#B3E5FC','#4FC3F7'],art:R(0,250,400,150,0,'#0277BD')+ln('M20 290 h60 M300 330 h70 M120 360 h80','#4FC3F7',4)+
P('M150 300 Q200 268 360 280 Q380 310 340 330 H170 Q130 320 150 300Z','#E1F5FE')+P('M170 330 H340 L330 344 H180Z','#81D4FA')+
'<path d="M210 96 Q196 200 226 290 Q260 300 314 290 Q330 250 300 190 Q290 120 250 92Z" fill="#FAFAFA"/>'+U('北',4,'#90A4AE',16)+U('北',3,'#FAFAFA',22)+U('北',3,'#B0BEC5',4)+C(282,142,12,'#FAFAFA')+
C(248,70,26,'#FAFAFA')+'<circle cx="248" cy="70" r="26" fill="none" stroke="#90A4AE" stroke-width="3"/>'+C(230,50,8,'#FAFAFA')+C(266,50,8,'#FAFAFA')+C(230,50,4,'#B0BEC5')+C(266,50,4,'#B0BEC5')+C(240,66,3.5,'#222')+C(258,66,3.5,'#222')+E(249,78,6,4,'#222')+ln('M244 86 q5 4 10 0','#222',2)+
E(250,296,20,8,'#CFD8DC')+E(300,292,18,8,'#CFD8DC')+
U('北',0,'#8D6E63',14)+P('M106 182 L156 172 L160 202 L110 206Z','#E53935')+U('北',1,'#FFFFFF',6)+P('M156 160 L144 140 L132 162Z','#FFFFFF')+U('北',2,'#FFFFFF',24)+
shadow(250,298,70,.25)};

// 面 fideos – el tazón de fideos: el 囗 es el tazón, los dos verticales de adentro son los palitos que levantan los fideos
S['面']={bg:['#FFF3E0','#FFCC80'],art:R(0,300,400,100,0,'#6D4C41')+R(0,296,400,10,4,'#8D6E63')+shadow(200,302,120,.3)+
'<path d="M96 166 L298 154 Q296 280 250 300 H150 Q100 280 96 166Z" fill="#E53935"/>'+ln('M110 230 Q200 250 290 226','#FFCDD2',5)+E(197,160,101,16,'#FFE0B2')+
'<path d="M120 162 q20 -14 40 0 t40 0 t40 0 t40 0" stroke="#FFCA28" stroke-width="8" fill="none"/>'+
U('面',4,'#8D6E63',10)+U('面',5,'#8D6E63',10)+
'<path d="M174 160 q-8 30 4 60 q-8 30 0 50 M190 160 q8 30 -4 60 q8 30 0 50 M218 160 q-8 30 4 60 M232 160 q8 30 -4 60" stroke="#FFCA28" stroke-width="6" fill="none"/>'+
E(260,166,16,8,'#FFFFFF')+C(260,166,6,'#FB8C00')+E(130,168,14,6,'#66BB6A')+
ln('M150 120 q-10 -20 4 -40 M250 116 q-10 -20 4 -40','#fff',5,.6)};

// 脑 cerebro/computadora – la computadora: 月 es el gabinete, el cuadro de la derecha es el monitor y el punto, la cámara
S['脑']={bg:['#E8EAF6','#C5CAE9'],art:room(300,'#8D6E63','#6D4C41')+shadow(200,304,150,.3)+
R(62,94,108,206,10,'#37474F')+R(74,110,84,60,4,'#455A64')+C(116,250,10,'#4CAF50')+U('脑',0,'#263238',8)+U('脑',1,'#263238',8)+
R(180,136,140,140,10,'#263238')+R(192,148,116,116,4,'#4FC3F7')+
'<path d="M222 210 q-14 -30 14 -40 q16 -16 34 0 q24 4 18 30 q6 24 -20 26 q-22 12 -40 0 q-22 -2 -6 -16Z" fill="#F48FB1"/>'+ln('M250 176 v48 M232 196 q10 6 18 0 M250 206 q12 6 22 -4','#EC407A',3)+
U('脑',5,'#37474F',10)+C(250,108,6,'#B0BEC5')+R(236,276,28,22,0,'#37474F')+R(206,294,88,8,4,'#37474F')};

// 衣 ropa – la remera tendida sobre la cama: el horizontal son los hombros, las barridas son las mangas y el ruedo, el vertical es la tapeta
S['衣']={bg:['#E3F2FD','#90CAF9'],art:R(0,0,400,400,0,'#BBDEFB')+ln('M0 60 H400 M0 140 H400 M0 220 H400 M0 300 H400 M0 380 H400','#90CAF9',3)+
'<path d="M100 146 L276 120 L330 180 L290 210 L266 186 L300 290 Q200 310 120 290 L146 196 L112 220 L70 180Z" fill="#FFCA28"/>'+
'<path d="M170 132 Q196 160 222 128" stroke="#F9A825" stroke-width="8" fill="none"/>'+
U('衣',1,'#F9A825',14)+U('衣',2,'#F9A825',10)+U('衣',5,'#F9A825',10)+U('衣',3,'#F57F17',6)+U('衣',4,'#F57F17',6)+U('衣',0,'#90A4AE',4,.0)+
C(186,226,5,'#fff')+C(190,256,5,'#fff')+heart(250,240,14,'#E53935')+shadow(200,300,110,.15)};

// 服 ropa – el vestido en el maniquí de la tienda (卩 = el soporte, 又 = la falda); 月 = el espejo
S['服']={bg:['#FCE4EC','#F8BBD0'],art:room(320,'#E1BEE7','#CE93D8')+shadow(220,324,90,.25)+
R(74,90,92,220,40,'#B39DDB')+R(84,100,72,200,34,'#E3F2FD')+ln('M100 130 L130 110 M100 160 L144 130','#fff',4,.8)+U('服',0,'#7E57C2',8)+U('服',1,'#7E57C2',8)+R(80,304,80,10,4,'#7E57C2')+
'<path d="M206 96 Q236 82 270 100 L264 150 Q240 140 214 150Z" fill="#EC407A"/>'+'<path d="M214 150 Q240 140 264 150 L330 286 Q240 306 180 286Z" fill="#F06292"/>'+ln('M206 184 Q246 196 290 182 M196 240 Q250 254 310 238','#F8BBD0',4)+
U('服',4,'#AD1457',8)+U('服',6,'#AD1457',6)+U('服',7,'#AD1457',6)+U('服',5,'#8D6E63',8)+R(180,312,40,8,4,'#6D4C41')};

// 米 arroz – la planta de arroz en el arrozal: el vertical es el tallo, las barridas y el horizontal son las hojas y los puntos, las espigas cargadas de granos
S['米']={bg:['#FFF8E1','#FFE0B2'],art:sun(330,70,30,'#FFB74D')+R(0,280,400,120,0,'#80CBC4')+ln('M20 300 h80 M260 320 h100 M60 350 h120','#B2DFDB',4)+
ln('M40 280 v-60 M60 280 v-50 M340 280 v-60 M360 280 v-48','#9CCC65',5)+
U('米',3,'#7CB342',12)+U('米',4,'#8BC34A',18)+U('米',5,'#8BC34A',18)+U('米',2,'#9CCC65',14)+
U('米',0,'#F9A825',6)+U('米',1,'#F9A825',6)+
E(118,112,8,5,'#FFCA28')+E(132,122,8,5,'#FFCA28')+E(144,134,8,5,'#FFCA28')+E(124,136,8,5,'#FFCA28')+E(150,150,8,5,'#FFCA28')+
E(262,88,8,5,'#FFCA28')+E(250,108,8,5,'#FFCA28')+E(238,124,8,5,'#FFCA28')+E(256,128,8,5,'#FFCA28')+E(222,140,8,5,'#FFCA28')+
E(194,70,8,5,'#FFCA28')+E(190,56,6,4,'#FFCA28')+
E(196,334,40,8,'#4DB6AC')+E(190,330,24,4,'#B2DFDB',.6)};

// 菜 verdura – la planta de pak choi en la huerta: 艹 son las hojitas de arriba, 木 es la planta (tallo y hojas grandes)
S['菜']={bg:['#F1F8E9','#C5E1A5'],art:R(0,300,400,100,0,'#795548')+ln('M0 330 Q200 316 400 334','#5D4037',4)+
'<path d="M196 330 Q120 300 96 220 Q150 230 196 330Z" fill="#66BB6A"/>'+'<path d="M200 330 Q280 300 310 220 Q250 230 200 330Z" fill="#66BB6A"/>'+
U('菜',9,'#43A047',22)+U('菜',10,'#43A047',22)+U('菜',8,'#F1F8E9',18)+U('菜',7,'#81C784',14)+
'<path d="M150 210 Q196 120 250 210Z" fill="#81C784"/>'+U('菜',3,'#A5D6A7',10)+U('菜',4,'#A5D6A7',8)+U('菜',5,'#A5D6A7',8)+U('菜',6,'#A5D6A7',8)+
U('菜',0,'#7CB342',12)+U('菜',1,'#7CB342',8)+U('菜',2,'#7CB342',8)+
P('M300 300 L330 230 L346 300Z','#FF7043',.0)+E(330,300,30,10,'#5D4037')+P('M320 296 L330 250 L340 296Z','#FB8C00')+ln('M330 250 l-6 -16 M330 250 l6 -16','#43A047',4)+
E(70,300,20,10,'#E53935')+ln('M70 290 v-14','#43A047',4)};

// 蛋 huevo – el huevo frito en la sartén: el 口 es la yema; arriba esperan dos huevos más en la huevera
S['蛋']={bg:['#FFF8E1','#FFECB3'],art:R(0,0,400,400,0,'#ECEFF1')+ln('M0 100 H400 M0 200 H400 M0 300 H400 M100 0 V400 M200 0 V400 M300 0 V400','#CFD8DC',3)+
C(196,250,140,'#37474F')+C(196,250,124,'#455A64')+'<path d="M330 210 L400 170 V200 L338 236Z" fill="#212121"/>'+
'<path d="M100 250 Q90 180 160 186 Q220 160 260 200 Q310 230 280 280 Q260 330 190 320 Q110 320 100 250Z" fill="#FFFFFF"/>'+
C(192,244,40,'#FFA000')+C(184,236,12,'#FFE082')+
U('蛋',4,'#FFFFFF',14,.0)+
R(90,60,220,70,14,'#D7CCC8')+E(140,80,24,30,'#FFF3E0')+E(200,76,24,30,'#FFE0B2')+E(260,80,24,30,'#FFF3E0')+U('蛋',0,'#BCAAA4',6)};

// 色 color – la paleta de pintor: la curva final es su borde, el primer trazo es el pincel y el 巴 rodea el agujero para el pulgar
S['色']={bg:['#FFFDE7','#FFF59D'],art:R(0,0,400,400,0,'#FFFDE7')+
'<path d="M90 170 Q110 110 200 100 Q300 96 320 170 Q336 240 300 260 Q260 300 190 300 Q110 300 96 250 Q86 210 90 170Z" fill="#D7A86E"/>'+U('色',5,'#B07D45',14)+shadow(206,310,120,.2)+
C(196,192,16,'#FFFDE7')+
C(120,200,18,'#E53935')+C(256,120,18,'#1E88E5')+C(290,190,18,'#43A047')+C(140,130,16,'#FFC107',.0)+C(260,276,16,'#8E24AA')+C(204,270,16,'#FF7043')+C(296,232,14,'#FDD835')+
U('色',0,'#8D6E63',10)+'<path d="M120 145 l-24 36 l20 -2 l14 -24Z" fill="#E53935"/>'+R(178,56,16,20,3,'#90A4AE')+
U('色',1,'#FFC107',6)+U('色',2,'#C08A50',5)+U('色',4,'#C08A50',5)};
module.exports=S;
