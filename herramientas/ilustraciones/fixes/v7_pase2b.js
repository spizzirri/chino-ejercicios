// v7 pase 2 (B): objeto chico con fondo vacío -> escena completa (它 这 几 小 是 在 去 看 听 习 起 的)
const K=require('./v7kit.js');const {lg,rg,shadow,spark,heart,cloud,sun,ground,floor,head,f,drop,ln,P,C,E,R,D,SK,SK2,star,fig,phead,bubble,qmark,excl}=K;
const S={};
const room=(y,fl,fl2)=>R(0,y,400,400-y,0,fl||'#E8C9A0')+'<path d="M0 '+y+' H400" stroke="'+(fl2||'#D2AE7E')+'" stroke-width="6"/>';
const win=(x,y,w,h)=>R(x-6,y-6,w+12,h+12,6,'#fff')+R(x,y,w,h,3,'#BFE6FF')+ln('M'+(x+w/2)+' '+y+' V'+(y+h)+' M'+x+' '+(y+h/2)+' H'+(x+w),'#fff',5);
const apple=(x,y,r,c)=>C(x,y,r,c||'#E53935')+E(x-r*0.35,y-r*0.3,r*0.22,r*0.32,'#fff',.45)+ln('M'+x+' '+(y-r)+' l2 -'+(r*0.5),'#6D4C41',3)+E(x+r*0.35,y-r*1.1,r*0.35,r*0.18,'#43A047');
const tree=(x,y,s)=>R(x-8*s,y-60*s,16*s,60*s,4,'#8D6E63')+C(x,y-80*s,34*s,'#4CAF50')+C(x-22*s,y-62*s,24*s,'#66BB6A')+C(x+22*s,y-62*s,24*s,'#43A047');

// 它 eso (animales) – la cucha del perrito: 宀 = el techo, 匕 = la entrada y la cola enroscada; el perrito sentado afuera
S['它']={bg:['#E8F6FF','#BFE3F5'],art:ground(300)+cloud(320,50,.4)+sun(52,48,16)+shadow(196,304,110,.2)+
'<path d="M96 186 L196 92 L290 160 V300 H110 V186Z" fill="#E57373"/>'+'<path d="M84 196 L196 84 L304 156" stroke="#B71C1C" stroke-width="20" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'+
ln('M110 220 H290 M110 256 H290','#D35454',3,.6)+'<path d="M150 300 V236 Q150 196 194 196 Q238 196 238 236 V300Z" fill="#4E342E"/>'+R(170,118,52,20,6,'#FFF8E1')+
E(330,262,34,38,'#D7A86E')+C(330,206,26,'#D7A86E')+E(310,196,10,20,'#8D6E63',null,20)+E(352,196,10,20,'#8D6E63',null,-20)+C(320,204,4,'#222')+C(340,204,4,'#222')+E(330,216,6,4,'#3E2723')+ln('M330 220 q0 8 -6 10 M330 220 q0 8 6 10','#3E2723',2)+
E(318,296,10,6,'#C49358')+E(344,296,10,6,'#C49358')+ln('M362 270 q24 -10 18 -34','#D7A86E',9)+E(54,300,24,8,'#90A4AE')+E(54,296,20,6,'#B0BEC5')+R(40,280,30,8,4,'#fff')};

// 这 esto – “¡este!”: el nene señala el regalo grande (文 = el moño y la cinta cruzada, 辶 = el nene y el piso)
S['这']={bg:['#FFF3E0','#F8D6A8'],art:room(290,'#E0B98A','#C8996A')+R(0,40,400,10,0,'#C8996A')+R(260,60,120,8,3,'#A1887F')+C(290,48,12,'#FFB74D')+R(320,36,30,24,4,'#81C784')+
shadow(244,292,90,.2)+R(176,146,140,134,8,'#42A5F5')+R(168,126,156,30,8,'#64B5F6')+R(232,126,26,154,0,'#FFEB3B')+R(176,196,140,20,0,'#FFEB3B',.0)+
P('M245 126 C214 92 196 108 220 124Z','#FDD835')+P('M245 126 C272 90 292 108 268 124Z','#FDD835')+C(245,124,8,'#F9A825')+
C(200,180,6,'#fff',.6)+C(290,230,6,'#fff',.6)+C(204,250,5,'#fff',.6)+
shadow(104,294,34,.2)+
fig({h:[96,130],r:20,sh:[100,170],hp:[104,236],sw:24,shirt:'#EF5350',pants:'#3949AB',short:true,
 la:[[80,206],[84,232]],ra:[[132,150],[166,140]],ll:[[96,264],[90,288]],rl:[[114,264],[120,288]],ho:{style:'kid',hair:'#3A2A20',eyes:'wide',mouth:'grin'}})+excl(60,70,14,'#E53935')};

// 几 ¿cuántos? – la mesita (几 = sus patas) con unas manzanas, y el nene que las cuenta con los dedos
S['几']={bg:['#FFF8E1','#F6DFAE'],art:room(300)+win(40,40,80,64)+shadow(200,304,110,.2)+
R(118,98,124,20,8,'#8D5B3A')+'<path d="M136 116 L136 240 Q132 280 92 300" stroke="#6D4C41" stroke-width="16" fill="none" stroke-linecap="round"/>'+'<path d="M178 116 Q200 240 230 268 Q280 280 326 236" stroke="#6D4C41" stroke-width="16" fill="none" stroke-linecap="round"/>'+
apple(146,82,16)+apple(184,80,16,'#FBC02D')+apple(218,82,16,'#7CB342')+
shadow(330,304,32,.2)+
fig({h:[326,132],r:21,sh:[326,174],hp:[326,240],sw:26,shirt:'#29B6F6',pants:'#455A64',short:true,
 la:[[296,198],[282,170]],ra:[[354,204],[350,228]],ll:[[318,270],[314,296]],rl:[[336,270],[342,296]],ho:{style:'pony',hair:'#6D4C41',eyes:'open',mouth:'o',brows:'up'}})+
ln('M276 166 v-14 M282 164 v-16 M288 166 v-14','#FFD7B5',5)+qmark(300,80,16,'#E53935')};

// 小 pequeño – el pollito chiquito al pie del girasol enorme (el vertical = el tallo, los puntos = las hojas)
S['小']={bg:['#E6F6FF','#BDE2F7'],art:cloud(70,56,.4)+cloud(330,90,.3)+ground(282)+shadow(200,286,90,.18)+
'<path d="M196 92 C200 160 206 220 204 262" stroke="#558B2F" stroke-width="12" fill="none" stroke-linecap="round"/>'+
'<path d="M196 150 C170 160 128 190 104 228 C140 222 176 196 196 160Z" fill="#7CB342"/>'+'<path d="M206 150 C236 160 276 180 304 220 C268 220 230 196 206 162Z" fill="#7CB342"/>'+
(function(){let s='';for(let i=0;i<14;i++){const a=i*Math.PI/7;s+=E(196+Math.cos(a)*38,70+Math.sin(a)*38,22,10,'#FFC107',null,i*180/7);}return s;})()+C(196,70,26,'#6D4C41')+C(188,62,4,'#8D6E63')+C(204,74,4,'#8D6E63')+
E(170,294,22,18,'#FFEE58')+C(156,276,13,'#FFEE58')+P('M144 276 l-9 3 l9 3Z','#FB8C00')+C(152,272,2.5,'#222')+E(176,292,9,5,'#FBC02D')+ln('M166 312 v6 M176 312 v6','#FB8C00',2)+
ln('M226 300 h-20','#9E9E9E',2)+P('M90 330 q6 -12 12 0Z','#FFB7D5')+P('M300 320 q6 -12 12 0Z','#fff')};

// 是 sí / ser – ¡correcto!: 日 = la pantalla del concurso con el ✓, el horizontal = el atril, las patas abajo; la concursante festeja
S['是']={bg:['#EDE7F6','#C5B6E3'],art:room(316,'#B39DDB','#9575CD')+
R(144,82,108,92,10,'#37474F')+R(152,90,92,76,6,'#43A047')+ln('M172 128 l18 18 l34 -38','#fff',10)+
R(80,190,240,22,8,'#FF7043')+P('M120 212 H280 L250 316 H150Z','#FFAB91')+star(200,262,22,'#FFD54F')+
R(40,40,12,22,3,'#FFD54F')+R(340,50,12,22,3,'#4FC3F7')+R(330,140,12,22,3,'#EF5350')+R(60,150,10,20,3,'#81C784')+
shadow(66,320,30,.2)+
fig({h:[64,118],r:20,sh:[66,158],hp:[68,226],sw:24,dress:'#29B6F6',hem:30,shirt:'#29B6F6',
 la:[[42,130],[36,96]],ra:[[92,130],[98,96]],ll:[[60,266],[56,310]],rl:[[76,266],[80,310]],ho:{style:'long',hair:'#5D4037',eyes:'smile',mouth:'grin'}})};

// 在 estar en – el nene está en el arenero (土 = el borde, la pala y la arena); 才 = la hamaca del parque
S['在']={bg:['#E3F4FF','#BFE0F7'],art:sun(340,44,16)+ground(300)+
ln('M194 66 L66 300 M120 136 L270 120 M270 120 L320 300','#E57373',10)+ln('M128 190 V280','#9E9E9E',4)+R(108,280,44,10,3,'#5D4037')+
R(150,268,170,40,10,'#C49A6C')+E(236,272,74,12,'#F3D9A4')+P('M190 276 q12 -22 26 0Z','#E9C46A')+shadow(236,312,90,.2)+
fig({h:[262,172],r:20,sh:[262,212],hp:[262,262],sw:24,shirt:'#FFB300',pants:'#1E88E5',short:true,
 la:[[238,236],[220,240]],ra:[[288,236],[300,256]],ll:[[236,272],[216,280]],rl:[[288,272],[310,280]],ho:{style:'kid',hair:'#3A2A20',eyes:'smile',mouth:'grin'}})+
ln('M218 160 V246','#8D6E63',6)+P('M208 240 h20 l-4 22 h-12Z','#EF5350')+R(300,236,26,24,4,'#29B6F6')};

// 去 ir – se va de viaje: 土 = el cartel con la flecha (vertical = poste), el horizontal largo = el horizonte; 厶 = el camino
S['去']={bg:['#E6F4FF','#BADCF5'],art:cloud(80,50,.4)+'<path d="M0 214 Q120 190 220 206 T400 200 V400 H0Z" fill="#8BC34A"/>'+P('M60 230 Q150 180 260 210 T400 220','#7CB342',.0)+
'<path d="M196 214 C150 260 120 320 120 400 L260 400 C250 330 230 270 210 214Z" fill="#BCAAA4"/>'+ln('M203 230 C186 280 180 340 188 400','#fff',4,.8)+
R(186,70,12,140,4,'#8D6E63')+'<path d="M138 132 H250 L272 144 L250 156 H138Z" fill="#43A047"/>'+ln('M150 144 h80','#fff',4)+
E(330,180,40,22,'#9CCC65')+E(60,190,40,18,'#9CCC65')+
shadow(318,334,30,.2)+R(286,286,26,36,5,'#5C6BC0')+ln('M299 286 v-10','#3949AB',4)+
fig({h:[326,232],r:18,sh:[324,268],hp:[322,320],sw:22,shirt:'#FF7043',pants:'#455A64',
 la:[[306,288],[300,300]],ra:[[338,294],[348,312]],ll:[[314,346],[304,368]],rl:[[332,344],[346,364]],prof:1,pho:{hair:'#3A2A20',eyes:'open',mouth:'smile'}})};

// 看 mirar – en el museo, la visitante mira el cuadro (目 = el marco con el paisaje); 手 arriba = el riel de luces
S['看']={bg:['#FBF3E8','#EBDCC6'],art:room(320,'#B0876A','#8D6E63')+R(0,30,400,10,0,'#90A4AE')+
P('M150 40 L130 100 H190Z','#FFF59D',.45)+P('M250 40 L230 100 H290Z','#FFF59D',.45)+R(140,32,20,14,3,'#37474F')+R(240,32,20,14,3,'#37474F')+
R(150,190,104,136,6,'#C9A227')+R(162,202,80,112,3,'#B3E5FC')+P('M162 268 Q200 238 242 262 V314 H162Z','#66BB6A')+C(222,226,12,'#FFEE58')+ln('M162 244 h80 M162 280 h80','#fff',2,.4)+
R(156,324,92,8,3,'#795548')+R(60,280,60,40,4,'#ECEFF1')+ln('M70 292 h40','#90A4AE',3)+
shadow(330,324,32,.2)+
fig({h:[330,208],r:20,sh:[330,248],hp:[330,300],sw:24,dress:'#7E57C2',hem:28,shirt:'#7E57C2',
 la:[[304,232],[314,206]],ra:[[350,272],[346,300]],ll:[[324,306],[322,318]],rl:[[338,306],[340,318]],prof:-1,pho:{hair:'#3A2A20',eyes:'wide',mouth:'o',bun:1}})};

// 听 escuchar – la nena escucha la radio (口 = la radio) con la mano en la oreja; 斤 = la mesita y las notas
S['听']={bg:['#F3E5F5','#D7BDE2'],art:room(320,'#CE93D8','#BA68C8')+
R(54,226,160,14,5,'#8D5B3A')+ln('M70 240 V320 M200 240 V320','#6D4C41',8)+
R(66,130,94,96,12,'#EF6C00')+C(98,184,24,'#5D4037')+C(98,184,14,'#8D6E63')+R(118,148,32,18,4,'#FFE0B2')+C(140,200,6,'#FFE0B2')+ln('M84 130 L70 96','#757575',4)+
ln('M174 120 q14 -8 10 -26 M192 150 q18 -10 12 -30','#8E24AA',4,.8)+C(170,96,6,'#8E24AA')+C(190,124,6,'#8E24AA')+
shadow(320,324,34,.2)+
fig({h:[330,120],r:21,sh:[328,164],hp:[326,240],sw:26,shirt:'#26A69A',pants:'#5C6BC0',
 la:[[304,150],[312,118]],ra:[[352,200],[346,240]],ll:[[318,280],[312,316]],rl:[[336,280],[342,316]],prof:-1,pho:{hair:'#4A2F22',eyes:'smile',mouth:'smile'}})};

// 习 practicar – el pichón practica a volar (el gancho = su ala abierta), la mamá lo mira desde el nido
S['习']={bg:['#E3F2FD','#B3D9F5'],art:cloud(330,60,.4)+cloud(70,300,.36)+
'<path d="M0 330 Q120 300 260 320" stroke="#795548" stroke-width="16" fill="none" stroke-linecap="round"/>'+E(70,314,40,16,'#A1887F')+ln('M36 312 q34 10 70 0','#6D4C41',3)+
E(64,290,22,18,'#8D6E63')+C(80,276,12,'#8D6E63')+P('M90 274 l10 3 l-10 3Z','#FFB300')+C(83,272,2.5,'#222')+
E(190,200,56,46,'#4FC3F7')+E(176,214,30,22,'#E1F5FE')+
'<path d="M126 108 H250 Q256 180 246 238 Q220 262 180 262 Q170 200 126 108Z" fill="#29B6F6"/>'+ln('M150 140 Q200 150 236 150 M160 180 Q200 190 240 190 M172 220 Q206 226 238 224','#0288D1',3,.7)+
C(268,170,24,'#4FC3F7')+C(278,164,4,'#222')+C(279,163,1.5,'#fff')+P('M290 172 l16 4 l-16 6Z','#FFB300')+
'<path d="M112 232 Q160 200 208 182 Q170 236 112 232Z" fill="#81D4FA"/>'+ln('M170 246 v18 M190 248 v18','#FFB300',3)};

// 起 levantarse – a la mañana el nene se estira en la cama (己 = el respaldo y su cuerpo, el trazo largo = la frazada); 走 = la mesita de luz y el despertador
S['起']={bg:['#FFF6E0','#FFE0B2'],art:room(320,'#D7B48A','#BF9563')+win(250,30,64,54)+sun(296,52,10)+
R(40,180,96,140,6,'#A1887F')+R(50,200,76,40,4,'#8D6E63')+R(50,250,76,40,4,'#8D6E63')+C(88,220,4,'#5D4037')+C(88,270,4,'#5D4037')+
C(96,130,32,'#EF5350')+C(96,130,24,'#fff')+ln('M96 130 V112 M96 130 L110 136','#263238',4)+C(76,100,9,'#EF5350')+C(116,100,9,'#EF5350')+ln('M80 164 l-6 12 M112 164 l6 12','#EF5350',5)+ln('M56 98 l-10 -10 M136 98 l10 -10','#EF5350',3)+
R(330,150,40,170,8,'#8D5B3A')+R(150,250,220,50,10,'#ECEFF1')+
fig({h:[296,100],r:21,sh:[298,146],hp:[296,226],sw:28,shirt:'#64B5F6',pants:'#64B5F6',short:true,
 la:[[268,110],[262,66]],ra:[[328,108],[340,64]],ho:{style:'kid',hair:'#3A2A20',eyes:'closed',mouth:'o'}})+
'<path d="M126 232 Q220 250 330 252 L340 302 L130 302Z" fill="#FFB74D"/>'+ln('M150 262 Q230 276 330 274','#FB8C00',4,.6)+E(352,218,20,14,'#fff')};

// 的 de (posesión) – “¡es mía!”: el nene señala SU mochila con su nombre (白 = la mochila, 勺 = la correa y el llavero)
S['的']={bg:['#E3F2FD','#BBDEFB'],art:room(306,'#C5CAE9','#9FA8DA')+
shadow(128,310,70,.2)+R(80,96,96,206,22,'#1E88E5')+R(96,200,64,60,12,'#1565C0')+ln('M100 210 h56','#90CAF9',3)+R(90,150,76,10,4,'#1565C0')+ln('M100 96 Q128 64 156 96','#0D47A1',8)+
heart(128,124,12,'#EF5350')+
'<path d="M190 180 Q250 200 270 250 Q260 280 230 284" stroke="#0D47A1" stroke-width="10" fill="none" stroke-linecap="round"/>'+C(230,286,10,'#FFC107')+
shadow(330,310,32,.2)+
fig({h:[330,110],r:21,sh:[330,152],hp:[330,226],sw:26,shirt:'#FF7043',pants:'#37474F',short:true,
 la:[[300,150],[262,140]],ra:[[354,188],[340,170]],ll:[[322,266],[316,302]],rl:[[338,266],[344,302]],ho:{style:'kid',hair:'#3A2A20',eyes:'smile',mouth:'grin'}})};
module.exports=S;
