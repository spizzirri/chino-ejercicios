// v7 pase 4 (F): 手 关 语 文 上 帮 病 热 作
const K=require('./v7k4.js');const {shadow,spark,heart,cloud,sun,ground,f,drop,ln,P,C,E,R,D,lg,rg,star,U,room,head}=K;
const S={};
const SKN='#FFCC9E',SKD='#E8A878';

// 手 mano – la mano abierta que saluda: los tres horizontales son las líneas de la palma (el largo llega al pulgar) y el gancho es la muñeca
S['手']={bg:['#E8EAF6','#9FA8DA'],art:R(0,0,400,400,0,'#C5CAE9',.4)+
R(150,290,104,110,10,'#3949AB')+R(146,290,112,22,8,'#283593')+
'<path d="M140 120 Q136 70 150 50 Q164 40 172 60 L176 110 L182 40 Q190 22 204 30 Q212 38 210 60 L212 110 L224 50 Q232 34 246 42 Q254 52 250 70 L242 120 L262 84 Q274 72 286 82 Q292 92 284 108 L262 170 Q300 170 320 190 Q326 206 306 210 Q280 210 260 220 L252 290 H156 L146 240 Q132 200 140 120Z" fill="'+SKN+'"/>'+
U('手',0,SKD,8)+U('手',1,SKD,8)+U('手',2,SKD,8)+U('手',3,SKD,10)+
ln('M110 90 q-20 30 0 60 M84 70 q-30 50 0 100 M310 60 q20 30 0 60','#fff',5,.8)};

// 关 cerrar – el portón cerrado: el horizontal largo es la tranca, las barridas son las hojas del portón y los dos puntos sostienen el cartel de “cerrado”
S['关']={bg:['#ECEFF1','#B0BEC5'],art:room(310,'#90A4AE','#78909C')+
R(90,120,240,190,6,'#8D5B3A')+R(100,130,108,180,0,'#A1887F')+R(212,130,108,180,0,'#A1887F')+ln('M128 130 V310 M156 130 V310 M184 130 V310 M240 130 V310 M268 130 V310 M296 130 V310','#8D6E63',3)+
U('关',4,'#6D4C41',8)+U('关',5,'#6D4C41',8)+U('关',3,'#5D4037',26)+R(190,198,30,30,6,'#FFC107')+'<path d="M196 200 V190 a9 9 0 0 1 18 0 V200" stroke="#FFC107" stroke-width="5" fill="none"/>'+C(205,212,4,'#5D4037')+
U('关',0,'#9E9E9E',3)+U('关',1,'#9E9E9E',3)+R(130,134,150,34,6,'#E53935')+U('关',2,'#FFFFFF',6)+
shadow(210,314,130,.25)};

// 语 idioma – dos globos de diálogo en idiomas distintos: 五 forma el globo grande, 口 el chico; 讠 = el globo terráqueo
S['语']={bg:['#E0F7FA','#80DEEA'],art:R(0,320,400,80,0,'#4DD0E1')+
'<path d="M176 86 H300 Q318 86 318 104 V196 Q318 210 300 210 H200 L176 230 L182 210 Q170 206 170 194 V104 Q170 86 176 86Z" fill="#FFFFFF"/>'+
U('语',2,'#E53935',6)+U('语',3,'#E53935',6)+U('语',4,'#E53935',6)+U('语',5,'#1E88E5',8)+
'<path d="M180 230 H290 Q300 230 300 240 V300 Q300 310 290 310 H220 L200 330 L202 310 H180 Q170 310 170 300 V240 Q170 230 180 230Z" fill="#FFF59D"/>'+
U('语',6,'#F9A825',6)+U('语',7,'#F9A825',6)+U('语',8,'#F9A825',6)+
C(100,220,44,'#29B6F6')+'<path d="M74 196 q20 -6 30 8 q-6 14 10 22 q-4 18 -20 22 q-10 -14 -26 -18 q-6 -20 6 -34Z M118 186 q16 6 20 24 q-12 6 -22 -4Z" fill="#66BB6A"/>'+
U('语',1,'#0288D1',6)+R(92,264,16,40,4,'#90A4AE')+R(74,300,52,12,6,'#78909C')+U('语',0,'#FFC107',8)+shadow(100,316,40,.2)};

// 文 escritura – el pincel de caligrafía: la barrida izquierda es su mango y la derecha, la tinta recién escrita sobre el papel; el horizontal es la varilla del rollo
S['文']={bg:['#FBE9E7','#FFCCBC'],art:R(0,0,400,400,0,'#EFEBE9')+
R(80,124,230,240,4,'#FFFDF5')+U('文',1,'#6D4C41',16)+C(98,144,10,'#4E342E')+C(282,132,10,'#4E342E')+ln('M100 150 v8 M280 136 v8','#BCAAA4',3)+
U('文',3,'#212121',14,.5)+
U('文',2,'#C8A06A',14)+'<path d="M96 276 L76 300 Q74 306 80 304 L102 290Z" fill="#212121"/>'+R(188,136,20,22,4,'#B71C1C')+U('文',0,'#B71C1C',8)+
E(330,330,40,16,'#37474F')+E(330,326,30,10,'#212121')+shadow(196,370,130,.15)};

// 上 subir – la bandera que sube por el mástil: el vertical es el mástil, el trazo corto es la bandera y el horizontal, el suelo
S['上']={bg:['#E3F2FD','#64B5F6'],art:cloud(90,90,.7,'#fff')+cloud(320,60,.5,'#fff')+R(0,286,400,114,0,'#81C784')+U('上',2,'#66BB6A',22)+
U('上',0,'#B0BEC5',12)+C(184,78,10,'#FFC107')+ln('M196 100 V280','#90A4AE',2)+
'<path d="M196 150 L280 140 Q272 170 284 196 L198 208Z" fill="#E53935"/>'+U('上',1,'#C62828',8)+star(238,172,10,'#FFEB3B')+
P('M300 120 l14 -20 l14 20 h-8 v20 h-12 v-20Z','#fff')+P('M300 200 l14 -20 l14 20 h-8 v20 h-12 v-20Z','#fff',.6)+
R(160,276,56,14,4,'#78909C')+shadow(188,292,50,.25)};

// 帮 ayudar – la mano que ayuda: desde arriba baja un brazo (el vertical del 阝) y desde abajo sube otro (el vertical del 巾); se agarran en el medio
S['帮']={bg:['#FFF3E0','#FFCC80'],art:sun(330,80,26,'#FFB74D')+
'<path d="M0 170 L206 160 L212 400 H0Z" fill="#8D6E63"/>'+'<path d="M0 170 L206 160 L210 176 L0 186Z" fill="#7CB342"/>'+ln('M40 230 l40 30 M120 280 l-30 50','#6D4C41',4)+
U('帮',0,'#9CCC65',8)+U('帮',1,'#9CCC65',8)+U('帮',2,'#689F38',10)+U('帮',3,'#5D4037',8)+
U('帮',5,'#1E88E5',30)+U('帮',4,'#1E88E5',14)+R(206,40,30,60,8,'#1E88E5')+
U('帮',8,'#FB8C00',30)+R(176,330,40,70,6,'#FB8C00')+
C(214,198,20,SKN)+C(198,212,18,SKN)+ln('M200 196 q12 -4 24 4 M196 210 q10 -6 22 0','#E8A878',3)+
U('帮',6,'#FFFFFF',6,.0)+U('帮',7,'#FFE0B2',6,.0)+ln('M260 230 q20 0 30 -20 M270 260 q30 -4 40 -30','#FFFFFF',4,.8)};

// 病 enfermo – la mesa de luz del enfermo: el 丙 es el botiquín, el vertical de adentro es el termómetro con fiebre; 疒 = la cabecera de la cama con la almohada
S['病']={bg:['#E1F5FE','#B3E5FC'],art:room(300,'#B0BEC5','#90A4AE')+
U('病',2,'#8D6E63',18)+U('病',1,'#8D6E63',18)+R(40,230,110,70,8,'#FFFFFF')+R(40,250,110,50,0,'#90CAF9')+U('病',4,'#E3F2FD',14)+U('病',3,'#FFFFFF',10)+
R(150,230,170,70,4,'#A1887F',.0)+
R(160,214,150,86,8,'#FFFFFF')+U('病',5,'#E53935',12)+U('病',7,'#B0BEC5',6)+R(276,238,24,8,2,'#E53935')+R(284,230,8,24,2,'#E53935')+
U('病',6,'#B0BEC5',6)+U('病',8,'#FFFFFF',14)+C(188,268,9,'#E53935')+ln('M213 186 V250','#E53935',5)+
E(270,210,12,8,'#FFFFFF')+E(282,204,10,6,'#81D4FA')+U('病',9,'#81D4FA',8)+
U('病',0,'#FFF59D',6,.0)+shadow(234,302,90,.2)};

// 热 calor – la olla hirviendo sobre el fuego: 灬 son las llamas, 执 es la olla con sus asas (los trazos de los costados)
S['热']={bg:['#FFF3E0','#FFAB91'],art:R(0,0,400,400,0,'#FFE0B2',.5)+R(40,300,320,100,0,'#424242')+R(60,244,280,16,6,'#212121')+
U('热',6,'#FF7043',22)+U('热',7,'#FF7043',22)+U('热',8,'#FF7043',22)+U('热',9,'#FF7043',22)+C(120,284,8,'#FFEB3B')+C(172,282,8,'#FFEB3B')+C(226,282,8,'#FFEB3B')+C(284,282,8,'#FFEB3B')+
P('M96 150 L306 140 L300 232 Q200 250 104 236Z','#90A4AE')+E(201,145,105,14,'#B0BEC5')+E(201,143,94,9,'#ECEFF1')+
U('热',0,'#546E7A',12)+U('热',2,'#78909C',8)+U('热',4,'#546E7A',12)+U('热',1,'#B0BEC5',6)+U('热',3,'#B0BEC5',6)+U('热',5,'#B0BEC5',6)+
ln('M150 110 q-14 -24 4 -48 M206 106 q-14 -24 4 -48 M262 110 q-14 -24 4 -48','#fff',6,.8)};

// 作 trabajar – el banco de carpintero: el horizontal de arriba es el tablón que se serrucha (la barrida es el serrucho), el vertical es la pata y los cortos, los estantes con herramientas; 亻 = la escoba apoyada
S['作']={bg:['#EFEBE9','#D7CCC8'],art:room(330,'#A1887F','#8D6E63')+
U('作',3,'#C68642',26)+P('M210 120 L320 116 L322 150 L212 156Z','#D7A86E',.0)+
U('作',2,'#B0BEC5',22)+ln('M214 76 l-18 70','#90A4AE',4)+R(210,58,26,26,6,'#E53935')+
U('作',4,'#8D5B3A',16)+ln('M310 150 V330','#8D5B3A',14)+U('作',5,'#A1887F',12)+U('作',6,'#A1887F',12)+
R(258,186,16,12,2,'#455A64')+P('M282 188 l20 -4 l2 10 l-20 4Z','#FFC107')+C(270,236,6,'#90A4AE')+C(290,234,6,'#90A4AE')+
E(250,334,40,6,'#FFE0B2')+C(220,330,4,'#FFE0B2')+C(286,334,3,'#FFE0B2')+
U('作',1,'#C8A06A',10)+P('M112 290 L160 290 L168 330 L104 330Z','#FFC107')+ln('M116 300 L112 330 M136 300 V330 M156 300 L162 330','#F9A825',3)+U('作',0,'#C8A06A',8,.0)+shadow(230,334,110,.2)};
module.exports=S;
