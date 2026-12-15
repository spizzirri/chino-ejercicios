// v7 pase 9: 打 con cabeza de maza simple
const K=require('./v7k4.js');const {shadow,spark,heart,cloud,sun,ground,f,drop,ln,P,C,E,R,D,lg,rg,star,U,room,head,fig}=K;
const S={};
const tx=(x,y,s,sz,c)=>'<text x="'+x+'" y="'+y+'" font-family="Arial, sans-serif" font-size="'+sz+'" font-weight="bold" fill="'+c+'" text-anchor="middle">'+s+'</text>';
// 打 golpear – ¡PAM! sin persona: 丁 es el gran martillo (el horizontal es la cabeza de metal, el vertical con gancho el mango) y su cara golpea el clavo grande, que es la punta del horizontal de 扌 asomando del cajón; el vertical y la diagonal de 扌 son los listones del cajón
S['打']={bg:['#FFF3E0','#FFE0B2'],art:R(0,0,400,400,0,'#FFE0B2')+R(0,330,400,70,0,'#C68642')+ln('M0 362 H400','#A0522D',3,.6)+
shadow(106,332,90,.3)+shadow(250,332,60,.25)+
R(30,92,150,240,6,'#E0B47A')+ln('M30 150 H180 M30 206 H180 M30 262 H180','#C8955A',4)+
U('打',1,'#B07838',22)+U('打',2,'#B07838',22)+U('打',0,'#B07838',22)+
C(44,106,4,'#5D4037')+C(166,106,4,'#5D4037')+C(44,318,4,'#5D4037')+C(166,318,4,'#5D4037')+C(60,290,7,'#90A4AE')+C(60,290,3,'#607D8B')+
'<path d="M196 40 l12 -34 l14 30 l32 -20 l-10 34 l34 4 l-30 18 l16 28 l-34 -8 l-10 32 l-16 -28 l-32 12 l16 -28 l-32 -12 l34 -6Z" fill="#FFC107"/>'+tx(232,74,'¡PAM!',22,'#D84315')+

R(176,138,16,16,3,'#B0BEC5')+R(176,139,16,5,2,'#ECEFF1')+
ln('M346 92 q40 40 8 110 M368 76 q48 56 6 140','#FF7043',6)+
U('打',4,'#A0702F',30)+U('打',4,'#C08A50',10)+ln('M236 250 l30 -2 M238 266 l30 -2 M240 282 l30 -2','#6D4C41',4)+
'<g transform="rotate(20 242 300)" opacity=".14">'+R(240,150,22,150,8,'#8D6E63')+R(196,110,136,80,12,'#546E7A')+'</g>'+'<path d="M330 40 Q380 100 352 170" stroke="#FF7043" stroke-width="5" fill="none" stroke-dasharray="10 8"/>'+'<path d="M344 166 l8 14 l10 -14Z" fill="#FF7043"/>'+R(206,118,104,72,8,'#607D8B')+R(206,124,104,16,4,'#90A4AE')+R(194,108,26,92,8,'#455A64')+R(198,114,8,80,3,'#90A4AE')+R(300,108,26,92,8,'#455A64')+R(304,114,8,80,3,'#90A4AE')+
ln('M182 104 l-12 -16 M182 200 l-12 16 M186 96 l-4 -20 M186 208 l-4 20','#FF9800',5)+U('打',3,'#37474F',6)+R(184,112,12,80,4,'#CFD8DC')+'<rect x="184" y="112" width="12" height="80" rx="4" fill="none" stroke="#546E7A" stroke-width="3"/>'+R(187,118,3,68,1,'#FFFFFF')};
module.exports=S;
