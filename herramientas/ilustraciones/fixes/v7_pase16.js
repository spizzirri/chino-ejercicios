// v7 pase 16: segunda vuelta de los 7 más flojos del pase 15 (男 老 觉 怎 真 西 样), con pistas de la etimología (Wiktionary).
const K=require('./v7k4.js');const {shadow,ln,P,C,E,R,U,fig,floor,sun,cloud,star,heart}=K;
const S={};const wood='#8D6E63',wood2='#6D4C41';
const grass=(y)=>R(0,y,400,400-y,0,'#8BCB73')+R(0,y,400,7,0,'#74B85E');
const T=(x,y,s,c,sz,b)=>'<text x="'+x+'" y="'+y+'" font-size="'+(sz||16)+'" fill="'+c+'" font-family="sans-serif"'+(b?' font-weight="bold"':'')+' text-anchor="middle">'+s+'</text>';
const bird=(x,y,c,d)=>{d=d||1;return E(x,y,10,7,c)+C(x+d*8,y-5,5.5,c)+P('M'+(x+d*13)+' '+(y-6)+' l'+(d*6)+' 2 l'+(-d*6)+' 2z','#FF8F00')+C(x+d*9,y-6,1.4,'#222');};

// 男 hombre – (田 campo + 力 arado: el hombre pone la fuerza en el campo) un campesino ara su arrozal: 田 es la parcela con agua y
// brotes, partida por dos caminitos de tierra en cruz; en 力 el 横折钩 es la viga, la mancera y la reja del arado y el 撇 la vara
// que va al buey
S['男']={bg:['#E3F2FD','#C5E1A5'],art:R(0,56,400,344,0,'#9CCC65')+P('M0 60 Q120 40 220 58 T400 52 L400 64 L0 64Z','#7CB342')+
[90,120,150].map((y,i)=>P('M0 '+y+' L400 '+(y-6)+' L400 '+(y+2)+' L0 '+(y+8)+'Z','#8BC34A')).join('')+
P('M112 84 L288 78 L304 190 L96 194Z','#7CB342')+P('M120 90 L280 85 L294 184 L106 188Z','#80CBC4')+ln('M130 112 l30 0 M210 140 l40 -2 M140 160 l24 0','#B2DFDB',3)+
U('男',2,'#8D6E63',12)+U('男',3,'#8D6E63',12)+
[[138,104],[150,124],[220,100],[244,122],[262,104],[140,148],[158,166],[232,150],[256,168],[212,166]].map(([x,y])=>ln('M'+x+' '+(y+8)+' l-4 -10 M'+x+' '+(y+8)+' l4 -10','#2E7D32',3)).join('')+
P('M0 268 Q200 250 400 270 L400 400 L0 400Z','#A1887F')+ln('M10 300 Q120 284 200 300 M14 330 Q120 314 210 330 M20 360 Q120 346 220 360','#795548',5)+
U('男',5,wood,12)+U('男',6,wood,12)+P('M200 282 L230 296 L196 308Z','#B0BEC5')+
E(46,286,40,24,'#6D4C41')+C(14,276,14,'#6D4C41')+P('M8 262 l-8 -8 M20 262 l6 -10','#6D4C41')+'<path d="M8 264 q-10 -10 -4 -16 M20 264 q8 -10 2 -16" stroke="#EEE" stroke-width="4" fill="none"/>'+R(24,302,8,22,3,'#5D4037')+R(60,302,8,22,3,'#5D4037')+
fig({h:[314,172],r:16,sh:[310,204],hp:[312,262],sw:22,shirt:'#F9A825',pants:'#5D4037',
 la:[[288,214],[270,208]],ra:[[296,228],[274,218]],ll:[[304,292],[296,318]],rl:[[320,292],[330,318]],ho:{style:'short',mouth:'smile'}})+
P('M290 166 Q314 140 338 166 Z','#FFE082')+E(314,166,30,6,'#FBC02D')};

// 老 viejo – (un hombre de pelo largo que se apoya en un bastón, 匕) el abuelo en el banco de la plaza con su bastón: 十 es el
// árbol de atrás (tronco y rama), el horizontal largo el respaldo del banco, el 撇 largo el bastón; 匕 abajo es la jardinera del
// abuelo: el 撇 corto su palita y el 竖弯钩 el cajón de flores
S['老']={bg:['#E3F2FD','#BBDEFB'],art:grass(296)+E(186,52,84,44,'#66BB6A')+E(140,70,40,28,'#81C784')+E(240,66,44,30,'#81C784')+R(180,60,14,236,4,wood)+U('老',0,wood,9)+
U('老',2,wood2,12)+[96,124,152].map(x=>R(x-4,184,8,56,2,'#A1887F')).join('')+R(70,238,110,14,4,wood)+R(76,250,8,46,2,'#37474F')+R(164,250,8,46,2,'#37474F')+
P('M178 206 L284 206 L284 296 L178 296Z','#A1887F')+R(178,206,106,12,2,'#5D4037')+
[[200,192,'#E91E63'],[226,186,'#FFC107'],[252,192,'#E91E63'],[272,184,'#AB47BC']].map(([x,y,c])=>ln('M'+x+' 206 V'+y,'#43A047',4)+C(x,y,9,c)+C(x,y,3,'#FFF59D')).join('')+
fig({h:[124,150],r:17,sh:[124,186],hp:[126,244],sw:24,shirt:'#8D6E63',pants:'#455A64',
 la:[[104,220],[120,248]],ra:[[146,220],[134,250]],ll:[[112,262],[110,298]],rl:[[136,262],[140,298]],ho:{style:'bald',mouth:'smile'}})+
P('M108 148 q16 -22 32 0 q-2 -10 -16 -12 q-14 2 -16 12z','#ECEFF1')+'<circle cx="118" cy="150" r="6" fill="none" stroke="#333" stroke-width="2"/><circle cx="132" cy="150" r="6" fill="none" stroke="#333" stroke-width="2"/>'+
U('老',3,'#5D4037',8)+'<path d="M262 85 q14 -14 24 4" stroke="#5D4037" stroke-width="8" fill="none" stroke-linecap="round"/>'+C(86,290,5,'#5D4037')+
U('老',4,'#90A4AE',6)+P('M186 244 l-12 4 l2 12 l14 -6z','#90A4AE')+U('老',5,'#5D4037',8)};

// 觉 despertarse – (覺: 學 aprender + 見 ver: abrir los ojos, darse cuenta) alguien se despierta y se estira en la cama: los tres
// puntos de arriba son sus dos manos estiradas y el mechón despeinado; 冖 es el respaldo de la cama; en 见 el vertical y el 横折 son
// su piyama, el 撇 la punta de la frazada que cae y el 竖弯钩 la frazada sobre sus piernas hasta los pies
S['觉']={bg:['#FFF8E1','#FFE0B2'],art:R(0,0,400,400,0,'#FFF3E0')+R(282,40,90,80,4,'#81D4FA')+'<rect x="282" y="40" width="90" height="80" rx="4" fill="none" stroke="#FFFFFF" stroke-width="6"/>'+C(330,96,18,'#FFD54F')+
R(0,312,400,88,0,'#BCAAA4')+
P('M104 132 L262 122 L284 136 L284 260 L100 262 L100 180Z','#8D6E63')+U('觉',3,'#5D4037',8)+U('觉',4,'#5D4037',8)+
P('M120 250 L320 250 L322 300 L116 300Z','#FFFFFF')+R(112,296,214,16,3,wood2)+R(116,310,10,14,2,wood2)+R(310,310,10,14,2,wood2)+
fig({h:[189,150],r:16,sh:[189,184],hp:[190,252],sw:26,shirt:'#64B5F6',
 la:[[140,140],[136,98]],ra:[[236,128],[238,78]],ho:{style:'short',mouth:'o'}})+
ln('M162 196 H216 M160 214 H218 M160 232 H220','#1E88E5',3)+
P('M184 136 q-10 -30 -10 -58 q14 22 18 54z','#4A2F22')+
P('M150 252 Q230 244 300 256 Q312 260 308 300 L136 304 Q150 280 150 252Z','#EF5350')+P('M150 252 Q140 290 110 314 L150 314 Q160 290 172 254Z','#E53935')+
U('觉',8,'#C62828',6)+
R(26,240,58,72,4,wood)+R(38,214,34,28,10,'#E53935')+C(55,228,10,'#FFFFFF')+ln('M55 228 v-6 M55 228 h5','#333',2)+ln('M40 212 l-6 -6 M70 212 l6 -6','#E53935',3)};

// 怎 ¿cómo? (怎 viene de 作 "hacer" + 物 "qué": ¿hacer qué?) – un caminante perdido en un cruce: 乍 es el poste de señales
// (el vertical el poste, el horizontal de arriba y los dos cortos tres carteles con flechas y el 撇 un cartel caído); en 心 el 卧钩
// es el camino que se curva, el 撇 corto y el último punto dos desvíos y el punto del medio el bastón del caminante
S['怎']={bg:['#E1F5FE','#B3E5FC'],art:R(0,180,400,220,0,'#9CCC65')+P('M0 186 Q80 160 160 180 T400 172 L400 190 L0 194Z','#7CB342')+
U('怎',6,'#D7CCC8',26)+U('怎',5,'#D7CCC8',22)+U('怎',8,'#D7CCC8',22)+
R(184,120,14,110,3,wood)+
P('M160 112 L274 98 L290 106 L276 120 L162 128Z','#FFCA28')+P('M202 148 L252 144 L262 150 L252 158 L202 162Z','#FFCA28')+P('M204 180 L256 176 L256 190 L204 194 L192 188Z','#FFCA28')+
P('M162 60 L172 66 L120 166 L108 160Z','#FFCA28')+R(104,166,22,6,2,wood2)+

fig({h:[230,196],r:12,sh:[230,216],hp:[231,252],sw:16,shirt:'#EF5350',pants:'#3949AB',
 la:[[220,232],[214,250]],ra:[[244,224],[256,232]],ll:[[228,270],[226,288]],rl:[[236,270],[240,288]],ho:{style:'short',mouth:'o'}})+
R(252,222,18,14,2,'#FFFFFF')+ln('M255 227 h12 M255 231 h8','#90A4AE',1.5)+
R(212,214,8,22,3,'#795548')+T(246,180,'?','#E53935',18,1)};

// 真 verdadero – (bronce: 貝 caracol/concha de valor) el joyero comprueba con la lupa que la perla es verdadera: en 十 el vertical
// es el brazo de la lámpara y el horizontal la lámpara; 目 es la vitrina con la concha abierta y su perla, el horizontal largo
// la mesa y los dos puntos sus patas
S['真']={bg:['#EDE7F6','#D1C4E9'],art:floor(300,'#D1C4E9','#B39DDB')+
U('真',1,'#616161',6)+P('M128 102 L280 92 L282 108 L130 118Z','#FFF59D')+P('M130 116 L282 106 L250 150 L160 156Z','#FFF9C4',.5)+
R(148,142,96,100,6,'#E1F5FE',.85)+'<rect x="148" y="142" width="96" height="100" rx="6" fill="none" stroke="#5D4037" stroke-width="5"/>'+
P('M162 228 Q196 196 230 228Z','#F8BBD0')+P('M164 228 Q196 252 228 228Z','#F48FB1')+C(196,218,11,'#FFFFFF')+C(192,214,3,'#E3F2FD')+
P('M78 254 L296 242 L324 250 L324 262 L296 256 L78 268Z',wood)+U('真',8,wood2,10)+U('真',9,wood2,10)+
fig({h:[318,150],r:16,sh:[318,186],hp:[320,256],sw:22,shirt:'#5C6BC0',pants:'#37474F',
 la:[[290,200],[268,196]],ra:[[338,204],[346,180]],ll:[[314,284],[312,300]],rl:[[326,284],[330,300]],ho:{style:'short',mouth:'grin'}})+
C(256,194,14,'#B3E5FC',.6)+'<circle cx="256" cy="194" r="14" fill="none" stroke="#424242" stroke-width="4"/>'+ln('M266 204 L270 198','#424242',4)+
P('M342 178 l4 -14 l6 2 l-2 12z','#FFD7B5')};

// 西 oeste – (el 西 antiguo, abierto arriba, era un nido: los pájaros se posan cuando el sol se pone por el oeste) un nido al
// atardecer: el horizontal de arriba es la rama, el vertical izquierdo, el 横折 y el de abajo la canasta tejida del nido, y el 撇 y
// el 竖弯 los cuellos de los dos pichones que esperan
S['西']={bg:['#FFB74D','#FF8A65'],art:C(318,252,50,'#FFEB3B')+P('M0 276 Q100 250 200 270 T400 262 L400 400 L0 400Z','#6D4C41')+
U('西',0,'#4E342E',12)+P('M268 95 L340 86 l6 6z','#4E342E')+E(340,82,14,7,'#388E3C')+E(96,112,16,7,'#388E3C')+E(300,80,10,5,'#388E3C')+
ln('M110 108 L104 168 M290 96 L292 160','#6D4C41',4)+U('西',3,'#FFE082',12)+U('西',4,'#FFE082',12)+C(160,116,13,'#FFE082')+C(204,108,13,'#FFE082')+
P('M146 112 l-16 -6 l4 8 l-4 8z','#FFB300')+P('M190 104 l-16 -6 l4 8 l-4 8z','#FFB300')+C(162,111,2.5,'#222')+C(206,103,2.5,'#222')+
P('M92 166 Q192 150 294 160 Q300 220 278 270 Q200 300 124 286 Q96 230 92 166Z','#A1887F')+
'<path d="M98 176 Q190 160 290 172 M100 200 Q190 186 290 198 M106 226 Q190 214 286 224 M114 252 Q190 244 280 250 M110 172 L136 284 M150 166 L162 290 M196 162 L200 292 M240 162 L236 288 M276 164 L262 278" stroke="#6D4C41" stroke-width="3" fill="none"/>'+
bird(336,148,'#455A64',-1)+P('M330 144 l10 -16 l8 14z','#37474F')+ln('M322 150 q-8 4 -14 0','#E91E63',3)};

// 样 forma / modelo – (木 madera + 羊 oveja) una oveja tallada en madera sobre su pedestal junto al tronco del que salió: 木 es el
// tronco con sus ramas; en 羊 los dos puntos son los cuernos enrulados, los tres horizontales las vetas talladas de la lana y el
// vertical el pedestal
S['样']={bg:['#FFF8E1','#FFE0B2'],art:floor(316,'#D7CCC8','#BCAAA4')+
R(116,68,24,250,6,'#A1887F')+E(128,70,12,5,'#D7B98A')+U('样',0,wood,9)+U('样',2,wood,8)+U('样',3,wood,7)+E(110,170,8,5,'#66BB6A')+E(70,268,8,5,'#66BB6A')+
R(220,240,18,70,3,wood2)+R(196,304,66,12,3,wood2)+
E(236,192,70,50,'#E0B97A')+C(196,166,16,'#E0B97A')+C(220,150,18,'#E0B97A')+C(254,152,18,'#E0B97A')+C(282,174,16,'#E0B97A')+C(290,206,14,'#E0B97A')+C(186,210,14,'#E0B97A')+
U('样',6,'#B07D3A',5)+U('样',7,'#B07D3A',5)+U('样',8,'#B07D3A',5)+
R(204,232,10,30,3,'#C49A5E')+R(260,232,10,30,3,'#C49A5E')+
E(232,112,22,24,'#C49A5E')+C(222,108,3,'#4E342E')+C(242,108,3,'#4E342E')+E(232,124,6,3.5,'#8D6E63')+
'<path d="M214 104 q-22 -20 -12 -10 q10 2 4 14" stroke="#8D6E63" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M250 104 q16 -24 22 -30" stroke="#8D6E63" stroke-width="9" fill="none" stroke-linecap="round"/>'+
P('M300 300 l40 -10 l2 6 l-40 10z','#90A4AE')+R(286,298,18,10,3,'#E53935')+E(170,312,16,4,'#E0B97A')+E(300,318,12,3,'#E0B97A')};
module.exports=S;
