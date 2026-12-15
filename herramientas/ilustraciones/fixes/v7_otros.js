// v7 – recursos repetidos (年 五 兴 三 作 做 到) y segundo pase de menores (累 新 号 等 哪 名)
const K=require('./v7kit.js');const {lg,rg,shadow,spark,heart,cloud,sun,ground,floor,head,f,drop,ln,P,C,E,R,D,SK,SK2,star,fig,phead,bubble,qmark,excl}=K;
const S={};
const room=(y,fl,fl2)=>R(0,y,400,400-y,0,fl||'#E8C9A0')+'<path d="M0 '+y+' H400" stroke="'+(fl2||'#D2AE7E')+'" stroke-width="6"/>';
const bird=(x,y,c,d)=>{d=d||1;return E(x,y,16,12,c)+C(x+d*12,y-8,9,c)+P('M'+(x+d*20)+' '+(y-9)+' l'+(d*9)+' 2 l'+(-d*9)+' 3Z','#FFB703')+C(x+d*14,y-10,2,'#222')+E(x-d*4,y-2,9,5,'#fff',.35)+ln('M'+(x-3)+' '+(y+11)+' v6 M'+(x+4)+' '+(y+11)+' v6','#FFB703',2);};
const seg=(x,y,s,c)=>{/* dígito 7 en siete segmentos */return ln('M'+x+' '+y+' h'+s+' l'+(-s*0.3)+' '+(s*1.8),c,s*0.22);};
// 年 año – un árbol con las cuatro estaciones (丨 = el tronco, los horizontales sus ramas, el largo el suelo)
S['年']={bg:['#EEF7FF','#CDE3F5'],art:ground(312)+shadow(204,316,120,.18)+
D(lg('nt','#9C6B3E','#6E4524'))+R(193,150,20,180,6,'url(#nt)')+
'<path d="M203 150 L203 40 A110 110 0 0 0 93 150Z" fill="#FFB7D5"/>'+'<path d="M203 150 L203 40 A110 110 0 0 1 313 150Z" fill="#5DBB4F"/>'+
'<path d="M203 150 L93 150 A110 80 0 0 0 203 230Z" fill="#F4A261"/>'+'<path d="M203 150 L313 150 A110 80 0 0 1 203 230Z" fill="#EEF3F8"/>'+
C(130,100,6,'#fff')+C(160,70,6,'#fff')+C(120,130,5,'#FF7AA8')+C(260,80,7,'#3FA34D')+C(280,120,6,'#3FA34D')+C(130,180,6,'#E76F51')+C(160,200,5,'#D9480F')+C(250,180,4,'#fff')+C(280,170,4,'#fff')+
sun(340,50,16)+C(60,60,3,'#fff')+C(320,250,4,'#fff')+C(350,280,3,'#fff')+P('M80 250 c6 -10 12 -10 18 0Z','#F4A261')};
// 五 cinco – una estrella de mar de 5 brazos en la playa (el horizontal de abajo es la orilla)
S['五']={bg:['#E4F6FF','#AEDCF5'],art:R(0,110,400,90,0,'#5BB4E8')+'<path d="M0 200 q50 -14 100 0 t100 0 t100 0 t100 0 V280 H0Z" fill="#7CC8F0"/>'+R(0,276,400,124,0,'#F6DEA8')+cloud(320,50,.45)+
shadow(200,290,120,.18)+
(function(){let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?50:120;d+=(i?'L':'M')+f(200+Math.cos(a)*rr)+' '+f(190+Math.sin(a)*rr);}return '<path d="'+d+'Z" fill="#FF8C42" stroke="#E06A20" stroke-width="6" stroke-linejoin="round"/>';})()+
C(200,190,10,'#FFB37A')+C(200,130,5,'#FFD3B0')+C(250,170,5,'#FFD3B0')+C(232,232,5,'#FFD3B0')+C(168,232,5,'#FFD3B0')+C(150,170,5,'#FFD3B0')+C(186,180,4,'#222')+C(214,180,4,'#222')+ln('M190 198 q10 8 20 0','#7a3a2a',3)+
P('M60 330 q14 -26 28 0Z','#FFB7D5')+P('M320 340 q12 -20 24 0Z','#fff')+C(110,360,6,'#E9C46A')};
// 兴 alegría – un nene salta de alegría: brazos abiertos (el horizontal largo), piernas (八) y serpentinas (los tres de arriba)
S['兴']={bg:['#FFF5D9','#FFDE8A'],art:ground(314)+shadow(196,318,60,.16)+
ln('M100 120 q10 20 30 30 M170 90 q14 16 20 40 M270 84 q-10 30 -40 70','#FF6B8B',6,.8)+
fig({h:[184,164],r:18,sh:[190,202],hp:[196,242],sw:24,shirt:'#E63946',pants:'#3B5BA5',short:true,aw:10,lw:12,
 la:[[140,196],[84,200]],ra:[[250,196],[322,200]],ll:[[152,272],[104,298]],rl:[[240,272],[284,298]],
 ho:{style:'kid',hair:'#3A2A20',eyes:'smile',mouth:'grin'}})+
R(60,60,10,16,2,'#4FC3F7')+R(320,80,10,16,2,'#8E6CC9')+R(90,250,10,16,2,'#3FB24E')+R(330,240,10,16,2,'#FFB703')+R(220,50,10,16,2,'#E63946')+star(340,140,10,'#FFB703')+star(56,160,8,'#FF6B8B')};
// 三 tres – tres pajaritos, uno en cada cable (sigue la serie de 一 y 二)
S['三']={bg:['#E4F4FF','#ABD5F0'],art:ground(330)+sun(340,46,18)+cloud(80,50,.4)+
R(60,96,10,240,3,'#8B5A33')+R(334,96,10,240,3,'#8B5A33')+ln('M65 116 Q200 124 339 114 M65 190 Q200 198 339 188 M65 266 Q200 274 339 264','#555',2)+
bird(220,100,'#E63946',1)+bird(170,173,'#4FC3F7',-1)+bird(260,248,'#FFD23F',1)};
// 作 hacer/trabajar – una pintora (亻) pinta un cuadro en su atril (乍: el vertical es la pata, los horizontales los bordes del lienzo)
S['作']={bg:['#FFF6E6','#F7DDB0'],art:room(320)+shadow(110,324,40,.18)+shadow(260,324,60,.18)+
ln('M237 140 V330 M260 260 L292 330 M214 260 L190 330','#8B5A33',7)+R(222,128,104,124,4,'#fff')+R(230,136,88,108,2,'#E8F6FF')+C(296,160,12,'#FFD23F')+P('M230 244 L262 186 L288 220 L304 200 L318 244Z','#5DBB4F')+R(216,248,116,10,3,'#B5793F')+
fig({h:[96,62],r:20,sh:[110,104],hp:[120,212],sw:26,shirt:'#F4A261',pants:'#3B3F5C',
 la:[[92,160],[70,200]],ra:[[160,134],[214,160]],ll:[[116,266],[112,316]],rl:[[134,266],[140,316]],
 ho:{style:'short',hair:'#3A2A20',eyes:'smile',mouth:'smile'}})+P('M74 48 Q96 30 120 46 L116 52 Q96 40 78 54Z','#E63946')+C(96,40,5,'#E63946')+
E(64,206,22,14,'#E9C46A')+C(56,202,4,'#E63946')+C(66,198,4,'#4FC3F7')+C(76,204,4,'#3FB24E')+ln('M214 160 l12 -4','#8B5A33',4)+C(228,155,4,'#E63946')};
// 做 hacer – un cocinero (亻) revuelve la olla (古: 口 = la olla, el vertical = el cucharón); 攵 son las patas del banquito y una zanahoria
S['做']={bg:['#FFF3E8','#F8D6B8'],art:room(312)+shadow(110,316,40,.18)+shadow(180,316,60,.18)+
R(130,272,100,40,4,'#9AA4AE')+P('M150 272 l8 -14 l8 14 M180 272 l8 -16 l8 16','#FF6B35')+
D(lg('pt','#B0BEC5','#78909C'))+R(132,204,80,72,8,'url(#pt)')+R(126,200,92,10,4,'#90A4AE')+E(172,206,36,6,'#FFB74D')+
ln('M178 90 V214','#8B5A33',6)+ln('M150 180 q6 -16 0 -32 M196 176 q6 -16 0 -32','#fff',4,.7)+
ln('M226 160 L300 300 M320 160 L246 300','#B5793F',7)+R(222,148,104,16,5,'#C98B52')+P('M246 150 L276 86 L286 92 L258 154Z','#FF8C42')+P('M276 86 l-6 -12 l10 4 l4 -12 l4 12Z','#3FB24E')+
fig({h:[92,60],r:20,sh:[106,102],hp:[114,212],sw:26,shirt:'#FFFFFF',pants:'#3B3F5C',
 la:[[88,160],[82,206]],ra:[[146,120],[176,96]],ll:[[110,266],[106,306]],rl:[[128,266],[134,306]],
 ho:{style:'short',hair:'#3A2A20',eyes:'smile',mouth:'grin',mustache:true}})+R(76,22,32,26,12,'#fff')+R(78,40,28,10,3,'#EEE')};
// 到 llegar – un viajero (至) llega con su valija a la puerta de casa (刂 = el marco de la puerta)
S['到']={bg:['#FFF4E0','#F7D9A6'],art:room(292)+shadow(150,296,60,.18)+
D(lg('dr','#C98B52','#8E5A2E'))+R(230,80,64,212,4,'#FFF3C4')+P('M294 80 L330 96 L330 300 L294 292Z','url(#dr)')+C(320,200,4,'#FFD23F')+R(228,286,70,10,3,'#E63946',.8)+
R(46,206,58,80,8,'#4A7FC1')+R(64,192,22,16,4,'none')+ln('M64 206 V192 H86 V206','#2C5A94',5)+C(56,290,6,'#333')+C(94,290,6,'#333')+R(52,232,46,6,2,'#fff',.4)+
fig({h:[150,56],r:22,sh:[150,102],hp:[148,200],sw:30,shirt:'#2A9D8F',pants:'#5B4636',
 la:[[118,160],[96,206]],ra:[[186,140],[220,150]],ll:[[140,248],[136,288]],rl:[[160,248],[166,288]],
 ho:{style:'short',hair:'#3A2A20',eyes:'smile',mouth:'grin'}})+heart(260,60,10,'#FF6B8B')};
// 累 cansado – una persona agotada carga una caja pesada (田) en la espalda; 糸 son su cuerpo y sus piernas
S['累']={bg:['#EEF0FA','#CFD4EE'],art:ground(312,'#B8D8A8','#A5C994')+shadow(220,316,90,.18)+
D(lg('lb','#D9A066','#A86F3C'))+
fig({h:[300,158],r:22,sh:[268,190],hp:[206,224],sw:30,shirt:'#7986CB',pants:'#3B3F5C',
 la:[[250,226],[236,256]],ra:[[240,150],[262,120]],ll:[[184,268],[176,306]],rl:[[240,266],[264,306]],
 prof:1,pho:{eyes:'smile',mouth:'o',hair:'#3A2A20'}})+
R(118,84,156,94,8,'url(#lb)')+ln('M118 130 H274 M196 84 V178','#8E5A2E',3)+drop(330,140,6,'#7CC6FF')+drop(340,168,5,'#7CC6FF')+ln('M300 196 q8 6 16 0','#7a3a2a',2)};
// 新 nuevo – zapatillas nuevas recién sacadas de la caja, con etiqueta y brillos
S['新']={bg:['#EAF6FF','#C2DFF5'],art:room(310,'#E9DCC6','#D5C3A5')+shadow(200,316,150,.18)+
R(60,180,150,110,8,'#F4A261')+R(60,170,150,20,4,'#E07A3C')+P('M60 170 L40 120 L190 110 L210 170Z','#F7B57A')+R(66,186,138,8,2,'#fff',.4)+
P('M86 230 C90 200 130 196 150 214 L196 238 C212 246 212 268 196 272 L84 272 C76 272 76 250 86 230Z','#E63946')+R(80,264,124,12,6,'#fff')+ln('M116 214 l10 10 M128 208 l10 10 M140 206 l10 10','#fff',3)+
P('M226 246 C230 214 272 208 294 228 L340 252 C356 260 356 282 340 286 L224 286 C216 286 216 264 226 246Z','#E63946')+R(220,278,128,12,6,'#fff')+ln('M258 228 l10 10 M270 222 l10 10 M282 220 l10 10','#fff',3)+
ln('M296 228 L330 160','#888',1.5)+P('M320 150 L350 140 L360 166 L330 176Z','#FFD23F')+C(336,160,3,'#fff')+spark(240,190,10,'#fff')+spark(330,220,8,'#FFD23F')+spark(120,150,7,'#fff')};
// 号 número – un expendedor de turnos: 口 = el visor con el número, el horizontal = el mostrador, 丂 = el ticket que sale
S['号']={bg:['#EEF4FF','#C9D9F2'],art:room(314)+shadow(200,318,130,.16)+
R(124,70,140,104,10,'#37474F')+R(138,84,112,76,6,'#111')+seg(176,96,34,'#FF5252')+C(150,96,4,'#FF5252')+
R(70,170,260,28,6,'#B0BEC5')+R(150,196,100,118,6,'#90A4AE')+
P('M176 190 L240 190 L240 290 C240 300 232 306 222 306 L176 306Z','#FFFDE7')+ln('M188 214 h40 M188 230 h30','#9AA4AE',3)+seg(196,248,18,'#E63946')+
fig({h:[332,150],r:20,sh:[330,192],hp:[330,280],sw:26,shirt:'#3FB24E',
 la:[[298,232],[252,262]],ra:[[358,236],[362,276]],ll:[[322,300],[318,312]],rl:[[340,300],[344,312]],
 ho:{style:'pony',hair:'#7A4A26',eyes:'open',mouth:'smile'}})};
// 等 esperar – alguien espera sentado en el banco (寺: asiento, patas) mirando el reloj (⺮ = las agujas)
S['等']={bg:['#EEF6FF','#CBDDF0'],art:ground(318,'#C9CED6','#B8BEC8')+shadow(200,322,140,.18)+
C(150,98,46,'#fff')+'<circle cx="150" cy="98" r="46" fill="none" stroke="#455A64" stroke-width="8"/>'+C(150,98,5,'#455A64')+ln('M150 56 v6 M150 134 v6 M108 98 h6 M186 98 h6','#455A64',3)+
R(78,180,244,16,6,'#C98B52')+R(108,218,180,14,5,'#B5793F')+ln('M110 196 V318 M290 196 V318','#6D4C41',8)+
fig({h:[306,118],r:20,sh:[302,158],hp:[298,192],sw:26,shirt:'#E76F51',pants:'#3B3F5C',
 la:[[282,186],[264,188]],ra:[[320,186],[300,190]],ll:[[250,198],[250,300]],rl:[[262,200],[268,300]],
 ho:{style:'short',hair:'#3A2A20',eyes:'open',mouth:'flat',brows:'sad'}})+R(282,182,32,8,4,'#E76F51')+
C(350,80,5,'#9AA4AE')+C(364,70,5,'#9AA4AE')+C(378,60,5,'#9AA4AE')};
// 哪 ¿dónde? – una nena con su mapa (口) frente a un cartel con flechas (阝 = el poste y las flechas)
S['哪']={bg:['#EAF8EA','#C3E6BD'],art:ground(306)+P('M150 400 C190 340 250 320 400 300 L400 330 C270 344 220 360 200 400Z','#E9D3A6')+shadow(176,310,46,.18)+shadow(250,310,30,.18)+
R(240,82,13,226,4,'#8B5A33')+P('M253 96 L318 96 L334 112 L318 128 L253 128Z','#FFD23F')+P('M240 168 L180 168 L164 184 L180 200 L240 200Z','#4FC3F7')+P('M253 216 L310 216 L326 232 L310 248 L253 248Z','#FF8FAB')+
P('M58 124 L96 130 L132 122 L134 206 L96 214 L60 206Z','#FFF3C4')+ln('M96 130 V214','#E0C27A',2)+ln('M70 150 q12 20 24 0 t24 10','#E63946',2)+C(112,178,4,'#E63946')+
fig({h:[176,50],r:22,sh:[178,94],hp:[176,196],sw:28,shirt:'#8E6CC9',dress:'#6A4BA8',hem:40,
 la:[[150,140],[130,170]],ra:[[206,140],[214,176]],ll:[[168,280],[164,302]],rl:[[186,280],[190,302]],
 ho:{style:'pony',hair:'#3A2A20',eyes:'wide',mouth:'o'}})+qmark(130,40,16,'#E63946')};
// 名 nombre – una nena en su pupitre (夕) con su cartelito de nombre al frente (口)
S['名']={bg:['#FFF6E0','#F7DCA8'],art:room(304)+shadow(212,308,120,.18)+
fig({h:[240,52],r:22,sh:[238,96],hp:[236,200],sw:30,shirt:'#4FC3F7',
 la:[[196,80],[178,46]],ra:[[270,150],[262,214]],ll:[[226,240],[220,300]],rl:[[248,240],[254,300]],
 ho:{style:'pony',hair:'#7A4A26',eyes:'smile',mouth:'grin'}})+
R(100,214,240,16,4,'#A86F44')+R(110,230,220,74,4,'#C98B52')+R(156,232,126,70,6,'#FFFFFF')+ln('M176 256 h70 M176 274 h50','#4A7FC1',5)+star(262,276,9,'#FFB703')+excl(150,40,12,'#FFB703')};
module.exports=S;
