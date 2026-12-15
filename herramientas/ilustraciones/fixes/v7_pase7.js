// v7 pase 7: retoque de 打 y 吃
const K=require('./v7k4.js');const {shadow,spark,heart,cloud,sun,ground,f,drop,ln,P,C,E,R,D,lg,rg,star,U,room,head,fig}=K;
const S={};
const SKN='#FFD7B5',SKD='#F2AE86';
const tx=(x,y,s,sz,c)=>'<text x="'+x+'" y="'+y+'" font-family="Arial, sans-serif" font-size="'+sz+'" font-weight="bold" fill="'+c+'" text-anchor="middle">'+s+'</text>';

// 打 golpear – ¡PAM! 丁 es el martillo: el horizontal es su gruesa cabeza de metal y el vertical con gancho, el mango. Su cara golpea el clavo, que es la punta del horizontal de 扌 asomando del cajón de madera; el vertical y la diagonal de 扌 son los listones del cajón
S['打']={bg:['#FFF3E0','#FFE0B2'],art:R(0,0,400,400,0,'#FFE0B2')+R(0,344,400,56,0,'#C68642')+ln('M0 372 H400','#A0522D',3,.6)+
shadow(110,346,90,.3)+
R(36,96,126,250,6,'#E0B47A')+ln('M36 150 H162 M36 204 H162 M36 258 H162 M36 312 H162','#C8955A',4)+
U('打',1,'#B07838',22)+U('打',2,'#B07838',22)+U('打',0,'#B07838',22)+
C(50,110,4,'#5D4037')+C(150,110,4,'#5D4037')+C(50,332,4,'#5D4037')+C(150,332,4,'#5D4037')+
R(160,141,16,9,2,'#B0BEC5')+R(170,132,10,28,3,'#90A4AE')+
'<path d="M206 70 l10 -30 l12 26 l28 -18 l-8 30 l30 4 l-26 16 l14 24 l-30 -6 l-8 28 l-14 -24 l-28 10 l14 -24 l-28 -10 l30 -6Z" fill="#FFC107"/>'+
ln('M340 112 q30 30 6 74 M360 100 q40 40 8 100','#FF7043',5)+
U('打',4,'#A0702F',24)+U('打',4,'#C08A50',8)+'<path d="M236 236 L264 236 L268 300 L222 304 Q210 300 214 290Z" fill="#37474F" opacity=".0"/>'+
'<path d="M200 130 L300 128 Q332 124 350 98 Q352 132 320 152 Q350 170 340 196 Q328 182 300 188 L200 186Z" fill="#546E7A"/>'+
'<path d="M202 134 L298 132 L298 146 L202 148Z" fill="#90A4AE"/>'+R(182,116,24,84,9,'#607D8B')+R(186,122,7,72,3,'#B0BEC5')+ln('M180 128 l-10 -8 M178 186 l-10 8 M176 158 h-10','#FFC107',4)+U('打',3,'#37474F',6)+
fig({h:[336,224],r:26,sh:[338,264],hp:[340,320],sw:30,shirt:'#F9A825',pants:'#37474F',la:[[300,290],[262,268]],ra:[[364,292],[360,316]],ll:[[332,334],[330,346]],rl:[[350,334],[352,346]],ho:{style:'short',hair:'#3E2723',eyes:'open',mouth:'grin'}})+
C(260,268,13,SKN)+tx(240,64,'¡PAM!',18,'#D84315')};

// 吃 comer – primer plano: el nene, de frente y grande, abre la boca (el 口 son sus labios) mientras los dos palitos (la diagonal y otro igual) le acercan un dumpling; el horizontal es su antebrazo y el gancho, el tazón de fideos humeante
S['吃']={bg:['#FFF8E1','#FFE0B2'],art:R(0,0,400,400,0,'#FFECB3')+
R(30,250,170,140,40,'#E53935')+
'<path d="M186 262 Q250 200 291 131" stroke="#E53935" stroke-width="30" fill="none" stroke-linecap="round"/>'+
C(116,150,92,SKN)+C(28,160,14,SKN)+C(204,160,14,SKN)+
'<path d="M24 130 Q20 50 110 46 Q200 50 196 130 Q180 90 150 84 Q120 100 90 84 Q50 92 24 130Z" fill="#3E2723"/>'+
C(72,116,9,'#212121')+C(148,116,9,'#212121')+C(75,113,3,'#fff')+C(151,113,3,'#fff')+ln('M58 94 q14 -8 28 0 M134 94 q14 -8 28 0','#3E2723',5)+
E(48,170,14,9,'#F48FB1',.7)+E(172,170,14,9,'#F48FB1',.7)+
'<path d="M80 158 Q112 150 144 156 L140 230 Q112 240 84 232Z" fill="#B71C1C"/>'+E(112,218,22,12,'#F06292')+
R(0,290,400,110,0,'#A86F44')+R(0,284,400,12,4,'#C98B52')+shadow(254,326,110,.3)+
'<path d="M172 204 Q184 306 252 310 Q326 306 336 236 Z" fill="#1E88E5"/>'+ln('M190 272 Q252 296 326 260','#90CAF9',5)+'<path d="M172 204 Q252 168 336 236 Q260 232 172 204Z" fill="#FFFFFF"/>'+
E(254,216,82,18,'#FFE9B8')+ln('M200 216 q14 -14 28 0 t28 0 t28 0 t28 0','#FFCA28',6)+C(304,212,9,'#E53935')+E(222,208,12,7,'#66BB6A')+
ln('M260 196 q-12 -20 4 -40 M296 200 q-12 -20 4 -40','#fff',5,.85)+
U('吃',4,'#E53935',28)+
'<g transform="translate(14 8)">'+U('吃',3,'#212121',10)+'</g>'+U('吃',3,'#212121',10)+
C(204,134,15,SKN)+ln('M196 128 q8 -4 16 2 M194 138 q8 -4 18 2','#E8A878',2)+
E(172,184,18,14,'#FFF3D6')+'<path d="M156 186 q16 -24 32 0Z" fill="#FFF3D6"/>'+ln('M160 184 q12 6 24 0','#E0C080',3)};
module.exports=S;
