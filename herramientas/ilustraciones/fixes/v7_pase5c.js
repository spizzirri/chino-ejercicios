// v7 pase 5 (C): 白 读 请 用 想 喜 打 问 钱 买
const K=require('./v7k4.js');const {shadow,spark,heart,cloud,sun,ground,f,drop,ln,P,C,E,R,D,lg,rg,star,U,room,head,fig}=K;
const S={};
const SKN='#FFD7B5';
const tx=(x,y,s,sz,c)=>'<text x="'+x+'" y="'+y+'" font-family="Arial, sans-serif" font-size="'+sz+'" font-weight="bold" fill="'+c+'" text-anchor="middle">'+s+'</text>';
const flake=(x,y,r)=>ln('M'+(x-r)+' '+y+' h'+2*r+' M'+x+' '+(y-r)+' v'+2*r+' M'+(x-r*.7)+' '+(y-r*.7)+' l'+1.4*r+' '+1.4*r+' M'+(x+r*.7)+' '+(y-r*.7)+' l'+(-1.4*r)+' '+1.4*r,'#fff',2);

// 白 blanco – el muñeco de nieve: el horizontal de arriba del 日 es su bufanda roja (y la barra derecha, la punta que cuelga), el vertical izquierdo es la escoba y el punto, el brazo de ramita
S['白']={bg:['#64B5F6','#1E88E5'],art:R(0,300,400,100,0,'#FAFAFA')+E(200,300,220,20,'#FAFAFA')+shadow(196,312,120,.25)+
E(196,236,96,76,'#FFFFFF')+'<ellipse cx="196" cy="236" rx="96" ry="76" fill="none" stroke="#CFD8DC" stroke-width="4"/>'+
C(226,108,40,'#FFFFFF')+'<circle cx="226" cy="108" r="40" fill="none" stroke="#CFD8DC" stroke-width="4"/>'+
R(196,46,60,30,4,'#263238')+R(184,72,84,10,4,'#263238')+C(212,102,4.5,'#212121')+C(240,102,4.5,'#212121')+P('M228 112 L270 120 L228 124Z','#FB8C00')+ln('M210 126 q16 10 32 0','#212121',3)+
U('白',2,'#E53935',22)+R(126,148,150,22,8,'#E53935',.0)+
U('白',3,'#ECEFF1',6)+U('白',4,'#ECEFF1',6)+C(198,236,6,'#37474F')+C(198,190,6,'#37474F')+C(198,284,6,'#37474F',.0)+
U('白',1,'#8D6E63',10)+P('M118 280 L100 318 H160 L146 280Z','#FFC107')+
U('白',0,'#795548',8)+ln('M152 136 l-16 -6 M166 112 l-14 -14','#795548',4)+
flake(60,60,8)+flake(340,50,10)+flake(320,160,7)+flake(70,180,6)+flake(110,110,5)+flake(350,250,6)};

// 读 leer – el libro abierto con los anteojos: los horizontales del 卖 son el borde de arriba y de abajo del libro, la barrida es el lomo; 讠 son los anteojos; una taza de té al lado
S['读']={bg:['#FFF8E1','#FFE0B2'],art:R(0,0,400,400,0,'#C8A06A')+ln('M0 80 H400 M0 200 H400 M0 320 H400','#B08850',4)+shadow(236,320,120,.25)+
'<path d="M150 150 Q190 136 230 156 Q270 136 320 140 L314 290 Q272 282 230 300 Q190 282 156 296Z" fill="#FFFFFF"/>'+'<path d="M150 150 L156 296 Q190 282 230 300 L230 156 Q190 136 150 150Z" fill="#FFFDF5"/>'+
ln('M166 176 H216 M166 196 H216 M166 216 H210 M166 236 H216 M166 256 H204 M246 176 H300 M246 196 H300 M246 216 H296','#90A4AE',4)+R(246,232,52,36,4,'#81D4FA')+P('M248 266 L264 246 L280 266Z','#66BB6A')+
U('读',4,'#8D6E63',10)+U('读',7,'#8D6E63',10)+U('读',8,'#C62828',8)+U('读',9,'#C62828',8)+U('读',3,'#E53935',6)+
U('读',1,'#37474F',8)+'<circle cx="92" cy="196" r="24" fill="#E1F5FE" fill-opacity=".7" stroke="#37474F" stroke-width="7"/>'+'<circle cx="148" cy="212" r="24" fill="#E1F5FE" fill-opacity=".7" stroke="#37474F" stroke-width="7"/>'+ln('M114 200 q10 -6 12 6','#37474F',6)+
R(48,280,60,56,8,'#E57373')+'<path d="M108 294 q18 0 14 18 q-2 12 -14 12" stroke="#E57373" stroke-width="7" fill="none"/>'+E(78,282,30,7,'#8D6E63')+ln('M70 266 q-8 -14 4 -28 M88 266 q-8 -14 4 -28','#fff',4,.8)};

// 请 invitar – “¡Pasá!”: la nena invita a entrar por la puerta abierta de su casa (月 es la puerta, 主 el alero); 讠 es su brazo señalando la entrada
S['请']={bg:['#FFE0B2','#FFB74D'],art:room(318,'#D7B48A','#BF9563')+
P('M160 70 L340 70 L350 96 L150 96Z','#8D6E63')+R(170,96,170,222,0,'#FFF3E0')+U('请',5,'#6D4C41',18)+
R(186,180,104,138,4,'#FFE082')+R(196,190,84,128,0,'#FFF59D')+P('M196 190 L236 204 V318 L196 318Z','#8D5B3A')+C(228,262,4,'#FFD54F')+
U('请',6,'#5D4037',10)+U('请',7,'#5D4037',10)+U('请',2,'#A1887F',10)+U('请',3,'#A1887F',10)+U('请',4,'#A1887F',8)+
R(256,240,40,40,6,'#A1887F')+E(276,238,26,8,'#8D6E63')+C(270,226,6,'#E53935')+
R(180,318,120,12,5,'#E57373')+shadow(236,322,80,.2)+
fig({h:[40,232],r:20,sh:[42,266],hp:[44,320],sw:32,dress:'#AB47BC',shirt:'#AB47BC',hem:22,la:[[96,180],[134,170]],ra:[[30,296],[28,316]],ll:[[38,340],[36,350]],rl:[[50,340],[52,350]],ho:{style:'pony',hair:'#5D4037',eyes:'smile',mouth:'open'}})+
C(134,170,9,SKN)+
'<path d="M60 90 H150 Q166 90 166 106 V130 Q166 146 150 146 H96 L80 162 L82 146 H60 Q44 146 44 130 V106 Q44 90 60 90Z" fill="#FFFFFF"/>'+tx(105,126,'¡Pasá!',22,'#E65100')};

// 用 usar – el celular en uso: 冂 es el marco del teléfono y los trazos de adentro dividen la pantalla en apps; un dedo toca una
S['用']={bg:['#E3F2FD','#BBDEFB'],art:R(0,320,400,80,0,'#90CAF9')+shadow(186,330,110,.25)+
'<path d="M110 76 L286 96 Q300 98 298 112 L270 300 Q268 316 252 316 H96 Q80 316 80 300 L96 90 Q98 74 110 76Z" fill="#263238"/>'+'<path d="M118 94 L278 110 L252 296 H102 L114 98Z" fill="#4FC3F7"/>'+
R(126,112,22,22,6,'#FFC107')+R(206,118,22,22,6,'#E91E63')+R(240,124,22,22,6,'#66BB6A')+R(122,166,22,22,6,'#7E57C2')+R(208,166,22,22,6,'#FF7043')+R(120,216,22,22,6,'#26A69A')+R(208,216,22,22,6,'#FFEB3B')+R(118,256,22,22,6,'#EF5350')+R(206,256,22,22,6,'#8D6E63')+
U('用',0,'#37474F',14)+U('用',1,'#37474F',14)+U('用',2,'#81D4FA',4)+U('用',3,'#81D4FA',4)+U('用',4,'#81D4FA',4)+
'<path d="M400 320 L300 236 Q282 222 272 230 L250 220 Q236 214 234 228 L276 270 L330 360 H400Z" fill="'+SKN+'"/>'+R(330,300,80,100,0,'#1E88E5',.0)+'<path d="M400 290 L340 340 L380 400 H400Z" fill="#1E88E5"/>'+
'<circle cx="230" cy="226" r="18" fill="none" stroke="#fff" stroke-width="4"/>'};

// 想 extrañar – el nene acostado piensa en su casa: las burbujitas suben hasta el portarretrato (目) con la foto de la casa; 心 es el corazón que extraña; 木, la plantita
S['想']={bg:['#EDE7F6','#D1C4E9'],art:room(318,'#B39DDB','#9575CD')+
R(196,96,92,136,6,'#8D6E63')+R(208,108,68,112,3,'#B3E5FC')+P('M214 200 L240 170 L268 200Z','#E57373')+R(222,200,36,20,0,'#FFF3E0')+sun(256,124,10,'#FFC107')+
U('想',4,'#6D4C41',10)+U('想',5,'#6D4C41',10)+U('想',8,'#6D4C41',10)+
P('M110 236 H188 L178 290 H120Z','#26A69A')+U('想',1,'#558B2F',8)+U('想',0,'#7CB342',14)+U('想',2,'#7CB342',14)+
'<path d="M200 330 C120 290 110 250 150 246 C176 244 190 262 200 274 C210 262 224 244 250 246 C290 250 280 290 200 330Z" fill="#E53935"/>'+U('想',10,'#C62828',8)+
C(318,270,8,'#fff')+C(304,246,10,'#fff')+C(296,216,13,'#fff')+
fig({h:[346,296],r:22,sh:[360,330],hp:[392,340],sw:30,shirt:'#FFB300',pants:'#37474F',la:[[330,330],[338,312]],ra:[[352,342],[332,318]],ll:[[400,344],[400,344]],rl:[[400,344],[400,344]],ho:{style:'kid',hair:'#3E2723',eyes:'open',mouth:'flat'}})};

// 喜 alegría – el gran tambor de fiesta: 口 y 丷 son el tambor rojo, el horizontal largo el travesaño, el 口 de abajo el soporte; los palillos se cruzan arriba y vuela papel picado
S['喜']={bg:['#FFF8E1','#FFCC80'],art:R(0,330,400,70,0,'#D84315')+ln('M0 30 Q100 60 200 30 T400 30','#795548',3)+[30,90,150,250,310,370].map((x,i)=>P('M'+(x-10)+' '+(40+(i%2)*6)+' l10 22 l10 -22Z',['#E53935','#FFC107','#43A047','#1E88E5','#AB47BC','#FF7043'][i])).join('')+
E(196,128,104,24,'#FFE0B2')+R(92,128,208,110,0,'#E53935')+E(196,238,104,22,'#C62828')+E(196,128,104,24,'#FFE0B2')+'<ellipse cx="196" cy="128" rx="104" ry="24" fill="none" stroke="#FFC107" stroke-width="6"/>'+
ln('M96 150 Q196 176 296 150 M96 220 Q196 244 296 220','#FFC107',5)+[110,140,170,200,230,260,286].map(x=>C(x,160+(x>196?(x-196)*.0:0),4,'#FFC107')).join('')+
U('喜',8,'#6D4C41',18)+R(126,256,140,72,4,'#8D5B3A')+R(136,266,120,52,3,'#A1887F')+U('喜',10,'#6D4C41',8)+U('喜',11,'#6D4C41',8)+
'<path d="M60 40 L170 120" stroke="#8D6E63" stroke-width="10" stroke-linecap="round"/>'+C(170,120,12,'#E53935')+'<path d="M340 40 L226 118" stroke="#8D6E63" stroke-width="10" stroke-linecap="round"/>'+C(226,118,12,'#E53935')+
ln('M80 160 l-16 -6 M76 190 h-18 M320 160 l16 -6 M324 190 h18','#E53935',5)+shadow(196,334,120,.25)+
[[40,120,'#43A047'],[360,110,'#1E88E5'],[60,260,'#FFC107'],[340,270,'#AB47BC'],[30,200,'#E53935'],[370,200,'#FF7043']].map(([x,y,c])=>R(x,y,12,8,2,c)).join('')};

// 打 golpear – ¡PAM! el martillo (扌: el vertical es el mango, el horizontal la cabeza de metal) le pega al clavo (丁) sobre el tablón
S['打']={bg:['#FBE9E7','#FFCCBC'],art:R(0,0,400,400,0,'#D7CCC8',.3)+R(0,290,400,110,0,'#C68642')+ln('M0 330 H400 M0 366 H400','#A0522D',3,.6)+C(80,340,4,'#5D4037')+C(330,320,4,'#5D4037')+
U('打',1,'#A1887F',28)+R(110,236,28,56,10,'#5D4037',.0)+P('M78 126 L196 120 L198 176 L84 182Z','#546E7A')+P('M78 126 L196 120 L196 134 L80 140Z','#90A4AE')+P('M50 136 L80 130 L84 178 L60 174Z','#37474F')+
U('打',3,'#B0BEC5',30)+E(256,158,66,10,'#ECEFF1',.6)+U('打',4,'#90A4AE',16)+
'<path d="M290 110 l14 -30 l6 30 l28 -12 l-16 26 l30 8 l-30 10 l14 26 l-26 -14 l-8 30 l-10 -30 l-24 14 l10 -26 l-28 -8 l28 -10Z" fill="#FFC107"/>'+tx(316,128,'¡PAM!',16,'#D84315')+
ln('M60 90 q-10 20 0 40 M40 80 q-16 30 0 60','#FF7043',4)+U('打',2,'#FFB74D',4,.0)+shadow(240,294,50,.3)+C(150,320,3,'#5D4037')+C(250,340,3,'#5D4037')};

// 问 preguntar – el nene se asoma por la puerta (门 es el marco) y levanta la mano con una pregunta; 口 es el buzón de la puerta
S['问']={bg:['#E8EAF6','#C5CAE9'],art:room(310,'#9FA8DA','#7986CB')+
R(96,90,210,220,4,'#5D4037')+R(116,108,170,202,2,'#FFF8E1')+U('问',1,'#4E342E',20)+U('问',2,'#4E342E',20)+
fig({h:[200,132],r:22,sh:[200,170],hp:[202,262],sw:44,shirt:'#26A69A',pants:'#37474F',la:[[160,150],[150,108]],ra:[[234,200],[240,230]],ll:[[190,290],[188,308]],rl:[[214,290],[216,308]],ho:{style:'kid',hair:'#3E2723',eyes:'open',mouth:'o'}})+
C(150,106,9,SKN)+R(156,176,90,64,8,'#FFC107',.0)+U('问',4,'#00897B',6)+U('问',5,'#00897B',6)+U('问',3,'#00897B',6)+
'<path d="M300 40 Q360 30 376 70 Q386 106 344 112 L330 136 L326 112 Q290 108 290 78 Q290 46 300 40Z" fill="#FFFFFF"/>'+K.qmark(336,76,18,'#3949AB')+U('问',0,'#FFC107',8)+shadow(200,314,110,.2)};

// 钱 dinero – la alcancía chanchito llena: 戈 es su cuerpo (la barrida larga es la panza y la pata), el punto es la moneda que entra por la ranura; 钅 son las pilas de monedas y los billetes asoman en los horizontales
S['钱']={bg:['#E8F5E9','#A5D6A7'],art:R(0,316,400,84,0,'#43A047')+shadow(250,320,100,.25)+
U('钱',5,'#81C784',34)+U('钱',6,'#66BB6A',34)+tx(244,160,'$',22,'#1B5E20')+tx(244,200,'$',22,'#1B5E20')+
E(256,236,84,64,'#F48FB1')+E(334,232,18,22,'#F06292')+C(330,226,4,'#AD1457')+C(338,238,4,'#AD1457')+C(306,200,5,'#212121')+P('M286 178 L300 156 L310 182Z','#F06292')+
R(210,286,18,30,6,'#F06292')+R(280,286,18,30,6,'#F06292')+U('钱',7,'#EC407A',10)+U('钱',8,'#F8BBD0',8)+
R(230,170,40,8,4,'#AD1457')+C(278,104,16,'#FFC107')+C(278,104,11,'#FFE082')+U('钱',9,'#F9A825',6)+
E(130,300,46,12,'#F9A825')+R(84,262,92,38,0,'#FFC107')+E(130,262,46,12,'#FFD54F')+R(90,222,80,40,0,'#FFC107')+E(130,222,40,11,'#FFD54F')+R(96,186,68,36,0,'#FFC107')+E(130,186,34,10,'#FFE082')+tx(130,252,'$',22,'#F57F17')+
U('钱',4,'#F9A825',6)+shadow(130,314,50,.25)};

// 买 comprar – en la puerta de la tienda: la bolsa llena (el primer trazo es la manija, el horizontal el borde y la barrida, la baguette); arriba, el toldo a rayas y el ticket
S['买']={bg:['#F1F8E9','#D4EAC0'],art:[0,1,2,3,4,5,6,7].map(i=>R(i*50,0,50,44,0,i%2?'#FFFFFF':'#E53935')).join('')+[0,1,2,3,4,5,6,7].map(i=>'<path d="M'+(i*50)+' 44 q25 22 50 0" fill="'+(i%2?'#FFFFFF':'#E53935')+'"/>').join('')+
R(0,330,400,70,0,'#A1887F')+shadow(200,334,130,.25)+
U('买',4,'#E0A458',28)+ln('M130 268 L118 290','#C68642',3)+ln('M172 170 l-10 10 M156 200 l-10 10 M140 232 l-10 10','#C68642',3)+
U('买',0,'#6D4C41',12)+P('M84 222 L320 212 L300 332 H104Z','#D7A86E')+P('M84 222 L320 212 L318 230 L86 240Z','#C08A50')+U('买',5,'#C08A50',8)+
P('M164 214 L156 150 L178 150 L176 214Z','#FB8C00')+ln('M160 150 l-8 -16 M170 150 l6 -18','#43A047',5)+C(250,196,18,'#E53935')+C(278,206,14,'#7CB342')+C(222,206,12,'#FFC107')+
heart(200,282,16,'#E53935')+
R(318,230,56,80,4,'#FFFFFF')+ln('M326 248 H366 M326 262 H360 M326 276 H366','#B0BEC5',3)+tx(346,302,'$12',14,'#E53935')+U('买',3,'#C08A50',6)};
module.exports=S;
