// v7 pase 3 (F): flojas rehechas – 都 手 关 语 文 上 帮 病 热
const K=require('./v7kit.js');const {lg,rg,shadow,spark,heart,cloud,sun,ground,floor,head,f,drop,ln,P,C,E,R,D,SK,SK2,star,fig,phead,bubble,qmark,excl}=K;
const S={};
const room=(y,fl,fl2)=>R(0,y,400,400-y,0,fl||'#E8C9A0')+'<path d="M0 '+y+' H400" stroke="'+(fl2||'#D2AE7E')+'" stroke-width="6"/>';
const win=(x,y,w,h)=>R(x-6,y-6,w+12,h+12,6,'#fff')+R(x,y,w,h,3,'#BFE6FF')+ln('M'+(x+w/2)+' '+y+' V'+(y+h)+' M'+x+' '+(y+h/2)+' H'+(x+w),'#fff',5);
const duckling=(x,y)=>E(x,y,16,11,'#FFEE58')+C(x+12,y-10,9,'#FFEE58')+P('M'+(x+20)+' '+(y-10)+' l8 2 l-8 3Z','#FB8C00')+C(x+14,y-12,2,'#222');

// 都 todos – todos los patitos siguen a mamá pata en fila junto al estanque
S['都']={bg:['#E3F4FF','#BFE0F5'],art:cloud(60,40,.36)+ground(300)+E(200,370,220,40,'#4FC3F7')+E(200,366,200,30,'#81D4FA')+
P('M20 300 q6 -30 12 0 M50 300 q6 -36 12 0','#558B2F')+ln('M26 300 v-40 M56 300 v-46','#6D4C41',3)+E(26,256,4,10,'#6D4C41')+E(56,250,4,10,'#6D4C41')+
shadow(340,322,50,.2)+E(338,290,54,34,'#FFFFFF')+P('M290 286 q-24 -6 -20 -26 q14 10 28 8Z','#ECEFF1')+C(368,232,22,'#FFFFFF')+ln('M368 252 q6 20 -6 40','#fff',18)+P('M388 232 l18 4 l-18 8Z','#FB8C00')+C(374,226,3.5,'#222')+ln('M326 322 v10 M346 322 v10','#FB8C00',4)+
duckling(40,352)+duckling(92,354)+duckling(150,352)+duckling(206,354)+duckling(286,352)+ln('M30 340 q-6 -6 -12 -2','#4FC3F7',2,.0)};

// 手 mano – el nene levanta la mano pintada junto a la pared llena de manos estampadas
S['手']={bg:['#FFF8E1','#FFE7B5'],art:room(330)+
(function(){let s='';const hp=(x,y,c,a)=>'<g transform="rotate('+a+' '+x+' '+y+')">'+E(x,y,16,18,c)+R(x-15,y-40,7,24,3,c)+R(x-6,y-46,7,30,3,c)+R(x+3,y-44,7,28,3,c)+R(x+11,y-36,6,22,3,c)+R(x+12,y-6,18,7,3,c)+'</g>';
 s+=hp(60,110,'#EF5350',-10)+hp(130,200,'#42A5F5',8)+hp(60,250,'#66BB6A',-6)+hp(240,90,'#AB47BC',12)+hp(250,250,'#FFB300',-8)+hp(150,80,'#26A69A',4);return s;})()+
R(60,300,40,30,6,'#EF5350')+R(110,304,40,26,6,'#42A5F5')+E(80,300,20,5,'#C62828')+
shadow(340,334,30,.2)+
fig({h:[342,152],r:22,sh:[340,196],hp:[338,272],sw:26,shirt:'#FFFFFF',pants:'#37474F',short:true,
 la:[[318,150],[302,96]],ra:[[362,230],[358,266]],ll:[[330,304],[326,330]],rl:[[346,304],[350,330]],ho:{style:'kid',hair:'#3A2A20',eyes:'smile',mouth:'grin'}})+
E(300,86,16,18,'#1E88E5')+R(285,46,7,26,3,'#1E88E5')+R(294,40,7,32,3,'#1E88E5')+R(303,42,7,30,3,'#1E88E5')+R(311,50,6,24,3,'#1E88E5')+R(312,82,16,7,3,'#1E88E5')};

// 关 cerrar – al atardecer la vendedora baja la persiana del negocio (los horizontales = la persiana)
S['关']={bg:['#FFE0B2','#FFAB91'],art:sun(60,60,20)+R(0,310,400,90,0,'#BCAAA4')+ln('M0 310 H400','#A1887F',6)+
R(80,60,240,250,0,'#FFCC80')+R(80,60,240,40,0,'#8D6E63')+C(150,80,8,'#FFF59D')+C(250,80,8,'#FFF59D')+
R(100,110,200,200,0,'#4E342E')+R(100,110,200,112,0,'#B0BEC5')+(function(){let s='';for(let y=122;y<222;y+=14)s+=ln('M100 '+y+' H300','#90A4AE',3);return s;})()+R(100,218,200,8,2,'#78909C')+R(190,226,20,10,3,'#455A64')+
R(140,236,40,50,4,'#6D4C41',.6)+R(220,236,40,50,4,'#6D4C41',.6)+
shadow(346,314,30,.2)+
fig({h:[348,120],r:20,sh:[346,160],hp:[344,236],sw:24,dress:'#26A69A',hem:28,shirt:'#26A69A',
 la:[[324,180],[302,214]],ra:[[366,190],[362,228]],ll:[[338,276],[334,310]],rl:[[352,276],[356,310]],prof:-1,pho:{hair:'#5D4037',eyes:'open',mouth:'smile',bun:1}})+
ln('M302 214 L210 230','#607D8B',4)};

// 语 idioma – la clase de idiomas: la profe señala el pizarrón (吾) con las dos banderas y el alumno levanta la mano
S['语']={bg:['#E8F5E9','#C3E3C5'],art:room(326,'#C8E6C9','#A5D6A7')+
R(150,90,180,216,8,'#8D6E63')+R(160,100,160,196,4,'#2E7D32')+
R(176,120,56,38,2,'#74ACDF')+R(176,132,56,14,0,'#fff')+C(204,139,4,'#F6B40E')+R(248,120,56,38,2,'#DE2910')+star(260,132,6,'#FFDE00')+
ln('M232 140 h14','#fff',3)+P('M246 134 l8 6 l-8 6Z','#fff')+ln('M180 190 q20 -14 40 0 M180 220 h50 M250 190 h44 M250 220 q14 -12 30 0','#fff',4,.8)+
R(150,306,180,10,3,'#6D4C41')+
shadow(46,330,26,.2)+
fig({h:[44,140],r:18,sh:[46,176],hp:[48,250],sw:22,shirt:'#FFB300',pants:'#37474F',short:true,
 la:[[60,150],[70,112]],ra:[[30,210],[34,244]],ll:[[42,292],[38,326]],rl:[[56,292],[60,326]],prof:1,pho:{hair:'#3A2A20',eyes:'open',mouth:'o'}})+
shadow(356,330,26,.2)+
fig({h:[358,128],r:19,sh:[356,166],hp:[354,244],sw:22,dress:'#7E57C2',hem:28,shirt:'#7E57C2',
 la:[[334,170],[320,152]],ra:[[372,204],[368,238]],ll:[[348,288],[344,326]],rl:[[362,288],[366,326]],prof:-1,pho:{hair:'#4A2F22',eyes:'smile',mouth:'smile',glasses:'#37474F',bun:1}})+ln('M320 152 L300 140','#8D6E63',4)};

// 文 escritura – el calígrafo escribe con pincel: los trazos son la tinta sobre el papel grande
S['文']={bg:['#FFF8E1','#F2E3BE'],art:room(330,'#C8A97E','#A1887F')+R(30,30,40,120,4,'#E53935')+R(36,40,28,100,2,'#FFF3E0')+
R(60,316,280,14,5,'#5D4037')+ln('M80 330 V360 M320 330 V360','#4E342E',8)+
R(70,56,260,262,4,'#FFFDF5')+R(70,56,260,262,4,'none')+ln('M70 56 h260 v262 h-260z','#E0D6C0',3)+C(320,300,10,'#E53935',.8)+
R(40,300,30,18,4,'#263238')+
shadow(354,334,26,.2)+
fig({h:[356,140],r:20,sh:[354,180],hp:[352,256],sw:24,shirt:'#37474F',pants:'#263238',
 la:[[330,214],[300,240]],ra:[[372,218],[368,250]],ll:[[346,296],[342,330]],rl:[[360,296],[364,330]],prof:-1,pho:{hair:'#9E9E9E',eyes:'open',mouth:'smile'}})+
ln('M300 240 L278 270','#8D6E63',6)+P('M278 270 l-6 12 l10 -6Z','#171717')};

// 上 arriba – el nene subió a la casita del árbol: está arriba, en la plataforma (el horizontal corto); el vertical = el tronco
S['上']={bg:['#E3F4FF','#BADCF5'],art:sun(60,46,16)+cloud(330,40,.36)+ground(288)+
R(178,70,24,220,6,'#8D6E63')+C(190,60,50,'#66BB6A')+C(140,90,34,'#4CAF50')+C(240,86,34,'#43A047')+
R(200,170,96,14,4,'#A1887F')+ln('M210 184 L190 220 M286 184 L300 230 L300 290','#8D6E63',6)+ln('M240 110 V170 M296 110 V170 M230 110 H306','#A1887F',5)+P('M226 112 L268 84 L310 112Z','#E57373')+
ln('M150 90 V286 M170 90 V286','#BCAAA4',5)+ln('M150 120 h20 M150 150 h20 M150 180 h20 M150 210 h20 M150 240 h20 M150 270 h20','#BCAAA4',4)+
shadow(190,292,110,.2)+
fig({h:[256,104],r:18,sh:[256,140],hp:[256,164],sw:22,shirt:'#EF5350',pants:'#3949AB',short:true,
 la:[[236,124],[226,96]],ra:[[276,146],[284,160]],ll:[[250,168],[248,170]],rl:[[262,168],[266,170]],ho:{style:'kid',hair:'#3A2A20',eyes:'smile',mouth:'grin'}})};

// 帮 ayudar – el nene ayuda a la abuela a cargar la caja pesada (巾 = la caja), entre los dos
S['帮']={bg:['#FFF3E0','#F6D6AE'],art:room(334)+win(160,30,70,52)+
shadow(200,338,70,.2)+R(140,196,120,104,6,'#C68642')+ln('M140 220 h120 M200 196 v104','#A0522D',4)+R(186,214,28,12,3,'#E9C46A')+
shadow(48,338,26,.2)+
fig({h:[48,120],r:18,sh:[52,158],hp:[54,236],sw:22,shirt:'#42A5F5',pants:'#37474F',short:true,
 la:[[90,200],[140,236]],ra:[[90,214],[140,262]],ll:[[46,288],[42,334]],rl:[[60,288],[64,334]],prof:1,pho:{hair:'#3A2A20',eyes:'smile',mouth:'smile'}})+
shadow(344,338,28,.2)+
fig({h:[340,128],r:19,sh:[338,166],hp:[336,246],sw:24,dress:'#8D6E63',hem:28,shirt:'#8D6E63',
 la:[[300,206],[260,236]],ra:[[300,220],[260,262]],ll:[[330,292],[326,334]],rl:[[344,292],[348,334]],prof:-1,pho:{hair:'#E0E0E0',eyes:'smile',mouth:'smile',glasses:'#5D4037',bun:1}})+heart(200,140,14,'#EF5350')};

// 病 enfermo – el nene está enfermo en la cama (疒 = la cama y el respaldo), con termómetro y bolsa de hielo
S['病']={bg:['#E0F2F1','#B2DFDB'],art:room(318,'#B2DFDB','#80CBC4')+win(150,30,70,52)+
R(40,236,50,82,6,'#8D6E63')+R(50,250,30,20,3,'#A1887F')+R(46,214,18,22,4,'#fff')+ln('M50 222 h10 M55 217 v10','#E53935',3)+R(68,206,14,30,4,'#FFB74D')+
R(356,170,26,148,6,'#8D6E63')+R(96,250,280,34,6,'#ECEFF1')+ln('M110 284 V318 M360 284 V318','#6D4C41',8)+
E(330,236,40,16,'#fff')+
fig({h:[334,212],r:21,sh:[300,236],hp:[240,240],sw:24,shirt:'#90CAF9',pants:'#90CAF9',
 la:[[290,226],[272,222]],ho:{style:'kid',hair:'#3A2A20',eyes:'closed',mouth:'flat',brows:'sad'}})+
'<path d="M110 230 Q200 212 306 230 L310 262 H110Z" fill="#7986CB"/>'+ln('M130 240 Q200 226 300 240','#5C6BC0',4,.6)+
E(330,192,18,8,'#81D4FA')+ln('M338 222 L360 210','#ECEFF1',4)+C(361,209,3,'#E53935')+P('M316 176 q8 -10 16 0','#fff',.0)};

// 热 caliente – un día de calor: el sol que quema, el termómetro al rojo (el vertical) y el nene que se derrite con su helado
S['热']={bg:['#FFE0B2','#FFAB76'],art:sun(110,80,34)+R(0,300,400,100,0,'#FFCC80')+ln('M0 300 H400','#FFB74D',6)+
ln('M110 330 q10 -10 20 0 t20 0 M220 340 q10 -10 20 0 t20 0 M60 360 q10 -10 20 0 t20 0 M290 360 q10 -10 20 0 t20 0','#FB8C00',4,.7)+
R(206,90,16,150,8,'#fff')+R(210,120,8,118,4,'#E53935')+C(214,246,14,'#E53935')+ln('M226 110 h8 M226 140 h8 M226 170 h8 M226 200 h8','#9E9E9E',3)+R(204,256,20,44,4,'#8D6E63')+
shadow(346,304,30,.2)+
fig({h:[348,124],r:20,sh:[346,164],hp:[344,240],sw:24,shirt:'#FFEB3B',pants:'#FF7043',short:true,
 la:[[322,186],[300,170]],ra:[[366,196],[364,230]],ll:[[338,276],[334,300]],rl:[[352,276],[356,300]],ho:{style:'kid',hair:'#3A2A20',eyes:'closed',mouth:'o',brows:'sad'}})+
drop(372,104,7,'#64B5F6')+drop(324,96,6,'#64B5F6')+
P('M292 172 L300 196 L308 172Z','#E0A458')+C(300,162,10,'#F8BBD0')+drop(296,180,4,'#F8BBD0')+drop(300,206,4,'#F8BBD0')};
module.exports=S;
