// v7 pase 5 (B): 爱 帮 能 期
const K=require('./v7k4.js');const {shadow,spark,heart,cloud,sun,ground,f,drop,ln,P,C,E,R,D,lg,rg,star,U,room,head,fig}=K;
const S={};
const SKN='#FFD7B5';
const tx=(x,y,s,sz,c)=>'<text x="'+x+'" y="'+y+'" font-family="Arial, sans-serif" font-size="'+sz+'" font-weight="bold" fill="'+c+'" text-anchor="middle">'+s+'</text>';

// 爱 amar – el abrazo cerrado y tierno: los dos se rodean con los brazos (las manos apoyadas en la espalda del otro); los horizontales del medio son el cinturón y la cinta del vestido, las barridas de abajo, las piernas y la pollera
S['爱']={bg:['#FCE4EC','#F8BBD0'],art:ground(320,'#F48FB1','#F06292')+heart(200,200,150,'#F8BBD0')+heart(200,196,110,'#FCE4EC')+shadow(204,324,100,.25)+
ln('M162 220 L156 318 M188 220 L186 318','#37474F',18)+E(152,320,14,6,'#263238')+E(186,320,14,6,'#263238')+
'<path d="M206 96 L254 100 L292 304 L186 304Z" fill="#AB47BC"/>'+ln('M220 304 L218 318 M262 304 L266 318','#FFCC80',10)+E(216,320,12,6,'#6A1B9A')+E(268,320,12,6,'#6A1B9A')+
'<path d="M146 96 L206 98 L208 226 L150 226Z" fill="#1E88E5"/>'+
R(170,72,16,28,6,SKN)+R(218,72,16,28,6,SKN)+
U('爱',5,'#0D47A1',8)+U('爱',6,'#6A1B9A',8)+U('爱',9,'#8E24AA',8)+U('爱',7,'#1565C0',6)+U('爱',8,'#7B1FA2',6)+
'<path d="M196 110 Q246 104 262 140 Q266 160 256 176" stroke="#1E88E5" stroke-width="20" fill="none" stroke-linecap="round"/>'+C(254,178,12,SKN)+
'<path d="M214 118 Q160 112 146 146 Q140 166 150 180" stroke="#AB47BC" stroke-width="20" fill="none" stroke-linecap="round"/>'+C(152,182,12,SKN)+
K.phead(176,54,24,1,{hair:'#3A2A20',eyes:'closed',mouth:'smile',blush:true})+K.phead(230,52,24,-1,{hair:'#5D4037',eyes:'closed',mouth:'smile',bun:true,blush:true})+
heart(203,22,14,'#E91E63')+heart(320,80,16,'#E91E63')+heart(80,90,12,'#F06292')};

// 帮 ayudar – desde arriba del peñasco, un chico ayuda a subir a su amigo y se agarran de la mano; 邦 forma el peñasco con su borde (el horizontal largo), 巾 es la roca donde apoya el pie
S['帮']={bg:['#E1F5FE','#B3E5FC'],art:sun(340,60,26,'#FFB74D')+cloud(260,40,.5,'#fff')+R(0,330,400,70,0,'#9CCC65')+
'<path d="M0 176 L210 160 L216 400 H0Z" fill="#A1887F"/>'+'<path d="M0 176 L210 160 L212 176 L0 192Z" fill="#7CB342"/>'+ln('M40 240 l40 30 M120 290 l-30 40 M60 340 l30 -20','#8D6E63',4)+
U('帮',3,'#795548',8)+U('帮',0,'#8D6E63',6,.0)+
R(140,222,124,90,10,'#90A4AE')+R(150,232,104,70,8,'#B0BEC5')+U('帮',7,'#78909C',8)+U('帮',6,'#78909C',8)+U('帮',8,'#78909C',8)+
U('帮',5,'#8D6E63',10)+U('帮',4,'#66BB6A',16)+
fig({h:[70,82],r:22,sh:[78,118],hp:[86,168],sw:36,shirt:'#1E88E5',pants:'#37474F',la:[[140,150],[198,170]],ra:[[60,146],[62,170]],ll:[[60,170],[40,172]],rl:[[110,168],[120,174]],ho:{style:'kid',hair:'#3E2723',eyes:'open',mouth:'grin'}})+
fig({h:[300,222],r:22,sh:[302,262],hp:[304,322],sw:36,shirt:'#FB8C00',pants:'#5D4037',la:[[262,226],[214,178]],ra:[[322,290],[330,310]],ll:[[270,300],[256,300]],rl:[[312,336],[316,342]],ho:{style:'pony',hair:'#6D4C41',eyes:'open',mouth:'smile'}})+
C(206,174,13,SKN)+ln('M200 170 q8 -4 14 4','#E8A878',2)+shadow(300,344,40,.2)};

// 能 poder – la forzuda levanta la pesa: sus brazos suben por encima de la cabeza, el 月 de la izquierda y los 匕 forman su cuerpo y sus piernas abiertas
S['能']={bg:['#FFF3E0','#FFCC80'],art:R(0,318,400,82,0,'#5C6BC0')+R(0,312,400,10,4,'#7986CB')+shadow(200,322,140,.25)+
R(40,16,320,10,5,'#455A64')+R(28,0,30,44,6,'#263238')+R(342,0,30,44,6,'#263238')+R(64,4,20,36,6,'#37474F')+R(316,4,20,36,6,'#37474F')+
fig({h:[198,52],r:22,sh:[198,96],hp:[198,196],sw:58,shirt:'#E53935',pants:'#283593',short:true,la:[[140,70],[130,22]],ra:[[256,70],[268,22]],ll:[[144,250],[118,312]],rl:[[252,250],[282,312]],ho:{style:'pony',hair:'#3E2723',eyes:'closed',mouth:'grin'}})+
C(130,22,11,SKN)+C(268,22,11,SKN)+
U('能',2,'#FFFFFF',4,.0)+ln('M98 90 l-20 -10 M96 120 h-22 M300 90 l20 -10 M302 120 h22','#E53935',4)+drop(232,40,5,'#4FC3F7')+drop(162,40,5,'#4FC3F7')+star(340,200,10,'#FFC107')+star(60,200,8,'#FFC107')};

// 期 fecha – el almanaque de pared con su grilla de días: 其 son los ganchos, el encabezado y el pie; en la columna del 月 está la fecha marcada
const grid=()=>{let s='';const x0=40,y0=150,cw=46,ch=34;for(let r=0;r<5;r++)for(let c=0;c<7;c++){const n=r*7+c-1;s+='<rect x="'+(x0+c*cw)+'" y="'+(y0+r*ch)+'" width="'+cw+'" height="'+ch+'" fill="'+(c===6?'#FFEBEE':'#FFFFFF')+'" stroke="#B0BEC5" stroke-width="2"/>';if(n>0&&n<=31)s+=tx(x0+c*cw+34,y0+r*ch+15,''+n,12,c===6?'#E53935':'#78909C');}return s;};
S['期']={bg:['#E8F5E9','#C8E6C9'],art:R(0,0,400,400,0,'#DCEDC8')+shadow(200,340,150,.2)+C(200,40,6,'#795548')+ln('M200 40 L120 84 M200 40 L280 84','#795548',2)+
R(30,84,340,250,10,'#FFFFFF')+R(30,84,340,62,10,'#E53935')+R(30,128,340,18,0,'#E53935')+grid()+
U('期',1,'#9E9E9E',10)+U('期',2,'#9E9E9E',10)+U('期',0,'#FFCDD2',6)+
'<circle cx="270" cy="236" r="30" fill="#FFF59D" stroke="#E53935" stroke-width="6"/>'+star(270,236,12,'#FFC107')+heart(330,292,12,'#E53935')};
module.exports=S;
