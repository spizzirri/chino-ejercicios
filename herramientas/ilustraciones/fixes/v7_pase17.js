// v7 pase 17: revisión completa con el criterio "todos los trazos forman la figura central" (+ etimología)
const K=require('./v7k4.js');const {shadow,ln,P,C,E,R,U,fig,floor,sun,cloud,star,heart}=K;
const S={};const wood='#8D6E63',wood2='#6D4C41';
const grass=(y,c1,c2)=>R(0,y,400,400-y,0,c1||'#8BCB73')+R(0,y,400,7,0,c2||'#74B85E');
const T=(x,y,s,c,sz,b,rot)=>'<text x="'+x+'" y="'+y+'" font-size="'+(sz||16)+'" fill="'+c+'" font-family="sans-serif"'+(b?' font-weight="bold"':'')+' text-anchor="middle"'+(rot?' transform="rotate('+rot+' '+x+' '+y+')"':'')+'>'+s+'</text>';

// 远 lejos – cartel de ruta "500 km" en caballete: 二 son las dos tablas del cartel, 儿 sus dos patas (la derecha con su base);
// 辶 es la ruta que se pierde a lo lejos (5 = la curva que sube al horizonte, 6 = el borde de la ruta, 4 = el pueblito lejano)
S['远']={bg:['#FFE0B2','#B3E5FC'],art:P('M0 150 L60 120 L120 150 L200 112 L280 150 L340 126 L400 150 L400 200 L0 200Z','#B39DDB')+grass(190)+
P('M150 400 L250 400 L118 200 L108 200Z','#9E9E9E')+ln('M200 400 L113 200','#FFF',3,.8)+
U('远',5,'#BDBDBD',16)+U('远',6,'#757575',14)+U('远',4,'#E57373',12)+R(120,74,6,10,1,'#8D6E63')+
U('远',2,wood2,12)+U('远',3,wood2,12)+P('M190 100 L280 92 L282 128 L192 136Z','#2E7D32')+P('M166 150 L304 140 L306 182 L168 192Z','#1565C0')+U('远',0,'#FFFFFF',5,.0)+
T(236,122,'500 km','#FFF',18,1,-5)+T(236,175,'META','#FFF',18,1,-4)+U('远',1,'#0D47A1',6)+sun(330,60,18)};

// 近 cerca – el mismo cartel de ruta pero ya llegando: "10 m" y la casa ahí nomás; en 斤 el vertical es el poste, el horizontal
// la tabla "10 m", el 撇 de arriba la flechita que apunta a la casa y el 撇 largo el farol curvo de la entrada; 辶 es el caminito
S['近']={bg:['#E3F2FD','#C8E6C9'],art:grass(240)+R(40,130,120,110,4,'#FFE0B2')+P('M28 136 L100 78 L172 136Z','#E53935')+R(84,180,32,60,4,'#8D6E63')+R(52,156,24,22,3,'#90CAF9')+R(124,156,24,22,3,'#90CAF9')+
U('近',6,'#D7CCC8',22)+U('近',5,'#D7CCC8',18)+U('近',4,'#FFB300',12)+
U('近',1,'#424242',8)+C(188,112,12,'#FFF59D')+C(188,112,6,'#FFEB3B')+
U('近',3,wood2,12)+P('M206 152 L312 140 L316 176 L208 190Z','#2E7D32')+T(262,174,'10 m','#FFF',20,1,-6)+
U('近',0,'#FF7043',12)+P('M206 124 l12 -14 l4 16z','#FF7043')+sun(340,50,16)};

// 来 venir – (來 era una planta de trigo) la abuela viene por el trigal con los brazos abiertos: el horizontal corto son sus
// hombros, los dos puntos el escote del vestido, el horizontal largo cinturón y brazos abiertos, el vertical la costura del
// vestido y 撇/捺 el ruedo acampanado
S['来']={bg:['#FFF8E1','#FFE082'],art:grass(270,'#E6C35C','#D4AE45')+[30,60,340,370].map(x=>ln('M'+x+' 300 V230','#C49A2A',3)+E(x,224,5,12,'#E0B43A')).join('')+
P('M150 118 L246 112 L236 205 L162 205Z','#7E57C2')+P('M168 205 L232 205 L330 296 Q200 312 88 292Z','#7E57C2')+
U('来',5,'#5E35B1',10)+U('来',6,'#5E35B1',10)+U('来',4,'#B39DDB',6)+U('来',0,'#5E35B1',10)+U('来',1,'#FFD7B5',8)+U('来',2,'#FFD7B5',8)+
ln('M146 124 L118 200','#7E57C2',14)+ln('M248 118 L284 196','#7E57C2',14)+U('来',3,'#7E57C2',13)+C(96,206,9,'#FFD7B5')+C(304,199,9,'#FFD7B5')+U('来',3,'#4527A0',4)+
ln('M190 82 L194 112','#F2AE86',10)+require('../lib.js').head(194,58,24,{style:'bun',hair:'#E0E0E0',mouth:'smile'})+
R(160,300,14,20,4,'#4E342E')+R(222,300,14,20,4,'#4E342E')};

// 说 hablar – (兑: una persona con la boca abierta y 八 = las palabras que salen) un orador en el atril: 八 son sus dos manos en
// alto, 口 el atril, 儿 las patas del atril; 讠 es el micrófono en su pie (punto = cápsula, 横折提 = pie y base)
S['说']={bg:['#EDE7F6','#D1C4E9'],art:R(0,300,400,100,0,'#B39DDB')+
P('M200 118 Q228 110 256 118 L258 152 L198 152Z','#1A237E')+P('M222 118 L228 136 L234 118Z','#FFFFFF')+ln('M206 124 L198 106','#1A237E',13)+ln('M252 122 L262 98','#1A237E',13)+
U('说',2,'#FFD7B5',12)+U('说',3,'#FFD7B5',12)+ln('M228 94 L228 112','#F2AE86',10)+require('../lib.js').head(228,80,22,{style:'short',mouth:'open'})+
P('M181 150 L268 146 L258 200 L203 205Z','#6D4C41')+C(228,176,12,'#FFD54F')+P('M188 140 L262 136 L270 150 L180 154Z','#8D6E63')+R(208,136,30,8,2,'#FFFFFF')+
U('说',4,'#3E2723',12)+U('说',5,'#3E2723',12)+U('说',6,'#3E2723',12)+U('说',7,'#6D4C41',14)+U('说',8,'#6D4C41',14)+
U('说',1,'#616161',8)+U('说',0,'#212121',18)+ln('M156 96 Q190 86 206 112','#9E9E9E',2)+
ln('M292 76 q10 10 0 20 M304 68 q16 18 0 36 M316 60 q22 26 0 52','#7E57C2',3)};

// 走 caminar – (antiguo: persona braceando + 止 pie) un caminante a paso largo: el vertical de arriba es su torso, el horizontal
// corto los hombros, el largo los brazos braceando, el segundo vertical el cierre de la campera, el horizontalito el bolsillo,
// 撇 la pierna de atrás y 捺 la de adelante dando el paso
S['走']={bg:['#E3F2FD','#C8E6C9'],art:grass(300)+P('M0 330 Q200 306 400 322 L400 346 Q200 328 0 354Z','#D7CCC8')+sun(340,60,20)+
E(190,322,120,8,'#000',.12)+
ln('M174 204 L139 255','#1F2A44',26)+U('走',5,'#1F2A44',20)+C(139,255,11,'#1F2A44')+P('M98 298 L112 306 L102 324 L64 326 Q62 312 82 311Z','#3E2723')+
ln('M184 114 L150 186','#E8903A',16)+ln('M150 187 L112 193','#E8903A',14)+ln('M112 193 L98 193','#F2AE86',13)+C(97,193,8.5,'#F2AE86')+
ln('M180 204 L203 272','#2C3E66',26)+U('走',6,'#2C3E66',20)+C(203,272,11,'#2C3E66')+P('M262 292 L282 292 Q304 302 334 306 Q340 320 322 322 L262 322 Q254 306 262 292Z','#3E2723')+
ln('M190 76 L188 104','#F2AE86',13)+
P('M164 104 Q186 92 210 104 Q220 150 212 198 L156 200 Q150 150 164 104Z','#F57C00')+
P('M154 190 L216 188 L218 224 Q186 238 148 228Z','#2C3E66')+
ln('M168 188 L208 187','#5D4037',11)+
P('M176 78 Q190 72 204 78 L206 108 L172 108Z','#F57C00')+
U('走',1,'#BF360C',6)+U('走',3,'#1B2A52',5)+
ln('M170 108 L214 206','#5D4037',7)+P('M206 210 L276 204 L274 244 Q240 254 210 246Z','#8D6E63')+P('M206 210 L276 204 L274 226 L210 232Z','#6D4C41')+U('走',4,'#3E2723',8)+C(262,224,3,'#FFC107')+
U('走',0,'#1A237E',9)+ln('M141 135 Q130 136 129 148 Q129 156 121 155','#5D4037',6)+P('M253 121 l12 -3 l-12 -3z','#90A4AE')+
ln('M186 114 L238 172','#E8903A',16)+ln('M238 172 L286 171','#E8903A',14)+ln('M280 171 L299 172','#F2AE86',13)+C(299,172,8.5,'#F2AE86')+
K.phead(198,54,24,1,{hair:'#4A2F22'})};

// 找 buscar – (扌 mano + 戈) un buscador de tesoros con detector de metales: en 戈 el 斜钩 es la vara del detector con su
// plato abajo, el horizontal el manubrio, el 撇 el cable y el punto el "bip"; 扌: el vertical es su cuerpo y pierna (el gancho,
// el pie), el horizontal el brazo que agarra el manubrio y el 提 la pala que lleva cruzada
S['找']={bg:['#FFF3E0','#FFE0B2'],art:R(0,260,400,140,0,'#F6D7A7')+P('M0 268 Q200 250 400 266 L400 276 Q200 260 0 280Z','#E8C08A')+
U('找',2,'#8D6E63',8)+P('M60 252 l20 -20 l12 18z','#90A4AE')+
fig({h:[134,66],r:18,sh:[136,104],hp:[140,196],sw:22,shirt:'#EF6C00',pants:'#5D4037',la:[[118,150],[96,196]],ra:[[156,128],[178,150]],ll:[[136,248],[106,290]],rl:[[150,246],[158,296]],ho:{style:'short',mouth:'smile'}})+
U('找',1,'#BF360C',5)+U('找',0,'#EF6C00',12)+U('找',4,'#616161',9)+E(312,292,22,9,'#424242')+U('找',3,'#212121',10)+U('找',5,'#E53935',4)+U('找',6,'#FFC107',8)+
C(300,330,8,'#FFD54F')+C(300,330,4,'#FFA000')+ln('M286 116 q10 6 4 18 M300 108 q16 12 6 30','#FFC107',3)};

// 星 estrella – (antiguo 晶 = tres estrellas + 生) el arbolito con la estrella en la punta: 日 es la estrella brillante de arriba,
// 生 el árbol: 撇 una rama con adorno, los horizontales las guirnaldas de cada piso, el vertical la tira de luces y el largo de
// abajo la base
S['星']={bg:['#1A237E','#3949AB'],art:[[40,60],[80,180],[340,90],[360,200],[60,300],[320,40]].map(([x,y])=>star(x,y,5,'#FFF59D')).join('')+R(0,300,400,100,0,'#283593')+
C(198,126,74,'#FFF59D',.35)+star(198,124,84,'#FFD54F')+
P('M198 166 L120 214 L150 214 L96 258 L136 258 L72 304 L330 304 L262 258 L300 258 L250 214 L278 214Z','#2E7D32')+
U('星',4,'#1B5E20',10)+C(103,243,8,'#E53935')+U('星',5,'#FFD54F',8)+U('星',6,'#FFD54F',8)+U('星',7,'#FFF59D',6)+U('星',8,'#C62828',14)+
[[170,232,'#42A5F5'],[230,236,'#E53935'],[150,278,'#AB47BC'],[250,282,'#42A5F5'],[200,268,'#E53935']].map(([x,y,c])=>C(x,y,6,c)).join('')};

// 早 temprano – (el sol que asoma sobre el horizonte) amanece y canta el gallo: 日 es el sol saliendo, el horizontal largo la
// tranquera/horizonte y el vertical el poste donde está el gallo
S['早']={bg:['#FFCC80','#FFF3E0'],art:C(195,128,70,'#FFE0B2',.6)+C(195,128,58,'#FFB74D')+R(138,88,116,82,10,'#FFA726')+
[[-1,-1],[1,-1],[-1,0],[1,0],[0,-1]].map(([a,b])=>ln('M'+(195+a*72)+' '+(128+b*72)+' L'+(195+a*92)+' '+(128+b*92),'#FB8C00',5)).join('')+
grass(205,'#9CCC65','#7CB342')+U('早',4,wood,12)+U('早',5,wood2,14)+
E(196,152,20,14,'#FFFFFF')+C(210,134,9,'#FFFFFF')+P('M206 124 l4 -8 l4 6 l4 -6 l2 8z','#E53935')+P('M218 132 l10 3 l-10 3z','#FFB300')+C(212,131,1.6,'#222')+P('M180 146 q-16 -10 -10 14 q4 -4 10 -2z','#37474F')+
ln('M192 164 v12 M200 164 v12','#FFB300',3)+ln('M234 126 q8 -4 12 -12 M236 134 q12 -2 18 -8','#5D4037',2)};


// ===== pase 17 b: los 25 restantes + retoques =====
const H=require('../lib.js').head;const SKN='#FFD7B5';
const sky=(y,c)=>R(0,y,400,400-y,0,c);

// 七 siete – (七 era el original de 切 "cortar": una raya que corta otra) la hoz corta un atado de 7 espigas: el horizontal es el
// atado de trigo, el 竖弯钩 la hoz (el vertical el mango, la curva la hoja)
S['七']={bg:['#FFF8E1','#FFE0B2'],art:grass(300,'#E6C35C','#D4AE45')+U('七',0,'#E0B43A',26)+
[0,1,2,3,4,5,6].map(k=>{const x=96+34*k,y=215-6*k;return ln('M'+x+' '+(y-8)+' L'+(x+6)+' '+(y-30),'#C49A2A',3)+E(x+8,y-38,6,13,'#F9A825',null,20);}).join('')+
R(176,186,14,34,4,'#8D6E63')+U('七',1,'#B0BEC5',14)+ln('M158 96 L170 214','#6D4C41',15)+U('七',1,'#ECEFF1',4,.7)};

// 九 nueve – (九 era un brazo con el codo doblado) jugada a la bola 9 del pool: el 横折弯钩 es el brazo del jugador (hombro,
// codo, antebrazo y la mano apoyada con el pulgar arriba), el 撇 largo es el taco que apunta a la bola 9
S['九']={bg:['#2E7D32','#1B5E20'],art:R(0,340,400,60,0,'#5D4037')+R(0,334,400,8,0,'#3E2723')+
P('M30 170 Q70 150 100 172 L108 340 L24 340Z','#1565C0')+H(70,132,24,{style:'short'})+
U('九',1,'#1565C0',20)+E(296,296,24,11,SKN)+ln('M290 300 L322 292 L329 242','#FFD7B5',11)+
U('九',0,'#D7A86E',9)+C(71,301,5,'#1E88E5')+C(46,322,16,'#FDD835')+C(46,322,8,'#FFF')+T(46,326,'9','#111',11,1)};

// 五 cinco – (antes 𠄡: una X entre dos barras) el banquito plegable con 5 manzanas: el horizontal de arriba es el asiento, las
// dos diagonales cruzadas las patas en X, el horizontal de abajo el piso
S['五']={bg:['#E3F2FD','#BBDEFB'],art:R(0,276,400,124,0,'#D7CCC8')+U('五',3,'#8D6E63',12)+
U('五',1,'#6D4C41',12)+U('五',2,'#6D4C41',12)+P('M134 100 L276 92 L276 112 L134 120Z','#A1887F')+U('五',0,'#5D4037',8)+
[[160,80],[190,76],[220,74],[250,72],[205,52]].map(([x,y])=>C(x,y,15,'#E53935')+C(x-5,y-5,4,'#FFCDD2')+ln('M'+x+' '+(y-14)+' l2 -6','#5D4037',3)).join('')};

// 六 seis – (六 sería una choza, 廬) la cabañita número 6: el punto es la chimenea, el horizontal el alero del techo, 八 las dos
// paredes inclinadas; en la puerta el 6 y al lado 6 leños
S['六']={bg:['#E1F5FE','#C8E6C9'],art:grass(286)+P('M84 178 L200 118 L322 170Z','#C62828')+P('M156 182 L236 180 L284 288 L94 288Z','#BCAAA4')+
U('六',2,'#795548',14)+U('六',3,'#795548',14)+U('六',1,'#8E2424',14)+U('六',0,'#8D6E63',18)+C(222,86,8,'#ECEFF1')+C(232,70,10,'#ECEFF1')+
R(172,224,40,64,4,'#5D4037')+T(192,252,'6','#FFD54F',22,1)+
[[300,282],[322,282],[344,282],[311,264],[333,264],[322,246]].map(([x,y])=>C(x,y,10,'#8D6E63')+C(x,y,5,'#D7A86E')).join('')};

// 今 hoy, ahora – el reloj cucú dando la hora "¡ahora!": 撇 y 捺 son el techito del reloj, el punto el cucú que sale, y el
// 横折 la base del reloj con el péndulo que se balancea
S['今']={bg:['#FFF3E0','#FFE0B2'],art:P('M188 70 L66 230 L340 202Z','#8D6E63')+R(110,150,170,80,6,'#A1887F')+
U('今',0,'#5D4037',14)+U('今',1,'#5D4037',14)+C(150,192,24,'#FFF8E1')+ln('M150 192 L150 176 M150 192 L162 196','#333',3)+
R(176,160,32,34,4,'#3E2723')+U('今',2,'#FFEB3B',14)+P('M204 186 l12 -2 l-10 8z','#FF8F00')+C(184,170,2,'#222')+
U('今',3,'#5D4037',8)+C(195,325,13,'#FFC107')+T(276,140,'cucú!','#5D4037',16,1)};

// 昨 ayer – 日 es la hoja del calendario de ayer (13) arrancada; 乍 es el cartel que apunta para atrás: el vertical el poste,
// los horizontales las flechas, el 撇 el puntal
S['昨']={bg:['#FFAB91','#9575CD'],art:C(80,300,46,'#FF7043')+R(0,300,400,100,0,'#7E57C2')+
P('M90 112 L150 112 L150 254 L94 252Z','#FFFFFF')+R(90,112,60,22,3,'#E53935')+T(120,200,'13','#333',30,1)+U('昨',0,'#E0E0E0',4)+
U('昨',4,'#6D4C41',10)+U('昨',6,'#795548',14)+P('M186 112 L312 106 L312 140 L190 148 L172 130Z','#2E7D32')+T(248,135,'AYER','#FFF',18,1)+
P('M234 174 L302 170 L302 196 L236 200 L224 186Z','#43A047')+P('M234 226 L306 222 L306 246 L236 250 L224 238Z','#43A047')+U('昨',5,'#1B5E20',5)+U('昨',7,'#1B5E20',5)+U('昨',8,'#1B5E20',5)};

// 车 auto – (車 era un carro visto desde arriba: rueda-eje-rueda) un karting visto desde arriba: el vertical es el chasis, los
// horizontales los ejes con sus ruedas, el 撇折 la columna del volante y el respaldo del asiento
S['车']={bg:['#90A4AE','#78909C'],art:ln('M0 40 H400 M0 370 H400','#FFF',4)+
P('M168 96 L232 96 L250 330 L150 330Z','#E53935')+U('车',3,'#B71C1C',10)+
R(110,96,32,48,8,'#212121')+R(254,92,32,48,8,'#212121')+U('车',0,'#424242',10)+
R(60,222,36,58,8,'#212121')+R(304,218,36,58,8,'#212121')+U('车',2,'#424242',12)+
U('车',1,'#37474F',9)+C(176,150,14,'none')+'<circle cx="172" cy="150" r="16" fill="none" stroke="#212121" stroke-width="6"/>'+C(206,226,24,'#FDD835')+R(196,206,20,10,4,'#37474F')};

// 房 casa – (户 puerta + 方) la casa en perspectiva: el punto es la chimenea, 户 el techo (caja) con su alero y el 撇 largo la
// esquina de la casa; en 方 el punto es el farol, el horizontal el balcón, el 横折钩 el marco de la puerta y el 撇 el caminito
S['房']={bg:['#E3F2FD','#FFF3E0'],art:grass(300)+P('M142 110 L62 298 L326 300 L326 170 L258 112Z','#FFE0B2')+P('M150 100 L262 96 L262 150 L140 162Z','#E53935')+
U('房',0,'#6D4C41',16)+U('房',1,'#B71C1C',10)+U('房',2,'#B71C1C',10)+U('房',3,'#A1887F',12)+
R(226,250,30,60,3,'#8D6E63')+U('房',6,'#5D4037',10)+U('房',4,'#FFC107',12)+U('房',5,'#90A4AE',10)+
R(168,218,32,26,3,'#90CAF9')+R(270,218,32,26,3,'#90CAF9')+U('房',7,'#BCAAA4',16)};

// 院 patio – 阝 es la bandera en su mástil; en 完 宀 es el techo de la casa, 二 los marcos de la ventana y el muro, y 儿 el
// patio: el 撇 el caminito y el 竖弯钩 el murito curvo que lo rodea
S['院']={bg:['#E3F2FD','#C8E6C9'],art:grass(220)+P('M108 104 L150 104 L134 145 L151 186 L108 186Z','#E53935')+U('院',0,'#B71C1C',6)+U('院',1,'#9E9E9E',8)+
P('M166 160 L180 120 L286 114 L292 152Z','#C62828')+R(176,152,108,56,3,'#FFE0B2')+U('院',2,'#5D4037',12)+U('院',3,'#8E2424',10)+U('院',4,'#8E2424',10)+
R(206,160,40,26,3,'#90CAF9')+U('院',5,'#FFFFFF',6)+U('院',6,'#8D6E63',12)+
P('M236 214 L238 292 L250 302 L322 300 L324 246 Q280 216 236 214Z','#D7CCC8')+U('院',7,'#BCAAA4',14)+U('院',8,'#A1887F',14)+C(290,262,16,'#66BB6A')};

// 机 máquina – un robot manejando su palanca: 几 son las piernas del robot (el horizontal de arriba la cadera); en 木 el vertical
// es la palanca, el horizontal el brazo del robot que la agarra y 撇/点 las patas del soporte
S['机']={bg:['#E8EAF6','#C5CAE9'],art:R(0,318,400,82,0,'#9FA8DA')+
U('木',0,'#000',0)+U('机',2,'#546E7A',10)+U('机',3,'#546E7A',10)+U('机',1,'#78909C',8)+C(127,76,12,'#E53935')+
R(190,66,90,76,12,'#B0BEC5')+R(204,86,26,16,4,'#4FC3F7')+R(244,86,26,16,4,'#4FC3F7')+R(214,116,40,8,3,'#455A64')+
R(222,40,26,26,8,'#90A4AE')+ln('M235 40 V22','#607D8B',3)+C(235,20,5,'#E53935')+
ln('M192 110 L172 150','#90A4AE',12)+U('机',0,'#90A4AE',12)+U('机',4,'#90A4AE',16)+U('机',5,'#90A4AE',16)+E(156,302,14,7,'#455A64')+E(316,292,14,7,'#455A64')};

// 鸡 pollo – la gallina con su nido: 鸟 es la gallina (el 撇 la cresta, el 横折钩 la cabeza, el punto el ojo, el 竖折折钩 el
// pecho, la panza y la pata, el horizontal el suelo); 又 son las pajitas cruzadas del nido con su huevo
S['鸡']={bg:['#FFF8E1','#FFECB3'],art:R(0,262,400,138,0,'#E6C35C')+P('M300 206 L346 160 L352 196 L334 226Z','#8D4E2A')+E(250,236,70,54,'#C77B43')+P('M206 140 L272 130 L292 206 L200 216Z','#C77B43')+
C(240,140,34,'#C77B43')+E(266,236,34,20,'#A65E2E')+ln('M240 284 L236 300 M266 286 L270 300','#FFA000',4)+U('鸡',3,'#8D4E2A',6)+U('鸡',5,'#8D4E2A',6)+U('鸡',2,'#E53935',14)+C(227,149,5,'#222')+U('鸡',4,'#222',5)+
P('M206 146 L190 152 L206 158Z','#FFA000')+E(212,166,6,9,'#E53935')+U('鸡',6,'#C49A2A',8)+
E(118,208,46,20,'#C49A2A')+U('鸡',0,'#A1887F',8)+U('鸡',1,'#A1887F',8)+E(118,196,13,16,'#FFF8E1')};

// 苹 manzana – una manzana cortada al medio: 艹 es la ramita con sus dos hojas; en 平 el horizontal de arriba es el hoyito del
// cabo, los dos puntos las semillas, el vertical el corazón y el horizontal largo el cuchillo que la cortó
S['苹']={bg:['#F1F8E9','#DCEDC8'],art:P('M200 128 C120 90 70 160 92 240 C108 300 160 330 200 318 C240 330 292 300 308 240 C330 160 280 90 200 128Z','#D32F2F')+
P('M200 140 C134 108 90 168 106 238 C120 290 162 312 200 304 C238 312 280 290 294 238 C310 168 266 108 200 140Z','#FFF8E1')+
U('苹',0,'#6D4C41',8)+U('苹',1,'#43A047',14)+U('苹',2,'#43A047',14)+U('苹',3,'#C8B88A',6)+U('苹',7,'#C8B88A',6)+U('苹',4,'#4E342E',12)+U('苹',5,'#4E342E',12)+
U('苹',6,'#B0BEC5',12)+R(300,214,40,18,6,'#5D4037')};

// 雪 nieve – 雨 es la nube con los copos (los 4 puntos); 彐 el muñeco de nieve: el 横折 es el ala del sombrero y su brazo de
// palito, el horizontal del medio la bufanda y el de abajo el montículo de nieve
S['雪']={bg:['#E3F2FD','#B3E5FC'],art:R(0,300,400,100,0,'#FFFFFF')+E(196,130,104,52,'#B0BEC5')+E(150,112,50,36,'#CFD8DC')+E(240,108,56,38,'#CFD8DC')+
U('雪',0,'#90A4AE',8)+U('雪',1,'#90A4AE',8)+U('雪',2,'#90A4AE',8)+U('雪',3,'#90A4AE',6)+[4,5,6,7].map(i=>U('雪',i,'#FFFFFF',14)).join('')+
E(195,302,40,22,'#FFFFFF')+C(195,258,20,'#FFFFFF')+R(172,212,46,26,3,'#212121')+U('雪',8,'#212121',8)+U('雪',8,'#795548',5)+
C(188,254,2.5,'#222')+C(202,254,2.5,'#222')+P('M195 260 l12 3 l-12 3z','#FF7043')+U('雪',9,'#E53935',10)+U('雪',10,'#E1F5FE',12)};

// 懂 entender – ¡ahora entiendo!: 忄 es el alumno (el vertical su puntero, los dos puntos sus brazos) y 董 lo que está escrito
// con tiza en el pizarrón
S['懂']={bg:['#FFF8E1','#FFE0B2'],art:R(0,320,400,80,0,'#D7CCC8')+R(148,58,182,262,6,'#6D4C41')+R(156,66,166,246,4,'#2E7D32')+
[3,4,5,6,7,8,9,10,11,12,13,14].map(i=>U('懂',i,'#E8F5E9',6)).join('')+
fig({h:[80,112],r:20,sh:[84,146],hp:[86,236],sw:20,shirt:'#42A5F5',pants:'#37474F',la:[[80,182],[86,206]],ra:[[112,146],[122,140]],ll:[[80,276],[76,316]],rl:[[94,276],[100,316]],ho:{style:'short',mouth:'smile'}})+
U('懂',2,'#8D6E63',6)+U('懂',0,'#42A5F5',10)+U('懂',1,'#FFD7B5',9)+C(80,62,14,'#FFEB3B')+R(74,74,12,8,2,'#9E9E9E')};

// 汉 chino (etnia Han) – un junco chino navegando: en 又 el 横撇 es la vela grande y el 捺 la vela de proa; 氵 son dos gaviotas
// y la ola que salpica la proa
S['汉']={bg:['#FFE0B2','#81D4FA'],art:R(0,300,400,100,0,'#0288D1')+P('M110 296 L344 296 L318 338 L132 338Z','#6D4C41')+
P('M158 138 L254 128 L240 192 L202 255 L136 296 L170 296Z','#E64A19')+P('M164 176 L334 296 L190 296Z','#FF8A65')+
[160,190,220,250].map(y=>ln('M150 '+y+' L'+(250-(y-140)*0.5)+' '+(y-6),'#BF360C',2)).join('')+
U('汉',3,'#8D2E12',6)+U('汉',4,'#8D2E12',6)+U('汉',0,'#FFFFFF',8)+U('汉',1,'#FFFFFF',8)+U('汉',2,'#B3E5FC',14)+C(300,318,7,'#E53935')};

// 少 poco – (少 eran unos granitos de arena) el reloj de arena casi vacío: el vertical es el hilo de arena que cae, los dos puntos
// los últimos granitos y el 撇 largo la pila de arena abajo
S['少']={bg:['#FFF8E1','#FFE0B2'],art:R(96,68,208,14,5,'#6D4C41')+R(76,326,248,14,5,'#6D4C41')+
P('M104 82 Q104 160 194 210 Q296 160 296 82Z','#E1F5FE',.9)+P('M194 210 Q90 250 86 326 L314 326 Q308 250 194 210Z','#E1F5FE',.9)+
P('M245 175 L101 323 L314 326 Q308 250 230 214Z','#FFCC80')+U('少',0,'#FFB74D',8)+U('少',1,'#FFA726',12)+U('少',2,'#FFA726',12)+U('少',3,'#F57C00',10)};

// 他 él – él se va a bañar: 亻 es él (el 撇 la toalla que lleva al hombro, el vertical el cinto de la bata); 也 es su baño: el
// vertical el caño, el 横折钩 la manguera de la ducha y el 竖弯钩 la bañera
S['他']={bg:['#E0F7FA','#B2EBF2'],art:R(0,300,400,100,0,'#B0BEC5')+
P('M174 212 L182 262 Q190 282 226 282 L300 280 Q322 272 323 216Z','#FFFFFF')+E(250,216,72,8,'#81D4FA')+U('他',4,'#90A4AE',8)+
U('他',3,'#B0BEC5',8)+U('他',2,'#78909C',7)+E(287,146,14,8,'#90A4AE')+[0,1,2].map(k=>ln('M'+(280+k*7)+' 160 l-2 30','#4FC3F7',3)).join('')+
fig({h:[110,104],r:20,sh:[114,140],hp:[118,228],sw:22,shirt:'#90CAF9',pants:'#90CAF9',la:[[96,180],[100,210]],ra:[[140,112],[138,84]],ll:[[112,264],[106,300]],rl:[[128,264],[134,300]],ho:{style:'short',mouth:'smile'}})+
U('他',0,'#FFB74D',14)+U('他',1,'#1E88E5',6)};

// 漂 lindo – una chica elegante de fiesta mirándose al espejo: 票 es su vestido (西 el corpiño con sus pinzas y volados, el
// horizontal largo el cinturón, el vertical el pliegue del medio, 撇/点 el vuelo de la falda); 氵: los puntos son brillitos y el
// 提 el mango del espejo
S['漂']={bg:['#FCE4EC','#F8BBD0'],art:R(0,330,400,70,0,'#F48FB1')+
ln('M210 300 L206 352 M246 300 L252 352','#FFD7B5',9)+E(204,356,10,5,'#AD1457')+E(254,356,10,5,'#AD1457')+
P('M170 96 Q228 74 286 84 Q280 160 256 224 L206 228 Q182 160 170 96Z','#EC407A')+P('M150 232 L314 220 L312 302 Q232 316 146 304Z','#EC407A')+
[3,4,5,6,7,8,9].map(i=>U('漂',i,'#AD1457',6)).join('')+U('漂',10,'#880E4F',10)+U('漂',11,'#AD1457',6)+U('漂',12,'#AD1457',6)+U('漂',13,'#AD1457',6)+
ln('M174 100 L140 196','#FFD7B5',10)+ln('M282 92 L296 160 L268 210','#FFD7B5',10)+
ln('M228 70 L228 88','#F2AE86',10)+H(228,52,22,{style:'pony',hair:'#6D4C41',mouth:'smile'})+
U('漂',2,'#FFC107',8)+E(144,178,20,26,'#FFC107')+E(144,178,14,20,'#E1F5FE')+star(112,92,9,'#FFF59D')+star(98,154,9,'#FFF59D')+U('漂',0,'#FFF59D',6)+U('漂',1,'#FFF59D',6)};

// 做 hacer – el carpintero en su taller: 亻 es él (el 撇 su brazo en alto, el vertical su cuerpo); 古: el vertical es el martillo,
// el horizontal la tabla que clava y 口 el cajón que arma; 攵: el 撇 corto el serrucho, el horizontal la tabla y 撇/捺 el caballete
S['做']={bg:['#FFF8E1','#FFECB3'],art:R(0,300,400,100,0,'#BCAAA4')+
fig({h:[96,116],r:20,sh:[100,150],hp:[106,236],sw:20,shirt:'#0277BD',pants:'#4E342E',la:[[82,190],[96,226]],ra:[[124,118],[150,92]],ll:[[100,272],[94,306]],rl:[[116,272],[118,306]],ho:{style:'short',mouth:'smile'}})+
U('做',0,'#0277BD',10)+U('做',1,'#01579B',5)+
P('M136 216 L200 210 L200 268 L142 272Z','#D7A86E')+U('做',4,'#8D6E63',8)+U('做',5,'#8D6E63',8)+U('做',6,'#8D6E63',8)+U('做',2,'#D7A86E',12)+
U('做',3,'#6D4C41',8)+R(162,80,32,16,3,'#616161')+
U('做',9,'#8D6E63',10)+U('做',10,'#8D6E63',10)+U('做',8,'#D7A86E',14)+U('做',7,'#B0BEC5',10)+R(236,72,24,16,4,'#E53935')};

// 呢 ¿y...? – el sillón vacío del abuelo: ¿y el abuelo?; 口 es el globo de la pregunta; 尸 el respaldo y el almohadón, con el 撇
// largo la manta que cae al piso; 匕: el 撇 el apoyabrazos y el 竖弯钩 el asiento y el brazo del sillón
S['呢']={bg:['#FFF3E0','#FFE0B2'],art:R(0,300,400,100,0,'#BCAAA4')+P('M70 122 L160 118 L160 228 L120 226 L100 246 L102 226 L70 224Z','#FFFFFF')+T(115,186,'¿Y...?','#5D4037',20,1)+U('呢',0,'#E0E0E0',4)+
P('M194 100 L278 96 L282 160 L322 240 L324 302 L208 302 L196 200Z','#8E24AA')+[3,4,6,7].map(i=>U('呢',i,'#5E1A7A',10)).join('')+
U('呢',5,'#FFB74D',18)+[0,1,2,3].map(k=>ln('M'+(150-k*14)+' '+(250+k*14)+' l12 6','#FB8C00',3)).join('')+
E(262,226,24,8,'#3E2723')+R(250,206,24,20,4,'#3E2723')+'<circle cx="238" cy="252" r="8" fill="none" stroke="#333" stroke-width="3"/><circle cx="260" cy="252" r="8" fill="none" stroke="#333" stroke-width="3"/>'};

// 吧 ¿dale?, ¿vamos? – la mochila lista para salir y el globo "¿Vamos?": 口 es el globo; 巴 la mochila: el 横折 la tapa, el
// vertical la hebilla, el horizontal la costura del bolsillo y el 竖弯钩 el cuerpo de la mochila
S['吧']={bg:['#E8F5E9','#C8E6C9'],art:R(0,300,400,100,0,'#A5D6A7')+P('M62 132 L154 128 L154 238 L116 236 L96 258 L98 236 L62 234Z','#FFFFFF')+T(108,190,'¿Vamos?','#2E7D32',16,1)+U('吧',0,'#E0E0E0',4)+
P('M168 120 L282 112 L330 218 L330 270 Q300 292 230 290 Q186 282 176 250Z','#FB8C00')+P('M186 128 L280 114 L268 168 L190 176Z','#E65100')+
U('吧',6,'#BF360C',10)+U('吧',3,'#BF360C',8)+U('吧',4,'#FFD54F',10)+U('吧',5,'#BF360C',6)+R(212,212,70,40,8,'#EF6C00')};

// 哥 hermano mayor – la cucheta: el mayor duerme arriba. Cada 可 es una cama: el horizontal el borde del colchón, 口 la cara del
// que duerme, 亅 el poste (abajo con su pata)
S['哥']={bg:['#E3F2FD','#BBDEFB'],art:R(0,326,400,74,0,'#D7CCC8')+
R(120,66,180,18,4,'#5D4037')+R(70,168,268,20,4,'#5D4037')+R(130,150,170,22,6,'#64B5F6')+R(80,270,250,24,6,'#81C784')+
C(178,138,30,SKN)+ln('M152 118 Q178 100 206 118','#4A2F22',8)+ln('M168 140 h6 M184 140 h6','#333',3)+ln('M172 152 q6 4 12 0','#333',2)+
C(172,244,22,SKN)+ln('M152 230 Q172 216 192 230','#4A2F22',7)+ln('M164 246 h5 M178 246 h5','#333',3)+
[1,2,3,6,7,8].map(i=>U('哥',i,'#F2AE86',4)).join('')+U('哥',0,'#8D6E63',10)+U('哥',5,'#8D6E63',12)+U('哥',4,'#6D4C41',10)+U('哥',9,'#6D4C41',12)+
ln('M300 84 V330 M120 84 V170','#5D4037',8)};

// 弟 hermano menor – (弟 era una soga enrollada en un palo) el hermanito con su buzo a rayas festejando: los dos puntos son sus
// manos en alto, las rayas del buzo son la "soga" (横折, horizontal y 竖折折钩, que termina en su bolsita), el vertical su
// pierna y el 撇 la otra pierna pateando la pelota
S['弟']={bg:['#FFFDE7','#FFF59D'],art:grass(318)+
fig({h:[200,104],r:22,sh:[200,134],hp:[202,222],sw:28,shirt:'#FFA726',pants:'#1565C0',la:[[170,112],[147,84]],ra:[[226,100],[236,66]],ll:[[176,262],[98,306]],rl:[[202,272],[202,326]],ho:{style:'kid',mouth:'smile'}})+
U('弟',0,'#FFA726',10)+U('弟',1,'#FFA726',10)+U('弟',2,'#E65100',8)+U('弟',3,'#E65100',8)+U('弟',4,'#E65100',8)+P('M272 206 L296 206 L292 262 L272 266Z','#8D6E63')+
U('弟',5,'#1565C0',14)+U('弟',6,'#1565C0',14)+C(80,320,16,'#FFFFFF')+C(80,320,6,'#212121')};

// 孩 niño – el chico remontando su barrilete: 子 es el chico (el 横撇 la gorra, el vertical su cuerpo con el pie, el 提 el brazo
// que tira del hilo); 亥 el barrilete (el punto la punta, el horizontal la varilla, el 撇折 el borde y los dos 撇 y el punto la cola)
S['孩']={bg:['#E3F2FD','#BBDEFB'],art:grass(300)+
fig({h:[130,134],r:20,sh:[140,172],hp:[146,240],sw:20,shirt:'#29B6F6',pants:'#283593',la:[[120,210],[112,236]],ra:[[160,190],[179,174]],ll:[[146,272],[112,288]],rl:[[160,272],[156,300]],ho:{style:'short',mouth:'smile'}})+
U('孩',0,'#E53935',12)+U('孩',1,'#0277BD',5)+U('孩',2,'#29B6F6',10)+ln('M179 174 Q220 190 232 210','#555',1.5)+
P('M248 70 L310 128 L240 210 L196 138Z','#FF7043')+P('M248 70 L253 140 L196 138Z','#FFCA28')+P('M253 140 L240 210 L310 128Z','#FFCA28')+
U('孩',3,'#E64A19',8)+U('孩',4,'#8D6E63',6)+U('孩',5,'#BF360C',6)+U('孩',6,'#29B6F6',8)+U('孩',7,'#AB47BC',8)+U('孩',8,'#E53935',12)};

// 爸 papá – papá con overol llevando al hijo a caballito: los dos puntos de 父 son los brazos del nene en alto, 撇/捺 los brazos
// abiertos de papá; 巴 el overol (la caja el peto, el vertical el tirador, el horizontal el cinto, el 竖弯钩 el pantalón)
S['爸']={bg:['#FFF3E0','#FFE0B2'],art:R(0,330,400,70,0,'#D7CCC8')+
C(186,60,17,SKN)+H(186,60,17,{style:'kid',mouth:'smile'})+R(172,76,30,26,8,'#EF5350')+U('爸',0,'#EF5350',9)+U('爸',1,'#EF5350',9)+
P('M150 168 Q188 150 228 166 L238 250 L144 252Z','#FFFFFF')+U('爸',2,'#90CAF9',16)+U('爸',3,'#90CAF9',16)+C(68,215,9,SKN)+C(335,192,9,SKN)+
ln('M188 140 L188 156','#F2AE86',10)+H(188,124,22,{style:'short',mouth:'smile'})+
P('M146 196 L240 190 L238 252 L283 256 L282 312 L138 312Z','#1E88E5')+U('爸',4,'#0D47A1',6)+U('爸',5,'#FFC107',8)+U('爸',6,'#0D47A1',8)+U('爸',7,'#0D47A1',8)+
R(150,312,30,20,4,'#1E88E5')+R(244,312,30,20,4,'#1E88E5')+E(160,334,18,7,'#4E342E')+E(262,334,18,7,'#4E342E')};

module.exports=S;
