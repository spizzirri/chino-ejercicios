// v7 pase 8: 打 sin persona, martillo y clavo más grandes
const K=require('./v7k4.js');const {shadow,spark,heart,cloud,sun,ground,f,drop,ln,P,C,E,R,D,lg,rg,star,U,room,head,fig}=K;
const S={};
const tx=(x,y,s,sz,c)=>'<text x="'+x+'" y="'+y+'" font-family="Arial, sans-serif" font-size="'+sz+'" font-weight="bold" fill="'+c+'" text-anchor="middle">'+s+'</text>';
// 打 golpear – ¡PAM! sin persona: 丁 es el gran martillo (el horizontal es la cabeza de metal, el vertical con gancho el mango) y su cara golpea el clavo grande, que es la punta del horizontal de 扌 asomando del cajón; el vertical y la diagonal de 扌 son los listones del cajón
S['打']={bg:['#FFF3E0','#FFE0B2'],art:R(0,0,400,400,0,'#FFE0B2')+R(0,330,400,70,0,'#C68642')+ln('M0 362 H400','#A0522D',3,.6)+
shadow(96,332,80,.3)+shadow(250,332,60,.25)+
R(30,92,122,240,6,'#E0B47A')+ln('M30 150 H152 M30 206 H152 M30 262 H152','#C8955A',4)+
U('打',1,'#B07838',22)+U('打',2,'#B07838',22)+U('打',0,'#B07838',22)+
C(44,106,4,'#5D4037')+C(138,106,4,'#5D4037')+C(44,318,4,'#5D4037')+C(138,318,4,'#5D4037')+C(60,290,7,'#90A4AE')+C(60,290,3,'#607D8B')+
'<path d="M196 40 l12 -34 l14 30 l32 -20 l-10 34 l34 4 l-30 18 l16 28 l-34 -8 l-10 32 l-16 -28 l-32 12 l16 -28 l-32 -12 l34 -6Z" fill="#FFC107"/>'+tx(232,74,'¡PAM!',22,'#D84315')+
ln('M178 108 l-14 -14 M176 196 l-14 14 M166 150 h-18 M170 126 l-18 -6 M170 176 l-18 6','#FF9800',5)+
R(150,136,30,18,3,'#B0BEC5')+R(150,137,30,6,2,'#ECEFF1')+
ln('M346 92 q40 40 8 110 M368 76 q48 56 6 140','#FF7043',6)+
U('打',4,'#A0702F',30)+U('打',4,'#C08A50',10)+ln('M236 250 l30 -2 M238 266 l30 -2 M240 282 l30 -2','#6D4C41',4)+
'<path d="M206 118 L298 120 Q338 110 366 128 Q344 134 320 154 Q344 172 366 178 Q338 198 298 188 L206 192Z" fill="#546E7A"/>'+
'<path d="M208 124 L298 122 L298 140 L208 142Z" fill="#90A4AE"/>'+R(184,104,28,100,10,'#607D8B')+R(188,112,9,84,3,'#B0BEC5')+
U('打',3,'#37474F',6)+R(164,108,18,86,5,'#CFD8DC')+'<rect x="164" y="108" width="18" height="86" rx="5" fill="none" stroke="#546E7A" stroke-width="3"/>'+R(168,114,5,74,2,'#FFFFFF')};
module.exports=S;
