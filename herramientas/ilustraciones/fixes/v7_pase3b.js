// v7 pase 3 (B): rehechas desde cero – 吃 喝 买 能 喜 请 问 打 给 用 穿
const K=require('./v7kit.js');const {lg,rg,shadow,spark,heart,cloud,sun,ground,floor,head,f,drop,ln,P,C,E,R,D,SK,SK2,star,fig,phead,bubble,qmark,excl}=K;
const S={};
const room=(y,fl,fl2)=>R(0,y,400,400-y,0,fl||'#E8C9A0')+'<path d="M0 '+y+' H400" stroke="'+(fl2||'#D2AE7E')+'" stroke-width="6"/>';
const win=(x,y,w,h)=>R(x-6,y-6,w+12,h+12,6,'#fff')+R(x,y,w,h,3,'#BFE6FF')+ln('M'+(x+w/2)+' '+y+' V'+(y+h)+' M'+x+' '+(y+h/2)+' H'+(x+w),'#fff',5);
const tbl=(x1,x2,y,c)=>R(x1,y,x2-x1,16,6,c||'#A86F44')+R(x1+8,y+16,x2-x1-16,10,3,'#8D5B3A')+ln('M'+(x1+20)+' '+(y+26)+' V'+(y+100)+' M'+(x2-20)+' '+(y+26)+' V'+(y+100),'#6D4C41',9);

// 吃 comer – el nene sorbe un fideo larguísimo del tazón grande (口) con los palitos
S['吃']={bg:['#FFF3E0','#F7D2A8'],art:room(330)+win(40,30,72,56)+tbl(40,370,236)+
P('M66 184 Q66 240 112 240 Q158 240 158 184Z','#E53935')+E(112,184,46,10,'#FFF8E1')+E(112,184,40,7,'#FFE082')+ln('M80 192 q32 10 64 0','#fff',3,.6)+
ln('M100 182 q-6 -20 4 -34 M122 180 q-6 -20 4 -34','#fff',3,.6)+
shadow(112,244,50,.2)+
fig({h:[310,180],r:22,sh:[310,222],hp:[312,290],sw:28,shirt:'#42A5F5',pants:'#37474F',
 la:[[276,226],[266,198]],ra:[[338,232],[330,236]],prof:-1,pho:{hair:'#3A2A20',eyes:'smile',mouth:'o'}})+
ln('M266 196 L160 178 M268 200 L164 188','#8D6E63',4)+'<path d="M112 186 C150 120 230 150 296 194" stroke="#FFE082" stroke-width="5" fill="none"/>'};

// 喝 beber – la nena toma jugo con un sorbete largo del vaso enorme (曷)
S['喝']={bg:['#FFFDE7','#FFE9A0'],art:room(324,'#FFCC80','#FFB74D')+tbl(150,380,290,'#A1887F')+
D(lg('jg','#FFB74D','#F57C00'))+'<path d="M178 96 H282 L270 288 H190Z" fill="#E1F5FE" fill-opacity=".7" stroke="#B3E5FC" stroke-width="5"/>'+'<path d="M184 140 H276 L270 284 H190Z" fill="url(#jg)"/>'+C(210,180,6,'#fff',.5)+C(250,230,5,'#fff',.5)+C(230,260,4,'#fff',.5)+
C(262,104,16,'#FFEE58')+ln('M262 92 V116 M250 104 H274','#FBC02D',3)+
ln('M232 120 L232 60 Q232 44 216 44 L84 92','#E53935',7)+
shadow(52,328,28,.2)+
fig({h:[60,104],r:20,sh:[60,144],hp:[62,222],sw:24,dress:'#5C6BC0',hem:28,shirt:'#5C6BC0',
 la:[[86,170],[100,150]],ra:[[40,180],[44,214]],ll:[[54,268],[50,320]],rl:[[70,268],[74,320]],prof:1,pho:{hair:'#5D4037',eyes:'smile',mouth:'o',bun:1}})};

// 买 comprar – en la caja del súper: el mostrador (el horizontal largo), la registradora y el cliente con su bolsa llena
S['买']={bg:['#E8F5E9','#C1E3C3'],art:room(330,'#CFD8DC','#B0BEC5')+R(0,30,400,28,0,'#43A047')+ln('M0 58 q20 14 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0','#fff',6)+
R(20,110,90,8,3,'#8D6E63')+R(28,86,16,24,3,'#EF9A9A')+R(50,80,18,30,3,'#90CAF9')+R(74,90,24,20,8,'#FFE082')+
R(80,214,236,18,6,'#90A4AE')+R(90,232,216,98,4,'#B0BEC5')+ln('M110 250 h176','#90A4AE',4)+
R(96,150,74,64,8,'#455A64')+R(106,160,54,22,3,'#A5D6A7')+R(104,190,58,16,3,'#263238')+
P('M196 214 L204 150 H262 L270 214Z','#FFF3E0')+ln('M214 150 q16 -20 32 0','#A1887F',4)+C(216,146,10,'#EF5350')+P('M230 150 L238 120 L248 150Z','#43A047')+R(250,128,10,26,3,'#FFCA28')+
shadow(348,334,30,.2)+
fig({h:[348,140],r:20,sh:[348,180],hp:[348,256],sw:24,shirt:'#FF7043',pants:'#3949AB',
 la:[[320,200],[284,206]],ra:[[372,214],[368,250]],ll:[[340,296],[336,330]],rl:[[356,296],[360,330]],ho:{style:'short',hair:'#5D4037',eyes:'smile',mouth:'smile'}})+C(282,206,6,'#FFC107')};

// 能 poder – ¡puedo!: la nena levanta la pesa enorme sobre la cabeza
S['能']={bg:['#FFEBEE','#F6C1C8'],art:room(330,'#90A4AE','#78909C')+R(60,324,280,16,6,'#455A64')+
ln('M70 26 H330','#616161',8)+R(56,6,22,44,5,'#263238')+R(80,12,14,32,4,'#37474F')+R(322,6,22,44,5,'#263238')+R(306,12,14,32,4,'#37474F')+
shadow(200,334,70,.2)+
fig({h:[198,48],r:16,sh:[198,86],hp:[198,190],sw:30,shirt:'#E53935',pants:'#212121',short:true,aw:12,lw:16,
 la:[[150,70],[130,30]],ra:[[246,70],[266,30]],ll:[[150,258],[140,322]],rl:[[246,258],[256,322]],ho:{style:'pony',hair:'#4A2F22',eyes:'smile',mouth:'grin'}})+
star(40,120,10,'#FFC107')+star(360,130,10,'#FFC107')};

// 喜 alegría – dos chicos tocan el gran tambor rojo de fiesta (los 口 = el tambor y su soporte)
S['喜']={bg:['#FFF8E1','#FFDC9A'],art:room(330,'#E57373','#D32F2F')+ln('M0 40 Q100 70 200 40 T400 40','#795548',3)+
P('M40 44 l10 24 l10 -24Z','#FFC107')+P('M120 58 l10 24 l10 -24Z','#E53935')+P('M260 58 l10 24 l10 -24Z','#43A047')+P('M340 44 l10 24 l10 -24Z','#2196F3')+
ln('M150 240 L120 330 M246 240 L276 330 M198 240 V330','#6D4C41',9)+
E(198,150,82,26,'#FFE0B2')+R(116,150,164,90,0,'#D32F2F')+E(198,240,82,26,'#B71C1C')+E(198,150,82,26,'#FFE0B2')+ln('M120 170 Q198 186 276 170 M120 220 Q198 236 276 220','#FFC107',4)+C(130,195,5,'#FFC107')+C(266,195,5,'#FFC107')+
shadow(60,334,30,.2)+shadow(338,334,30,.2)+
fig({h:[58,150],r:20,sh:[60,190],hp:[62,262],sw:24,shirt:'#FFB300',pants:'#3949AB',short:true,
 la:[[84,170],[104,140]],ra:[[40,224],[44,256]],ll:[[54,298],[50,330]],rl:[[70,298],[74,330]],ho:{style:'kid',hair:'#3A2A20',eyes:'smile',mouth:'grin'}})+ln('M104 140 L136 128','#8D6E63',5)+C(138,127,6,'#E53935')+
fig({h:[340,150],r:20,sh:[338,190],hp:[336,262],sw:24,dress:'#26A69A',hem:28,shirt:'#26A69A',
 la:[[314,170],[294,140]],ra:[[358,224],[354,256]],ll:[[330,298],[326,330]],rl:[[346,298],[350,330]],ho:{style:'pony',hair:'#5D4037',eyes:'smile',mouth:'grin'}})+ln('M294 140 L262 128','#8D6E63',5)+C(260,127,6,'#E53935')+
ln('M140 110 l-8 -12 M256 110 l8 -12','#FF7043',3)};

// 请 por favor, invitar – el anfitrión invita a pasar: brazo extendido hacia la puerta abierta (月) con la alfombra de bienvenida
S['请']={bg:['#FFF3E0','#F6D6AE'],art:room(318)+R(160,60,180,14,4,'#8D6E63')+P('M166 74 H334 L320 150 H180Z','#EF5350')+ln('M196 74 l-4 76 M230 74 l-2 76 M264 74 v76 M298 74 l2 76','#fff',10)+ln('M180 150 H320','#C62828',5)+
R(190,196,96,122,4,'#5D4037')+R(198,204,80,114,2,'#FFE0B2')+P('M198 204 L240 216 V318 L198 318Z','#8D5B3A')+C(232,268,4,'#FFD54F')+R(214,236,48,30,3,'#FFF8E1',.6)+
R(180,318,120,12,5,'#E57373')+ln('M196 324 h88','#fff',2,.7)+
shadow(76,322,32,.2)+
fig({h:[74,118],r:20,sh:[78,160],hp:[80,240],sw:24,shirt:'#3949AB',pants:'#263238',tie:'#E53935',
 la:[[120,170],[170,176]],ra:[[58,196],[62,232]],ll:[[72,280],[68,318]],rl:[[88,280],[92,318]],prof:1,pho:{hair:'#3A2A20',eyes:'smile',mouth:'smile'}})+heart(120,76,9,'#EF5350')};

// 问 preguntar – en la ventanilla de informes (门 = la casilla, 口 = el cartel con “?”) el nene levanta la mano para preguntar
S['问']={bg:['#EDE7F6','#CDBEE7'],art:room(318,'#B39DDB','#9575CD')+
R(94,72,212,246,8,'#5C6BC0')+R(110,94,180,224,4,'#E8EAF6')+R(94,72,212,20,6,'#3949AB')+
R(150,160,100,86,8,'#FFCA28')+qmark(200,190,22,'#3949AB')+R(110,256,180,16,4,'#7986CB')+
shadow(340,322,30,.2)+
fig({h:[342,150],r:20,sh:[340,190],hp:[338,262],sw:24,shirt:'#FF7043',pants:'#37474F',short:true,
 la:[[314,160],[312,118]],ra:[[360,224],[356,256]],ll:[[330,296],[326,318]],rl:[[346,296],[350,318]],prof:-1,pho:{hair:'#3A2A20',eyes:'open',mouth:'o',brows:'up'}})+qmark(370,100,12,'#E53935')};

// 打 golpear – la carpintera clava un clavo gigante (丁) con el martillo; 扌 = su brazo
S['打']={bg:['#FBE9E7','#F2CBBE'],art:room(320,'#BCAAA4','#A1887F')+R(0,40,400,8,0,'#8D6E63')+ln('M330 48 v40 M360 48 v30','#757575',4)+R(322,88,16,20,3,'#FFB300')+
R(160,290,220,30,4,'#C68642')+ln('M170 300 h200','#A0522D',2,.5)+
R(196,150,120,16,5,'#B0BEC5')+P('M246 166 H266 L257 300Z','#90A4AE')+ln('M196 156 h120','#ECEFF1',3,.7)+ln('M252 170 L256 290','#ECEFF1',2,.6)+
ln('M104 152 L232 126','#8D6E63',10)+R(226,98,56,36,6,'#455A64')+ln('M214 150 l-14 6 M300 150 l14 6 M256 92 v-14','#FFC107',4)+
shadow(60,324,30,.2)+
fig({h:[56,110],r:20,sh:[60,150],hp:[62,232],sw:24,shirt:'#29B6F6',pants:'#455A64',
 la:[[84,124],[104,152]],ra:[[40,190],[44,226]],ll:[[54,274],[50,320]],rl:[[70,274],[74,320]],prof:1,pho:{hair:'#E65100',eyes:'open',mouth:'smile',bun:1}})+P('M34 100 Q56 74 80 100Z','#FFC107')};

// 给 dar – el nene le da el regalo (合 = moño y caja) a la abuela
S['给']={bg:['#FCE4EC','#F6C7D6'],art:room(322)+win(40,30,72,56)+
P('M196 222 C170 180 196 150 226 214Z','#FDD835')+P('M262 222 C290 180 262 150 232 214Z','#FDD835')+
R(176,222,108,90,6,'#EC407A')+R(176,222,108,18,4,'#F06292')+R(222,222,16,90,0,'#FDD835')+C(230,218,8,'#F9A825')+shadow(230,316,70,.2)+
shadow(52,326,30,.2)+
fig({h:[50,110],r:20,sh:[54,150],hp:[56,230],sw:24,shirt:'#42A5F5',pants:'#37474F',short:true,
 la:[[100,200],[176,262]],ra:[[34,190],[38,226]],ll:[[48,276],[44,322]],rl:[[64,276],[68,322]],ho:{style:'kid',hair:'#3A2A20',eyes:'smile',mouth:'grin'}})+
shadow(354,326,30,.2)+
fig({h:[356,226],r:19,sh:[354,262],hp:[354,304],sw:24,dress:'#8D6E63',hem:28,shirt:'#8D6E63',
 la:[[320,268],[284,262]],ra:[[372,286],[368,302]],ll:[[348,316],[344,322]],rl:[[362,316],[366,322]],ho:{style:'gray',eyes:'smile',mouth:'smile',glasses:'#5D4037'}})+C(356,204,8,'#E8E8EE')};

// 用 usar – la nena usa la computadora (用 = la pantalla con sus ventanas, la base = el teclado)
S['用']={bg:['#E3F2FD','#BBDEFB'],art:room(330,'#C8A97E','#A1887F')+win(300,30,70,56)+tbl(40,300,290)+
R(96,90,184,194,10,'#37474F')+R(106,100,164,170,4,'#81D4FA')+R(118,112,60,40,4,'#fff')+R(194,112,64,40,4,'#FFF59D')+R(118,166,60,40,4,'#C8E6C9')+R(194,166,64,40,4,'#FFCCBC')+R(118,220,140,36,4,'#fff',.8)+
R(160,276,60,12,3,'#455A64')+R(110,286,170,6,3,'#263238')+
shadow(340,334,30,.2)+R(318,260,54,10,4,'#5D4037')+ln('M324 270 V330 M366 270 V330','#5D4037',6)+
fig({h:[344,150],r:21,sh:[344,192],hp:[346,258],sw:26,shirt:'#AB47BC',pants:'#37474F',
 la:[[312,232],[272,286]],ra:[[368,230],[362,256]],ll:[[314,268],[312,326]],rl:[[326,270],[330,326]],prof:-1,pho:{hair:'#4A2F22',eyes:'open',mouth:'smile',bun:1}})};

// 穿 ponerse – el nene se pone la campera frente al ropero (穴 = el techo del ropero, 牙 = la percha y la campera)
S['穿']={bg:['#E0F2F1','#B2DFDB'],art:room(322,'#BCAAA4','#A1887F')+
R(100,92,190,230,6,'#8D6E63')+P('M90 100 L196 56 L300 100Z','#6D4C41')+R(110,110,170,206,3,'#A1887F')+ln('M120 160 H270','#5D4037',5)+
ln('M196 160 V176 M160 196 L196 176 L232 196','#ECEFF1',4)+
P('M170 196 H222 L250 300 H142Z','#7E57C2')+ln('M170 196 Q196 214 222 196','#5E35B1',4)+
shadow(340,326,30,.2)+
fig({h:[340,140],r:20,sh:[340,180],hp:[340,252],sw:24,shirt:'#26A69A',pants:'#37474F',sleeve:'#26A69A',
 la:[[314,206],[302,232]],ra:[[366,204],[372,238]],ll:[[332,290],[328,322]],rl:[[348,290],[352,322]],ho:{style:'kid',hair:'#3A2A20',eyes:'smile',mouth:'grin'}})+
ln('M320 185 L314 206 L302 232','#FF7043',14)+P('M322 176 L342 180 L342 258 L316 258Z','#FF7043')+C(334,206,3,'#fff')+C(334,230,3,'#fff')+P('M354 180 Q380 220 376 280 L360 280 L356 190Z','#FF7043',.85)};
module.exports=S;
