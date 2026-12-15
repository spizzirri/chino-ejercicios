// v7 pase 2 (C): objeto chico con fondo vacío -> escena completa (呢 啊 很 和 两 个 左 右 再 系 气 对)
const K=require('./v7kit.js');const {lg,rg,shadow,spark,heart,cloud,sun,ground,floor,head,f,drop,ln,P,C,E,R,D,SK,SK2,star,fig,phead,bubble,qmark,excl}=K;
const S={};
const room=(y,fl,fl2)=>R(0,y,400,400-y,0,fl||'#E8C9A0')+'<path d="M0 '+y+' H400" stroke="'+(fl2||'#D2AE7E')+'" stroke-width="6"/>';
const win=(x,y,w,h)=>R(x-6,y-6,w+12,h+12,6,'#fff')+R(x,y,w,h,3,'#BFE6FF')+ln('M'+(x+w/2)+' '+y+' V'+(y+h)+' M'+x+' '+(y+h/2)+' H'+(x+w),'#fff',5);
const shoe=(x,y,c)=>P('M'+x+' '+y+' q0 -18 14 -20 l14 0 q6 10 26 12 q10 2 10 8 v6 h-64Z',c)+R(x,y,64,6,3,'#fff');

// 呢 ¿y…? – “¿y la otra?”: el nene tiene la caja (口) con una sola zapatilla y busca la otra en el ropero (尼)
S['呢']={bg:['#FFF3E0','#F5D7B0'],art:room(306,'#D7B48A','#BF9563')+
R(176,84,150,222,6,'#8D6E63')+R(186,94,130,40,3,'#A1887F')+R(186,142,62,156,3,'#A1887F')+R(254,142,62,156,3,'#A1887F')+C(242,220,5,'#FFD54F')+C(260,220,5,'#FFD54F')+
R(196,108,30,22,3,'#90CAF9')+R(232,112,40,18,3,'#EF9A9A')+qmark(290,60,16,'#E53935')+
shadow(70,310,34,.2)+
fig({h:[64,92],r:20,sh:[66,132],hp:[68,234],sw:24,shirt:'#66BB6A',pants:'#3949AB',fdir:1,
 la:[[48,170],[78,188]],ra:[[90,166],[150,184]],ll:[[60,270],[56,302]],rl:[[78,270],[82,302]],ho:{style:'kid',hair:'#3A2A20',eyes:'open',mouth:'o',brows:'sad'}})+
P('M74 150 H158 L152 218 H80Z','#FFB74D')+R(70,140,92,14,3,'#FB8C00')+shoe(90,206,'#E53935')+qmark(30,40,12,'#E53935')};

// 啊 ¡ah! – la caja sorpresa: 可 = la caja (el horizontal = la tapa abierta), salta el payaso; 口 阝 = el nene que grita “¡ah!”
S['啊']={bg:['#FFFDE7','#FFE9A8'],art:room(312,'#FFCC80','#FFB74D')+
R(196,180,120,132,8,'#7E57C2')+R(196,180,120,20,6,'#9575CD')+star(256,250,18,'#FFD54F')+P('M196 180 L160 116 L176 110 L212 176Z','#9575CD')+
ln('M256 180 q-16 -10 0 -20 q16 -10 0 -20 q-16 -10 0 -20','#9E9E9E',6)+
P('M226 122 Q256 104 286 122 L278 136 H234Z','#EF5350')+C(256,84,26,'#FFF3E0')+C(256,90,7,'#E53935')+C(246,78,4,'#222')+C(266,78,4,'#222')+ln('M244 98 q12 10 24 0','#E53935',4)+
P('M232 66 L256 30 L280 66Z','#42A5F5')+C(256,30,6,'#FFD54F')+C(228,84,8,'#FF7043')+C(284,84,8,'#FF7043')+
shadow(66,316,34,.2)+
fig({h:[62,96],r:20,sh:[66,136],hp:[70,230],sw:24,shirt:'#29B6F6',pants:'#455A64',short:true,
 la:[[44,150],[32,118]],ra:[[90,152],[100,120]],ll:[[62,268],[56,308]],rl:[[80,268],[86,308]],ho:{style:'pony',hair:'#6D4C41',eyes:'wide',mouth:'o',brows:'up'}})+excl(110,54,12,'#E53935')+excl(126,72,10,'#E53935')};

// 很 muy – un helado muy, muy alto (艮 = las bochas apiladas y el cucurucho); 彳 = el banco de la heladería
S['很']={bg:['#FCE4EC','#F8BBD0'],art:room(312,'#F48FB1','#EC407A')+R(0,40,400,30,0,'#F06292')+ln('M0 70 q20 16 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0','#fff',6)+
R(60,180,90,12,5,'#8D6E63')+ln('M74 192 V312 M136 192 V312','#6D4C41',7)+
P('M208 196 L262 196 L236 300Z','#E0A458')+ln('M214 210 L252 250 M256 210 L226 260','#C68642',3)+
E(236,186,34,20,'#FFF59D')+E(232,160,32,20,'#A5D6A7')+E(238,134,30,20,'#F48FB1')+E(232,110,28,18,'#CE93D8')+E(236,88,26,16,'#80DEEA')+C(238,70,9,'#E53935')+
spark(290,80,10,'#fff')+spark(190,60,8,'#fff')+
shadow(340,316,32,.2)+
fig({h:[340,112],r:20,sh:[338,152],hp:[336,230],sw:24,shirt:'#7E57C2',pants:'#37474F',short:true,
 la:[[300,196],[256,232]],ra:[[358,190],[356,226]],ll:[[328,270],[322,310]],rl:[[346,270],[352,310]],ho:{style:'kid',hair:'#3A2A20',eyes:'wide',mouth:'grin'}})};

// 和 y, con – picnic: los dos amigos comparten la canasta (口) bajo el árbol (禾)
S['和']={bg:['#E6F6FF','#BFE3F5'],art:sun(330,40,14)+ground(290)+
R(138,110,16,200,4,'#8D6E63')+C(146,90,40,'#66BB6A')+C(110,120,26,'#4CAF50')+C(184,118,26,'#43A047')+
P('M30 330 L370 330 L340 296 L60 296Z','#EF9A9A')+ln('M90 296 L70 330 M150 296 L140 330 M220 296 L226 330 M290 296 L310 330','#fff',4,.7)+
R(206,170,104,90,10,'#C68642')+ln('M206 196 h104 M206 224 h104 M240 170 v90 M276 170 v90','#A0522D',3)+'<path d="M218 172 Q258 120 298 172" stroke="#A0522D" stroke-width="7" fill="none"/>'+
shadow(52,300,30,.2)+shadow(350,300,30,.2)+
fig({h:[50,108],r:19,sh:[52,146],hp:[54,214],sw:22,shirt:'#FF7043',pants:'#3949AB',short:true,
 la:[[34,180],[38,206]],ra:[[74,170],[96,182]],ll:[[46,250],[42,290]],rl:[[62,250],[66,290]],ho:{style:'kid',hair:'#3A2A20',eyes:'smile',mouth:'grin'}})+
fig({h:[350,108],r:19,sh:[350,146],hp:[350,214],sw:22,dress:'#AB47BC',hem:26,shirt:'#AB47BC',
 la:[[330,170],[314,200]],ra:[[368,180],[364,206]],ll:[[344,250],[340,290]],rl:[[358,250],[362,290]],ho:{style:'pony',hair:'#6D4C41',eyes:'smile',mouth:'grin'}})+
C(96,184,12,'#E53935')+E(312,204,14,9,'#FFCA28')};

// 两 dos (con clasificador) – dos ananás en el puesto del mercado (冂 = el puesto, 人人 = las coronas)
S['两']={bg:['#FFF8E1','#FFE0A3'],art:room(306,'#D7CCC8','#BCAAA4')+
R(110,90,172,18,6,'#8D6E63')+P('M96 108 H296 L284 132 H108Z','#EF5350')+ln('M126 108 l-4 24 M160 108 l-2 24 M196 108 v24 M232 108 l2 24 M268 108 l4 24','#fff',8)+
R(98,170,12,136,4,'#6D4C41')+R(282,170,12,136,4,'#6D4C41')+R(90,262,212,16,5,'#8D5B3A')+R(100,278,192,28,3,'#A1887F')+
E(150,232,30,36,'#FFB300')+E(240,232,30,36,'#FFB300')+ln('M130 216 l40 30 M170 216 l-40 30 M220 216 l40 30 M260 216 l-40 30','#E65100',3,.6)+
P('M150 198 L132 156 L146 168 L150 140 L156 168 L170 156Z','#43A047')+P('M240 198 L222 156 L236 168 L240 140 L246 168 L260 156Z','#43A047')+
R(160,286,72,16,4,'#fff')+C(180,294,4,'#E53935')+C(196,294,4,'#E53935')+shadow(196,310,110,.2)};

// 个 clasificador general – un nene bajo su paraguas en la lluvia (人 = la tela, el vertical = el mango)
S['个']={bg:['#DDEBF5','#AFC9DE'],art:cloud(70,40,.5,'#ECEFF1','#B0BEC5')+cloud(330,30,.4,'#ECEFF1','#B0BEC5')+ground(312,'#8FBF7A','#7AAE66')+
E(100,330,50,8,'#90CAF9',.7)+E(300,340,40,7,'#90CAF9',.7)+
P('M190 84 C130 96 84 150 74 218 Q100 200 128 216 Q150 196 180 214 Q204 196 228 214 Q260 196 290 214 Q318 198 340 210 C320 150 260 96 190 84Z','#E53935')+P('M190 84 C170 120 160 170 180 214 Q190 210 204 214 C214 170 210 120 190 84Z','#EF9A9A',.5)+
ln('M196 210 V310','#5D4037',6)+ln('M196 310 q0 12 -12 12','#5D4037',6)+
shadow(244,318,34,.2)+
fig({h:[244,240],r:18,sh:[244,276],hp:[246,316],sw:22,shirt:'#FFCA28',pants:'#1565C0',
 la:[[218,290],[202,300]],ra:[[264,296],[268,310]],ll:[[238,320],[234,322]],rl:[[254,320],[258,322]],ho:{style:'kid',hair:'#3A2A20',eyes:'smile',mouth:'smile'}})+
(function(){let s='';for(const [x,y] of [[40,120],[70,170],[30,250],[350,110],[370,180],[330,250],[60,60],[300,70]])s+=drop(x,y,7,'#64B5F6');return s;})()};

// 左 izquierda – la ciclista avisa que dobla a la izquierda (el brazo extendido = el horizontal, 工 = la bici)
S['左']={bg:['#E3F4FF','#BEDFF5'],art:cloud(330,50,.4)+'<path d="M0 300 H400 V400 H0Z" fill="#9E9E9E"/>'+ln('M0 350 H400','#fff',5)+'<path d="M0 296 H400" stroke="#7CB342" stroke-width="10"/>'+
R(40,120,14,180,4,'#78909C')+P('M10 70 H90 V120 H10Z','#1E88E5')+P('M24 95 L46 78 V88 H76 V102 H46 V112Z','#fff')+
shadow(230,302,90,.2)+
'<g fill="none" stroke="#263238" stroke-width="8">'+C(150,268,30,'none')+'<circle cx="150" cy="268" r="30"/><circle cx="296" cy="268" r="30"/></g>'+ln('M150 268 L206 216 H270 L296 268 M206 216 L210 280 L270 216','#E53935',8)+ln('M266 202 h24 M200 206 h22','#263238',7)+
fig({h:[298,104],r:20,sh:[292,146],hp:[262,206],sw:24,shirt:'#26A69A',pants:'#37474F',
 la:[[220,144],[140,144]],ra:[[300,180],[284,206]],ll:[[226,232],[214,280]],rl:[[240,224],[232,276]],prof:-1,pho:{hair:'#5D4037',eyes:'open',mouth:'smile'}})+
P('M282 92 Q298 70 318 92Z','#FFC107')};

// 右 derecha – el nene come con la mano derecha (el brazo = el horizontal) del tazón grande (口) sobre la mesa
S['右']={bg:['#FFF3E0','#F7D8B5'],art:room(310)+win(40,40,70,56)+
R(60,206,300,18,6,'#8D5B3A')+ln('M80 224 V310 M340 224 V310','#6D4C41',8)+shadow(200,312,140,.2)+
P('M150 214 Q150 300 206 304 Q262 300 262 214Z','#29B6F6')+E(206,214,56,12,'#fff')+E(206,214,50,9,'#FFF59D')+C(190,210,6,'#8BC34A')+C(222,212,6,'#FF7043')+ln('M160 240 h92','#fff',4,.6)+
fig({h:[318,104],r:21,sh:[318,148],hp:[318,214],sw:26,shirt:'#EF5350',pants:'#37474F',short:true,
 la:[[270,160],[214,150]],ra:[[346,180],[338,206]],ho:{style:'kid',hair:'#3A2A20',eyes:'smile',mouth:'grin'}})+
ln('M214 150 L200 200','#B0BEC5',5)+E(198,204,9,6,'#B0BEC5')};

// 再 otra vez – la máquina de peluches (冂 = la máquina, el vertical = el cable de la garra): ¡una vez más!
S['再']={bg:['#EDE7F6','#C9B8E8'],art:room(318,'#9575CD','#7E57C2')+
R(122,70,166,32,8,'#EC407A')+R(128,102,154,212,8,'#F8BBD0')+R(140,112,130,110,4,'#E1F5FE',.85)+
ln('M196 102 V180','#455A64',4)+ln('M180 184 L196 176 L212 184 M180 184 l-6 14 M212 184 l6 14','#455A64',5)+
C(160,206,14,'#FFB74D')+C(232,208,14,'#81C784')+C(200,212,12,'#F06292')+C(156,200,4,'#222')+C(166,200,4,'#222')+C(228,202,4,'#222')+C(238,202,4,'#222')+
R(70,222,260,20,6,'#AD1457')+C(110,232,7,'#FFD54F')+ln('M150 232 v-14','#37474F',5)+C(150,216,6,'#E53935')+R(150,250,60,40,4,'#4A148C')+
shadow(336,322,30,.2)+
fig({h:[340,150],r:20,sh:[338,190],hp:[336,256],sw:24,shirt:'#FFCA28',pants:'#1565C0',short:true,
 la:[[310,214],[296,230]],ra:[[358,220],[356,248]],ll:[[328,290],[324,316]],rl:[[346,290],[352,316]],prof:-1,pho:{hair:'#3A2A20',eyes:'wide',mouth:'grin'}})+
ln('M326 92 A26 26 0 1 1 362 120','#43A047',5)+P('M362 120 l-12 2 l8 -10Z','#43A047')};

// 系 relación – dos amigos unidos por la cinta con un moño (幺 = el moño, el vertical = la punta que cuelga)
S['系']={bg:['#FCE4EC','#F8C9D8'],art:ground(296,'#A5D6A7','#81C784')+
'<path d="M80 200 Q140 150 196 160 Q252 150 320 200" stroke="#EC407A" stroke-width="12" fill="none" stroke-linecap="round"/>'+
P('M196 160 C150 110 140 190 196 170Z','#F06292')+P('M200 160 C246 110 256 190 200 170Z','#F06292')+C(198,165,12,'#AD1457')+
'<path d="M196 176 C190 220 212 260 196 296" stroke="#EC407A" stroke-width="10" fill="none" stroke-linecap="round"/>'+'<path d="M200 176 C230 210 250 240 262 260" stroke="#EC407A" stroke-width="8" fill="none" stroke-linecap="round"/>'+
heart(196,74,16,'#EF5350')+heart(150,96,8,'#F48FB1')+heart(250,92,8,'#F48FB1')+
shadow(64,300,30,.2)+shadow(336,300,30,.2)+
fig({h:[60,150],r:19,sh:[62,188],hp:[64,250],sw:22,shirt:'#42A5F5',pants:'#37474F',short:true,
 la:[[48,220],[52,244]],ra:[[78,196],[84,200]],ll:[[56,276],[52,294]],rl:[[72,276],[76,294]],ho:{style:'kid',hair:'#3A2A20',eyes:'smile',mouth:'grin'}})+
fig({h:[340,150],r:19,sh:[338,188],hp:[336,250],sw:22,dress:'#FFB300',hem:26,shirt:'#FFB300',
 la:[[322,196],[316,200]],ra:[[352,220],[350,244]],ll:[[330,276],[326,294]],rl:[[346,276],[350,294]],ho:{style:'pony',hair:'#6D4C41',eyes:'smile',mouth:'grin'}})};

// 气 aire – un día de viento: la nena remonta un barrilete; los trazos son las ráfagas de aire
S['气']={bg:['#E1F5FE','#B3E5FC'],art:cloud(70,50,.36)+ground(300)+
ln('M110 90 q40 -20 70 0 M200 70 q30 -14 60 0 M240 130 q30 -12 60 0','#fff',6,.9)+
'<path d="M290 40 L340 70 L310 120 L262 86Z" fill="#FF7043"/>'+ln('M290 40 L310 120 M262 86 L340 70','#BF360C',3)+
ln('M310 120 Q300 160 312 190 Q324 220 300 240','#FFB300',3)+P('M300 160 l10 6 l-10 6Z','#E53935')+P('M312 196 l10 6 l-10 6Z','#43A047')+
ln('M310 120 Q200 200 82 232','#616161',2)+
R(350,190,14,110,4,'#8D6E63')+P('M332 160 Q380 150 384 200 Q350 210 332 196Z','#66BB6A')+
shadow(66,304,30,.2)+
fig({h:[60,212],r:19,sh:[62,250],hp:[64,296],sw:22,dress:'#AB47BC',hem:22,shirt:'#AB47BC',
 la:[[80,236],[84,230]],ra:[[46,270],[44,290]],ll:[[58,300],[56,304]],rl:[[70,300],[72,304]],ho:{style:'long',hair:'#5D4037',eyes:'smile',mouth:'grin'}})};

// 对 correcto – ¡bien!: la nena muestra su prueba con el ✓ grande y la estrella (寸 = la hoja con la marca, 又 = el pupitre)
S['对']={bg:['#E8F5E9','#BFE3C3'],art:room(312,'#C8E6C9','#A5D6A7')+R(250,30,130,70,6,'#2E7D32')+ln('M262 50 h60 M262 70 h40','#fff',3,.7)+
R(60,236,140,14,5,'#8D5B3A')+ln('M80 250 V312 M180 250 V312','#6D4C41',7)+
shadow(250,316,70,.2)+
'<g transform="rotate(4 252 186)">'+R(190,96,130,178,6,'#fff')+ln('M206 126 h70 M206 150 h80 M206 174 h60','#B0BEC5',4)+ln('M210 214 l24 24 l52 -64','#43A047',12)+star(296,118,14,'#FFC107')+'</g>'+
shadow(56,316,30,.2)+
fig({h:[50,110],r:20,sh:[54,150],hp:[56,226],sw:24,dress:'#EF5350',hem:28,shirt:'#EF5350',
 la:[[38,186],[44,224]],ra:[[96,130],[190,140]],ll:[[50,266],[46,310]],rl:[[64,266],[68,310]],ho:{style:'pony',hair:'#4A2F22',eyes:'smile',mouth:'grin'}})};
// 叫 llamar – la nena llama a su perro con el megáfono (口 = la boca del megáfono); 丩 = el farol del parque
S['叫']={bg:['#E6F6FF','#BDE2F5'],art:cloud(200,46,.4)+ground(300)+
R(270,70,14,236,4,'#546E7A')+R(258,60,38,16,6,'#37474F')+E(277,82,14,8,'#FFF59D')+'<path d="M206 120 Q214 196 272 180" stroke="#8D6E63" stroke-width="10" fill="none" stroke-linecap="round"/>'+E(206,118,14,10,'#66BB6A')+
P('M96 160 L160 128 L168 214 L100 196Z','#FF7043')+E(164,171,10,43,'#F4511E')+ln('M104 166 L104 192','#BF360C',4)+
ln('M186 150 q12 20 0 40 M204 138 q18 32 0 64','#FF7043',5,.8)+
shadow(56,304,30,.2)+
fig({h:[52,128],r:20,sh:[54,168],hp:[56,240],sw:24,shirt:'#5C6BC0',pants:'#37474F',
 la:[[70,200],[100,190]],ra:[[78,180],[100,170]],ll:[[48,272],[44,298]],rl:[[64,272],[68,298]],prof:1,pho:{hair:'#4A2F22',eyes:'open',mouth:'o',bun:1}})+
shadow(338,304,40,.2)+E(338,276,34,22,'#D7A86E')+C(366,248,18,'#D7A86E')+E(356,236,7,14,'#8D6E63',null,-20)+C(370,244,3,'#222')+E(382,252,5,4,'#3E2723')+ln('M312 286 v16 M330 290 v14 M350 290 v14 M364 286 v16','#C49358',7)+ln('M306 268 q-16 -14 -8 -30','#D7A86E',7)+
ln('M330 220 l-6 -12 M344 214 l0 -14','#FFB300',3)};
// 玩 jugar – en la plaza: el nene se tira del tobogán (元 = la plataforma, la escalera y el tobogán), 王 = el trepador con la pelota
S['玩']={bg:['#E3F4FF','#BDE0F7'],art:sun(350,40,14)+ground(300)+
ln('M100 116 H166 M100 178 H160','#FF7043',10)+ln('M128 110 V290 M96 110 V290 M168 110 V290','#E64A19',8)+
R(186,100,104,12,5,'#42A5F5')+R(178,160,124,12,5,'#42A5F5')+ln('M200 112 V300 M282 112 V160','#1E88E5',7)+ln('M196 186 L136 296 M212 186 L152 296','#1E88E5',5)+ln('M160 210 h40 M150 240 h40 M140 270 h40','#1E88E5',4)+
'<path d="M240 166 C256 230 268 290 330 236" stroke="#FFCA28" stroke-width="22" fill="none" stroke-linecap="round"/>'+'<path d="M240 166 C256 230 268 290 330 236" stroke="#FFB300" stroke-width="6" fill="none" opacity=".6"/>'+
C(70,286,16,'#E53935')+ln('M56 282 q14 -8 28 4','#fff',3)+shadow(240,304,110,.2)+
fig({h:[318,180],r:18,sh:[312,216],hp:[300,250],sw:22,shirt:'#66BB6A',pants:'#3949AB',short:true,
 la:[[290,206],[276,186]],ra:[[338,200],[352,176]],ll:[[320,262],[346,264]],rl:[[316,270],[342,276]],ho:{style:'kid',hair:'#3A2A20',eyes:'smile',mouth:'grin'}})};
module.exports=S;
