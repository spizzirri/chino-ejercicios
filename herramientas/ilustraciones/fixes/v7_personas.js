// v7 – personas de cuerpo completo (reemplazan "cabecita sobre bloque"). Los trazos forman cuerpo/brazos/piernas y objetos.
const K=require('./v7kit.js');const {lg,rg,shadow,spark,heart,cloud,sun,ground,floor,head,f,drop,ln,P,C,E,R,D,SK,SK2,star,fig,phead,bubble,qmark,excl}=K;
const S={};
const room=(y,wall,fl,fl2)=>R(0,y,400,400-y,0,fl||'#E8C9A0')+'<path d="M0 '+y+' H400" stroke="'+(fl2||'#D2AE7E')+'" stroke-width="6"/>';
const frameP=(x,y,w,h,c)=>R(x,y,w,h,4,'#fff')+R(x+5,y+5,w-10,h-10,2,c);
// 爸 papá – un papá de brazos abiertos (la X de 父 son sus brazos), 巴 es su camisa y piernas
S['爸']={bg:['#FFF0E0','#F8CDA4'],art:room(306)+frameP(300,40,64,50,'#9BD0F5')+C(318,72,9,'#FFD23F')+shadow(190,312,80,.18)+
fig({h:[187,56],r:22,sh:[186,104],hp:[188,215],sw:40,shirt:'#4A90D9',collar:'#fff',tie:'#E63946',pants:'#3B3F5C',
 la:[[128,152],[72,208]],ra:[[262,146],[330,188]],ll:[[174,262],[168,302]],rl:[[204,262],[212,302]],
 ho:{style:'short',hair:'#3A2A20',eyes:'smile',mouth:'grin',mustache:true}})+heart(110,70,10,'#FF6B8B')+heart(300,120,8,'#FF6B8B')};
// 姐 hermana mayor – una chica alta (女) que acomoda libros en la biblioteca alta (且: estantes = horizontales)
S['姐']={bg:['#F3EAFE','#D8C6F5'],art:room(292,null,'#E3CFA8','#CDB28A')+
D(lg('jw','#C98B52','#8E5A2E'))+R(200,112,92,182,6,'url(#jw)')+R(212,124,68,160,3,'#6B4020')+
R(216,148,8,34,1,'#E63946')+R(226,152,10,30,1,'#2A9D8F')+R(240,146,9,36,1,'#F2C14E')+R(252,150,10,32,1,'#457B9D')+
R(216,196,10,32,1,'#8E6CC9')+R(228,192,8,36,1,'#F4A261')+R(240,198,12,30,1,'#3FB24E')+R(256,194,9,34,1,'#E63946')+
R(216,244,12,34,1,'#457B9D')+R(232,248,9,30,1,'#F2C14E')+R(246,242,10,36,1,'#E63946')+shadow(140,298,48,.18)+shadow(246,298,50,.18)+
fig({h:[150,58],r:21,sh:[150,98],hp:[144,176],sw:30,shirt:'#B39DDB',dress:'#7E57C2',hem:52,
 la:[[106,150],[72,190]],ra:[[194,118],[222,140]],ll:[[130,268],[126,290]],rl:[[152,268],[156,290]],shoes:'#5E35B1',
 ho:{style:'pony',hair:'#5A3A26',eyes:'smile',mouth:'smile'}})+R(58,172,22,30,3,'#E63946')+R(62,176,14,4,1,'#fff',.6)+R(222,118,12,30,2,'#2A9D8F')};
// 弟 hermano menor – un nene (el vertical es su cuerpo, la diagonal su pierna, el gancho el brazo) con su globo
S['弟']={bg:['#FFF6D6','#FFE08A'],art:ground(322)+cloud(80,70,.4)+shadow(196,326,70,.18)+
ln('M292 266 C300 220 306 170 312 128','#888',2)+D(rg('db','#FF8A8A','#D62839'))+E(316,100,30,36,'url(#db)')+E(306,88,8,12,'#fff',.5)+P('M312 134 l8 0 l-4 8Z','#D62839')+
fig({h:[180,52],r:26,sh:[194,102],hp:[196,206],sw:32,shirt:'#FF9F43',pants:'#3B5BA5',short:true,
 la:[[160,150],[150,196]],ra:[[240,190],[290,262]],ll:[[150,258],[100,300]],rl:[[202,262],[200,318]],
 ho:{style:'kid',hair:'#3A2A20',eyes:'open',mouth:'grin'}})};
// 妹 hermana menor – una nena (女) junta manzanas del arbolito (未)
S['妹']={bg:['#EAF8E4','#BFE6B0'],art:ground(300)+shadow(150,304,46,.18)+shadow(238,304,70,.18)+
D(lg('mt','#9C6B3E','#6E4524'))+R(219,170,16,140,6,'url(#mt)')+
C(226,96,62,'#5DBB4F')+C(176,130,40,'#6CC95C')+C(282,128,44,'#4FAE45')+C(232,58,40,'#6CC95C')+C(210,82,18,'#7FD66E',.7)+
C(190,118,9,'#E63946')+C(262,86,9,'#E63946')+C(292,150,9,'#E63946')+C(238,140,9,'#E63946')+C(206,60,8,'#E63946')+
fig({h:[150,62],r:24,sh:[148,106],hp:[144,176],sw:26,shirt:'#FFB3CF',dress:'#FF7AA8',hem:46,
 la:[[106,158],[70,190]],ra:[[178,84],[198,64]],ll:[[132,262],[128,290]],rl:[[156,262],[160,290]],shoes:'#E63946',
 ho:{style:'pony',hair:'#7A4A26',eyes:'open',mouth:'grin'}})+
P('M46 190 L96 190 L90 222 L52 222Z','#C68A3E')+ln('M50 200 H92 M52 210 H90','#A86F2C',2)+C(62,186,8,'#E63946')+C(78,184,8,'#E63946')+C(198,62,8,'#E63946')};
// 她 ella – una mujer (女) riega su girasol (也: el vertical es el tallo, el gancho grande la maceta)
S['她']={bg:['#FFF7E0','#FFE3A6'],art:ground(300)+shadow(144,304,46,.18)+shadow(250,304,60,.18)+
ln('M240 82 V250','#3FA34D',10)+P('M236 190 C210 176 186 182 172 200 C196 206 218 204 236 196Z','#4CAF50')+P('M244 160 C270 150 296 158 306 176 C284 182 262 178 244 168Z','#4CAF50')+
(function(){let s='';for(let i=0;i<12;i++){const a=i*Math.PI/6;s+=E(240+Math.cos(a)*24,62+Math.sin(a)*24,14,7,'#FFC93C',null,f(a*180/Math.PI));}return s;})()+C(240,62,15,'#7A4A26')+C(236,58,4,'#fff',.4)+
P('M206 244 L300 244 L288 300 L218 300Z','#D9784A')+R(200,236,106,14,4,'#E8895A')+
fig({h:[154,60],r:21,sh:[150,98],hp:[144,176],sw:30,shirt:'#7FD1C7',dress:'#2A9D8F',hem:52,
 la:[[110,150],[72,194]],ra:[[188,122],[210,108]],ll:[[130,268],[126,292]],rl:[[152,268],[156,292]],shoes:'#1F6F66',
 ho:{style:'long',hair:'#3A2A20',eyes:'smile',mouth:'smile'}})+
R(52,194,30,24,6,'#E63946')+ln('M58 196 Q67 182 76 196','#B71C1C',3)+
P('M200 100 L228 100 L224 124 L204 124Z','#5BA4E6')+ln('M226 104 L248 86','#5BA4E6',5)+drop(252,92,4,'#7CC6FF')+drop(246,104,3.5,'#7CC6FF')};
// 女 mujer – una mujer baila con los brazos abiertos (el horizontal largo) y su falda amplia (los dos cruzados)
S['女']={bg:['#FFE8F0','#F8B9CF'],art:'<rect x="0" y="306" width="400" height="94" fill="#F5D0DD"/><path d="M0 306 H400" stroke="#E6A9BF" stroke-width="6"/>'+shadow(205,310,70,.18)+
fig({h:[214,48],r:21,sh:[212,96],hp:[206,168],sw:30,shirt:'#E63966',dress:'#D81B60',hem:92,
 la:[[140,150],[74,186]],ra:[[276,148],[328,180]],ll:[[192,286],[186,304]],rl:[[222,286],[230,304]],shoes:'#880E4F',
 ho:{style:'bun',hair:'#3A2A20',eyes:'smile',mouth:'smile'}})+
ln('M60 110 v-26 l14 -4 v26','#8E44AD',4)+C(56,112,6,'#8E44AD')+C(70,108,6,'#8E44AD')+ln('M330 90 v-24','#8E44AD',4)+C(326,92,6,'#8E44AD')+spark(100,250,8,'#fff')+spark(320,250,7,'#fff')};
// 儿 niño – un nene en patineta: el trazo izquierdo es la pierna que empuja, el derecho la pierna sobre la tabla (su base y la cola)
S['儿']={bg:['#E4F4FF','#ABD5F0'],art:R(0,302,400,98,0,'#C9CED6')+'<path d="M0 302 H400" stroke="#AEB4BE" stroke-width="5"/>'+ln('M20 340 H90 M150 340 H220 M280 340 H350','#fff',5)+cloud(320,70,.45)+
ln('M24 180 H70 M14 220 H60','#fff',6,.9)+shadow(210,306,100,.2)+
R(196,280,128,11,5,'#E63946')+C(222,298,9,'#333')+C(298,298,9,'#333')+C(222,298,3,'#ccc')+C(298,298,3,'#ccc')+
fig({h:[178,54],r:25,sh:[180,100],hp:[182,142],sw:30,shirt:'#FF9F43',pants:'#3B5BA5',short:true,
 la:[[140,90],[104,70]],ra:[[222,88],[258,66]],ll:[[128,218],[94,290]],rl:[[210,212],[214,276]],
 ho:{style:'kid',hair:'#3A2A20',eyes:'open',mouth:'grin'}})};
// 孩 niño – un nene (子) remonta su barrilete (亥): el trazo que sube es su brazo con el hilo
S['孩']={bg:['#E4F4FF','#A9D6F5'],art:ground(300)+cloud(90,40,.4)+shadow(130,304,40,.18)+
ln('M180 176 C220 190 240 210 262 228','#666',2)+
P('M262 70 L314 140 L262 228 L210 140Z','#FF6B6B')+P('M262 70 L314 140 L262 140Z','#FFD23F')+P('M262 140 L262 228 L210 140Z','#FFD23F')+ln('M262 70 V228 M210 140 H314','#B23A48',3)+
ln('M262 228 C268 250 256 270 270 290 C282 304 300 300 312 312','#666',2)+P('M266 252 l12 -6 l-2 12Z M276 284 l12 -4 l-4 12Z','#4FC3F7')+
fig({h:[130,68],r:24,sh:[130,108],hp:[130,200],sw:30,shirt:'#4FC3F7',pants:'#3B5BA5',short:true,
 la:[[98,152],[92,198]],ra:[[160,150],[180,174]],ll:[[118,250],[114,294]],rl:[[142,250],[146,294]],
 ho:{style:'kid',hair:'#5A3A26',eyes:'open',mouth:'grin'}})};
// 师 maestro – un maestro (丨 es su brazo, 丿 su guardapolvo) señala el pizarrón (帀: el horizontal es su borde, el vertical el atril)
S['师']={bg:['#FFF4E0','#F5D7A6'],art:room(318)+shadow(126,322,46,.18)+shadow(244,322,64,.18)+
ln('M236 240 V320 M204 240 L184 320 M268 240 L288 320','#8B5A33',8)+R(184,100,124,144,6,'#8B5A33')+R(194,110,104,124,3,'#2E7D57')+
ln('M206 130 h30 M206 148 h50 M206 200 q14 -16 28 0 t28 0','#E8F5E9',3,.8)+R(194,234,104,8,2,'#B5793F')+
fig({h:[122,64],r:22,sh:[124,106],hp:[122,212],sw:30,shirt:'#7E57C2',dress:'#5E35B1',hem:46,
 la:[[104,160],[108,222]],ra:[[158,128],[184,148]],ll:[[112,292],[110,312]],rl:[[134,292],[138,312]],shoes:'#3B2C21',
 ho:{style:'short',hair:'#5A3A26',eyes:'smile',mouth:'smile',glasses:'#333'}})+ln('M184 148 L236 128','#C99464',4)+R(70,226,40,10,3,'#fff')};
// 你 vos – una persona (亻) señala a la otra (尔: el 一 son sus hombros, los puntos sus brazos): "¡vos!"
S['你']={bg:['#EAF6FF','#BFE0F7'],art:ground(306)+shadow(106,310,40,.18)+shadow(242,310,52,.18)+
fig({h:[98,70],r:20,sh:[100,110],hp:[104,218],sw:26,shirt:'#4A7FC1',
 la:[[80,160],[78,208]],ra:[[140,112],[172,106]],ll:[[96,262],[92,300]],rl:[[118,262],[124,300]],
 ho:{style:'short',hair:'#3A2A20',eyes:'open',mouth:'grin'}})+ln('M172 106 l12 -2','#FFD7B5',6)+
fig({h:[274,98],r:19,sh:[252,142],hp:[238,248],sw:36,shirt:'#2A9D8F',pants:'#5B4636',
 la:[[194,210],[172,262]],ra:[[290,200],[306,262]],ll:[[226,282],[220,304]],rl:[[252,282],[258,304]],
 ho:{style:'pony',hair:'#7A4A26',eyes:'wide',mouth:'o'}})+qmark(304,54,18,'#E63946')};
// 您 usted – una chica (亻) le ofrece con respeto un corazón (心) a la abuela (尔: el 一 son sus hombros, los puntos sus manos)
S['您']={bg:['#FFF0F5','#F9C9DA'],art:room(308,null,'#F3D3C0','#E2B8A0')+shadow(128,312,40,.18)+shadow(258,312,50,.18)+
heart(205,262,40,'#FF4D6D')+
fig({h:[112,52],r:20,sh:[122,92],hp:[132,200],sw:26,shirt:'#FF8FAB',pants:'#5E548E',
 la:[[150,150],[168,234]],ra:[[160,140],[178,228]],ll:[[118,262],[112,302]],rl:[[140,262],[146,302]],
 ho:{style:'bun',hair:'#3A2A20',eyes:'smile',mouth:'smile'}})+
fig({h:[258,70],r:20,sh:[250,118],hp:[252,226],sw:32,shirt:'#9575CD',dress:'#6A4BA8',hem:44,
 la:[[202,160],[186,204]],ra:[[286,165],[292,206]],ll:[[242,290],[240,306]],rl:[[266,290],[270,306]],shoes:'#4A3A5A',
 ho:{style:'gray',eyes:'smile',mouth:'smile',glasses:'#555'}})+spark(204,214,8,'#fff')};
// 认 reconocer – al caminar (人 = piernas en zancada) reconoce a una amiga (讠: su cuerpo y el brazo que saluda)
S['认']={bg:['#EAF8EA','#C3E6BD'],art:ground(304)+shadow(96,308,34,.18)+shadow(238,308,80,.18)+
E(142,98,28,20,'#fff')+P('M126 112 L112 130 L138 114Z','#fff')+
fig({h:[86,124],r:20,sh:[92,166],hp:[96,258],sw:26,shirt:'#2A9D8F',
 la:[[66,210],[62,250]],ra:[[132,238],[168,248]],ll:[[88,282],[86,302]],rl:[[106,282],[110,302]],
 ho:{style:'pony',hair:'#3A2A20',eyes:'open',mouth:'grin'}})+
fig({h:[244,56],r:21,sh:[232,98],hp:[214,200],sw:28,shirt:'#E76F51',
 la:[[196,94],[172,62]],ra:[[262,140],[272,186]],ll:[[180,252],[152,302]],rl:[[272,252],[328,304]],
 prof:-1,pho:{three:true,eyes:'wide',mouth:'grin',brows:'up',hair:'#3A2A20'}})+excl(290,40,16,'#E63946')};
// 我 yo – una persona (el vertical es su cuerpo, el horizontal su brazo) se mira al espejo (戈: patas del espejo) y se señala
S['我']={bg:['#FFF6DC','#FFE0A3'],art:room(304)+shadow(140,308,46,.18)+shadow(282,308,46,.18)+
ln('M282 226 L310 300 M282 226 L254 300','#B5793F',7)+E(282,160,44,66,'#E0A93B')+E(282,160,36,58,'#CDEBFF')+E(268,130,8,18,'#fff',.6)+
P('M270 196 Q292 176 314 196 L314 214 L270 214Z','#FFB703')+head(292,142,18,{style:'short',hair:'#3A2A20',eyes:'smile',mouth:'grin'})+
fig({h:[130,76],r:26,sh:[140,124],hp:[140,232],sw:34,shirt:'#FFB703',
 la:[[106,168],[136,160]],ra:[[180,158],[214,168]],ll:[[128,272],[124,300]],rl:[[152,272],[158,300]],
 ho:{style:'short',hair:'#3A2A20',eyes:'smile',mouth:'grin'}})+ln('M136 160 l2 -12','#FFD7B5',6)};
// 哥 hermano mayor – el hermano grande (el 一 de arriba son sus hombros anchos) lleva de la mano al chiquito
S['哥']={bg:['#E8F6EA','#BFE3C4'],art:ground(316)+cloud(330,60,.4)+shadow(206,320,64,.18)+shadow(86,320,24,.18)+
fig({h:[209,46],r:24,sh:[209,96],hp:[205,215],sw:52,shirt:'#2A9D8F',pants:'#3B3F5C',
 la:[[152,150],[114,220]],ra:[[268,150],[296,205]],ll:[[180,268],[174,310]],rl:[[230,268],[238,310]],
 ho:{style:'short',hair:'#3A2A20',eyes:'smile',mouth:'grin'}})+
fig({h:[84,232],r:18,sh:[86,264],hp:[86,292],sw:18,shirt:'#FFB703',pants:'#3B5BA5',short:true,aw:8,lw:10,
 la:[[70,282],[66,296]],ra:[[100,244],[112,224]],ll:[[80,304],[78,312]],rl:[[92,304],[94,312]],
 ho:{style:'kid',hair:'#3A2A20',eyes:'open',mouth:'grin'}})};
module.exports=S;
