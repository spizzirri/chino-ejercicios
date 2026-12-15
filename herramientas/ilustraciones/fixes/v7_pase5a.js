// v7 pase 5 (A): claridad + integración – 真 病 没 喝 吃 贵
const K=require('./v7k4.js');const {shadow,spark,heart,cloud,sun,ground,f,drop,ln,P,C,E,R,D,lg,rg,star,U,room,head,fig}=K;
const S={};
const tx=(x,y,s,sz,c,w)=>'<text x="'+x+'" y="'+y+'" font-family="Arial, sans-serif" font-size="'+sz+'" font-weight="'+(w||'bold')+'" fill="'+c+'" text-anchor="middle">'+s+'</text>';

// 真 verdadero – el diamante auténtico bajo la lupa: 目 es el diamante (los horizontales son sus facetas), el horizontal largo es el almohadón de terciopelo y 十 el destello; la etiqueta verde dice “auténtico”
S['真']={bg:['#E0F2F1','#A7D8D2'],art:R(0,300,400,100,0,'#80CBC4')+shadow(200,312,140,.25)+
U('真',7,'#C62828',46)+E(80,260,18,22,'#C62828')+E(320,256,18,22,'#C62828')+U('真',8,'#FFC107',10)+U('真',9,'#FFC107',10)+C(109,326,9,'#FFB300')+C(274,326,9,'#FFB300')+
'<path d="M196 116 L262 150 L240 236 L196 250 L152 236 L132 150Z" fill="#81D4FA"/>'+'<path d="M196 116 L262 150 L196 170 L132 150Z" fill="#E1F5FE"/>'+'<path d="M196 170 L196 250 L152 236Z" fill="#4FC3F7"/>'+'<path d="M196 170 L262 150 L240 236Z" fill="#B3E5FC"/>'+
U('真',4,'#E1F5FE',6)+U('真',5,'#E1F5FE',6)+U('真',6,'#E1F5FE',6)+
U('真',1,'#FFF59D',16)+U('真',0,'#FFF59D',12)+C(194,104,22,'#FFF9C4',.7)+
'<circle cx="196" cy="186" r="84" fill="#E1F5FE" fill-opacity=".18" stroke="#5D4037" stroke-width="12"/>'+'<path d="M256 246 L300 290" stroke="#5D4037" stroke-width="22" stroke-linecap="round"/>'+'<path d="M140 140 q20 -28 56 -30" stroke="#fff" stroke-width="6" fill="none" opacity=".8"/>'+
ln('M330 120 V160','#9E9E9E',2)+R(296,160,80,46,8,'#43A047')+'<path d="M310 184 l10 10 l18 -20" stroke="#fff" stroke-width="6" fill="none"/>'+C(356,182,8,'#fff')+
spark(88,96,10,'#FFC107')+spark(340,60,8,'#FFC107')};

// 病 enfermo – el nene en cama con compresa y fiebre: 疒 es la pata y el borde de la cama, el 丙 son los pliegues de la frazada y el vertical de adentro, el termómetro
S['病']={bg:['#E3F2FD','#B3D9F2'],art:room(318,'#CFD8DC','#B0BEC5')+R(330,70,40,250,10,'#8D6E63')+
R(260,84,90,46,20,'#FFFFFF')+
fig({h:[300,64],r:24,sh:[300,104],hp:[300,190],sw:44,shirt:'#FFB74D',pants:'#FFB74D',la:[[272,130],[258,160]],ra:[[328,132],[322,162]],ll:[[290,240],[290,280]],rl:[[310,240],[310,280]],ho:{style:'kid',hair:'#5D4037',eyes:'closed',mouth:'sad',blush:true}})+
R(280,38,40,12,4,'#FFFFFF')+ln('M284 44 h32','#90CAF9',2)+drop(330,58,5,'#4FC3F7')+drop(268,60,4,'#4FC3F7')+
'<path d="M96 160 Q200 140 350 150 L350 300 H96Z" fill="#42A5F5"/>'+R(84,286,280,24,6,'#8D6E63')+
U('病',2,'#8D6E63',20)+U('病',4,'#6D4C41',10)+U('病',1,'#A1887F',10)+
U('病',5,'#1E88E5',8)+U('病',6,'#1E88E5',8)+U('病',7,'#1E88E5',8)+ln('M110 200 Q200 190 340 196 M110 250 Q220 236 340 248','#90CAF9',4)+
U('病',8,'#FFFFFF',20)+ln('M213 196 V244','#E53935',8)+C(190,266,12,'#E53935')+U('病',9,'#BBDEFB',8)+
R(40,34,30,120,15,'#FFFFFF')+C(55,160,20,'#FFFFFF')+C(55,160,14,'#E53935')+R(50,60,10,100,5,'#E53935')+ln('M72 60 h10 M72 80 h6 M72 100 h10','#90A4AE',3)+
R(20,256,60,62,4,'#A1887F')+R(30,236,16,22,4,'#E53935')+R(54,240,14,18,4,'#FFF')+shadow(220,322,150,.15)+U('病',0,'#FFFFFF',6,.0)+U('病',3,'#E3F2FD',6,.0)};

// 没 no tener – la heladera abierta y vacía: 殳 son los estantes vacíos (y la telaraña), 氵 es el aire frío que sale; a la izquierda, el nene sorprendido
S['没']={bg:['#FFF8E1','#FFE0B2'],art:room(320,'#BCAAA4','#A1887F')+shadow(250,324,110,.25)+
R(150,56,190,268,14,'#ECEFF1')+R(162,68,166,244,8,'#E3F2FD')+P('M340 66 L384 90 V320 L340 312Z','#CFD8DC')+R(352,170,8,40,4,'#90A4AE')+
U('没',4,'#B0BEC5',12)+U('没',3,'#B0BEC5',8)+ln('M168 150 H322 M168 230 H322','#B0BEC5',8)+
U('没',5,'#CFD8DC',6)+U('没',6,'#B0BEC5',10)+
'<path d="M170 76 L210 76 M170 76 L170 116 M170 76 L200 106 M180 76 Q178 86 170 90 M194 76 Q190 96 170 104" stroke="#9E9E9E" stroke-width="1.5" fill="none"/>'+
E(300,224,8,4,'#FFE082')+
U('没',0,'#B3E5FC',22,.8)+U('没',1,'#B3E5FC',22,.8)+U('没',2,'#B3E5FC',22,.8)+
fig({h:[60,150],r:24,sh:[60,190],hp:[62,256],sw:38,shirt:'#7E57C2',pants:'#37474F',la:[[36,176],[30,138]],ra:[[86,176],[96,140]],ll:[[52,290],[48,320]],rl:[[72,290],[76,320]],ho:{style:'kid',hair:'#3E2723',eyes:'wide',mouth:'o'}})+
R(54,70,12,34,6,'#E53935')+C(60,114,7,'#E53935')};

// 喝 beber – el nene toma jugo con un sorbete de verdad: 曷 es el vaso (日 arriba, el gancho es su costado) y el 口 es su remera
S['喝']={bg:['#E0F7FA','#B2EBF2'],art:R(0,300,400,100,0,'#FFB74D')+R(0,296,400,12,4,'#FFCC80')+shadow(232,304,90,.3)+
fig({h:[66,72],r:26,sh:[74,114],hp:[80,230],sw:48,shirt:'#43A047',pants:'#37474F',la:[[120,150],[176,170]],ra:[[52,170],[60,220]],ll:[[80,280],[80,300]],rl:[[100,280],[100,300]],prof:1,pho:{hair:'#3E2723',eyes:'closed',mouth:'o'}})+
'<path d="M172 86 L284 86 L294 292 Q294 302 284 302 H190 Q180 302 178 292Z" fill="#E1F5FE" fill-opacity=".85"/>'+'<path d="M176 140 L286 140 L292 290 Q292 298 282 298 H190 Q182 298 180 290Z" fill="#FB8C00"/>'+'<path d="M176 140 L286 140 L288 170 L178 170Z" fill="#FFB74D"/>'+
R(196,150,30,28,5,'#E1F5FE',.7)+R(240,176,28,26,5,'#E1F5FE',.7)+C(220,230,5,'#FFE0B2')+C(256,256,4,'#FFE0B2')+C(206,270,4,'#FFE0B2')+
U('喝',3,'#90CAF9',8)+U('喝',4,'#90CAF9',8)+U('喝',8,'#90CAF9',8)+
C(286,92,26,'#FDD835')+C(286,92,19,'#FFF59D')+ln('M286 72 V112 M266 92 H306','#FDD835',3)+
'<path d="M240 250 L232 60 Q230 44 214 44 L90 76" stroke="#E53935" stroke-width="10" fill="none" stroke-linecap="round"/>'+'<path d="M240 250 L232 60 Q230 44 214 44 L90 76" stroke="#fff" stroke-width="10" fill="none" stroke-dasharray="10 10"/>'+
C(176,170,10,'#FFCC9E')};

// 吃 comer – el nene come con palitos: el horizontal es un palito (el otro va al lado), el gancho es la curva del tazón de arroz y la barrida, el vapor; 口 es la taza de té
S['吃']={bg:['#FFF3E0','#F7CFA0'],art:room(250,'#FFE0B2','#FFCC80')+
fig({h:[300,66],r:28,sh:[300,112],hp:[300,240],sw:56,shirt:'#E53935',pants:'#37474F',la:[[270,150],[226,206]],ra:[[330,140],[296,128]],ll:[[290,280],[290,300]],rl:[[312,280],[312,300]],ho:{style:'kid',hair:'#212121',eyes:'smile',mouth:'open'}})+
R(0,262,400,138,0,'#A86F44')+R(0,256,400,12,4,'#C98B52')+shadow(254,304,100,.3)+
'<path d="M166 196 Q180 304 252 306 Q326 300 336 236 Z" fill="#1E88E5"/>'+ln('M184 266 Q250 290 324 254','#90CAF9',5)+'<path d="M166 196 Q250 160 336 236 Q260 226 166 196Z" fill="#FFFFFF"/>'+
'<path d="M180 196 Q240 150 320 226 Q250 210 180 196Z" fill="#FAFAFA"/>'+C(230,196,8,'#FFFFFF')+C(266,200,10,'#FAFAFA')+E(290,214,14,8,'#66BB6A')+E(210,206,12,7,'#FF7043')+
U('吃',3,'#FFFFFF',10,.8)+U('吃',4,'#8D6E63',10)+ln('M296 140 L196 160','#8D6E63',8)+C(196,150,14,'#FFFDE7')+
C(296,128,11,'#FFCC9E')+
P('M72 150 L150 144 L146 236 Q110 248 80 236Z','#ECEFF1')+'<path d="M146 170 q24 4 18 30 q-4 18 -18 18" stroke="#ECEFF1" stroke-width="8" fill="none"/>'+E(110,150,38,8,'#8D6E63')+
ln('M96 120 q-8 -16 4 -32 M124 120 q-8 -16 4 -32','#fff',4,.7)};

// 贵 caro – la joya carísima: 中 es el anillo con su diamante (el vertical lo atraviesa), el horizontal largo es el vidrio de la vitrina y 贝 el estuche de terciopelo; la etiqueta dice $$$$
S['贵']={bg:['#FFF8E1','#FFE082'],art:R(0,300,400,100,0,'#8D6E63')+R(60,170,280,140,8,'#D7CCC8',.0)+
P('M60 172 H340 L340 300 H60Z','#E1F5FE',.35)+
'<ellipse cx="198" cy="134" rx="84" ry="40" fill="none" stroke="#FFC107" stroke-width="20"/>'+'<ellipse cx="198" cy="134" rx="84" ry="40" fill="none" stroke="#FFE082" stroke-width="6"/>'+
'<path d="M160 96 L176 60 H220 L236 96 L198 124Z" fill="#81D4FA"/>'+'<path d="M160 96 L176 60 H198 V124Z" fill="#E1F5FE"/>'+'<path d="M160 96 H236" stroke="#4FC3F7" stroke-width="3"/>'+
U('贵',0,'#FFB300',8)+U('贵',1,'#FFB300',8)+U('贵',2,'#FFB300',8)+U('贵',3,'#E1F5FE',6)+
U('贵',4,'#B3E5FC',18)+
R(140,190,110,110,12,'#AD1457')+R(150,200,90,90,8,'#C2185B')+U('贵',5,'#880E4F',8)+U('贵',6,'#880E4F',8)+
[[160,218],[166,236],[176,252],[190,262],[206,264],[220,256],[230,240],[234,222]].map(([x,y])=>C(x,y,7,'#FFFFFF')+C(x-2,y-2,2,'#E1F5FE')).join('')+C(198,276,10,'#E91E63')+
U('贵',7,'#880E4F',14)+U('贵',8,'#880E4F',14)+shadow(196,304,100,.3)+
ln('M260 120 L304 170','#9E9E9E',2)+'<path d="M270 166 L384 150 L394 214 L282 230Z" fill="#FFFFFF" stroke="#E53935" stroke-width="4"/>'+C(284,198,6,'#E53935')+
'<text x="338" y="204" font-family="Arial, sans-serif" font-size="32" font-weight="bold" fill="#E53935" text-anchor="middle" transform="rotate(-8 334 190)">$$$$</text>'+
spark(110,80,12,'#FFC107')+spark(280,60,10,'#FFC107')+spark(80,150,7,'#FFC107')};
module.exports=S;
