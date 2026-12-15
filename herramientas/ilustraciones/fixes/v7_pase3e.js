// v7 pase 3 (E): flojas rehechas – 小 习 左 个 去 想 爱 谢 话
const K=require('./v7kit.js');const {lg,rg,shadow,spark,heart,cloud,sun,ground,floor,head,f,drop,ln,P,C,E,R,D,SK,SK2,star,fig,phead,bubble,qmark,excl}=K;
const S={};
const room=(y,fl,fl2)=>R(0,y,400,400-y,0,fl||'#E8C9A0')+'<path d="M0 '+y+' H400" stroke="'+(fl2||'#D2AE7E')+'" stroke-width="6"/>';
const win=(x,y,w,h)=>R(x-6,y-6,w+12,h+12,6,'#fff')+R(x,y,w,h,3,'#BFE6FF')+ln('M'+(x+w/2)+' '+y+' V'+(y+h)+' M'+x+' '+(y+h/2)+' H'+(x+w),'#fff',5);
const note=(x,y,c)=>E(x,y,7,5,c,null,-20)+ln('M'+(x+6)+' '+y+' v-22 l10 4','#000',0)+ln('M'+(x+6)+' '+(y-1)+' V'+(y-22)+' l10 5',c,3);

// 小 pequeño – el ratoncito chiquito al lado del elefante enorme
S['小']={bg:['#E8F6FF','#BFE2F5'],art:cloud(80,46,.4)+sun(200,40,14)+ground(312)+
shadow(318,320,90,.22)+E(320,236,86,66,'#90A4AE')+R(250,270,30,50,10,'#90A4AE')+R(296,276,30,46,10,'#78909C')+R(340,276,30,46,10,'#90A4AE')+R(372,264,26,52,10,'#78909C')+
C(318,112,46,'#90A4AE')+E(360,120,26,38,'#B0BEC5')+E(360,120,18,28,'#F8BBD0',.6)+C(300,104,6,'#263238')+C(302,102,2,'#fff')+E(296,126,8,4,'#F48FB1',.6)+
'<path d="M284 138 C262 190 250 240 236 280 Q232 300 248 300" stroke="#90A4AE" stroke-width="22" fill="none" stroke-linecap="round"/>'+ln('M262 190 l10 4 M254 220 l10 4 M246 250 l10 3','#78909C',3)+
shadow(96,316,26,.2)+E(96,306,20,13,'#BDBDBD')+C(80,298,9,'#BDBDBD')+C(76,288,6,'#F8BBD0')+C(86,288,6,'#F8BBD0')+C(76,298,2,'#222')+C(70,302,2,'#F06292')+ln('M116 308 q14 4 16 -10','#9E9E9E',2)+
excl(96,262,9,'#E53935')};

// 习 practicar – el nene practica piano (习 = el piano vertical y su teclado) con la partitura
S['习']={bg:['#FFF8E1','#F5E0B5'],art:room(322)+win(300,30,64,52)+
R(118,98,140,224,8,'#5D4037')+R(128,110,120,70,4,'#6D4C41')+R(150,120,76,46,3,'#FFF')+ln('M158 132 h60 M158 144 h60 M158 156 h60','#90A4AE',2)+C(176,132,3,'#222')+C(196,144,3,'#222')+
R(100,196,176,24,4,'#3E2723')+R(106,198,164,14,2,'#FFF')+(function(){let s='';for(let i=0;i<13;i++)s+=ln('M'+(112+i*12.5)+' 198 v14','#BDBDBD',1);for(const i of [0,1,3,4,5,7,8,10,11])s+=R(116+i*12.5,198,7,9,1,'#212121');return s;})()+
R(128,236,120,70,4,'#4E342E')+R(124,306,10,16,2,'#3E2723')+R(242,306,10,16,2,'#3E2723')+
shadow(326,326,32,.2)+R(296,262,64,12,4,'#795548')+ln('M304 274 V322 M352 274 V322','#5D4037',6)+
fig({h:[330,150],r:20,sh:[328,190],hp:[328,258],sw:24,shirt:'#42A5F5',pants:'#37474F',short:true,
 la:[[300,214],[268,206]],ra:[[350,218],[262,214]],ll:[[296,268],[296,320]],rl:[[306,270],[310,320]],prof:-1,pho:{hair:'#3A2A20',eyes:'open',mouth:'smile'}})+
note(296,100,'#7E57C2')+note(330,76,'#E53935')};

// 左 izquierda – en el cruce, el nene señala a la izquierda: el cartel con la flecha (工 = el poste y su base) y el camino que dobla
S['左']={bg:['#E3F4FF','#BEDFF5'],art:cloud(320,46,.36)+ground(300)+'<path d="M400 400 C340 330 260 300 180 300 C100 300 40 290 0 280 L0 250 C60 262 120 270 190 268 C290 266 360 300 400 340Z" fill="#E9D3A6"/>'+
R(196,214,16,80,3,'#8D6E63')+R(130,286,160,16,5,'#9E9E9E')+P('M146 198 H284 V232 H146 L128 215Z','#43A047')+P('M150 215 L176 200 V208 H262 V222 H176 V230Z','#fff')+
E(60,180,40,46,'#66BB6A')+R(52,210,14,60,4,'#8D6E63')+
shadow(330,304,32,.2)+
fig({h:[330,106],r:20,sh:[330,146],hp:[330,226],sw:24,shirt:'#EF5350',pants:'#3949AB',short:true,
 la:[[284,146],[234,146]],ra:[[352,184],[348,220]],ll:[[322,264],[318,300]],rl:[[338,264],[342,300]],ho:{style:'kid',hair:'#3A2A20',eyes:'smile',mouth:'grin'}})+
ln('M232 146 h-10','#FFD7B5',6)};

// 个 clasificador general – una nena bajo su gran paraguas rojo en la lluvia (人 = la tela, el vertical = el mango que sostiene)
S['个']={bg:['#DDEBF5','#AFC9DE'],art:cloud(70,30,.46,'#ECEFF1','#B0BEC5')+cloud(330,26,.4,'#ECEFF1','#B0BEC5')+ground(350,'#8FBF7A','#7AAE66')+
E(110,364,50,8,'#90CAF9',.7)+E(320,372,40,7,'#90CAF9',.7)+
P('M190 80 C130 92 84 150 74 222 Q100 204 128 220 Q150 200 180 218 Q204 200 228 218 Q260 200 290 218 Q318 202 342 214 C322 150 260 92 190 80Z','#E53935')+P('M190 80 C170 120 160 170 180 218 Q190 214 204 218 C214 170 210 120 190 80Z','#EF9A9A',.5)+
ln('M196 214 V316','#5D4037',7)+ln('M196 316 q0 14 -14 14','#5D4037',7)+
shadow(254,356,40,.2)+
fig({h:[256,240],r:24,sh:[256,284],hp:[258,320],sw:28,dress:'#FFCA28',hem:34,shirt:'#FFCA28',shoes:'#1E88E5',
 la:[[226,292],[204,298]],ra:[[282,300],[290,322]],ll:[[250,338],[246,350]],rl:[[266,338],[270,350]],ho:{style:'pony',hair:'#5D4037',eyes:'smile',mouth:'grin'}})+
(function(){let s='';for(const [x,y] of [[40,120],[70,170],[30,250],[350,110],[370,180],[340,260],[60,300],[380,300]])s+=drop(x,y,7,'#64B5F6');return s;})()};

// 去 ir – el nene sale para la escuela: camina por el sendero (厶) hacia el edificio del horizonte; 土 = el cartel con la flecha
S['去']={bg:['#E6F4FF','#BADCF5'],art:cloud(70,50,.4)+'<path d="M0 206 Q200 196 400 206 V400 H0Z" fill="#8BC34A"/>'+
R(290,120,100,86,4,'#FFCC80')+P('M282 124 L340 86 L398 124Z','#E53935')+R(330,160,22,46,3,'#8D6E63')+R(300,136,22,18,2,'#BFE6FF')+R(360,136,22,18,2,'#BFE6FF')+R(336,64,4,24,1,'#555')+P('M340 64 h16 l-4 6 l4 6 h-16Z','#1E88E5')+
'<path d="M90 400 C150 320 170 260 240 230 C280 214 310 208 330 206 L342 210 C300 220 270 240 250 260 C200 300 190 350 170 400Z" fill="#E9D3A6"/>'+
R(186,74,12,130,4,'#8D6E63')+P('M138 132 H250 L272 144 L250 156 H138Z','#43A047')+ln('M150 144 h80','#fff',4)+
shadow(84,368,30,.2)+
fig({h:[80,262],r:22,sh:[82,302],hp:[84,340],sw:26,shirt:'#FF7043',pants:'#3949AB',
 la:[[60,322],[52,346]],ra:[[106,314],[124,296]],ll:[[72,356],[60,372]],rl:[[98,354],[110,368]],prof:1,pho:{hair:'#3A2A20',eyes:'smile',mouth:'smile'}})+
R(52,290,22,40,6,'#1E88E5')};

// 想 extrañar, pensar – el nene, sentado en el sillón (心), piensa en su perrito: el globo de pensamiento ocupa 相
S['想']={bg:['#EDE7F6','#CFC2E8'],art:room(320,'#B39DDB','#9575CD')+
'<path d="M110 120 C80 120 76 70 116 66 C120 36 170 34 182 56 C200 30 250 36 254 66 C292 60 300 110 270 120 C296 140 270 186 240 176 C230 206 180 206 170 182 C140 200 100 180 110 150 C84 150 86 120 110 120Z" fill="#FFFFFF"/>'+C(282,190,10,'#fff')+C(298,210,6,'#fff')+
E(190,140,40,30,'#D7A86E')+C(216,104,22,'#D7A86E')+E(232,92,8,16,'#8D6E63',null,-20)+E(200,90,8,16,'#8D6E63',null,20)+C(210,104,3,'#222')+C(224,104,3,'#222')+E(218,114,4,3,'#3E2723')+ln('M150 140 q-14 -10 -12 -26','#D7A86E',6)+heart(140,90,8,'#EF5350')+
R(90,244,236,40,16,'#7E57C2')+R(80,226,30,76,12,'#673AB7')+R(306,226,30,76,12,'#673AB7')+R(100,284,216,14,6,'#5E35B1')+
shadow(320,322,30,.2)+
fig({h:[322,172],r:20,sh:[322,212],hp:[318,268],sw:24,shirt:'#FFB300',pants:'#37474F',short:true,
 la:[[296,226],[306,190]],ra:[[346,236],[340,262]],ll:[[284,272],[284,318]],rl:[[296,274],[300,318]],ho:{style:'kid',hair:'#3A2A20',eyes:'open',mouth:'flat',brows:'sad'}})};

// 爱 amar – la mamá abraza a su hijo en casa, bajo el gran corazón (los trazos de 爱 sobre el corazón)
S['爱']={bg:['#FCE4EC','#F8C6D6'],art:room(330,'#F8BBD0','#F48FB1')+
heart(186,190,100,'#F48FB1')+heart(186,190,70,'#F06292')+R(40,40,56,46,4,'#A1887F')+R(46,46,44,34,2,'#FFF')+heart(68,64,10,'#EF5350')+
shadow(330,334,46,.2)+
fig({h:[306,200],r:16,sh:[306,232],hp:[306,290],sw:20,shirt:'#42A5F5',pants:'#37474F',short:true,
 la:[[290,250],[300,270]],ra:[[324,246],[340,234]],ll:[[300,312],[296,332]],rl:[[312,312],[316,332]],ho:{style:'kid',hair:'#3A2A20',eyes:'smile',mouth:'grin'}})+
fig({h:[350,124],r:21,sh:[350,166],hp:[352,246],sw:26,dress:'#AB47BC',hem:30,shirt:'#AB47BC',backArm:'l',
 la:[[326,196],[304,228]],ra:[[372,200],[330,252]],ll:[[344,290],[340,332]],rl:[[360,290],[364,332]],ho:{style:'long',hair:'#5D4037',eyes:'smile',mouth:'smile'}})};

// 谢 agradecer – “¡gracias!”: la nena recibe el ramo de flores que le regala su amigo
S['谢']={bg:['#FFF3E0','#F7D7B2'],art:ground(320,'#A5D6A7','#81C784')+cloud(200,40,.36)+
shadow(52,324,28,.2)+
fig({h:[48,120],r:20,sh:[52,160],hp:[54,238],sw:24,shirt:'#42A5F5',pants:'#37474F',short:true,
 la:[[90,186],[170,190]],ra:[[34,196],[38,232]],ll:[[46,282],[42,320]],rl:[[62,282],[66,320]],prof:1,pho:{hair:'#3A2A20',eyes:'smile',mouth:'smile'}})+
P('M170 192 L230 150 L250 172 Z','#81C784')+C(232,140,14,'#E91E63')+C(252,156,12,'#FFC107')+C(226,166,12,'#9C27B0')+C(246,128,10,'#FF7043')+C(232,140,5,'#FFF59D')+R(186,180,22,12,3,'#E53935')+
shadow(352,324,28,.2)+
fig({h:[356,112],r:20,sh:[352,152],hp:[350,232],sw:24,dress:'#EC407A',hem:28,shirt:'#EC407A',
 la:[[320,176],[256,170]],ra:[[372,184],[368,222]],ll:[[344,280],[340,320]],rl:[[358,280],[362,320]],prof:-1,pho:{hair:'#5D4037',eyes:'smile',mouth:'grin',bun:1}})+
heart(300,70,12,'#EF5350')+heart(330,50,8,'#F48FB1')};

// 话 habla – dos amigos charlan en el banco de la plaza; los globos de diálogo flotan entre ellos (舌)
S['话']={bg:['#E3F2FD','#BEDCF5'],art:ground(300)+
R(110,240,200,14,5,'#8D6E63')+R(110,262,200,10,4,'#A1887F')+ln('M126 272 V300 M294 272 V300','#5D4037',7)+
bubble(176,56,120,48,200,120)+ln('M196 74 h80 M196 88 h56','#90A4AE',4)+R(214,124,90,40,20,'#FFF59D')+P('M290 160 L310 180 L276 162Z','#FFF59D')+ln('M232 138 h54 M232 150 h36','#FBC02D',4)+
shadow(52,304,28,.2)+
fig({h:[50,124],r:20,sh:[54,164],hp:[58,238],sw:24,shirt:'#26A69A',pants:'#37474F',short:true,
 la:[[78,186],[96,170]],ra:[[36,200],[40,232]],ll:[[52,272],[48,300]],rl:[[66,272],[70,300]],prof:1,pho:{hair:'#3A2A20',eyes:'smile',mouth:'grin'}})+
shadow(354,304,28,.2)+
fig({h:[358,132],r:20,sh:[354,172],hp:[352,244],sw:24,dress:'#FF7043',hem:28,shirt:'#FF7043',
 la:[[330,192],[316,172]],ra:[[372,204],[368,236]],ll:[[346,280],[342,300]],rl:[[360,280],[364,300]],prof:-1,pho:{hair:'#5D4037',eyes:'smile',mouth:'o',bun:1}})};
module.exports=S;
