// v7 pase 4 (B): los trazos forman el objeto – 吃 喝 买 能 喜 请 问 打 给 用 穿
const K=require('./v7k4.js');const {shadow,spark,heart,cloud,sun,ground,f,drop,ln,P,C,E,R,D,lg,rg,star,U,room}=K;
const S={};
const coin=(x,y,r)=>C(x,y,r,'#FFC107')+C(x,y,r*0.7,'#FFD54F');

// 吃 comer – el tazón (el gancho = su curva) y los palitos (los dos trazos de arriba) que levantan un dumpling; 口 = el platito de salsa
S['吃']={bg:['#FFF3E0','#F7CFA0'],art:R(0,262,400,138,0,'#A86F44')+R(0,258,400,10,4,'#C98B52')+shadow(254,300,90,.3)+
'<path d="M176 204 Q186 300 250 302 Q320 296 330 240 Z" fill="#1E88E5"/>'+E(253,222,78,22,'#FFFFFF',null,14)+E(253,218,70,16,'#F5F5F5',null,14)+ln('M200 266 q50 18 110 -10','#90CAF9',4)+
U('吃',3,'#8D6E63',12)+U('吃',4,'#8D6E63',12)+C(178,150,16,'#FFF3E0')+ln('M168 146 q10 -10 20 0','#E0C9A6',3)+
R(76,146,72,86,10,'#FFFFFF',.0)+'<path d="M80 150 L144 146 L146 228 L94 232Z" fill="#ECEFF1"/>'+E(116,190,22,24,'#5D4037')+
ln('M220 196 q-6 -16 4 -30 M260 196 q-6 -16 4 -30','#fff',3,.6)};

// 喝 beber – el vaso de jugo: 日 = la parte de arriba del vaso con el sorbete, el gancho de abajo = su costado; 口 = la rodaja de naranja
S['喝']={bg:['#E0F7FA','#B2EBF2'],art:R(0,300,400,100,0,'#4DD0E1')+R(0,296,400,10,4,'#B2EBF2')+shadow(232,304,80,.25)+
D(lg('j4','#FFCC80','#F57C00'))+'<path d="M172 90 L282 90 L292 290 Q292 300 282 300 H190 Q180 300 178 290Z" fill="#E1F5FE" fill-opacity=".7"/>'+'<path d="M176 150 L284 150 L290 288 Q290 296 282 296 H190 Q182 296 180 288Z" fill="url(#j4)"/>'+
U('喝',3,'#B3E5FC',8)+U('喝',4,'#B3E5FC',8)+U('喝',8,'#B3E5FC',8)+U('喝',7,'#E53935',10)+ln('M172 203 L150 230','#E53935',10)+C(212,210,6,'#fff',.5)+C(250,250,5,'#fff',.5)+
C(112,180,40,'#FB8C00')+C(112,180,32,'#FFCC80')+ln('M112 148 V212 M80 180 H144 M89 157 L135 203 M135 157 L89 203','#FFB74D',3)+
C(330,300,0,'#fff')};

// 买 comprar – la bolsa de compras: el primer trazo = la manija, el horizontal = el borde, la barrida = la baguette que asoma
S['买']={bg:['#F1F8E9','#D4EAC0'],art:R(0,320,400,80,0,'#A1887F')+shadow(200,324,120,.25)+
U('买',4,'#E0A458',26)+ln('M130 268 L118 290','#C68642',3)+ln('M172 170 l-10 10 M156 200 l-10 10 M140 232 l-10 10','#C68642',3)+
U('买',0,'#8D6E63',10)+P('M104 220 L300 210 L280 322 H120Z','#D7A86E')+P('M104 220 L300 210 L298 226 L106 236Z','#C08A50')+U('买',5,'#C08A50',8)+
P('M164 210 L156 150 L176 150 L174 210Z','#FB8C00')+ln('M160 150 l-8 -16 M170 150 l6 -18','#43A047',5)+C(250,196,16,'#E53935')+C(274,206,12,'#7CB342')+
R(222,262,40,26,4,'#FFF')+C(230,275,3,'#E53935')};

// 能 poder – el oso forzudo (能 era “oso”): los trazos de la izquierda = su cuerpo y pierna, los 匕 = los brazos que sacan músculo y la otra pierna
S['能']={bg:['#FFF8E1','#FFE0A8'],art:ground(318,'#AED581','#9CCC65')+shadow(206,322,100,.24)+
E(196,186,84,114,'#8D6E63')+C(190,76,24,'#8D6E63')+E(196,214,50,66,'#D7B49E')+
U('能',6,'#8D6E63',30)+C(222,132,18,'#6D4C41')+U('能',8,'#8D6E63',30)+C(228,248,18,'#6D4C41')+
U('能',2,'#8D6E63',30)+U('能',9,'#8D6E63',30)+E(104,312,26,12,'#6D4C41')+E(320,254,22,14,'#6D4C41')+
C(190,44,28,'#8D6E63')+C(166,22,10,'#8D6E63')+C(214,22,10,'#8D6E63')+C(166,22,5,'#D7B49E')+C(214,22,5,'#D7B49E')+E(190,54,12,9,'#D7B49E')+C(180,40,3.5,'#222')+C(200,40,3.5,'#222')+E(190,50,4,3,'#3E2723')+ln('M184 58 q6 5 12 0','#3E2723',2)+
star(320,100,10,'#FFC107')+star(80,100,8,'#FFC107')};

// 喜 alegría – el gran tambor de fiesta: 口 y 丷 = el tambor, el horizontal largo = el travesaño, el 口 de abajo = el soporte; 士 = los palillos cruzados
S['喜']={bg:['#FFEBEE','#F8BBD0'],art:R(0,330,400,70,0,'#D32F2F')+ln('M0 40 Q100 70 200 40 T400 40','#795548',3)+P('M40 50 l10 22 l10 -22Z','#FFC107')+P('M340 50 l10 22 l10 -22Z','#43A047')+
U('喜',0,'#8D6E63',10)+U('喜',2,'#8D6E63',10)+C(270,87,10,'#E53935')+C(242,126,10,'#E53935')+U('喜',1,'#A1887F',8)+
E(196,148,76,18,'#FFE0B2')+R(120,148,152,82,0,'#E53935')+E(196,148,76,18,'#FFE0B2')+ln('M126 170 Q196 184 266 170 M126 214 Q196 228 266 214','#FFC107',4)+C(132,192,4,'#FFC107')+C(260,192,4,'#FFC107')+
U('喜',8,'#6D4C41',16)+R(140,262,112,64,4,'#8D5B3A')+R(150,272,92,44,3,'#A1887F')+shadow(196,334,110,.25)+
ln('M90 120 l-12 -8 M300 120 l12 -8 M96 150 h-14','#FF7043',4)};

// 请 invitar – la puerta abierta de la casa (月 = el marco y los paneles), 主 = el alero; 讠 = el farol de bienvenida
S['请']={bg:['#FFE0B2','#FFB74D'],art:room(318,'#D7B48A','#BF9563')+R(170,60,170,258,0,'#FFF3E0')+
U('请',2,'#8D6E63',14)+U('请',3,'#8D6E63',14)+U('请',5,'#6D4C41',20)+U('请',4,'#8D6E63',10)+
R(196,198,78,120,3,'#FFF59D')+P('M200 202 L236 214 V318 L200 318Z','#8D5B3A')+U('请',6,'#5D4037',12)+U('请',7,'#5D4037',12)+C(230,266,4,'#FFD54F')+
R(180,318,110,12,5,'#E57373')+
U('请',1,'#37474F',8)+C(142,98,18,'#FFF59D')+C(142,98,26,'#FFF59D',.3)+U('请',0,'#37474F',6)+shadow(236,322,80,.2)};

// 问 preguntar – la puerta (门 = el marco) con la ventanita (口) desde la que alguien pregunta “¿?”
S['问']={bg:['#E8EAF6','#C5CAE9'],art:room(310,'#9FA8DA','#7986CB')+
R(110,98,182,212,4,'#8D6E63')+U('问',1,'#5D4037',22)+U('问',2,'#5D4037',22)+U('问',0,'#FFC107',10)+
R(156,170,88,72,8,'#FFF59D')+U('问',3,'#37474F',8)+U('问',4,'#37474F',8)+U('问',5,'#37474F',8)+C(270,214,6,'#FFD54F')+
'<path d="M250 130 Q310 100 340 130 Q360 160 330 176 L320 196 L310 176 Q270 176 250 150Z" fill="#fff"/>'+K.qmark(300,138,16,'#3949AB')+shadow(200,314,110,.2)};

// 打 golpear – el martillo (扌: el mango = el vertical, la cabeza = el horizontal) clava el clavo gigante (丁) en la madera
S['打']={bg:['#FBE9E7','#F2CBBE'],art:R(0,0,400,280,0,'#D7CCC8',.4)+R(0,290,400,110,0,'#C68642')+ln('M0 330 H400 M0 366 H400','#A0522D',3,.6)+
U('打',1,'#A1887F',22)+U('打',0,'#546E7A',34)+E(140,150,14,8,'#90A4AE')+U('打',2,'#FFC107',4,.0)+
ln('M70 120 q-14 10 -10 26 M62 180 q-14 6 -14 20','#FF7043',4)+
U('打',3,'#90A4AE',22)+U('打',4,'#B0BEC5',14)+ln('M210 156 h90','#ECEFF1',4,.8)+shadow(250,294,60,.3)+
ln('M200 130 l-10 -14 M260 126 v-16 M320 134 l10 -14','#FFC107',4)};

// 给 dar – el regalo: 合 = el moño (人), la tapa y la caja (口); 纟 = la cinta rizada que cae
S['给']={bg:['#FCE4EC','#F8C3D6'],art:R(0,320,400,80,0,'#F48FB1')+shadow(230,324,80,.25)+
P('M198 196 C170 150 196 100 228 190Z','#FDD835')+P('M262 196 C300 150 270 110 236 190Z','#FDD835')+U('给',3,'#F9A825',10)+U('给',4,'#F9A825',10)+
R(176,196,108,18,4,'#F06292')+R(180,214,100,104,6,'#EC407A')+R(222,196,16,122,0,'#FDD835')+C(230,192,9,'#F9A825')+
U('给',0,'#7E57C2',12)+U('给',1,'#7E57C2',12)+U('给',2,'#7E57C2',12)+ln('M168 240 Q176 232 182 226','#7E57C2',12)+
R(286,240,40,28,4,'#fff')+C(296,254,3,'#EC407A')+ln('M284 250 L270 240','#9E9E9E',2)};

// 用 usar – la caja de herramientas abierta (冂 = la caja, el vertical = el separador) con las herramientas listas para usar
S['用']={bg:['#E3F2FD','#BBDEFB'],art:R(0,300,400,100,0,'#90A4AE')+shadow(184,304,120,.25)+
'<path d="M150 98 Q190 60 230 100" stroke="#455A64" stroke-width="10" fill="none"/>'+
P('M116 96 L276 112 L236 290 L92 296Z','#E53935')+U('用',0,'#C62828',16)+U('用',1,'#C62828',16)+U('用',2,'#B71C1C',8)+U('用',3,'#B71C1C',8)+U('用',4,'#B71C1C',8)+
P('M130 104 L136 60 L150 60 L146 106Z','#B0BEC5')+C(142,56,10,'#B0BEC5')+C(142,56,4,'#90A4AE')+P('M250 110 L256 50 L264 50 L262 112Z','#FFC107')+R(250,40,16,16,3,'#37474F')+
R(300,260,70,14,4,'#795548')+R(352,250,12,34,3,'#90A4AE')};

// 穿 vestir – el abrigo colgado en su percha (穴 = el gancho y los hombros de la percha), listo para ponerse (牙 = el abrigo con su manga)
S['穿']={bg:['#E0F2F1','#B2DFDB'],art:R(0,0,400,30,0,'#8D6E63')+room(330,'#BCAAA4','#A1887F')+
U('穿',0,'#9E9E9E',8)+ln('M196 30 V62','#9E9E9E',6)+U('穿',2,'#8D6E63',14)+U('穿',1,'#8D6E63',14)+
P('M140 130 L270 118 L300 214 L282 218 L276 320 H150 L146 220 L118 216Z','#FF7043')+P('M180 126 L206 170 L236 122Z','#FFCCBC')+
U('穿',7,'#E64A19',6)+C(214,240,4,'#fff')+C(216,276,4,'#fff')+U('穿',8,'#FFC107',14)+U('穿',6,'#E64A19',6)+
R(120,330,40,0,0,'#000')+P('M140 330 L150 300 H176 L180 330Z','#5D4037',.0)+shadow(210,334,90,.2)};
module.exports=S;
