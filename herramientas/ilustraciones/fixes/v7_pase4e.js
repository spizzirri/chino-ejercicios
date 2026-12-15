// v7 pase 4 (E): 小 习 左 个 去 想 爱 谢 话 都
const K=require('./v7k4.js');const {shadow,spark,heart,cloud,sun,ground,f,drop,ln,P,C,E,R,D,lg,rg,star,U,room,head}=K;
const S={};

// 小 pequeño – el ratoncito frente a la cuña de queso gigante: el gancho vertical es su cola levantada, el punto derecho es el borde del queso
S['小']={bg:['#FFF8E1','#FFE0B2'],art:R(0,320,400,80,0,'#A1887F')+R(0,316,400,10,4,'#BCAAA4')+
'<path d="M230 160 L330 210 L330 318 H230Z" fill="#FFCA28"/>'+'<path d="M230 160 L330 210 L330 230 L230 182Z" fill="#FFE082"/>'+U('小',2,'#FFB300',12)+
C(270,250,12,'#FFB300')+C(304,286,9,'#FFB300')+C(252,296,7,'#FFB300')+shadow(280,322,60,.25)+
U('小',0,'#F48FB1',8)+shadow(118,324,54,.3)+
E(122,294,46,30,'#9E9E9E')+E(130,300,30,18,'#BDBDBD')+C(74,282,26,'#9E9E9E')+C(66,256,14,'#9E9E9E')+C(66,256,8,'#F8BBD0')+C(92,258,14,'#9E9E9E')+C(92,258,8,'#F8BBD0')+
C(66,280,4.5,'#212121')+C(67,278,1.5,'#fff')+C(50,290,6,'#F06292')+ln('M52 296 L24 300 M52 292 L26 286 M54 300 L30 312','#616161',1.5)+
E(102,322,10,5,'#F48FB1')+E(142,322,10,5,'#F48FB1')+U('小',1,'#FFCA28',10)};

// 习 practicar – el pajarito practica volar: el 习 es su ala desplegada (el gancho es el borde y los puntos, las plumas)
S['习']={bg:['#E1F5FE','#B3E5FC'],art:cloud(310,70,.7,'#fff')+cloud(70,60,.5,'#fff')+R(30,300,320,14,7,'#8D6E63')+E(340,300,30,14,'#66BB6A')+shadow(170,310,80,.15)+
E(176,226,70,52,'#FFB74D')+E(186,240,40,28,'#FFE0B2')+P('M240 230 L300 210 L290 250Z','#FB8C00')+
'<path d="M126 106 Q200 150 249 241 Q220 262 179 265 Q130 240 120 170Z" fill="#FF7043"/>'+U('习',0,'#E64A19',10)+U('习',1,'#FFCCBC',8)+U('习',2,'#FFCCBC',8)+
C(98,196,32,'#FFB74D')+C(88,190,5,'#212121')+C(89,188,1.6,'#fff')+P('M66 196 L50 204 L66 210Z','#FFA000')+C(100,208,6,'#FF8A65',.6)+
ln('M160 274 L156 300 M190 276 L194 300','#6D4C41',4)+
'<path d="M40 150 q30 -40 60 -10 t60 -30" stroke="#fff" stroke-width="3" stroke-dasharray="8 8" fill="none"/>'};

// 左 izquierda – el cartel de ruta con la flecha hacia la izquierda (el primer horizontal); la barrida larga es el camino que dobla; 工 = el poste y su base
S['左']={bg:['#E8F5E9','#A5D6A7'],art:R(0,250,400,150,0,'#81C784')+
'<path d="M176 250 Q120 300 30 400 H150 Q170 320 210 250Z" fill="#9E9E9E"/>'+'<path d="M190 260 Q150 310 100 380" stroke="#fff" stroke-width="4" stroke-dasharray="14 12" fill="none"/>'+
U('左',1,'#757575',8)+
U('左',3,'#90A4AE',16)+R(150,286,140,16,6,'#78909C')+U('左',4,'#607D8B',10)+
R(108,110,182,82,10,'#1E88E5')+R(116,118,166,66,6,'#1E88E5')+'<rect x="116" y="118" width="166" height="66" rx="6" fill="none" stroke="#fff" stroke-width="3"/>'+
U('左',0,'#FFFFFF',14)+P('M100 156 L140 128 L140 186Z','#FFFFFF')+U('左',2,'#B0BEC5',8)+cloud(320,70,.6,'#fff')+shadow(220,300,70,.2)};

// 个 (clasificador) – una carpa en el bosque: el 人 es la lona y el vertical, el palo central y la puerta
S['个']={bg:['#E0F7FA','#B2EBF2'],art:P('M0 250 L70 140 L140 250Z','#4DB6AC')+P('M260 250 L330 120 L400 250Z','#4DB6AC')+R(0,250,400,150,0,'#9CCC65')+
'<path d="M190 76 Q140 160 70 230 L330 206 Q260 170 203 108Z" fill="#FF8F00"/>'+P('M70 230 L330 206 L330 222 L70 246Z','#E65100')+
U('个',0,'#E65100',12)+U('个',1,'#E65100',12)+
'<path d="M196 176 L170 238 L230 234Z" fill="#5D4037"/>'+U('个',2,'#8D6E63',8)+
ln('M70 236 L50 260 M330 214 L352 238','#795548',3)+shadow(200,248,140,.2)+
P('M300 290 l12 -26 l12 26Z','#FF7043')+ln('M296 296 L330 286 M296 286 L330 296','#6D4C41',5)};

// 去 ir – la valija con ruedas lista para ir al aeropuerto: 土 es la manija telescópica (el vertical) y la tapa, 厶 son las correas
S['去']={bg:['#E3F2FD','#90CAF9'],art:R(0,320,400,80,0,'#B0BEC5')+ln('M0 340 H400','#CFD8DC',3)+
'<path d="M290 70 l50 -14 l6 8 l-40 18 l10 20 l-8 2 l-14 -18 l-18 8 l-2 -6Z" fill="#fff"/>'+ln('M240 90 q30 -10 50 -20','#fff',3,.6)+
U('去',1,'#90A4AE',12)+U('去',0,'#455A64',18)+
R(86,198,236,112,18,'#7E57C2')+R(86,198,236,20,10,'#5E35B1')+U('去',2,'#5E35B1',16)+
U('去',3,'#FFC107',10)+U('去',4,'#FFC107',10)+C(270,250,14,'#FF7043')+star(130,270,12,'#fff')+
C(120,318,12,'#263238')+C(290,318,12,'#263238')+shadow(204,330,120,.25)};

// 想 extrañar/pensar – la foto de casa en su portarretrato (目) y el corazón que la extraña (心); 木 = la plantita del escritorio
S['想']={bg:['#FFF3E0','#FFE0B2'],art:room(300,'#BCAAA4','#A1887F')+
R(196,96,92,136,6,'#8D6E63')+R(208,108,68,112,3,'#B3E5FC')+P('M214 200 L240 170 L268 200Z','#E57373')+R(222,200,36,20,0,'#FFF3E0')+sun(256,124,10,'#FFC107')+
U('想',4,'#6D4C41',10)+U('想',5,'#6D4C41',10)+U('想',6,'#A1887F',4)+U('想',7,'#A1887F',4)+U('想',8,'#6D4C41',10)+
P('M110 236 H188 L178 290 H120Z','#26A69A')+U('想',1,'#558B2F',8)+U('想',0,'#7CB342',14)+U('想',2,'#7CB342',14)+U('想',3,'#7CB342',10)+
'<path d="M200 330 C120 290 110 250 150 246 C176 244 190 262 200 274 C210 262 224 244 250 246 C290 250 280 290 200 330Z" fill="#E53935"/>'+
U('想',10,'#C62828',8)+U('想',9,'#F48FB1',10)+U('想',11,'#F48FB1',8)+U('想',12,'#F48FB1',10)};

// 爱 amar – el abrazo cerrado: los dos horizontales del medio son los brazos que se rodean y las barridas de abajo, las piernas y la pollera
S['爱']={bg:['#FCE4EC','#F8BBD0'],art:ground(318,'#F48FB1','#F06292')+shadow(204,322,100,.25)+heart(110,60,14,'#E91E63')+heart(300,60,18,'#E91E63')+heart(330,120,10,'#F06292')+
ln('M160 218 L150 316 M186 218 L184 316','#37474F',18)+E(146,318,14,6,'#263238')+E(184,318,14,6,'#263238')+
P('M210 218 L282 218 L310 300 L190 300Z','#AB47BC')+U('爱',9,'#8E24AA',8)+ln('M226 300 L224 316 M266 300 L270 316','#FFCC80',10)+E(222,318,12,6,'#6A1B9A')+E(272,318,12,6,'#6A1B9A')+
P('M140 92 L206 96 L200 222 L144 222Z','#1E88E5')+P('M206 92 L270 96 L282 222 L206 222Z','#AB47BC')+
R(168,70,16,26,6,'#FFD7B5')+R(222,68,16,28,6,'#FFD7B5')+
U('爱',5,'#1565C0',24)+C(268,182,12,'#FFD7B5')+U('爱',6,'#8E24AA',22)+C(132,202,12,'#FFD7B5')+
U('爱',7,'#1565C0',6)+U('爱',8,'#7B1FA2',6)+
K.phead(172,54,24,1,{hair:'#3A2A20',eyes:'smile',mouth:'smile'})+K.phead(234,52,24,-1,{hair:'#5D4037',eyes:'smile',mouth:'smile',bun:true})};

// 谢 agradecer – el ramo de “¡gracias!”: los verticales largos son los tallos, cada flor nace en la punta de un trazo; 讠 = la tarjetita
S['谢']={bg:['#FFF3E0','#FFE0B2'],art:R(0,312,400,88,0,'#A1887F')+R(0,306,400,10,4,'#BCAAA4')+
U('谢',10,'#43A047',10)+U('谢',3,'#43A047',10)+U('谢',4,'#66BB6A',8)+U('谢',9,'#66BB6A',12)+U('谢',2,'#43A047',8)+
C(198,62,22,'#E91E63')+C(198,62,9,'#FFEB3B')+C(282,80,24,'#FFB300')+C(282,80,9,'#E65100')+C(160,110,18,'#7E57C2')+C(160,110,7,'#FFEB3B')+C(330,152,16,'#E91E63')+C(330,152,6,'#FFEB3B')+
P('M140 220 L330 196 L300 312 H178Z','#4FC3F7')+P('M140 220 L330 196 L320 214 L150 236Z','#29B6F6')+U('谢',8,'#0288D1',8)+U('谢',7,'#81D4FA',6)+U('谢',11,'#81D4FA',6)+
U('谢',1,'#8D6E63',6)+R(46,126,84,58,6,'#FFFFFF')+heart(88,154,14,'#E91E63')+U('谢',0,'#E91E63',6)+shadow(240,314,80,.25)};

// 话 hablar – el teléfono antiguo: el horizontal largo es el tubo, el 口 es la base con el disco; el 讠 es el cable rizado
S['话']={bg:['#E0F2F1','#80CBC4'],art:R(0,300,400,100,0,'#00695C')+R(0,296,400,10,4,'#26A69A')+shadow(236,302,90,.3)+
P('M180 214 L292 210 L304 296 H168Z','#E53935')+C(236,256,26,'#FFEBEE')+C(236,256,8,'#E53935')+U('话',5,'#B71C1C',8)+U('话',6,'#B71C1C',8)+U('话',7,'#B71C1C',8)+
U('话',3,'#C62828',26)+E(170,192,18,14,'#C62828')+E(318,174,18,14,'#C62828')+U('话',4,'#E57373',8)+U('话',2,'#E57373',8)+
U('话',1,'#37474F',6)+'<path d="M170 238 q-20 30 -10 60" stroke="#37474F" stroke-width="5" fill="none"/>'+
ln('M330 120 l14 -14 M340 140 h20 M316 106 l4 -20','#FFC107',5)+'<path d="M40 70 Q40 40 90 40 H130 Q170 40 170 70 Q170 100 130 100 H96 L80 120 L84 100 Q40 100 40 70Z" fill="#fff"/>'+C(80,70,6,'#26A69A')+C(105,70,6,'#26A69A')+C(130,70,6,'#26A69A')};

// 都 todos – los pajaritos, todos en fila sobre los cables: 阝 es el poste y su brazo, los horizontales de 者 son los cables
S['都']={bg:['#FFF8E1','#FFCC80'],art:sun(80,70,28,'#FFB74D')+R(0,320,400,80,0,'#AED581')+
U('都',9,'#6D4C41',16)+U('都',8,'#455A64',8)+R(220,110,60,12,4,'#5D4037')+shadow(240,326,30,.3)+
ln('M0 162 L77 173 M0 118 L115 119','#455A64',4)+U('都',2,'#455A64',6)+U('都',0,'#455A64',6)+
R(124,206,70,86,4,'#FFF3E0',.0)+
[[94,160],[128,154],[162,150],[196,148],[140,104],[168,102]].map(([x,y],i)=>E(x,y-14,13,11,['#42A5F5','#EF5350','#66BB6A','#FFCA28','#AB47BC','#26C6DA'][i])+C(x+9,y-24,8,['#42A5F5','#EF5350','#66BB6A','#FFCA28','#AB47BC','#26C6DA'][i])+C(x+11,y-26,2,'#212121')+P('M'+(x+16)+' '+(y-24)+' l7 2 l-7 3Z','#FF8F00')).join('')+
P('M124 200 L196 196 L196 300 L130 300Z','#FFCC80',.0)};
module.exports=S;
