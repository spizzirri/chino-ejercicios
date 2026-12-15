const RAIZ=require('../raiz.js');
// v7 pase 15: los 27 dibujos raros de la revisión p15 + colores como manchas de pintura en la pared.
// Regla: cada trazo (#171717, datos reales de MakeMeAHanzi) es una parte con sentido de la escena.
const fs=require('fs');const K=require('./v7k4.js');const {shadow,ln,P,C,E,R,U,fig,floor,ground,sun,cloud,star,heart}=K;
const S={};
// medianas reales transformadas a la caja de 400 (para gotas y manchas)
const G={};for(const l of fs.readFileSync(RAIZ+'/herramientas/ilustraciones/mmah/graphics.txt','utf8').split('\n')){if(!l)continue;const o=JSON.parse(l);if('红白色'.includes(o.character))G[o.character]=o.medians.map(m=>m.map(([x,y])=>[48+x*304/1024,48+(900-y)*304/1024]));}
const grass=(y)=>R(0,y,400,400-y,0,'#8BCB73')+R(0,y,400,7,0,'#74B85E');
const note=(x,y,c)=>E(x,y,8,6,c)+R(x+5,y-26,3,26,1,c)+P('M'+(x+8)+' '+(y-26)+' q12 6 8 18 q-2 -8 -8 -10z',c);
const T=(x,y,s,c,sz,b)=>'<text x="'+x+'" y="'+y+'" font-size="'+(sz||16)+'" fill="'+c+'" font-family="sans-serif"'+(b?' font-weight="bold"':'')+' text-anchor="middle">'+s+'</text>';
// pared pintada: cada trazo es un chorro de pintura con manchas en las puntas y gotas que chorrean desde el punto más bajo
function paint(ch,cols,wall,floorc){const M=G[ch];let s=R(0,0,400,400,0,wall[0])+R(0,0,400,330,0,wall[0]);
 for(let y=20;y<330;y+=34)for(let x=(y/34)%2?0:-30;x<400;x+=60)s+='<rect x="'+x+'" y="'+y+'" width="58" height="32" rx="3" fill="'+wall[1]+'" opacity=".55"/>';
 s+=R(0,330,400,70,0,floorc)+R(0,326,400,8,0,'#00000022');
 M.forEach((m,i)=>{const c=cols[i%cols.length];s+=U(ch,i,c,30);const a=m[0],b=m[m.length-1];s+=C(a[0],a[1],17,c)+C(b[0],b[1],14,c);
  let lo=m[0];for(const p of m)if(p[1]>lo[1])lo=p;const len=18+((i*37)%30);s+=R(lo[0]-4,lo[1],8,len,4,c)+C(lo[0],lo[1]+len,6,c);
  s+=C(a[0]+22,a[1]-14,4,c)+C(b[0]-18,b[1]+20,3.5,c);});
 return s;}
function can(x,y,c){return R(x,y,46,44,5,'#B0BEC5')+R(x,y,46,10,4,'#90A4AE')+R(x+2,y+14,42,22,3,c)+P('M'+(x+46)+' '+(y+4)+' q14 -16 0 -30','none')+'<path d="M'+(x+4)+' '+y+' q19 -22 38 0" stroke="#78909C" stroke-width="3" fill="none"/>';}
function brush(x,y,c){return R(x,y,60,9,4,'#8D6E63')+R(x+58,y-3,14,15,3,'#B0BEC5')+R(x+70,y-5,18,19,4,c);}

// 红 rojo – pared con manchas de pintura roja: cada trazo de 纟 y de 工 es un chorro de pintura roja que chorrea
S['红']={bg:['#FFF8E1','#FFECB3'],art:paint('红',['#E53935'],['#FFF3E0','#FFE0B2'],'#BCAAA4')+can(300,330,'#E53935')+brush(200,350,'#E53935')};
// 白 blanco – pared oscura con manchas de pintura blanca
S['白']={bg:['#37474F','#263238'],art:paint('白',['#FFFFFF'],['#455A64','#37474F'],'#5D4037')+can(300,330,'#FFFFFF')+brush(200,350,'#FFFFFF')};
// 色 color – pared con manchas de pintura de muchos colores: cada trazo es un chorro de un color distinto
S['色']={bg:['#FAFAFA','#EEEEEE'],art:paint('色',['#E53935','#FB8C00','#FDD835','#43A047','#1E88E5','#8E24AA'],['#FAFAFA','#E0E0E0'],'#BCAAA4')+can(290,330,'#43A047')+can(236,338,'#1E88E5')+brush(120,352,'#E53935')};

// 长 largo – una chica con el pelo larguísimo midiendo con una cinta métrica: el vertical es su cuerpo (el gancho, su pie de atrás
// levantado), el 撇 de arriba un mechón de pelo, el horizontal la cinta métrica y el 捺 su larguísima trenza que llega al piso
S['长']={bg:['#FCE4EC','#F8BBD0'],art:floor(300,'#F8BBD0','#F48FB1')+
'<path d="M150 58 C198 70 206 150 190 214" stroke="#5D4037" stroke-width="22" fill="none" stroke-linecap="round"/>'+U('长',3,'#5D4037',20)+
'<path d="M168 56 C200 52 232 72 236 96" stroke="#5D4037" stroke-width="14" fill="none" stroke-linecap="round"/>'+U('长',0,'#5D4037',14)+
fig({h:[158,70],r:18,sh:[160,106],hp:[160,200],sw:26,shirt:'#EC407A',dress:'#AD1457',hem:44,
 la:[[126,160],[98,204]],ra:[[198,160],[246,196]],ll:[[154,252],[152,296]],rl:[[168,250],[204,262]],ho:{style:'pony',mouth:'smile'}})+
U('长',1,'#FDD835',11)+ln('M110 204 v-8 M130 202 v-8 M150 201 v-8 M170 199 v-8 M190 197 v-8 M210 196 v-8 M230 195 v-8 M270 192 v-8 M290 191 v-8','#795548',2)+
R(296,176,34,34,8,'#FBC02D')+C(313,193,7,'#F57F17')+shadow(200,306,120,.2)};

// 欢 alegre – una nena saltando de alegría y una mujer bailando: 又 es la nena en el aire (el 横撇 sus brazos abiertos y una
// pierna, el 捺 la otra pierna); en 欠 el 撇 corto es el brazo levantado de la mujer, el 横撇 su otro brazo, el 撇 largo y el 捺 sus piernas
S['欢']={bg:['#FFF8E1','#FFECB3'],art:floor(306,'#FFE0B2','#FFCC80')+
fig({h:[112,124],r:14,sh:[118,150],hp:[122,206],sw:20,shirt:'#FFCA28',pants:'#1E88E5',short:true,
 la:[[102,150],[92,142]],ra:[[142,148],[160,142]],ll:[[100,236],[76,260]],rl:[[146,232],[170,258]],ho:{style:'kid',mouth:'grin'}})+
fig({h:[232,104],r:18,sh:[216,150],hp:[210,226],sw:24,shirt:'#EC407A',dress:'#C2185B',hem:40,
 la:[[186,124],[200,84]],ra:[[282,136],[268,166]],ll:[[188,262],[156,302]],rl:[[272,264],[326,300]],ho:{style:'pony',mouth:'grin'}})+
note(56,80,'#E91E63')+note(322,72,'#7E57C2')+note(290,40,'#FB8C00')+shadow(220,312,140,.2)};

// 朋 amigo – dos amigos abrazados: cada 月 es uno de ellos (el 撇 su costado y su pierna, el 横折钩 sus hombros, su otro costado y
// su pie; el horizontal de arriba el bolsillo de la camisa y el de abajo el cinturón)
S['朋']={bg:['#E8F5E9','#C8E6C9'],art:grass(300)+heart(200,40,10,'#E91E63')+
fig({h:[141,72],r:20,sh:[141,112],hp:[143,206],sw:30,shirt:'#42A5F5',pants:'#37474F',
 la:[[110,160],[104,204]],ra:[[190,118],[226,112]],ll:[[118,252],[82,298]],rl:[[166,250],[160,294]],ho:{style:'short',mouth:'grin'}})+
fig({h:[256,68],r:20,sh:[253,108],hp:[252,202],sw:30,shirt:'#FF7043',pants:'#4E342E',
 la:[[206,116],[170,116]],ra:[[288,156],[292,200]],ll:[[216,250],[190,294]],rl:[[282,250],[286,292]],ho:{style:'curly',mouth:'smile'},backArm:'l'})+
R(128,152,30,16,3,'#1E88E5')+R(237,146,32,16,3,'#E64A19')+R(112,198,64,10,2,'#5D4037')+R(220,194,66,10,2,'#5D4037')+
shadow(190,308,140,.2)};

// 男 hombre – un campesino arando su campo: 田 es la parcela con sus dos caminitos en cruz; en 力 el 横折钩 es el arado
// (la viga, la mancera y la reja) y el 撇 la otra viga del arado
S['男']={bg:['#E3F2FD','#C8E6C9'],art:R(0,70,400,330,0,'#A5D6A7')+P('M0 74 Q100 50 200 70 T400 66 L400 80 L0 80Z','#81C784')+P('M0 286 Q200 270 400 290 L400 400 L0 400Z','#A1887F')+ln('M20 320 Q200 304 380 324 M30 350 Q200 336 370 356','#8D6E63',4)+
P('M120 86 L282 82 L290 182 L112 186Z','#D7CCC8')+P('M130 94 L272 90 L278 174 L122 178Z','#43A047')+U('男',2,'#D7CCC8',10)+U('男',3,'#D7CCC8',10)+
[140,160,214,236,256].map(x=>ln('M'+x+' 104 v10 M'+x+' 146 v10','#2E7D32',3)).join('')+
U('男',5,'#8D6E63',11)+U('男',6,'#8D6E63',11)+P('M200 282 L226 296 L196 306Z','#90A4AE')+
fig({h:[314,172],r:16,sh:[310,204],hp:[312,262],sw:22,shirt:'#F9A825',pants:'#5D4037',
 la:[[288,214],[270,208]],ra:[[296,228],[274,218]],ll:[[304,292],[296,318]],rl:[[320,292],[330,318]],ho:{style:'short',mouth:'smile'}})+
P('M290 166 Q314 140 338 166 Z','#FFE082')+E(314,166,30,6,'#FBC02D')};

const wood='#8D6E63',wood2='#6D4C41';
// 老 viejo – un abuelo sentado en el banco de la plaza con su bastón largo: 十 es el árbol de atrás (el vertical el tronco,
// el horizontal una rama), el horizontal largo el respaldo del banco, el 撇 largo el bastón que sostiene, el 撇 corto el
// apoyabrazos y el 竖弯钩 la pata de hierro del banco
S['老']={bg:['#E3F2FD','#BBDEFB'],art:grass(296)+E(186,52,84,44,'#66BB6A')+E(140,70,40,28,'#81C784')+E(240,66,44,30,'#81C784')+R(180,60,14,236,4,wood)+U('老',0,wood,9)+
U('老',2,wood2,12)+[100,140,180,220,260,300].map(x=>R(x-4,184,8,56,2,'#A1887F')).join('')+R(78,238,220,14,4,wood)+
fig({h:[128,150],r:17,sh:[128,186],hp:[130,244],sw:24,shirt:'#8D6E63',pants:'#455A64',
 la:[[108,220],[124,248]],ra:[[150,220],[138,250]],ll:[[116,262],[114,298]],rl:[[140,262],[144,298]],ho:{style:'bald',mouth:'smile'}})+
'<circle cx="122" cy="150" r="6" fill="none" stroke="#333" stroke-width="2"/><circle cx="136" cy="150" r="6" fill="none" stroke="#333" stroke-width="2"/>'+
U('老',3,'#5D4037',8)+'<path d="M262 85 q14 -14 24 4" stroke="#5D4037" stroke-width="8" fill="none" stroke-linecap="round"/>'+U('老',4,wood2,10)+U('老',5,'#37474F',9)+R(84,250,8,46,2,'#37474F')};

// 字 carácter – un chico escribe caracteres en su casa: 宀 es el techo (el punto la chimenea); en 子 el 横撇 es el pelo del chico,
// el 竖钩 su cuerpo y su pierna con el pie hacia adelante y el horizontal largo el escritorio
S['字']={bg:['#E3F2FD','#BBDEFB'],art:grass(312)+R(96,130,210,184,0,'#FFE0B2')+P('M80 156 L196 60 L318 132 L306 150 L196 82 L94 170Z','#E53935')+R(186,58,22,34,3,wood)+
R(250,170,36,36,3,'#81D4FA')+
R(184,256,40,8,3,wood2)+R(188,262,6,46,2,wood2)+R(214,262,6,46,2,wood2)+fig({h:[200,176],r:16,sh:[200,208],hp:[202,252],sw:20,shirt:'#42A5F5',pants:'#37474F',
 la:[[182,222],[176,220]],ra:[[224,214],[242,212]],ll:[[200,282],[166,292]],rl:[[210,282],[206,302]],ho:{style:'kid',mouth:'smile'}})+
P('M86 226 L292 211 L320 218 L320 230 L292 223 L86 238Z',wood)+R(100,236,10,72,3,wood2)+R(296,226,10,82,3,wood2)+
P('M126 212 l50 -4 l2 14 l-50 4z','#FFFFFF')+T(150,224,'字','#333',12)+ln('M242 212 L252 190','#5D4037',3)};

// 说 hablar – un orador da un discurso: en 讠 el punto es su pelo, el 横折提 su brazo que gesticula, su cuerpo y su pie;
// en 兑 los dos puntos son los dos micrófonos, 口 la tapa del atril y 儿 sus dos patas
S['说']={bg:['#EDE7F6','#D1C4E9'],art:floor(306,'#D1C4E9','#B39DDB')+
fig({h:[138,104],r:18,sh:[134,142],hp:[130,216],sw:24,shirt:'#3949AB',pants:'#263238',tie:'#E53935',collar:'#fff',
 la:[[100,168],[68,178]],ra:[[160,160],[176,152]],ll:[[126,252],[124,292]],rl:[[140,250],[160,288]],ho:{style:'short',mouth:'o'}})+
P('M180 146 L266 138 L272 196 L204 206Z','#8D6E63')+P('M196 214 L238 204 L250 292 L186 300Z','#A1887F')+
U('说',7,wood2,10)+U('说',8,wood2,10)+
U('说',2,'#616161',5)+U('说',3,'#616161',5)+ln('M215 117 L222 142 M239 119 L236 140','#616161',4)+E(191,91,9,7,'#424242')+E(268,65,9,7,'#424242')};

// 坐 sentarse – dos personas sentadas en un banco de la plaza: cada 人 es una persona (el 撇 su espalda, el punto su brazo
// apoyado hacia adelante); en 土 el vertical es el farol de atrás, el horizontal corto el asiento del banco y el largo el borde del camino
S['坐']={bg:['#E8F5E9','#C8E6C9'],art:grass(300)+R(0,300,400,100,0,'#D7CCC8')+
R(186,70,10,226,3,'#455A64')+E(191,66,18,9,'#37474F')+C(191,76,7,'#FFEB3B')+
fig({h:[142,100],r:16,sh:[134,138],hp:[112,230],sw:22,shirt:'#EF5350',pants:'#37474F',prof:1,
 la:[[150,188],[172,202]],ll:[[152,236],[154,298]],rl:[[146,240],[148,298]]})+
fig({h:[262,96],r:16,sh:[252,134],hp:[230,228],sw:22,shirt:'#29B6F6',pants:'#4E342E',prof:1,
 ra:[[270,186],[292,202]],ll:[[270,234],[272,298]],rl:[[264,238],[266,298]]})+
P('M84 236 L300 226 L304 240 L84 250Z',wood)+R(94,250,10,50,3,wood2)+R(286,240,10,58,3,wood2)};

// 觉 dormir – alguien durmiendo en su cama: los tres puntos de arriba son los hilos del móvil de estrellas, 冖 el marco superior
// de la cabecera, en 见 el vertical y el 横折 los parantes y el panel de la cabecera, el 撇 el borde de la frazada que cae
// y el 竖弯钩 la pata, el larguero y el pie de la cama
S['觉']={bg:['#283593','#1A237E'],art:R(0,312,400,88,0,'#3949AB')+C(330,60,20,'#FFF59D')+C(338,54,17,'#1A237E')+
U('觉',0,'#E0E0E0',3)+U('觉',1,'#E0E0E0',3)+U('觉',2,'#E0E0E0',3)+star(164,124,8,'#FFD54F')+star(196,104,8,'#FFD54F')+star(208,130,8,'#FFD54F')+
P('M106 136 L262 126 L282 138 L282 256 L100 258 L100 180Z','#8D6E63')+R(146,164,84,90,6,'#A1887F')+U('觉',3,'#5D4037',8)+U('觉',4,'#5D4037',8)+
E(200,238,30,14,'#FFFFFF')+C(196,228,16,'#FFD7B5')+P('M180 222 q16 -18 32 0','#5D4037')+'<path d="M188 230 q4 4 8 0 M200 230 q4 4 8 0" stroke="#333" stroke-width="2" fill="none"/>'+
P('M150 252 L300 258 L304 300 L130 306 Q150 280 150 252Z','#5C6BC0')+P('M150 252 L208 254 L206 266 L148 266Z','#E8EAF6')+
P('M150 258 Q140 290 108 312 L148 312 Q160 290 170 258Z','#5C6BC0')+U('觉',8,'#5D4037',10)+T(250,200,'z','#FFF59D',22,1)+T(270,180,'z','#FFF59D',16,1)};

// 作 trabajar – un carpintero carga una tabla en su taller: en 亻 el 撇 es la tabla al hombro y el vertical su cuerpo;
// en 乍 el 撇 es el serrucho colgado, el vertical el parante del estante y los tres horizontales los estantes con herramientas
S['作']={bg:['#FFF8E1','#FFECB3'],art:floor(318,'#D7CCC8','#BCAAA4')+
P('M220 66 L230 72 L172 196 L156 190Z','#B0BEC5')+ln('M214 84 l6 3 M206 100 l6 3 M198 116 l6 3 M190 132 l6 3 M182 148 l6 3 M174 164 l6 3','#78909C',2)+R(214,56,22,20,6,'#E53935')+
U('作',4,wood,12)+U('作',3,wood,10)+U('作',5,wood,10)+U('作',6,wood,10)+
R(262,104,26,24,3,'#42A5F5')+R(292,110,14,18,2,'#FFCA28')+R(262,176,30,20,2,'#EF5350')+P('M268 236 l30 -4 l0 -8 l-30 4z','#90A4AE')+R(258,212,8,24,2,wood2)+
fig({h:[133,132],r:16,sh:[133,166],hp:[134,236],sw:22,shirt:'#FB8C00',pants:'#1565C0',
 la:[[112,166],[106,148]],ra:[[152,200],[158,226]],ll:[[128,270],[126,302]],rl:[[140,270],[146,302]],ho:{style:'short',mouth:'smile'}})+
U('作',0,'#D7A35B',13)+R(152,224,30,10,2,'#FFCA28')};

// 怎 ¿cómo? – alguien que no sabe cómo armar el estante: en 乍 el 撇 es una tabla apoyada, el horizontal de arriba el estante
// superior, el vertical el costado y los dos cortos los estantes (falta el otro costado); en 心 el 撇 corto es el destornillador,
// el 卧钩 la bandeja de tornillos, el punto un tornillo grande y el otro punto una tabla suelta
S['怎']={bg:['#FFF3E0','#FFE0B2'],art:floor(300,'#E0C9A6','#CDAE83')+
P('M160 60 L172 66 L120 166 L108 160Z','#E0B97A')+P('M182 128 L200 126 L202 228 L184 228Z','#C49A5E')+P('M160 112 L278 96 L280 110 L162 126Z','#E0B97A')+P('M200 150 L256 144 L256 156 L200 162Z','#E0B97A')+P('M200 184 L260 178 L260 190 L200 196Z','#E0B97A')+R(184,224,18,6,2,'#8D6E63')+
U('怎',5,'#E53935',8)+P('M98 292 l-6 10','none')+
P('M146 236 Q160 300 220 306 Q284 304 262 256 L276 254 Q300 316 220 318 Q146 316 132 238Z','#90A4AE')+R(80,290,16,10,3,'#B71C1C')+C(186,284,4,'#616161')+C(230,290,4,'#616161')+C(250,280,4,'#616161')+U('怎',7,'#616161',7)+P('M270 214 L278 210 L326 250 L318 258Z','#E0B97A')+
fig({h:[338,152],r:15,sh:[338,182],hp:[338,248],sw:20,shirt:'#26A69A',pants:'#37474F',
 la:[[318,172],[324,144]],ra:[[358,212],[352,232]],ll:[[334,284],[332,316]],rl:[[344,284],[348,316]],ho:{style:'short',mouth:'o'}})+
R(340,226,24,30,2,'#FFFFFF')+T(356,124,'?','#E53935',26,1)};

const bird=(x,y,c)=>E(x,y,9,7,c)+C(x+7,y-5,5,c)+P('M'+(x+11)+' '+(y-5)+' l6 2 l-6 2z','#FF8F00')+C(x+8,y-6,1.4,'#222');
// 知 saber – un arquero da en el blanco: en 矢 el 撇 de arriba es el carcaj en su espalda, el horizontal corto su brazo estirado
// con el arco, el horizontal largo la baranda de la línea de tiro, el 撇 largo su cuerpo y su pierna de atrás y el punto su
// pierna de adelante; 口 es el blanco cuadrado
S['知']={bg:['#E8F5E9','#C8E6C9'],art:grass(300)+
U('知',2,wood,10)+R(78,214,8,86,2,wood2)+R(198,200,8,100,2,wood2)+
P('M128 76 L146 84 L104 182 L86 174Z','#8D6E63')+ln('M134 72 l-6 -12 M142 76 l0 -14','#E53935',3)+
fig({h:[146,130],r:16,sh:[147,164],hp:[148,240],sw:20,shirt:'#2E7D32',pants:'#5D4037',prof:1,
 la:[[176,148],[206,140]],ra:[[160,156],[164,150]],ll:[[118,272],[86,302]],rl:[[178,262],[202,280]]})+
'<path d="M206 96 Q232 140 206 186" stroke="#6D4C41" stroke-width="5" fill="none"/>'+ln('M206 96 L206 186','#ECEFF1',1.5)+
R(214,176,88,84,6,'#FFFFFF')+C(258,218,34,'#E53935')+C(258,218,24,'#FFFFFF')+C(258,218,14,'#E53935')+R(236,258,6,50,2,wood2)+R(276,256,6,50,2,wood2)+
ln('M228 214 L258 218','#6D4C41',3)+P('M224 210 l-8 -6 l2 10z M224 218 l-8 6 l2 -10z','#FFCA28')};

// 想 pensar / extrañar – alguien en la hamaca pensando en quien quiere: 木 es el árbol (el vertical el tronco, el horizontal y los
// otros dos trazos sus ramas); 目 es la ventana de la casa; en 心 el 卧钩 es la hamaca, el punto del medio su brazo detrás de la
// cabeza y los dos de los costados las sogas que la atan
S['想']={bg:['#E1F5FE','#B3E5FC'],art:grass(300)+R(196,90,204,210,0,'#FFE0B2')+P('M186 92 L300 30 L400 80 L400 96Z','#E53935')+
R(206,106,64,114,4,'#81D4FA')+U('想',4,'#FFFFFF',8)+U('想',5,'#FFFFFF',8)+U('想',6,'#FFFFFF',6)+U('想',7,'#FFFFFF',6)+U('想',8,'#FFFFFF',6)+
E(140,70,70,44,'#66BB6A')+E(100,100,38,26,'#81C784')+R(140,70,14,234,4,wood)+U('想',0,wood,9)+U('想',2,wood,8)+U('想',3,wood,7)+
U('想',9,'#A1887F',4)+U('想',12,'#A1887F',4)+
'<path d="M120 248 Q200 320 300 262" stroke="#FFB74D" stroke-width="16" fill="none"/>'+
fig({h:[168,256],r:14,sh:[184,270],hp:[230,288],sw:18,shirt:'#7E57C2',pants:'#37474F',
 la:[[196,250],[176,244]],ll:[[260,284],[286,272]],rl:[[262,290],[290,280]],ho:{style:'short',eyes:'wink',mouth:'smile'}})+
'<path d="M120 252 Q200 330 300 266" stroke="#FFA726" stroke-width="6" fill="none"/>'+
C(208,214,4,'#FFFFFF')+C(218,200,7,'#FFFFFF')+E(262,166,34,24,'#FFFFFF')+heart(262,166,10,'#E91E63')};

// 去 ir – alguien que se va de viaje: en 土 el vertical es su torso, el horizontal corto sus brazos que se balancean y el largo el
// horizonte con el aeropuerto; en 厶 el 撇折 es su pierna de atrás y el cordón de la vereda, y el punto su pierna de adelante
S['去']={bg:['#E1F5FE','#B3E5FC'],art:R(0,210,400,190,0,'#A5D6A7')+U('去',2,'#7CB342',8)+
R(270,170,90,40,4,'#CFD8DC')+R(280,180,70,10,2,'#90CAF9')+P('M60 70 l60 -10 l10 6 l-60 12z','#ECEFF1')+P('M88 64 l-10 -16 l8 0 l16 14z M90 72 l-6 14 l8 0 l12 -14z','#B0BEC5')+
P('M100 296 L400 270 L400 290 L110 312Z','#BDBDBD')+
fig({h:[190,54],r:18,sh:[190,92],hp:[192,202],sw:24,shirt:'#FF7043',pants:'#3949AB',prof:1,
 la:[[166,124],[146,150]],ra:[[226,124],[256,138]],ll:[[166,250],[146,292]],rl:[[230,250],[266,310]]})+
R(256,136,34,40,6,'#5C6BC0')+R(268,128,10,10,2,'#3949AB')};

// 真 verdadero – un certificado auténtico: en 十 el vertical es el alambre del que cuelga y el horizontal la moldura de la pared;
// 目 es el marco con sus renglones, el horizontal largo la mesa y los dos puntos sus patas
S['真']={bg:['#FFF8E1','#FFECB3'],art:R(0,268,400,132,0,'#D7CCC8')+U('真',0,wood,10)+U('真',1,'#9E9E9E',3)+
R(146,140,98,104,4,'#FFD54F')+R(156,150,78,84,2,'#FFFFFF')+ln('M240 198 l0 0','none')+
'<path d="M206 200 l10 12 l20 -26" stroke="#43A047" stroke-width="6" fill="none" stroke-linecap="round"/>'+C(180,226,8,'#E53935')+P('M174 232 l-4 12 l6 -4 l4 6z M186 232 l4 12 l-6 -4 l-4 6z','#E53935')+
P('M78 254 L296 242 L324 250 L324 262 L296 256 L78 268Z',wood)+U('真',8,wood2,10)+U('真',9,wood2,10)+
P('M268 228 l12 -10 l12 10 l-12 14z','#80DEEA')+P('M268 228 h24','none')};

// 贵 caro – una joyería: arriba la lámpara colgante (el vertical es su cable y los tres trazos de arriba su pantalla),
// el horizontal largo el mostrador; 贝 es la vitrina (el 竖 y el 横折 sus costados, el 撇 y el punto sus patas) llena de oro
S['贵']={bg:['#F3E5F5','#E1BEE7'],art:floor(310,'#D1C4E9','#B39DDB')+R(190,0,6,70,2,'#616161')+U('贵',3,'#616161',5)+
P('M140 104 L256 104 L262 140 L158 158Z','#FFC107')+P('M158 158 L262 140 L290 178 L110 180Z','#FFF59D',.45)+
P('M78 176 L326 158 L330 172 L80 192Z','#6D4C41')+
R(154,198,80,86,4,'#B3E5FC',.8)+'<rect x="154" y="198" width="80" height="86" rx="4" fill="none" stroke="#5D4037" stroke-width="5"/>'+
C(176,268,8,'#FFC107')+C(194,272,8,'#FFB300')+C(212,266,8,'#FFC107')+C(186,256,8,'#FFCA28')+U('贵',7,'#5D4037',8)+U('贵',8,'#5D4037',8)+
'<circle cx="270" cy="148" r="10" fill="none" stroke="#FFC107" stroke-width="5"/>'+P('M262 134 l8 -10 l8 10 l-8 8z','#80DEEA')+
R(290,120,52,30,4,'#FFFFFF')+'<rect x="290" y="120" width="52" height="30" rx="4" fill="none" stroke="#E53935" stroke-width="3"/>'+T(316,141,'$9999','#E53935',13,1)+ln('M290 135 L278 146','#E53935',2)};

// 语 idioma – la maestra enseña a saludar en varios idiomas: en 讠 el punto es su flequillo y el 横折提 su brazo con el libro,
// su cuerpo y su pie; 五 es el pizarrón (arriba el marco, el vertical y el 横折 un renglón subrayado, abajo la bandejita);
// 口 es el estante de diccionarios
S['语']={bg:['#E0F7FA','#B2EBF2'],art:floor(304,'#B2DFDB','#80CBC4')+
P('M196 92 L292 88 L296 206 L198 212Z','#2E7D32')+'<path d="M196 92 L292 88 L296 206 L198 212Z" fill="none" stroke="#8D6E63" stroke-width="6"/>'+
T(246,128,'Hello','#FFFFFF',18,1)+T(244,182,'Hola','#FFFFFF',18,1)+T(276,146,'Ciao','#FFF59D',12,1)+U('语',5,'#A1887F',10)+
R(184,232,100,70,4,'#A1887F')+R(194,242,12,52,2,'#E53935')+R(208,244,12,50,2,'#1E88E5')+R(222,240,12,54,2,'#FDD835')+R(236,246,12,48,2,'#43A047')+R(252,242,12,52,2,'#8E24AA')+
fig({h:[126,100],r:18,sh:[128,138],hp:[128,226],sw:24,shirt:'#00897B',pants:'#4E342E',dress:'#00695C',hem:34,
 la:[[94,170],[64,184]],ra:[[156,152],[176,134]],ll:[[122,262],[120,302]],rl:[[136,262],[156,300]],ho:{style:'bun',mouth:'o'}})+
R(44,170,26,24,3,'#E53935')+ln('M178 132 L214 116','#6D4C41',4)};

// 都 todos – todos los pájaros posados en los cables: en 者 el vertical y el horizontal de arriba son el poste y su travesaño,
// el horizontal largo y el 撇 largo los dos cables y 日 la caja del medidor; ⻏ es la bandera en su mástil
S['都']={bg:['#FFF3E0','#FFE0B2'],art:grass(300)+sun(320,50,20)+
R(140,64,12,236,3,'#8D6E63')+U('都',0,'#6D4C41',10)+U('都',2,'#37474F',4)+U('都',3,'#37474F',4)+
R(126,200,70,98,4,'#B0BEC5')+R(134,208,54,40,3,'#ECEFF1')+R(134,254,54,36,3,'#ECEFF1')+
bird(95,162,'#1E88E5')+bird(122,158,'#E53935')+bird(172,152,'#FDD835')+bird(204,148,'#43A047')+bird(210,113,'#8E24AA')+bird(185,141,'#FB8C00')+bird(110,221,'#26A69A')+bird(85,242,'#EC407A')+
R(232,110,10,226,3,'#9E9E9E')+C(237,108,7,'#FFC107')+P('M244 118 L284 110 L298 118 L276 170 L312 222 L302 248 L270 232 L244 228Z','#1E88E5')};

const drop=(x,y,c)=>P('M'+x+' '+(y-9)+' q8 10 0 16 q-8 -6 0 -16z',c||'#4FC3F7');
const flake=(x,y)=>ln('M'+(x-6)+' '+y+' h12 M'+x+' '+(y-6)+' v12 M'+(x-4)+' '+(y-4)+' l8 8 M'+(x+4)+' '+(y-4)+' l-8 8','#FFFFFF',2);
// 零 cero – lluvia helada en el patio, el termómetro marca 0°: 雨 es la nube (sus bordes y el vertical un chorro de lluvia,
// los cuatro puntos las gotas); en 令 el 撇 y el 捺 son los bordes de la sombrilla, el punto una varilla, el 横折 la mesa y el
// último punto su pie
S['零']={bg:['#ECEFF1','#CFD8DC'],art:R(0,300,400,100,0,'#B0BEC5')+
C(140,84,30,'#90A4AE')+C(196,70,36,'#90A4AE')+C(252,86,30,'#90A4AE')+P('M104 104 Q110 70 154 74 L250 70 Q290 72 288 112 L282 160 Q200 172 108 166Z','#90A4AE')+U('零',3,'#4FC3F7',6)+
[[157,143],[152,171],[239,134],[237,167]].map(([x,y])=>drop(x,y+6)).join('')+flake(60,190)+flake(330,120)+flake(90,250)+
R(196,180,6,110,2,'#616161')+P('M199 176 L72 274 Q100 262 130 270 Q160 258 200 262 Q240 254 270 258 Q300 246 342 250Z','#E53935')+U('零',10,'#FFFFFF',4)+
P('M136 252 L236 252 L236 262 L136 262Z',wood)+U('零',11,wood2,8)+U('零',12,wood2,8)+
R(334,150,22,120,11,'#FFFFFF')+C(345,272,16,'#E53935')+R(341,232,8,40,3,'#E53935')+ln('M358 232 h10','#333',2)+T(352,140,'0°','#1E88E5',20,1)};

// 号 número – el turnero: 口 es la pantalla con el número, el horizontal largo el mostrador y 丂 la máquina de turnos
// (su soporte y la tira de papel del número que sale enrulada)
S['号']={bg:['#E8F5E9','#C8E6C9'],art:floor(300,'#C8E6C9','#A5D6A7')+
R(142,90,106,66,8,'#263238')+R(150,98,90,50,4,'#000000')+T(195,138,'27','#FF5252',36,1)+
P('M80 182 L312 170 L318 184 L84 196Z',wood)+R(90,196,214,104,0,'#A1887F',.6)+
R(160,198,90,40,8,'#E53935')+R(186,234,40,6,2,'#B71C1C')+'<path d="M242 228 L215 300 Q196 306 176 286" stroke="#FFFFFF" stroke-width="16" fill="none" stroke-linecap="round"/>'+T(220,272,'27','#E53935',13,1)};

// 西 oeste – por la ventana se ve el sol que se pone por el oeste: el horizontal de arriba es la barra de la cortina, el 撇 y el
// 竖弯 las dos cortinas recogidas, el vertical izquierdo, el 横折 y el horizontal de abajo el marco y el alféizar de la ventana
S['西']={bg:['#FFF3E0','#FFE0B2'],art:R(96,166,184,116,4,'#FF8A65')+R(96,236,184,46,0,'#6D4C41',.0)+C(190,240,26,'#FFEB3B')+P('M96 246 Q150 220 200 244 T280 236 L280 282 L96 282Z','#5D4037')+
P('M176 200 l8 -4 l8 4 M206 190 l7 -4 l7 4','none')+'<path d="M176 200 q6 -6 12 0 q6 -6 12 0" stroke="#3E2723" stroke-width="2.5" fill="none"/>'+
U('西',1,'#FFFFFF',10)+U('西',2,'#FFFFFF',10)+U('西',5,'#FFFFFF',14)+U('西',0,wood,9)+
P('M124 104 L176 100 Q170 160 168 172 Q150 210 142 238 Q120 200 112 170Z','#AB47BC')+P('M200 98 L262 94 L270 140 Q268 200 262 214 Q236 216 218 212 Q212 160 200 98Z','#AB47BC')+
U('西',3,'#7B1FA2',5)+U('西',4,'#7B1FA2',5)};

// 雨 lluvia – una ventana un día de lluvia: el horizontal de arriba es la canaleta del techo, el vertical izquierdo y el 横折钩
// el marco de la ventana, el vertical del medio el parante y los cuatro puntos las gotas en el vidrio
S['雨']={bg:['#ECEFF1','#CFD8DC'],art:R(0,0,400,400,0,'#FFE0B2')+P('M0 0 L400 0 L400 70 L300 100 L100 112 L0 96Z','#A1887F')+U('雨',0,'#9E9E9E',12)+
R(104,166,182,120,4,'#78909C')+E(150,190,40,18,'#B0BEC5')+E(230,184,46,20,'#B0BEC5')+
'<path d="M120 210 l-8 18 M160 220 l-8 18 M200 210 l-8 18 M240 224 l-8 18 M270 206 l-8 18 M140 250 l-8 18 M220 256 l-8 18 M260 252 l-8 18" stroke="#E1F5FE" stroke-width="3" stroke-linecap="round"/>'+
U('雨',1,'#FFFFFF',12)+U('雨',2,'#FFFFFF',12)+U('雨',3,'#FFFFFF',10)+R(90,286,210,12,3,'#FFFFFF')+
[[155,203],[154,242],[240,191],[239,235]].map(([x,y])=>drop(x,y+6,'#B3E5FC')).join('')};

// 杯 taza – una taza grande de té: en 木 el vertical es el palo del portatazas, el horizontal su brazo y el 撇 y el punto los
// ganchos con tacitas; en 不 el horizontal es el borde de la taza, el 撇 la cucharita apoyada, el vertical la raya pintada de la taza
// y el punto su asa
S['杯']={bg:['#FFF8E1','#FFE0B2'],art:R(0,312,400,88,0,'#A1887F')+R(110,300,44,12,3,wood2)+
R(124,66,14,240,4,wood)+U('杯',0,wood,9)+U('杯',2,wood,7)+U('杯',3,wood,7)+
P('M58 266 h22 v18 q-11 8 -22 0z','#EF5350')+P('M168 210 h20 v16 q-10 7 -20 0z','#66BB6A')+
E(256,310,82,10,'#ECEFF1')+'<path d="M300 210 q40 4 26 48 q-8 16 -30 10" stroke="#1E88E5" stroke-width="12" fill="none"/>'+
P('M186 128 L320 118 L300 300 Q256 316 210 304Z','#1E88E5')+E(253,124,67,9,'#6D4C41')+R(228,170,12,140,3,'#FFFFFF',.9)+
U('杯',5,'#B0BEC5',7)+'<path d="M232 106 q-10 -18 4 -34 M262 104 q-10 -18 4 -34" stroke="#B0BEC5" stroke-width="3" fill="none" stroke-linecap="round"/>'};

// 样 forma – un arbusto podado con forma de oveja junto a un árbol: 木 es el árbol (tronco y ramas); en 羊 los dos puntos de
// arriba son las orejas de la oveja, los tres horizontales los cortes de la poda de su lana y el vertical el tronquito que la sostiene
S['样']={bg:['#E8F5E9','#C8E6C9'],art:grass(316)+E(120,64,52,36,'#66BB6A')+R(122,70,14,248,4,wood)+U('样',0,wood,9)+U('样',2,wood,8)+U('样',3,wood,7)+
R(222,150,14,170,4,wood)+E(236,196,78,56,'#43A047')+E(232,108,26,24,'#388E3C')+
'<path d="M196 92 q14 -4 22 22" stroke="#2E7D32" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M266 72 q-12 18 -22 44" stroke="#2E7D32" stroke-width="14" fill="none" stroke-linecap="round"/>'+
E(232,112,13,15,'#F5F5F5')+C(227,108,2.5,'#222')+C(237,108,2.5,'#222')+E(232,118,4,2.5,'#F48FB1')+U('样',6,'#66BB6A',6)+U('样',7,'#66BB6A',6)+U('样',8,'#66BB6A',6)+
'<path d="M300 302 l30 -16 M300 302 l30 -6" stroke="#90A4AE" stroke-width="4"/>'+C(298,304,5,'#E53935')+C(296,296,5,'#E53935')};

// 做 hacer – un cocinero preparando la comida: en 亻 el 撇 es su espátula y el vertical su cuerpo; en 古 el horizontal es el borde
// de la olla, el vertical el cucharón y 口 la cocina con su horno; en 攵 el 撇 de arriba es la sartén colgada, el horizontal la
// mesada y el 撇 y el 捺 sus patas en X
S['做']={bg:['#FFF8E1','#FFECB3'],art:floor(304,'#E0E0E0','#BDBDBD')+
P('M140 166 L214 152 L206 210 L144 212Z','#78909C')+R(134,210,70,70,4,'#ECEFF1')+R(144,230,50,30,3,'#37474F')+ln('M146 222 h10 M164 222 h10','#E53935',3)+
U('做',3,'#8D6E63',6)+'<path d="M158 150 q6 -10 0 -18 M190 144 q6 -10 0 -18" stroke="#B0BEC5" stroke-width="3" fill="none"/>'+
P('M236 160 L318 144 L320 156 L238 172Z',wood)+U('做',9,wood2,8)+U('做',10,wood2,8)+C(260,154,8,'#43A047')+C(290,146,8,'#E53935')+
U('做',7,'#37474F',6)+C(246,76,16,'#37474F')+
fig({h:[115,140],r:16,sh:[115,174],hp:[116,240],sw:22,shirt:'#FFFFFF',pants:'#37474F',
 la:[[94,180],[96,146]],ra:[[146,152],[168,126]],ll:[[112,272],[110,304]],rl:[[122,272],[128,304]],ho:{style:'short',mouth:'smile'}})+
R(101,108,28,22,6,'#FFFFFF')+C(106,108,9,'#FFFFFF')+C(124,108,9,'#FFFFFF')+U('做',0,'#C49A5E',8)};

// 话 hablar (palabras) – alguien charlando por el celular: en 讠 el punto es su pelo y el 横折提 su brazo que gesticula, su cuerpo y
// su pie; en 舌 el 撇 es la colita del globo de diálogo, el horizontal largo la mesa, el vertical el pie de la lámpara y 口 el mueble de abajo
S['话']={bg:['#E0F2F1','#B2DFDB'],art:floor(304,'#B2DFDB','#80CBC4')+
E(256,74,56,32,'#FFFFFF')+P('M280 100 L188 141 L262 96Z','#FFFFFF')+C(236,74,5,'#555')+C(256,74,5,'#555')+C(276,74,5,'#555')+
R(180,232,110,68,4,'#A1887F')+R(188,240,44,52,3,'#BCAAA4')+R(240,240,44,52,3,'#BCAAA4')+
P('M164 184 L322 170 L326 182 L166 196Z',wood)+R(220,130,10,104,3,wood2)+P('M204 132 L246 132 L238 110 L212 110Z','#FFCA28')+
fig({h:[140,104],r:18,sh:[136,142],hp:[132,220],sw:24,shirt:'#EC407A',pants:'#37474F',
 la:[[100,172],[70,180]],ra:[[158,140],[152,112]],ll:[[128,256],[126,296]],rl:[[142,256],[166,286]],ho:{style:'pony',mouth:'o'}})+
R(146,96,12,22,3,'#263238')};
module.exports=S;
