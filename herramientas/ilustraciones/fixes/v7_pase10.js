// v7 pase 10: sin persona de costado – 不 的 什 多 时 号 再 右 很
const K=require('./v7k4.js');const {shadow,spark,heart,cloud,sun,ground,f,drop,ln,P,C,E,R,D,lg,rg,star,U,room,head,fig}=K;
const S={};
const tx=(x,y,s,sz,c,rot)=>'<text x="'+x+'" y="'+y+'" font-family="Arial, sans-serif" font-size="'+sz+'" font-weight="bold" fill="'+c+'" text-anchor="middle"'+(rot?' transform="rotate('+rot+' '+x+' '+y+')"':'')+'>'+s+'</text>';

// 不 no – la señal de prohibido gigante: la barra roja sigue la dirección del punto final y el vertical es el poste que la sostiene
S['不']={bg:['#ECEFF1','#CFD8DC'],art:R(0,340,400,60,0,'#90A4AE')+R(186,300,26,44,4,'#78909C')+shadow(200,344,60,.25)+
C(200,186,160,'#FFFFFF')+'<circle cx="200" cy="186" r="146" fill="none" stroke="#E53935" stroke-width="30"/>'+
'<path d="M98 84 L302 288" stroke="#E53935" stroke-width="30" stroke-linecap="butt"/>'+U('不',3,'#C62828',10)+U('不',2,'#B0BEC5',12)+U('不',0,'#ECEFF1',8,.0)};

// 的 de (posesión) – la mochila con su etiqueta de nombre: 白 es la mochila (el punto, la manija), 勺 es la cinta con la etiqueta “LIN”
S['的']={bg:['#E3F2FD','#BBDEFB'],art:R(0,330,400,70,0,'#90CAF9')+shadow(140,334,90,.25)+
'<path d="M110 84 Q130 60 150 84" stroke="#1565C0" stroke-width="10" fill="none"/>'+
R(66,96,130,236,30,'#1E88E5')+R(78,180,106,90,16,'#1976D2')+R(78,180,106,14,6,'#1565C0')+C(132,226,5,'#FFC107')+
U('的',1,'#0D47A1',10)+U('的',2,'#0D47A1',10)+U('的',3,'#90CAF9',6)+U('的',4,'#90CAF9',6)+U('的',0,'#1565C0',12)+
U('的',5,'#FFC107',8)+U('的',6,'#FFC107',8)+
ln('M250 190 L292 206','#FFC107',4)+'<g transform="rotate(12 336 206)">'+R(286,174,100,64,10,'#FFFFFF')+'<rect x="286" y="174" width="100" height="64" rx="10" fill="none" stroke="#FFC107" stroke-width="5"/>'+C(300,206,6,'#FFC107')+tx(344,217,'LIN',28,'#1565C0')+'</g>'+heart(336,270,12,'#E53935')+U('的',7,'#FFE082',6,.0)};

// 什 qué – las cajas sorpresa: 十 es la cinta cruzada de la caja grande y 亻 la cinta de la cajita; ¿qué habrá adentro?
S['什']={bg:['#EDE7F6','#D1C4E9'],art:R(0,330,400,70,0,'#B39DDB')+shadow(240,334,110,.25)+shadow(96,334,50,.25)+
R(150,110,180,222,10,'#7E57C2')+R(140,96,200,40,8,'#9575CD')+U('什',3,'#E53935',26)+U('什',2,'#E53935',26)+
'<path d="M232 72 Q190 30 196 70 Q204 92 232 74 Q262 92 268 70 Q274 30 232 72Z" fill="#E53935"/>'+
R(58,214,90,118,8,'#FFB300')+R(52,204,102,24,6,'#FFCA28')+U('什',1,'#43A047',20)+U('什',0,'#43A047',14)+
tx(70,110,'?',64,'#7E57C2',-12)+tx(360,90,'?',50,'#E53935',14)+tx(366,230,'?',36,'#FFB300',10)};

// 多 mucho – un montón de globos: los trazos de abajo son los hilos que bajan juntos hasta el nudo con la pesita
const balloons=[[70,80,'#E53935'],[130,50,'#FFC107'],[200,40,'#1E88E5'],[270,52,'#43A047'],[330,84,'#AB47BC'],[90,150,'#FF7043'],[160,110,'#26C6DA'],[240,110,'#EC407A'],[310,150,'#FFEB3B'],[130,190,'#7CB342'],[280,206,'#42A5F5'],[200,170,'#FFA726'],[60,220,'#AB47BC'],[340,240,'#E53935']];
S['多']={bg:['#E1F5FE','#B3E5FC'],art:cloud(330,30,.5,'#fff')+ground(330,'#9CCC65','#8BC34A')+shadow(112,336,40,.25)+
balloons.map(([x,y])=>ln('M'+x+' '+(y+40)+' Q'+((x+112)/2+20)+' '+((y+330)/2)+' 112 322','#78909C',2)).join('')+
balloons.map(([x,y,c])=>E(x,y,32,38,c)+P('M'+(x-6)+' '+(y+38)+' L'+x+' '+(y+30)+' L'+(x+6)+' '+(y+38)+'Z',c)+E(x-11,y-12,7,11,'#fff',.45)).join('')+
U('多',4,'#78909C',5)+U('多',1,'#78909C',5)+U('多',3,'#78909C',4)+R(98,318,28,22,5,'#E53935')+R(98,318,28,6,3,'#FFCDD2')};

// 时 hora – el reloj de pie (寸: el vertical es la varilla del péndulo con su pesa en el gancho, el horizontal la cornisa) y el reloj de arena (日 es su marco)
S['时']={bg:['#FFF8E1','#FFE0B2'],art:room(334,'#D7B48A','#BF9563')+shadow(262,338,80,.3)+shadow(122,338,50,.3)+
P('M196 60 L262 26 L328 60Z','#5D4037')+R(200,58,124,276,8,'#8D5B3A')+R(212,70,100,70,6,'#6D4C41')+C(262,104,40,'#FFF8E1')+'<circle cx="262" cy="104" r="40" fill="none" stroke="#FFC107" stroke-width="6"/>'+
ln('M262 104 L286 88','#3E2723',5)+ln('M262 70 v8 M262 130 v8 M228 104 h8 M288 104 h8','#5D4037',4)+
U('时',4,'#6D4C41',16)+R(222,170,80,150,6,'#4E342E')+U('时',5,'#FFC107',8)+C(236,284,20,'#FFC107')+C(230,278,6,'#FFF59D')+U('时',6,'#FFE082',5,.0)+
R(78,100,92,12,4,'#8D6E63')+R(78,264,92,12,4,'#8D6E63')+P('M98 112 L150 112 L126 186 L150 264 L98 264 L122 186Z','#E1F5FE')+P('M106 120 L142 120 L124 172Z','#FFCA28')+P('M124 200 L144 258 L104 258Z','#FFCA28')+
U('时',0,'#8D6E63',12)+U('时',1,'#8D6E63',12)+U('时',2,'#FFCA28',5)+U('时',3,'#8D6E63',10)};

// 号 número – la máquina de turnos: 口 es la pantalla con el número, el horizontal largo la tapa y el gancho, el ticket que sale enrulado con el mismo número
S['号']={bg:['#E8F5E9','#C8E6C9'],art:R(0,334,400,66,0,'#A5D6A7')+shadow(200,338,110,.25)+
R(126,70,138,96,12,'#37474F')+R(140,90,110,62,4,'#212121')+tx(190,132,'27',34,'#FF1744')+U('号',0,'#263238',6)+U('号',1,'#263238',6)+U('号',2,'#263238',6)+
U('号',3,'#E53935',24)+R(110,186,180,148,12,'#EF5350')+R(150,208,100,16,6,'#263238')+C(200,280,22,'#FFC107')+C(200,280,14,'#FFE082')+
'<path d="M160 216 L226 216 Q258 236 236 262 L210 300 L150 300 L176 262 Q196 240 160 216Z" fill="#FFFFFF" opacity=".0"/>'+
U('号',4,'#FFFFFF',34)+tx(222,256,'27',22,'#212121',-30)+U('号',4,'#E0E0E0',4)};

// 再 otra vez – la máquina de garra con el cartel ↻ “otra vez”: el horizontal de arriba es el cartel, el 冂 la vitrina, el vertical del medio el cable de la garra y el horizontal largo, el tablero
S['再']={bg:['#F3E5F5','#E1BEE7'],art:R(0,334,400,66,0,'#9575CD')+shadow(200,338,120,.3)+
R(100,36,200,78,14,'#EC407A')+R(96,40,208,56,12,'#EC407A',.0)+'<path d="M190 52 A26 26 0 1 0 214 50" stroke="#FFFFFF" stroke-width="9" fill="none" transform="translate(10 4)"/>'+P('M214 40 L236 54 L212 66Z','#FFFFFF')+U('再',0,'#FFFFFF',6,.0)+
R(124,110,152,120,8,'#B3E5FC')+R(124,110,152,120,8,'#FFFFFF',.25)+U('再',1,'#F06292',14)+U('再',2,'#F06292',14)+
U('再',3,'#78909C',5)+'<path d="M180 214 Q196 236 212 214" stroke="#78909C" stroke-width="7" fill="none"/>'+U('再',4,'#B0BEC5',8)+
C(150,210,14,'#FFC107')+C(176,214,12,'#66BB6A')+C(232,210,14,'#42A5F5')+C(256,214,11,'#FF7043')+
U('再',5,'#AD1457',28)+R(124,236,152,98,8,'#F06292')+C(160,268,12,'#E53935')+R(214,262,30,10,4,'#37474F')+R(150,300,100,18,4,'#AD1457')};

// 右 derecha – el gran cartel con forma de flecha que apunta a la derecha (el horizontal es la flecha), el diagonal es su puntal y 口 la maceta de la base
S['右']={bg:['#E8F5E9','#C8E6C9'],art:cloud(80,50,.6,'#fff')+ground(330,'#9CCC65','#8BC34A')+shadow(214,336,80,.25)+
R(204,170,20,60,4,'#8D6E63')+U('右',1,'#8D6E63',14)+
'<path d="M64 120 L270 106 L270 74 L350 146 L274 216 L274 186 L70 194Z" fill="#43A047"/>'+'<path d="M64 120 L270 106 L270 74 L350 146 L274 216 L274 186 L70 194Z" fill="none" stroke="#FFFFFF" stroke-width="6"/>'+
U('右',0,'#FFFFFF',14)+P('M300 132 L336 146 L302 162Z','#FFFFFF')+
R(150,214,130,104,10,'#E57373')+R(144,206,142,20,6,'#EF5350')+U('右',2,'#C62828',8)+U('右',3,'#C62828',8)+U('右',4,'#C62828',8)+E(214,208,50,10,'#6D4C41')};

// 很 muy – el helado altísimo de muchísimas bochas (艮: el cuadro son las bochas y las barridas, el cucurucho); 彳 es el cartel de la heladería
S['很']={bg:['#FCE4EC','#F8BBD0'],art:[0,1,2,3,4,5,6,7].map(i=>R(i*50,0,50,34,0,i%2?'#FFFFFF':'#EC407A')).join('')+R(0,330,400,70,0,'#F48FB1')+shadow(236,334,70,.25)+
'<path d="M186 216 L290 214 L240 330Z" fill="#E0A458"/>'+ln('M196 230 L270 268 M276 230 L210 270 M216 290 L256 252','#C68642',3)+U('很',6,'#C68642',12)+U('很',8,'#C68642',10)+U('很',7,'#C68642',8)+
C(238,196,46,'#F8BBD0')+C(238,150,44,'#FFF59D')+C(236,106,42,'#A5D6A7')+C(240,64,38,'#CE93D8')+C(238,30,22,'#E53935')+
U('很',3,'#F48FB1',6,.0)+U('很',4,'#FFFFFF',5,.6)+U('很',5,'#FFFFFF',5,.6)+
U('很',2,'#8D6E63',12)+R(56,110,100,72,8,'#FFFFFF')+'<rect x="56" y="110" width="100" height="72" rx="8" fill="none" stroke="#EC407A" stroke-width="5"/>'+
'<path d="M92 160 L106 132 L120 160Z" fill="#E0A458"/>'+C(106,128,12,'#F8BBD0')+tx(106,176,'!!!',14,'#EC407A')+U('很',0,'#EC407A',6)+U('很',1,'#EC407A',6)};
module.exports=S;
