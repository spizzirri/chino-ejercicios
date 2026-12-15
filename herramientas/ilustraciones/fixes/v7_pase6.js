// v7 pase 6: pulido de 想 吃 帮 打 爱
const K=require('./v7k4.js');const {shadow,spark,heart,cloud,sun,ground,f,drop,ln,P,C,E,R,D,lg,rg,star,U,room,head,fig}=K;
const S={};
const SKN='#FFD7B5',SKD='#E8A878';
const tx=(x,y,s,sz,c)=>'<text x="'+x+'" y="'+y+'" font-family="Arial, sans-serif" font-size="'+sz+'" font-weight="bold" fill="'+c+'" text-anchor="middle">'+s+'</text>';

// 想 extrañar – el nene grande, de cuerpo entero, apoya la mano en el mentón y su globo de pensamiento muestra su casa: 木 es el árbol del jardín, 目 la ventana de la casa y 心 el corazón rojo que la extraña
S['想']={bg:['#EDE7F6','#D1C4E9'],art:room(340,'#B39DDB','#9575CD')+shadow(50,342,44,.25)+
C(98,124,7,'#fff')+C(110,100,10,'#fff')+
[[130,120,52],[205,92,56],[282,116,54],[314,172,44],[272,226,50],[190,230,48],[128,196,48],[212,160,90]].map(([x,y,r])=>C(x,y,r,'#FFFFFF')).join('')+
[[130,120,52],[205,92,56],[282,116,54],[314,172,44]].map(([x,y,r])=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="#B39DDB" stroke-width="3"/>').join('')+
C(212,160,88,'#FFFFFF')+
R(60,60,0,0,0,'#000',0)+
C(146,118,50,'#43A047')+C(112,138,32,'#66BB6A')+C(176,132,34,'#66BB6A')+U('想',1,'#8D6E63',26)+U('想',2,'#8D6E63',18)+U('想',0,'#8D6E63',14)+
P('M178 104 L242 52 L306 104Z','#E57373')+R(190,102,106,138,0,'#FFE0B2')+R(204,106,72,114,4,'#81D4FA')+
U('想',4,'#8D6E63',9)+U('想',5,'#8D6E63',9)+U('想',6,'#6D4C41',6)+U('想',7,'#6D4C41',6)+U('想',8,'#6D4C41',6)+
R(214,116,50,8,2,'#FFF',.0)+R(284,196,8,0,0,'#000',0)+R(230,222,26,18,0,'#FFF',.0)+
sun(310,76,12,'#FFC107')+
'<path d="M200 332 C120 292 108 250 150 246 C176 244 190 262 200 274 C210 262 224 244 250 246 C292 250 282 292 200 332Z" fill="#E53935"/>'+
'<path d="M150 252 C128 258 130 280 150 296" stroke="#EF9A9A" stroke-width="6" fill="none" stroke-linecap="round"/>'+
U('想',10,'#B71C1C',8)+U('想',9,'#EF5350',10)+U('想',11,'#EF5350',8)+U('想',12,'#EF5350',10)+
fig({h:[48,158],r:40,sh:[48,214],hp:[48,292],sw:42,shirt:'#FFB300',pants:'#37474F',short:true,la:[[88,252],[70,206]],ra:[[10,254],[16,282]],ll:[[38,318],[36,336]],rl:[[60,318],[62,336]],ho:{style:'kid',hair:'#3E2723',eyes:'open',mouth:'sad'}})};

// 吃 comer – primer plano de mesa: el gancho es el tazón de fideos humeante, el trazo diagonal es un palito negro y a su lado hay otro igual: juntos levantan un dumpling; el 口 es la tacita de salsa; el nene, de perfil y grande, abre la boca a la derecha
S['吃']={bg:['#FFF3E0','#FFE0B2'],art:R(0,0,400,400,0,'#FFE0B2')+ln('M0 70 H400','#FFCC80',3)+
fig({h:[340,128],r:38,sh:[338,190],hp:[340,330],sw:46,shirt:'#E53935',pants:'#37474F',la:[[286,214],[216,126]],ra:[[386,250],[376,290]],ll:[[326,380],[326,390]],rl:[[352,380],[352,390]],prof:-1,pho:{hair:'#212121',eyes:'smile',mouth:'open'}})+
R(0,268,400,132,0,'#A86F44')+R(0,262,400,12,4,'#C98B52')+shadow(254,306,110,.3)+
'<path d="M172 204 Q184 306 252 308 Q326 304 336 236 Z" fill="#1E88E5"/>'+ln('M190 270 Q252 294 326 258','#90CAF9',5)+'<path d="M172 204 Q252 168 336 236 Q260 232 172 204Z" fill="#FFFFFF"/>'+
E(254,216,82,18,'#FFE9B8')+ln('M200 216 q14 -14 28 0 t28 0 t28 0 t28 0','#FFCA28',6)+C(304,212,9,'#E53935')+E(222,208,12,7,'#66BB6A')+
E(160,236,22,16,'#FFF3D6',.0)+
P('M64 168 L152 164 L146 250 Q106 262 70 250Z','#ECEFF1')+'<path d="M150 190 q26 4 20 32 q-4 20 -22 20" stroke="#ECEFF1" stroke-width="9" fill="none"/>'+E(108,168,44,9,'#8D6E63')+
ln('M92 146 q-8 -18 4 -34 M122 146 q-8 -18 4 -34','#fff',5,.9)+
'<g transform="translate(20 6)">'+U('吃',3,'#212121',11)+'</g>'+U('吃',3,'#212121',11)+ln('M166 170 L156 196','#212121',11)+'<path d="M186 176 L176 202" stroke="#212121" stroke-width="11" stroke-linecap="round"/>'+
E(168,194,22,18,'#FFF3D6')+'<path d="M148 196 q20 -30 40 0Z" fill="#FFF3D6"/>'+ln('M152 194 q16 8 32 0','#E0C080',3)+
C(214,126,13,SKN)};

// 帮 ayudar – el nene y la abuela llevan juntos la caja pesada: él la sostiene de un lado y ella del otro; 巾 es la caja con su cinta, 丰 es el árbol del parque y 阝 el farol
S['帮']={bg:['#E1F5FE','#B3E5FC'],art:sun(344,52,24,'#FFB74D')+cloud(270,40,.5,'#fff')+R(0,336,400,64,0,'#9CCC65')+R(0,336,400,10,4,'#7CB342')+R(0,346,400,54,0,'#B0BEC5')+
C(140,100,62,'#66BB6A')+C(100,130,36,'#81C784')+C(184,128,38,'#81C784')+U('帮',3,'#8D6E63',22)+U('帮',0,'#6D4C41',10)+U('帮',1,'#6D4C41',10)+U('帮',2,'#6D4C41',10)+
U('帮',5,'#546E7A',10)+U('帮',4,'#546E7A',9)+C(228,94,12,'#FFF59D')+
shadow(200,346,150,.25)+
fig({h:[60,150],r:28,sh:[64,196],hp:[70,290],sw:34,shirt:'#1E88E5',pants:'#37474F',la:[[100,248],[140,270]],ra:[[34,238],[30,262]],ll:[[62,322],[58,344]],rl:[[84,320],[90,344]],ho:{style:'kid',hair:'#3E2723',eyes:'open',mouth:'grin'}})+
fig({h:[336,148],r:30,sh:[334,196],hp:[330,290],sw:38,dress:'#8E24AA',hem:34,shirt:'#8E24AA',la:[[300,250],[262,272]],ra:[[366,240],[372,270]],ll:[[322,322],[320,344]],rl:[[344,322],[348,344]],ho:{style:'gray',hair:'#E0E0E0',eyes:'smile',mouth:'smile',glasses:true}})+
R(134,236,136,98,6,'#C68642')+R(134,236,136,16,4,'#D7A86E')+ln('M202 236 V334','#A0702F',3)+
U('帮',6,'#8D5B3A',9)+U('帮',7,'#8D5B3A',9)+U('帮',8,'#F5E6C8',14)+R(214,282,44,26,3,'#FFFFFF')+heart(236,296,7,'#E53935')+
C(140,270,12,SKN)+C(262,272,12,SKN)+
heart(200,170,12,'#E91E63')};

// 打 golpear – ¡PAM! el martillo es de verdad: 丁 es el martillo (el horizontal es la cabeza, el vertical con el gancho, el mango). Con su cara golpea la cabeza del clavo, que es el trazo horizontal de 扌, clavado en el poste
S['打']={bg:['#FBE9E7','#FFCCBC'],art:R(0,0,400,400,0,'#D7CCC8',.3)+R(0,320,400,80,0,'#C68642')+ln('M0 352 H400 M0 382 H400','#A0522D',3,.6)+shadow(140,322,110,.3)+
U('打',1,'#D7A86E',44)+U('打',1,'#C08A50',4)+ln('M128 100 q-4 40 4 80 M154 120 q-2 40 4 70','#B07838',3,.7)+
U('打',2,'#A1887F',16)+
U('打',0,'#B0BEC5',14)+C(184,146,14,'#CFD8DC')+C(184,146,14,'none')+
fig({h:[358,160],r:30,sh:[360,208],hp:[362,292],sw:34,shirt:'#F9A825',pants:'#37474F',la:[[322,252],[258,258]],ra:[[384,254],[380,278]],ll:[[352,322],[350,344]],rl:[[372,322],[374,344]],ho:{style:'short',hair:'#3E2723',eyes:'open',mouth:'grin',brows:true}})+
U('打',4,'#A0702F',22)+U('打',4,'#C08A50',8)+
'<path d="M196 138 L220 132 L316 128 Q326 130 324 152 L316 170 Q300 176 220 178 L196 176Z" fill="#78909C"/>'+'<path d="M200 142 L320 138 L318 150 L200 154Z" fill="#B0BEC5"/>'+'<path d="M196 138 L170 124 Q186 146 196 160Z" fill="#546E7A"/>'+
U('打',3,'#37474F',6)+
C(256,260,14,SKN)+R(70,296,130,26,6,'#8D6E63')+
'<path d="M146 108 l14 -34 l8 30 l30 -18 l-10 30 l30 4 l-30 14 l16 26 l-30 -8 l-8 28 l-14 -26 l-30 12 l14 -24 l-30 -10 l32 -8Z" fill="#FFC107" opacity=".0"/>'+
'<path d="M196 40 l8 -26 l12 22 l26 -16 l-8 28 l30 2 l-24 16 l14 22 l-28 -6 l-8 26 l-16 -22 l-26 10 l12 -22 l-26 -8Z" fill="#FFC107"/>'+tx(230,66,'¡PAM!',17,'#D84315')+
ln('M120 70 q-14 20 0 40 M98 58 q-20 30 0 60','#FF7043',4)};

// 爱 amar – el abrazo de mamá y su hijo: se rodean con los brazos (los dos horizontales del medio son sus brazos que se abrazan por la espalda), mejilla con mejilla, sobre un gran corazón
S['爱']={bg:['#FCE4EC','#F8BBD0'],art:ground(324,'#F48FB1','#F06292')+heart(200,206,150,'#F8BBD0')+heart(200,200,112,'#FCE4EC')+shadow(204,328,110,.25)+
'<path d="M130 112 Q150 98 200 104 L212 236 L122 236Z" fill="#1E88E5"/>'+
ln('M150 236 L146 322 M184 236 L188 322','#37474F',22)+E(142,326,16,7,'#263238')+E(190,326,16,7,'#263238')+
'<path d="M196 106 Q246 98 280 112 L298 232 L170 232Z" fill="#AB47BC"/>'+
'<path d="M178 232 L300 232 L330 322 Q250 306 170 252Z" fill="#AB47BC"/>'+ln('M230 238 L250 310','#8E24AA',3,.7)+
ln('M232 296 L228 328 M286 312 L290 332','#FFCC80',12)+E(226,332,14,6,'#6A1B9A')+E(292,336,14,6,'#6A1B9A')+
R(172,56,16,50,6,SKN)+R(214,60,16,46,6,SKN)+
'<path d="M138 112 Q108 150 122 176" stroke="#1E88E5" stroke-width="24" fill="none" stroke-linecap="round"/>'+
U('爱',5,'#1565C0',24)+C(268,184,13,SKN)+ln('M262 176 v16 M270 174 v18','#E8A878',2)+
'<path d="M270 114 Q304 150 266 200" stroke="#AB47BC" stroke-width="24" fill="none" stroke-linecap="round"/>'+
U('爱',6,'#8E24AA',22)+C(130,203,13,SKN)+ln('M124 195 v16 M132 194 v18','#E8A878',2)+
U('爱',7,'#1B5E7B',8,.0)+U('爱',9,'#7B1FA2',6,.0)+
K.phead(182,42,24,1,{hair:'#3A2A20',eyes:'closed',mouth:'smile',blush:true})+K.phead(224,46,24,-1,{hair:'#5D4037',eyes:'closed',mouth:'smile',bun:true,blush:true})+
heart(330,86,18,'#E91E63')+heart(300,30,12,'#E91E63')+heart(66,100,14,'#F06292')+heart(352,160,10,'#F06292')};
module.exports=S;
