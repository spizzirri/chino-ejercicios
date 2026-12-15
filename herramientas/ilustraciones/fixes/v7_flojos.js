// v7 – los 17 flojos restantes de la auditoría (口 要 四 跑 识 ya están en muestras6.js)
const K=require('./v7kit.js');const {lg,rg,shadow,spark,heart,cloud,sun,ground,floor,head,f,drop,ln,P,C,E,R,D,SK,SK2,star,fig,phead,bubble,qmark,excl}=K;
const S={};
const room=(y,fl,fl2)=>R(0,y,400,400-y,0,fl||'#E8C9A0')+'<path d="M0 '+y+' H400" stroke="'+(fl2||'#D2AE7E')+'" stroke-width="6"/>';
function cat(x,y,r,c,c2,o){o=o||{};let s='';const X=a=>f(x+a*r),Y=b=>f(y+b*r);
 s+='<path d="M'+X(-0.88)+' '+Y(-0.3)+' L'+X(-0.72)+' '+Y(-1.22)+' L'+X(-0.12)+' '+Y(-0.86)+'Z M'+X(0.88)+' '+Y(-0.3)+' L'+X(0.72)+' '+Y(-1.22)+' L'+X(0.12)+' '+Y(-0.86)+'Z" fill="'+c+'"/>';
 s+=P('M'+X(-0.74)+' '+Y(-0.42)+' L'+X(-0.66)+' '+Y(-1.0)+' L'+X(-0.3)+' '+Y(-0.8)+'Z M'+X(0.74)+' '+Y(-0.42)+' L'+X(0.66)+' '+Y(-1.0)+' L'+X(0.3)+' '+Y(-0.8)+'Z','#FFB3C1');
 s+=E(x,y,r*1.04,r*0.94,c)+E(x,+Y(0.38),r*0.5,r*0.34,c2);
 s+=C(+X(-0.4),+Y(-0.08),r*0.2,'#fff')+C(+X(-0.4),+Y(-0.06),r*0.13,'#2b2b2b')+C(+X(-0.36),+Y(-0.12),r*0.05,'#fff')+C(+X(0.4),+Y(-0.08),r*0.2,'#fff')+C(+X(0.4),+Y(-0.06),r*0.13,'#2b2b2b')+C(+X(0.44),+Y(-0.12),r*0.05,'#fff');
 s+=P('M'+X(-0.1)+' '+Y(0.2)+' h'+f(r*0.2)+' l'+f(-r*0.1)+' '+f(r*0.11)+'Z','#F27A9B')+(o.o?E(x,+Y(0.5),r*0.1,r*0.13,'#8A2E3B'):ln('M'+X(-0.22)+' '+Y(0.36)+' q'+f(r*0.11)+' '+f(r*0.13)+' '+f(r*0.22)+' 0 q'+f(r*0.11)+' '+f(r*0.13)+' '+f(r*0.22)+' 0','#5a3030',r*0.05));
 s+=ln('M'+X(-0.5)+' '+Y(0.3)+' L'+X(-1.15)+' '+Y(0.2)+' M'+X(-0.5)+' '+Y(0.42)+' L'+X(-1.12)+' '+Y(0.48)+' M'+X(0.5)+' '+Y(0.3)+' L'+X(1.15)+' '+Y(0.2)+' M'+X(0.5)+' '+Y(0.42)+' L'+X(1.12)+' '+Y(0.48),'#6b5a50',1.6,.8);
 return s;}
const balloon=(x,y,r,c)=>E(x,y,r,r*1.15,c)+E(x-r*0.35,y-r*0.4,r*0.22,r*0.32,'#fff',.45)+P('M'+f(x-4)+' '+f(y+r*1.15)+' h8 l-4 6Z',c);
// 么 – un gatito curioso inclina la cabeza ante una mariposa de juguete: ¿qué es eso? (丿 = la varita, ㄥ = la cola, 丶 = la pata)
S['么']={bg:['#FFF0F6','#F9CCE0'],art:room(296,'#F2D7E2','#E2B8C8')+shadow(290,300,60,.18)+
ln('M96 210 L190 82','#8B5A33',5)+ln('M190 82 Q206 70 214 96','#666',1.5)+'<g transform="rotate(-10 216 104)">'+E(206,100,12,8,'#B388FF')+E(226,100,12,8,'#B388FF')+E(208,112,8,6,'#8E6CC9')+E(224,112,8,6,'#8E6CC9')+R(214,94,4,22,2,'#4A3A5A')+'</g>'+
R(0,196,104,24,10,'#4A7FC1')+C(98,208,12,SK)+
D(lg('mc','#F6B26B','#E08A3C'))+ln('M258 272 C200 286 160 280 150 262','#F4A261',16)+E(300,232,46,56,'url(#mc)')+E(300,246,24,32,'#FFE3C2')+ln('M266 290 L262 300 M300 292 L300 300','#F4A261',14)+
'<g transform="rotate(-16 300 124)">'+cat(300,124,38,'#F4A261','#FFE3C2',{o:true})+'</g>'+qmark(352,56,20,'#E63946')+qmark(250,40,14,'#FF6B8B')};
// 怎 ¿cómo? – una persona se rasca la cabeza ante un mueble para armar (乍 = las tablas) con el manual (心 = las piezas sueltas)
S['怎']={bg:['#EEF4FF','#C7D8F5'],art:room(300)+shadow(200,304,150,.18)+
D(lg('zw','#E0B07A','#B9824A'))+R(150,100,132,18,4,'url(#zw)')+R(182,118,16,110,3,'url(#zw)')+R(200,144,62,14,3,'url(#zw)')+R(200,178,62,14,3,'url(#zw)')+
R(100,236,30,60,4,'url(#zw)')+R(140,250,100,16,4,'url(#zw)')+R(210,240,20,30,4,'url(#zw)')+C(118,250,3,'#7A4A26')+C(178,258,3,'#7A4A26')+C(270,226,3,'#888')+C(280,240,3,'#888')+
P('M40 268 L96 262 L96 296 L40 300Z','#fff')+P('M96 262 L150 270 L148 302 L96 296Z','#F3F3F3')+ln('M50 276 h34 M50 284 h30 M106 276 h30 M106 284 h34','#9AA4AE',2)+
fig({h:[334,108],r:22,sh:[332,150],hp:[330,240],sw:28,shirt:'#E76F51',
 la:[[300,196],[296,232]],ra:[[364,124],[352,94]],ll:[[322,272],[318,298]],rl:[[342,272],[348,298]],
 ho:{style:'short',hair:'#3A2A20',eyes:'open',mouth:'o',brows:'sad'}})+qmark(300,64,20,'#E63946')+qmark(372,52,14,'#E63946')};
// 样 forma – galletitas de distintas formas en la bandeja: 木 es un hombrecito de jengibre y 羊 un arbolito de navidad
S['样']={bg:['#FFF4E4','#F5D8B0'],art:
R(30,24,340,350,22,'#C9CED6')+R(40,34,320,330,16,'#DDE2E8')+
D(lg('gb','#C8854A','#A0602E'))+
C(134,48,24,'url(#gb)')+P('M118 70 L150 70 L176 148 L170 166 L150 158 L148 210 L172 300 L148 306 L134 240 L120 306 L96 300 L120 210 L118 158 L96 166 L80 148Z','url(#gb)')+
ln('M120 40 h4 M144 40 h4','#fff',4)+ln('M126 56 q8 6 16 0','#fff',3)+C(134,120,4,'#E63946')+C(134,180,4,'#3FB24E')+ln('M84 150 q6 6 12 0 M152 150 q6 6 12 0 M104 296 q6 -6 12 0 M152 296 q6 -6 12 0','#fff',3)+
star(234,72,22,'#FFD23F')+P('M234 108 L300 156 L270 156 L320 210 L286 210 L330 260 L138 260 L182 210 L148 210 L198 156 L168 156Z','#3FB24E')+R(220,258,28,56,4,'#A0602E')+
C(200,180,6,'#E63946')+C(262,204,6,'#FFD23F')+C(220,236,6,'#4FC3F7')+C(290,236,6,'#E63946')+C(250,150,6,'#4FC3F7')+
C(330,320,22,'#E8B26B')+C(330,320,15,'#FF8FAB')+heart(68,326,14,'#E8B26B')+'<path d="M300 56 l10 30 l-30 -18 h36 l-30 18Z" fill="none" stroke="#9AA4AE" stroke-width="4" stroke-linejoin="round"/>'};
// 漂 lindo – una chica (氵) se arregla frente al tocador (票: 西 = el espejo, 示 = la mesa y sus patas)
S['漂']={bg:['#FFF0F5','#F7C6D9'],art:room(312,'#F3D3DE','#E2B8C8')+shadow(84,316,40,.18)+shadow(232,316,90,.18)+
D(lg('vw','#FFFFFF','#F3E5EC'))+E(222,128,78,62,'#E0A93B')+E(222,128,70,54,'#D8F0FF')+E(196,100,14,26,'#fff',.6)+spark(250,108,10,'#fff')+spark(270,150,6,'#fff')+
R(140,214,180,24,6,'url(#vw)')+R(150,238,160,40,6,'#F7D4E2')+ln('M186 238 V278','#E2B8C8',2)+C(214,258,4,'#C2185B')+ln('M168 278 L160 312 M300 278 L308 312','#C9A0B4',8)+
R(256,198,12,18,3,'#E63966')+R(276,196,16,20,6,'#B388FF')+C(284,192,5,'#fff')+
fig({h:[72,108],r:22,sh:[80,150],hp:[86,240],sw:28,shirt:'#FF8FAB',dress:'#E63966',hem:46,
 la:[[48,190],[52,224]],ra:[[112,130],[96,100]],ll:[[78,290],[74,310]],rl:[[96,290],[100,310]],shoes:'#880E4F',
 ho:{style:'long',hair:'#7A4A26',eyes:'smile',mouth:'smile'}})+C(56,90,8,'#FF4D6D')+C(56,90,3,'#FFD23F')+spark(30,60,8,'#FFD23F')+spark(118,70,6,'#FFD23F')};
// 多 mucho – un montón de globos de colores (los dos 夕 se pierden entre ellos) que sostiene un nene
S['多']={bg:['#E8F6FF','#BDE2F7'],art:ground(328)+cloud(340,40,.4)+shadow(320,332,30,.18)+
ln('M300 206 L110 70 M300 206 L170 50 M300 206 L230 80 M300 206 L90 160 M300 206 L150 140 M300 206 L200 190 M300 206 L250 130 M300 206 L120 250 M300 206 L180 260 M300 206 L80 110 M300 206 L280 60','#888',1.4,.7)+
balloon(110,70,22,'#E63946')+balloon(170,50,24,'#FFD23F')+balloon(230,80,22,'#4FC3F7')+balloon(90,160,22,'#8E6CC9')+balloon(150,140,24,'#3FB24E')+balloon(200,190,22,'#FF7A9A')+balloon(250,130,22,'#F4A261')+
balloon(120,250,22,'#4FC3F7')+balloon(180,260,20,'#E63946')+balloon(80,110,18,'#F4A261')+balloon(280,60,20,'#3FB24E')+balloon(60,210,18,'#FFD23F')+balloon(240,240,18,'#8E6CC9')+
fig({h:[322,238],r:22,sh:[322,276],hp:[322,318],sw:22,shirt:'#FFB703',pants:'#3B5BA5',short:true,aw:10,lw:12,
 la:[[300,250],[300,210]],ra:[[346,296],[350,316]],ll:[[314,326],[312,332]],rl:[[330,326],[334,332]],
 ho:{style:'kid',hair:'#3A2A20',eyes:'smile',mouth:'grin'}})};
// 见 ver – una persona mira con binoculares un pajarito (冂 = su cuerpo, 儿 = sus piernas)
S['见']={bg:['#EAF8EA','#BFE6B4'],art:ground(312)+cloud(80,60,.4)+shadow(170,316,70,.18)+
R(338,120,14,192,5,'#8B5A33')+C(345,100,40,'#5DBB4F')+C(318,128,26,'#6CC95C')+C(366,132,24,'#4FAE45')+
E(330,70,14,10,'#4FC3F7')+C(340,64,7,'#4FC3F7')+P('M346 64 l8 2 l-8 3Z','#FFB703')+C(342,62,1.6,'#222')+
fig({h:[196,52],r:24,sh:[196,100],hp:[196,212],sw:44,shirt:'#E9C46A',pants:'#3B5BA5',
 la:[[160,108],[196,58]],ra:[[236,108],[226,58]],ll:[[150,262],[100,306]],rl:[[206,262],[208,306]],
 ho:{style:'short',hair:'#3A2A20',eyes:'open',mouth:'grin'}})+
R(194,40,16,24,6,'#333')+R(214,40,16,24,6,'#333')+C(202,44,5,'#7FD6FF')+C(222,44,5,'#7FD6FF')+R(207,46,10,8,2,'#555')+ln('M236 50 L300 64','#fff',2,.6)};
// 懂 entender – un alumno (忄: el vertical es su cuerpo, los puntos sus brazos) dice "¡ajá!" ante el pizarrón resuelto (董)
S['懂']={bg:['#FFF6E0','#F7DDA8'],art:room(322)+shadow(124,326,32,.18)+
R(146,52,184,262,10,'#8B5A33')+R(156,62,164,242,4,'#2E7D57')+ln('M300 250 l14 14 l26 -34','#B9F6CA',7)+ln('M170 80 h30 M170 96 h44 M176 280 h40','#E8F5E9',3,.6)+
fig({h:[122,36],r:18,sh:[122,74],hp:[122,214],sw:22,shirt:'#4A90D9',pants:'#3B3F5C',
 la:[[94,140],[88,204]],ra:[[148,90],[150,146]],ll:[[114,268],[112,318]],rl:[[132,268],[136,318]],
 ho:{style:'kid',hair:'#3A2A20',eyes:'wide',mouth:'grin'}})+excl(70,40,14,'#E63946')+spark(90,20,7,'#FFD23F')+star(160,30,8,'#FFD23F')};
// 了 terminado – un nene salta de alegría al terminar su torre de bloques (el 一 de arriba son sus brazos, el gancho su cuerpo y pierna)
S['了']={bg:['#EAF8EA','#C5E8BD'],art:room(300,'#E3D5B8','#CDB98F')+shadow(190,304,40,.16)+shadow(292,304,46,.18)+
R(256,250,72,48,4,'#E63946')+R(264,206,56,44,4,'#4FC3F7')+R(272,166,40,40,4,'#FFD23F')+ln('M292 166 V120','#8B5A33',4)+P('M292 120 L320 130 L292 142Z','#3FB24E')+
C(340,60,22,'#3FB24E')+ln('M330 60 l8 8 l14 -16','#fff',5)+
fig({h:[200,50],r:26,sh:[196,100],hp:[190,190],sw:30,shirt:'#FF9F43',pants:'#3B5BA5',short:true,
 la:[[150,94],[118,84]],ra:[[240,94],[268,88]],ll:[[184,240],[186,286]],rl:[[204,232],[226,262]],
 ho:{style:'kid',hair:'#5A3A26',eyes:'smile',mouth:'grin'}})+
R(60,40,8,14,2,'#E63946')+R(100,130,8,14,2,'#4FC3F7',null)+R(330,120,8,14,2,'#FFD23F')+R(70,190,8,14,2,'#8E6CC9')+R(350,200,8,14,2,'#E63946')+spark(130,40,7,'#FFD23F')};
// 吧 ¡vamos! – un chico (巴: la caja es su torso, el gancho el piso) señala la salida y su globo (口) dice "¡vamos!"
S['吧']={bg:['#FFF4E0','#F6D7A8'],art:room(292)+shadow(240,296,56,.18)+
R(330,90,58,202,6,'#8B5A33')+R(338,98,42,194,3,'#C98B52')+C(346,200,4,'#FFD23F')+
E(110,186,58,52,'#fff')+P('M150 214 L182 230 L160 200Z','#fff')+P('M86 186 h34 v-12 l22 20 l-22 20 v-12 h-34Z','#3FB24E',.9)+
fig({h:[236,66],r:24,sh:[234,116],hp:[232,200],sw:42,shirt:'#E76F51',pants:'#3B3F5C',
 la:[[186,150],[184,190]],ra:[[290,108],[326,96]],ll:[[216,248],[212,286]],rl:[[250,248],[256,286]],
 ho:{style:'short',hair:'#3A2A20',eyes:'smile',mouth:'grin'}})+ln('M326 96 l14 -2','#FFD7B5',6)};
// 今 hoy – un calendario colgado de su clavo (人 = el hilo) con el día de hoy marcado
S['今']={bg:['#FFF8E7','#F8E1B0'],art:sun(60,60,22)+shadow(204,368,140,.14)+
C(190,62,7,'#888')+R(60,200,288,160,10,'#fff')+R(60,200,288,40,10,'#E63946')+R(60,226,288,14,0,'#E63946')+
C(110,200,6,'#555')+C(200,200,6,'#555')+C(296,200,6,'#555')+
(function(){let s='';for(let r=0;r<4;r++)for(let c=0;c<7;c++){const x=78+c*38,y=254+r*24;s+=R(x,y,28,18,3,(r==2&&c==5)?'#FFE3E6':'#EEF1F5');}return s;})()+
'<circle cx="282" cy="311" r="20" fill="none" stroke="#E63946" stroke-width="5"/>'+star(282,311,7,'#E63946')+C(190,178,8,'#E63946')};
// 里 dentro – un gatito adentro de una caja (日 = el frente de la caja) sobre una mesita (土: tabla, pata y piso)
S['里']={bg:['#EEF6FF','#C9DDF2'],art:room(290)+shadow(200,294,120,.16)+
D(lg('bx','#D9A066','#B07A42'))+R(146,236,110,8,3,'#8B5A33')+ln('M192 240 V290','#8B5A33',8)+
'<g>'+cat(196,64,30,'#9AA4AE','#E6EAEE')+'</g>'+E(176,94,9,6,'#9AA4AE')+E(216,94,9,6,'#9AA4AE')+
R(114,92,172,142,6,'url(#bx)')+P('M114 92 L84 70 L150 70 L170 92Z','#C78E52')+P('M286 92 L316 70 L250 70 L230 92Z','#C78E52')+R(186,92,26,142,0,'#E9C99A',.6)+E(176,98,9,6,'#9AA4AE')+E(216,98,9,6,'#9AA4AE')};
// 时 hora – un reloj de pie (日: esfera y péndulo) y un señor (寸: el vertical es su cuerpo, el horizontal su brazo que señala)
S['时']={bg:['#EEF4FF','#C9D9F2'],art:room(308)+shadow(124,312,40,.18)+shadow(252,312,46,.18)+
D(lg('cw','#A86F44','#7A4A26'))+P('M86 98 Q123 70 160 98Z','url(#cw)')+R(86,96,74,212,6,'url(#cw)')+C(124,145,22,'#FFF8E7')+ln('M124 145 V130 M124 145 L136 150','#333',3)+
R(100,192,48,66,4,'#5E3A24')+ln('M124 196 V236','#E0A93B',3)+C(124,242,8,'#E0A93B')+
fig({h:[270,46],r:22,sh:[254,92],hp:[248,212],sw:30,shirt:'#457B9D',pants:'#3B3F5C',
 la:[[212,140],[172,150]],ra:[[284,150],[272,196]],ll:[[240,262],[236,302]],rl:[[258,262],[264,302]],
 prof:-1,pho:{three:true,eyes:'open',mouth:'smile',hair:'#555',glasses:'#333'}})+C(202,216,9,'#E0A93B')+C(202,216,6,'#FFF8E7')};
// 什 ¿qué? – un nene (亻) sacude un regalo misterioso: el 十 es la cinta del paquete
S['什']={bg:['#F4EEFF','#D9CCF5'],art:room(306,'#E5DAF0','#CDBEE0')+shadow(240,310,84,.18)+shadow(100,310,34,.18)+
D(lg('gf','#9C6ADE','#6F3FB8'))+R(160,100,160,206,10,'url(#gf)')+R(160,100,160,24,8,'#B388FF')+
E(214,82,24,14,'#E63946',null,-20)+E(256,82,24,14,'#E63946',null,20)+C(234,88,9,'#B71C1C')+
ln('M150 120 l-10 -6 M150 160 l-12 0 M330 120 l10 -6 M330 160 l12 0','#8E6CC9',4)+
fig({h:[96,66],r:22,sh:[110,108],hp:[118,222],sw:28,shirt:'#4FC3F7',pants:'#3B5BA5',
 la:[[136,150],[162,172]],ra:[[146,124],[164,136]],ll:[[110,266],[106,302]],rl:[[130,266],[134,302]],
 ho:{style:'kid',hair:'#3A2A20',eyes:'wide',mouth:'o'}})+qmark(60,40,16,'#E63946')+qmark(350,50,14,'#8E6CC9')};
// 同 mismo – dos gemelos idénticos, lado a lado y de la mano, frente a un arco (冂)
S['同']={bg:['#FFF0E6','#F8C9AE'],art:ground(306)+shadow(200,310,90,.18)+
D(lg('ar','#E9C46A','#C9A040'))+
fig({h:[166,64],r:22,sh:[164,112],hp:[164,220],sw:28,shirt:'#E63946',pants:'#3B5BA5',
 la:[[136,160],[132,206]],ra:[[188,166],[200,204]],ll:[[154,262],[150,300]],rl:[[174,262],[178,300]],
 ho:{style:'kid',hair:'#5A3A26',eyes:'smile',mouth:'grin'}})+
fig({h:[236,64],r:22,sh:[236,112],hp:[236,220],sw:28,shirt:'#E63946',pants:'#3B5BA5',
 la:[[212,166],[202,204]],ra:[[264,160],[268,206]],ll:[[226,262],[222,300]],rl:[[246,262],[250,300]],
 ho:{style:'kid',hair:'#5A3A26',eyes:'smile',mouth:'grin'}})+star(166,140,8,'#FFD23F')+star(236,140,8,'#FFD23F')+heart(200,40,9,'#FF6B8B')};
// 桌 mesa – una mesa completa con mantel (木: tabla, pata y patas) y un florero encima (日 = el florero, 卜 = la flor)
S['桌']={bg:['#FFF6E6','#F5DCB2'],art:room(320)+shadow(200,324,130,.2)+
ln('M94 236 L86 316 M300 236 L322 306 M192 236 V324','#8B5A33',10)+
P('M80 222 L316 222 L330 262 L66 262Z','#fff')+(function(){let s='';for(let i=0;i<8;i++)s+=R(68+i*33,230,16,30,0,'#E63946',.8);return s;})()+R(80,214,236,12,4,'#A86F44')+
D(lg('vs','#7FD1C7','#2A9D8F'))+P('M150 124 L240 124 L250 204 C250 212 244 214 236 214 L154 214 C146 214 140 212 140 204Z','url(#vs)')+E(170,160,8,30,'#fff',.4)+
ln('M190 124 V80','#3FA34D',5)+P('M196 100 C214 90 240 92 258 96 C240 104 216 106 196 100Z','#4CAF50')+C(190,66,16,'#FF6B81')+C(190,66,7,'#FFD23F')};
// 会 sé hacerlo – un nene anda en bici: 人 = su brazo al manubrio y la bufanda al viento, 云 = cuadro y pedal de la bici
S['会']={bg:['#E6F4FF','#B8DDF5'],art:R(0,316,400,84,0,'#C9CED6')+'<path d="M0 316 H400" stroke="#AEB4BE" stroke-width="5"/>'+cloud(330,50,.4)+shadow(206,320,120,.2)+
'<circle cx="140" cy="282" r="34" fill="none" stroke="#333" stroke-width="7"/><circle cx="276" cy="282" r="34" fill="none" stroke="#333" stroke-width="7"/>'+C(140,282,4,'#999')+C(276,282,4,'#999')+
ln('M140 282 L200 228 L276 282 M200 228 L210 270 L140 282 M276 282 L300 206 M290 204 H316 M200 228 L196 214','#E63946',6)+R(182,208,30,8,4,'#333')+
ln('M182 130 C150 140 110 170 80 220','#FFD23F',12)+
fig({h:[192,130],r:22,sh:[196,172],hp:[200,212],sw:26,shirt:'#4FC3F7',pants:'#3B5BA5',short:true,
 la:[[230,186],[300,204]],ra:[[236,190],[304,206]],ll:[[226,240],[212,272]],rl:[[218,238],[206,262]],
 ho:{style:'kid',hair:'#3A2A20',eyes:'smile',mouth:'grin'}})+ln('M30 250 H80 M20 280 H70','#fff',5,.8)};
// 还 devolver – una nena devuelve su libro en el buzón de la biblioteca (不); 辶 es el camino de baldosas
S['还']={bg:['#EEF6FF','#C9DDF2'],art:R(0,280,400,120,0,'#E0D3C0')+ln('M70 300 C160 296 260 296 330 304','#C9B79E',22)+shadow(240,286,80,.18)+shadow(80,292,36,.18)+
D(lg('rb','#4A7FC1','#2C5A94'))+R(164,104,146,178,12,'url(#rb)')+R(178,108,118,14,6,'#1B3E6B')+R(196,180,80,40,6,'#fff',.9)+ln('M206 192 h60 M206 204 h44','#4A7FC1',3)+
fig({h:[74,96],r:22,sh:[84,138],hp:[90,240],sw:26,shirt:'#FF8FAB',dress:'#E63966',hem:40,
 la:[[60,190],[58,230]],ra:[[124,120],[160,108]],ll:[[82,276],[80,290]],rl:[[100,276],[104,290]],shoes:'#880E4F',
 ho:{style:'pony',hair:'#7A4A26',eyes:'smile',mouth:'grin'}})+'<g transform="rotate(-14 172 98)">'+R(156,82,32,24,3,'#3FB24E')+R(158,84,4,20,1,'#fff',.6)+'</g>'};
module.exports=S;
