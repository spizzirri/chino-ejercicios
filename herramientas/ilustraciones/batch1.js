// TANDA 1/4 – índices 0–64 de data.js, diseñados a mano al nivel v6 (viewBox 400, formas apoyadas en los trazos)
const L=require('./lib.js');const {lg,rg,shadow,drop,spark,heart,cloud,sun,ground,floor,head,f,uid}=L;
const S={};
const star=(x,y,r,c)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*0.45:r;d+=(i?'L':'M')+f(x+Math.cos(a)*rr)+' '+f(y+Math.sin(a)*rr);}return '<path d="'+d+'Z" fill="'+c+'"/>';};
const sl=(d,c,w,o)=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+(w||30)+'" fill="none" stroke-linecap="round" stroke-linejoin="round"'+(o?' opacity="'+o+'"':'')+'/>';
const hand=(x,y,r,c)=>{r=r||12;return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+(c||'#FFD7B5')+'"/><circle cx="'+f(x-r*0.3)+'" cy="'+f(y-r*0.3)+'" r="'+f(r*0.3)+'" fill="#fff" opacity=".35"/>';};
const shoe=(x,y,w,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+f(w*0.5)+'" fill="'+(c||'#3D3B4F')+'"/><ellipse cx="'+f(x-w*0.3)+'" cy="'+f(y-w*0.2)+'" rx="'+f(w*0.3)+'" ry="'+f(w*0.12)+'" fill="#fff" opacity=".35"/>';
const qmark=(x,y,s,c)=>'<path d="M'+f(x-s*0.5)+' '+f(y-s*0.4)+' C'+f(x-s*0.5)+' '+f(y-s*1.1)+' '+f(x+s*0.55)+' '+f(y-s*1.1)+' '+f(x+s*0.5)+' '+f(y-s*0.45)+' C'+f(x+s*0.45)+' '+f(y-s*0.05)+' '+x+' '+f(y)+' '+x+' '+f(y+s*0.35)+'" stroke="'+c+'" stroke-width="'+f(s*0.28)+'" fill="none" stroke-linecap="round"/><circle cx="'+x+'" cy="'+f(y+s*0.8)+'" r="'+f(s*0.16)+'" fill="'+c+'"/>';
const ln=(d,c,w,o)=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+(w||3)+'" fill="none" stroke-linecap="round" stroke-linejoin="round"'+(o?' opacity="'+o+'"':'')+'/>';
const P=(d,c,o)=>'<path d="'+d+'" fill="'+c+'"'+(o!=null?' opacity="'+o+'"':'')+'/>';
const C=(x,y,r,c,o)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"'+(o!=null?' opacity="'+o+'"':'')+'/>';
const E=(x,y,rx,ry,c,o,rot)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'"'+(o!=null?' opacity="'+o+'"':'')+(rot?' transform="rotate('+rot+' '+x+' '+y+')"':'')+'/>';
const R=(x,y,w,h,rx,c,o)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+c+'"'+(o!=null?' opacity="'+o+'"':'')+'/>';
const D=s=>'<defs>'+s+'</defs>';
const SK='#FFD7B5',SK2='#F2AE86';

// 0 人 persona – persona caminando: el trazo izquierdo es torso+falda del abrigo, el derecho la pierna adelantada
S['人']={bg:['#D6EEFB','#A6D4F0'],art:sun(330,72,24)+cloud(90,70,0.55)+ground(300)+shadow(205,300,150,.16)+
D(lg('rc','#5AA9E6','#2F6FB3'))+
sl('M182 112 Q150 140 136 180','#3F86CC',26)+hand(134,186,12)+
P('M178 100 Q198 92 218 100 L214 170 C250 210 300 262 336 290 Q205 310 76 286 C120 250 160 200 172 168 Z','url(#rc)')+
P('M214 170 C250 210 300 262 336 290 Q290 298 250 300 C268 270 250 230 214 170Z','#24589A',.45)+
P('M120 262 C150 232 168 206 176 178','none')+ln('M110 270 Q205 288 320 280','#9FD0F5',4,.6)+
C(196,128,4.5,'#FFC93C')+C(194,150,4.5,'#FFC93C')+R(222,232,34,24,6,'#2F6FB3')+ln('M224 238 h30','#9FD0F5',3)+
sl('M216 110 Q252 98 262 66','#3F86CC',26)+hand(263,58,12)+ln('M276 40 q8 6 4 16 M286 52 q8 4 6 14','#fff',3,.9)+
P('M180 96 Q198 108 216 96 L216 108 Q198 120 180 108Z','#E63946')+P('M206 108 L222 138 L210 140 L200 112Z','#C62A36')+
head(198,62,30,{hair:'#3A2A20',eyes:'smile',mouth:'grin'})+
shoe(62,292,17,'#7A4E2D')+shoe(348,292,17,'#7A4E2D')};

// 1 爸 papá – 父 son los brazos abiertos de papá (abrazo) y 巴 su camisa con corbata y cinturón
S['爸']={bg:['#FFE7D1','#F7C59C'],art:
heart(60,70,16,'#F2667E')+heart(345,60,12,'#F2667E')+spark(330,130,9,'#fff')+
shadow(205,345,120,.15)+
D(lg('bs','#9FD3F5','#5BA8DD')+lg('bp','#3E4A7A','#27305A'))+
sl('M196 168 L80 214','#5BA8DD',34)+sl('M196 166 L326 194','#5BA8DD',34)+hand(66,218,15,SK)+hand(338,194,15,SK)+
P('M128 160 C150 150 250 148 278 162 L292 300 C250 312 160 312 124 300 Z','url(#bs)')+
P('M262 160 C276 166 280 220 292 300 L266 306 C272 250 270 200 262 160Z','#3F8FC9',.5)+
P('M170 156 L196 172 L222 156 L214 150 L196 162 L178 150Z','#fff')+P('M190 170 L202 170 L208 232 L196 246 L184 232Z','#E63946')+ln('M188 190 l16 -6 M186 210 l18 -6','#B8222E',3)+
P('M124 300 C160 312 250 312 292 300 L296 340 C250 350 160 350 120 340 Z','url(#bp)')+R(186,298,30,16,4,'#FFC93C')+
head(188,104,42,{hair:'#2B1E16',eyes:'smile',mouth:'smile',mustache:true,brows:true,skin:SK,skin2:SK2})};

// 2 妈 mamá – 女 es el vestido de mamá; 马 se vuelve el cochecito donde va su bebé
S['妈']={bg:['#FFE0EA','#F6B3C8'],art:floor(318,'#F3D3DC','#E7B6C4')+shadow(130,320,70,.15)+shadow(250,330,80,.15)+
D(lg('mmd','#F78FB3','#D9497A')+lg('mmc','#B9E3FF','#6DB4E8'))+
P('M128 92 C112 150 96 200 70 296 L172 300 C160 240 150 170 140 92Z','url(#mmd)')+P('M86 240 Q120 252 160 244','none')+ln('M80 258 Q122 270 166 262','#fff',4,.6)+
C(100,210,4,'#fff',.8)+C(130,250,4,'#fff',.8)+C(150,200,4,'#fff',.8)+C(118,160,4,'#fff',.8)+
P('M118 150 L170 140 L176 160 L120 170Z','#fff',.9)+hand(186,170,11,SK)+
P('M192 96 C230 70 290 80 300 130 L282 132 C270 102 236 98 210 118 Z','#7FC3EE')+
P('M196 110 L292 104 L304 210 C304 260 280 296 236 296 C214 296 196 270 196 230 Z','url(#mmc)')+
P('M286 104 L304 210 C304 250 290 284 262 294 C284 260 292 190 286 104Z','#4E95CC',.45)+
head(240,150,24,{style:'kid',hair:'#8A5A3B',eyes:'closed',mouth:'o'})+P('M214 168 Q240 186 268 168 L272 196 L210 196Z','#FFF3B0')+
ln('M196 120 L160 92','#5C6B80',5)+
C(214,322,18,'#3D3B4F')+C(214,322,7,'#C7CED6')+C(286,322,18,'#3D3B4F')+C(286,322,7,'#C7CED6')+
head(126,58,30,{style:'bun',hair:'#5B3A26',eyes:'smile',mouth:'smile'})+heart(176,58,10,'#F2667E')};

// 3 哥 hermano mayor – un adolescente alto con gorra (trazo superior = visera), hombros en el horizontal largo y el hermanito mirándolo
S['哥']={bg:['#DDF0E6','#A7D9BF'],art:floor(322,'#CBE6D3','#A9CDB4')+shadow(200,326,110,.15)+
D(lg('gs','#55B67A','#2F8A55')+lg('gc','#4D7BD1','#2E58A8'))+
P('M140 86 C150 40 270 34 278 82Z','url(#gc)')+P('M150 64 Q210 50 270 62','none')+ln('M160 66 Q210 54 262 64','#fff',4,.45)+C(210,42,6,'#E63946')+
head(208,132,46,{style:'none',hair:'#2B1E16',eyes:'open',mouth:'grin',brows:true})+
P('M86 190 C120 176 290 172 324 184 L300 322 L112 322 Z','url(#gs)')+P('M290 180 C310 182 320 186 324 184 L300 322 L276 322 C292 270 294 220 290 180Z','#1F6E40',.45)+
P('M196 176 L212 196 L228 176Z','#fff')+
star(280,240,14,'#FFE066')+
head(340,262,22,{style:'kid',hair:'#5B3A26',eyes:'wide',mouth:'o'})+P('M320 284 Q340 278 360 284 L366 322 L314 322Z','#F4A64A')};

// 4 姐 hermana mayor – 女 es su falda; 且 un libro grande que lleva bajo el brazo; el último horizontal es el estante
S['姐']={bg:['#EDE3FB','#C8B4EE'],art:
D(lg('jd','#A98BE0','#7454B8')+lg('jb','#59C3B0','#2E8F80'))+
R(150,292,200,14,5,'#B98A5A')+R(150,302,200,8,4,'#94683E')+shadow(250,312,80,.12)+
P('M132 86 C114 150 100 200 74 300 L170 302 C160 240 150 170 142 86Z','url(#jd)')+ln('M84 266 Q122 278 164 270','#E7DCFB',4,.7)+
P('M208 118 L292 118 C296 118 298 122 298 126 L292 286 L204 286 Z','url(#jb)')+P('M204 118 L214 118 L210 286 L200 286Z','#1F6E63')+P('M282 120 L294 122 L288 284 L278 286Z','#fff',.85)+
ln('M226 150 h50 M226 260 h50','#FFE066',4)+star(252,206,10,'#FFE066')+
hand(198,196,12,SK)+
head(130,56,30,{style:'pony',hair:'#3A2A20',eyes:'open',mouth:'smile'})+E(158,40,9,6,'#F2667E')};

// 5 弟 hermano menor – nene corriendo: 弓 es su remera a rayas, la vertical y la barrida son sus piernas, globo en la mano
S['弟']={bg:['#FFF1C9','#FFD88A'],art:ground(318,'#9BD686','#7CC46A')+shadow(170,330,90,.15)+
D(lg('dt','#FF9F45','#E8682A')+lg('db','#FF7B8A','#E0405A'))+
ln('M300 120 Q290 170 284 204','#666',2.5)+P('M300 60 C330 60 340 100 300 124 C262 100 270 60 300 60Z','url(#db)')+E(290,80,6,10,'#fff',.6)+
P('M128 128 C160 118 240 116 262 124 L282 206 L280 262 L130 262 C124 220 122 170 128 128Z','url(#dt)')+
P('M262 124 L282 206 L280 262 L258 262 C270 210 268 170 262 124Z','#C8501E',.45)+
ln('M140 160 H250 M140 196 H268 M140 236 H270','#FFE3B8',6,.7)+
P('M140 260 L270 258 L262 296 L212 300 L196 286 L170 300 L136 292Z','#3E6FD1')+hand(290,206,12,SK)+
shoe(92,312,15,'#E63946')+shoe(206,332,15,'#E63946')+
head(192,84,30,{style:'kid',hair:'#3A2A20',eyes:'open',mouth:'grin'})};

// 6 妹 hermana menor – nena (女 = vestido con lunares) regando un arbolito (未) en maceta
S['妹']={bg:['#E4F6DA','#B6E2A2'],art:floor(324,'#CFE9C1','#ABD39A')+
D(lg('md','#FFE066','#F5B700')+lg('mp','#E07A4F','#B4532E')+lg('ml','#6ED36B','#3E9E44'))+
C(236,98,54,'url(#ml)')+C(196,128,34,'url(#ml)')+C(282,132,34,'url(#ml)')+C(214,80,14,'#A8EBA4',.7)+
E(178,196,20,10,'#6ED36B',null,-20)+E(300,182,22,10,'#6ED36B',null,15)+E(186,260,18,9,'#5DBE5A',null,30)+E(320,262,20,9,'#5DBE5A',null,-20)+
C(250,90,7,'#FF6B81')+C(210,128,6,'#FF6B81')+C(276,136,6,'#FF6B81')+
P('M196 300 L264 300 L256 340 L204 340Z','url(#mp)')+R(190,292,80,14,5,'#C9653B')+
P('M122 92 C108 150 94 200 70 300 L162 300 C152 240 144 170 134 92Z','url(#md)')+C(96,250,5,'#fff')+C(130,226,5,'#fff')+C(110,280,5,'#fff')+C(140,270,5,'#fff')+
P('M150 168 L172 156 L184 176 L160 186Z','#5FB3E6')+ln('M184 170 q16 -6 22 6','#5FB3E6',4)+drop(196,200,6,'#7FC7F2')+drop(206,220,5,'#7FC7F2')+
head(118,60,28,{style:'kid',hair:'#5B3A26',eyes:'smile',mouth:'grin'})+C(88,52,12,'#5B3A26')+C(148,52,12,'#5B3A26')+E(86,40,7,5,'#F2667E')+E(150,40,7,5,'#F2667E')};

// 7 儿 niño – los dos trazos son las piernas de un nene pateando una pelota (el gancho final es el pie que la empuja)
S['儿']={bg:['#D9F0FF','#A4D3F2'],art:ground(306)+shadow(200,312,130,.14)+
D(lg('es','#FF6B6B','#D93A3A'))+
P('M132 84 C150 76 220 76 238 86 L232 140 L136 140Z','url(#es)')+ln('M150 100 h70','#fff',5,.5)+
P('M134 128 L236 128 L240 172 L196 176 L188 156 L178 176 L134 170Z','#3E6FD1')+
sl('M136 96 L104 132','#E04848',20)+hand(100,138,11,SK)+sl('M234 94 L268 120','#E04848',20)+hand(274,124,11,SK)+
shoe(86,302,16,'#2B2D42')+shoe(320,296,14,'#2B2D42')+
C(348,222,24,'#fff')+P('M348 208 l10 7 -4 12 h-12 l-4 -12Z','#2B2D42')+P('M326 216 l8 2 2 10 -6 6 Z M370 216 l-8 2 -2 10 6 6Z','#2B2D42')+ln('M322 246 q-10 -4 -16 -14','#fff',3,.8)+
head(186,50,28,{style:'kid',hair:'#3A2A20',eyes:'open',mouth:'grin'})};

// 8 子 hijo – bebé envuelto en su mantita: el gancho superior es el pelito, el horizontal los bracitos
S['子']={bg:['#E9F3FF','#BCD7F5'],art:star(70,80,10,'#FFE066')+star(330,70,12,'#FFE066')+star(60,320,8,'#fff')+spark(340,320,10,'#fff')+
D(lg('zb','#A9D8F7','#5FA8E0'))+
sl('M110 196 L300 190','#F6C79E',28)+hand(80,196,16,SK)+hand(330,190,16,SK)+
P('M140 160 C170 140 240 140 262 160 C280 220 270 290 206 320 C140 290 128 220 140 160Z','url(#zb)')+
P('M250 160 C276 220 266 290 206 320 C240 280 250 220 250 160Z','#3E85C4',.45)+
ln('M150 220 Q206 240 260 220 M156 260 Q206 280 254 260','#fff',4,.6)+star(206,286,10,'#FFE066')+
head(196,108,40,{style:'bald',eyes:'closed',mouth:'o'})+ln('M200 70 q10 -16 -4 -22','#5B3A26',4)};

// 9 女 mujer – bailarina: el horizontal son los brazos extendidos y los cruces dibujan su falda acampanada
S['女']={bg:['#FFE4E1','#F8B5B0'],art:spark(70,80,10,'#fff')+spark(330,90,12,'#fff')+heart(340,140,10,'#F2667E')+shadow(200,330,120,.15)+
D(lg('ns','#F25C6E','#B8233A'))+
hand(62,192,13,SK)+hand(338,180,13,SK)+
P('M176 80 C220 78 236 100 230 150 L246 186 L170 192 C170 150 168 110 176 80Z','url(#ns)')+
P('M170 190 L246 184 C276 230 310 280 318 316 C250 336 140 336 92 312 C110 270 140 230 170 190Z','url(#ns)')+
P('M246 184 C276 230 310 280 318 316 C300 322 280 326 262 328 C280 280 270 230 246 184Z','#8E1328',.45)+
ln('M110 296 Q200 318 304 300','#FFC2CA',5,.7)+ln('M140 250 Q200 266 270 250','#FFC2CA',4,.5)+
head(200,50,28,{style:'long',hair:'#2B1E16',eyes:'smile',mouth:'smile'})+C(222,28,9,'#FFE066')+C(222,28,4,'#F5A300')};

// 10 男 hombre – 田 es la cara cuadrada del campesino con sombrero de paja; 力 su cuerpo fuerte sacando músculo
S['男']={bg:['#FFF0C2','#F6CF7A'],art:ground(320,'#B5D96A','#93C24E')+shadow(195,330,120,.15)+
D(lg('nf',SK,SK2)+lg('nt','#F28B3C','#C95E1E')+lg('nh','#F7D774','#D9A934'))+
P('M100 200 C130 190 260 186 290 196 L300 330 L96 330Z','url(#nt)')+P('M270 194 L290 196 L300 330 L276 330 C284 280 282 230 270 194Z','#9E4512',.4)+
sl('M276 214 Q326 214 330 168','url(#nf)',30)+E(312,200,20,14,'#F6C79E')+hand(332,160,15,SK)+
R(112,82,172,104,30,'url(#nf)')+E(156,124,9,10,'#2b2b2b')+E(236,120,9,10,'#2b2b2b')+C(159,120,3,'#fff')+C(239,116,3,'#fff')+
P('M166 150 c14 -8 26 -6 34 2 c8 -8 20 -10 34 -2 c-10 14 -26 14 -34 4 c-8 10 -24 10 -34 -4Z','#4A2F22')+E(140,150,10,6,'#F58FA8',.6)+E(252,146,10,6,'#F58FA8',.6)+
E(198,84,112,16,'url(#nh)')+P('M138 84 C140 40 256 36 258 82Z','url(#nh)')+R(138,70,120,10,3,'#C8323C')+ln('M160 60 q38 -10 76 0','#fff',3,.5)};

// 11 孩 niño – 子 es un nene (brazo = trazo inclinado) que sostiene el hilo de un barrilete (亥) con cola de moños
S['孩']={bg:['#DDF3FF','#A5D7F3'],art:cloud(320,300,0.5)+ground(326)+
D(lg('hk','#FF6B81','#E0405A')+lg('hy','#FFD54A','#F2A900'))+
P('M240 64 L312 132 L242 214 L180 136Z','url(#hk)')+P('M240 64 L312 132 L242 140Z','#FFD54A')+P('M180 136 L242 140 L242 214Z','#6EC6FF')+ln('M240 64 L242 214 M180 136 L312 132','#fff',3,.8)+
ln('M242 214 Q230 250 250 280 Q270 300 300 300','#555',2.5)+P('M232 248 l-10 -8 0 16Z M232 248 l10 -8 0 16Z','#FFD54A')+P('M258 288 l-10 -8 0 16Z M258 288 l10 -8 0 16Z','#6EC6FF')+
ln('M120 200 L180 136','#555',2)+
P('M96 164 C110 156 160 156 170 166 L170 300 L96 300Z','url(#hy)')+P('M96 300 L170 300 L166 330 L100 330Z','#3E6FD1')+
head(128,118,30,{style:'kid',hair:'#3A2A20',eyes:'open',mouth:'grin'})};

// 12 朋 amigo – dos 月 = dos amigos uno al lado del otro, con remeras de rayas (las barras internas) y abrazados
S['朋']={bg:['#FFF0D9','#FAD3A0'],art:floor(318,'#F3DDBF','#E4C59C')+shadow(130,322,62,.15)+shadow(255,322,62,.15)+
D(lg('pa','#FF9F45','#E8682A')+lg('pb','#4FC3B5','#2A9286'))+
P('M98 96 L178 96 L176 300 L84 300 C100 240 104 160 98 96Z','url(#pa)')+P('M210 92 L296 92 L294 300 L196 300 C210 240 218 160 210 92Z','url(#pb)')+
ln('M106 140 h66 M106 186 h66 M106 232 h66','#FFD9A8',5,.6)+ln('M220 136 h70 M220 182 h70 M220 228 h70','#BDF0E8',5,.6)+
sl('M168 108 Q200 96 232 104','#FF9F45',20)+hand(240,104,11,SK)+
R(94,298,34,30,8,'#3E4A7A')+R(140,298,34,30,8,'#3E4A7A')+R(204,298,34,30,8,'#3E4A7A')+R(254,298,34,30,8,'#3E4A7A')+
head(138,62,30,{style:'short',hair:'#3A2A20',eyes:'smile',mouth:'grin'})+head(252,58,30,{style:'curly',hair:'#5B3A26',eyes:'smile',mouth:'grin'})+heart(198,40,12,'#F2667E')};

// 13 友 amigo – apretón de manos: 又 son las dos manos estrechadas y cada manga viene de un amigo
S['友']={bg:['#E3F4E8','#AEDDBC'],art:heart(200,60,14,'#F2667E')+spark(150,50,8,'#fff')+spark(260,40,8,'#fff')+
D(lg('ya','#5AA9E6','#2F6FB3')+lg('yb','#F48A5A','#D9532A'))+
sl('M60 330 L170 236','url(#ya)',44)+sl('M350 330 L246 240','url(#yb)',44)+
P('M150 220 C180 196 236 190 262 214 C270 240 250 278 214 284 C180 288 150 262 150 220Z','#FFD2A8')+P('M170 228 q30 -10 60 2 M168 250 q36 -8 70 4 M174 270 q30 -6 56 0','none')+ln('M170 230 q30 -10 60 2 M168 250 q36 -8 70 4','#E9A97C',3)+
head(80,120,30,{style:'short',hair:'#3A2A20',eyes:'smile',mouth:'grin'})+head(326,110,30,{style:'long',hair:'#8A4B2A',eyes:'smile',mouth:'grin'})};

// 14 老 viejo – abuelo de barba blanca y anteojos; el horizontal largo son sus hombros, la barrida su bastón
S['老']={bg:['#F3E9DC','#DCC6A8'],art:floor(326,'#E6D3B6','#CDB18A')+shadow(200,330,120,.15)+
D(lg('lc','#B5835A','#7E5434'))+
P('M86 188 C120 172 290 166 324 176 L306 326 L100 326Z','url(#lc)')+P('M196 180 L214 180 L214 326 L196 326Z','#5E3B22',.6)+C(206,220,5,'#FFC93C')+C(206,256,5,'#FFC93C')+C(206,292,5,'#FFC93C')+
ln('M330 220 L336 336','#8B5A33',9)+P('M330 222 q0 -24 22 -22 q14 2 12 18','none')+ln('M330 222 q0 -24 22 -22 q14 2 12 18','#8B5A33',9)+hand(326,232,13,SK)+
head(206,112,48,{style:'gray',hair:'#EDEDF2',eyes:'smile',mouth:'smile',glasses:'#5a4a3a',beard:'#F4F4F8',mustache:'#E3E3EA'})};

// 15 师 maestro – el pizarrón verde (冂) sobre su caballete (帀) y a la izquierda el maestro con puntero
S['师']={bg:['#FDF2DC','#F1D6A6'],art:floor(328,'#E8CFA5','#D3B07E')+
D(lg('sb','#3E8E5E','#24603C')+lg('sj','#7C6BC9','#4E3F9A'))+
R(186,160,110,92,6,'#9C6B3F')+R(194,168,94,76,4,'url(#sb)')+ln('M206 186 q10 -8 20 0 t20 0 M206 206 h30 M246 206 l10 10 M256 206 l-10 10 M206 226 h50','#fff',3,.85)+R(200,244,40,6,2,'#fff')+
ln('M210 252 L190 330 M270 252 L292 330','#8B5A33',7)+
P('M100 100 C130 90 168 92 172 108 L170 300 L94 300 C96 220 96 160 100 100Z','url(#sj)')+P('M126 100 L146 100 L140 140Z','#fff')+
ln('M170 140 L226 200','#8B5A33',5)+hand(170,140,11,SK)+R(98,300,30,24,6,'#2B2D42')+R(136,300,30,24,6,'#2B2D42')+
head(134,62,30,{style:'short',hair:'#2B1E16',eyes:'open',mouth:'smile',glasses:'#333'})};

// 16 生 nacer – brote que nace de la tierra: la vertical es el tallo, los horizontales sus hojas, el último la tierra
S['生']={bg:['#E8F7FF','#B9E2F7'],art:sun(330,70,22)+
D(lg('sg','#7BD86B','#3E9E44')+lg('ss','#9C6B3F','#6E4425'))+
P('M60 300 Q200 270 340 300 L360 400 L40 400Z','url(#ss)')+E(120,330,8,4,'#5A3A22')+E(280,340,8,4,'#5A3A22')+
P('M196 170 C230 140 280 140 300 160 C270 182 230 184 196 170Z','url(#sg)')+P('M192 170 C160 150 110 158 96 182 C130 196 170 190 192 170Z','url(#sg)')+
P('M198 226 C230 206 270 206 286 222 C262 240 226 240 198 226Z','url(#sg)')+P('M194 226 C170 212 136 216 120 236 C150 248 180 244 194 226Z','url(#sg)')+
ln('M200 170 C240 160 270 158 296 160 M192 170 C160 172 120 176 100 182','#2F7D33',2.5)+
P('M194 72 C180 52 186 30 196 24 C208 32 214 52 200 72Z','#FF8FAB')+P('M196 72 C210 56 226 52 234 58 C228 72 210 78 196 72Z','#FF6B8B')+
P('M150 290 C160 278 178 280 180 292Z','#F2E3C6')+P('M218 290 C226 276 246 278 246 292Z','#F2E3C6')+
C(252,222,8,'#E63946')+C(250,218,2,'#222')+C(256,224,2,'#222')};

// 17 同 juntos – marco de foto (冂) con dos mellizos iguales adentro y un corazón compartido en el 口
S['同']={bg:['#FCE6F0','#F2B8D2'],art:
D(lg('tf','#C99464','#8E5F36')+lg('tp','#D4F0FF','#9AD3F5'))+
P('M112 90 L284 80 L288 300 L110 300Z','url(#tf)')+P('M128 104 L272 96 L274 286 L126 286Z','url(#tp)')+P('M126 240 Q200 220 274 240 L274 286 L126 286Z','#8ED07A')+
head(178,116,20,{style:'kid',hair:'#3A2A20',eyes:'smile',mouth:'grin'})+head(232,112,20,{style:'kid',hair:'#3A2A20',eyes:'smile',mouth:'grin'})+
P('M160 146 L196 146 L196 176 L160 176Z','#F25C6E')+P('M214 142 L250 142 L250 172 L214 172Z','#F25C6E')+ln('M162 156 h32 M216 152 h32','#fff',3,.6)+
heart(194,214,18,'#E63946')+spark(320,80,10,'#fff')+spark(70,300,8,'#fff')};

// 18 家 casa, familia – techo rojo (宀) y debajo el chanchito (豕) dentro de la casa
S['家']={bg:['#DDF0FB','#A9D4EE'],art:ground(318)+
D(lg('jw','#FFF6E2','#F0D9AE')+lg('jr','#F2634A','#C2402A')+lg('jp','#FFC2D1','#F28DAA'))+
R(110,140,180,180,4,'url(#jw)')+R(268,140,22,180,0,'#E2C79A',.7)+
P('M80 160 L200 50 L320 160 L296 162 L200 76 L104 162Z','url(#jr)')+P('M96 160 L200 64 L304 160 L290 148 L200 70 L110 148Z','none')+R(250,70,22,44,3,'#9C6B3F')+ln('M262 60 q-10 -14 4 -24','#fff',4,.8)+
E(232,256,62,42,'url(#jp)')+C(160,226,30,'url(#jp)')+E(144,236,13,10,'#F27A9B')+C(140,236,3,'#8A2E3B')+C(149,236,3,'#8A2E3B')+C(166,216,4,'#222')+P('M172 198 l12 -14 4 18Z','#F28DAA')+
ln('M292 246 q16 -8 8 -18 q-10 -6 -6 8','#F28DAA',4)+R(186,288,12,22,4,'#F28DAA')+R(262,288,12,22,4,'#F28DAA')};

// 19 医 medicina – botiquín: 匚 es la valija blanca abierta y adentro remedios, cápsulas y cruz roja
S['医']={bg:['#E4F4F7','#AEDCE5'],art:shadow(205,312,120,.15)+
D(lg('yc','#FFFFFF','#DDE6EE'))+
R(170,62,70,24,10,'none')+ln('M180 92 V74 q0 -10 10 -10 h30 q10 0 10 10 V92','#8D99AE',8)+
R(102,88,206,220,18,'url(#yc)')+R(286,88,22,220,0,'#C5D2DD',.6)+
P('M250 100 h24 v20 h20 v24 h-20 v20 h-24 v-20 h-20 v-24 h20Z','#E63946')+
E(150,270,16,8,'#FF6B81',null,-30)+E(262,200,16,8,'#4FC3F7',null,20)+P('M150 270 l-12 6 a8 8 0 0 1 -4 -14 l12 -6Z','#fff')+
R(276,232,14,50,6,'#fff')+R(278,262,10,18,4,'#E63946')+spark(330,70,10,'#fff')};

// 20 先 primero – corredor que llega primero: el horizontal es la cinta de llegada, 儿 sus piernas, medalla de oro
S['先']={bg:['#E6F6E2','#B4DEA8'],art:'<rect x="0" y="300" width="400" height="100" fill="#E07A4F"/><path d="M0 330 H400 M0 366 H400" stroke="#fff" stroke-width="4" opacity=".7"/>'+
D(lg('xs','#4F8BEA','#2D5FBF'))+
R(46,120,10,190,3,'#ddd')+R(344,110,10,200,3,'#ddd')+sl('M50 210 L350 186','#E63946',10)+
P('M150 92 C170 82 220 82 236 92 L246 200 L148 206Z','url(#xs)')+R(170,130,46,34,6,'#fff')+C(193,147,9,'#2D5FBF')+
sl('M150 104 L110 70','#2D5FBF',20)+hand(104,64,12,SK)+sl('M236 100 L280 70','#2D5FBF',20)+hand(286,64,12,SK)+
P('M154 200 L244 196 L236 236 L170 240Z','#2B2D42')+shoe(88,312,15,'#FFC93C')+shoe(330,258,14,'#FFC93C')+
head(194,54,26,{style:'short',hair:'#2B1E16',eyes:'smile',mouth:'grin'})+ln('M178 80 L194 112 L210 80','#E63946',4)+C(194,118,12,'#FFC93C')+C(194,118,6,'#E0A100')};

// 21 名 nombre – al anochecer (夕 = luna) se te llama por tu nombre: el 口 es el cartelito con tu nombre
S['名']={bg:['#3A3F7A','#7A6BC0'],art:star(60,60,8,'#FFE066')+star(330,70,10,'#FFE066')+star(300,170,6,'#fff')+star(80,200,6,'#fff')+
D(lg('mm','#FFF3A0','#FFC93C')+lg('mt','#FFFFFF','#E6E9F2'))+
P('M210 50 C130 60 90 160 130 230 C80 160 110 70 210 50Z','url(#mm)')+
R(150,226,136,90,12,'url(#mt)')+R(150,226,136,26,12,'#E63946')+R(150,240,136,12,0,'#E63946')+ln('M170 272 q10 -12 20 0 t20 0 t20 0 t20 0 t20 0','#3E6FD1',4)+ln('M172 296 h90','#C5CCD8',3)+
C(218,222,6,'#C7CED6')};

// 22 字 carácter – bajo el techo de la escuela (宀) un nene (子) escribe con un pincel enorme sobre su papel
S['字']={bg:['#FFF3DC','#F6D8A0'],art:
D(lg('zr','#F2634A','#C2402A'))+
P('M80 120 L200 46 L320 120 L300 126 L200 66 L100 126Z','url(#zr)')+
R(70,290,260,50,6,'#FFFDF5')+R(60,286,16,58,6,'#C99464')+R(324,286,16,58,6,'#C99464')+ln('M100 306 q10 10 0 22 M130 304 h20 M140 300 v30 M180 310 q14 -6 20 8 M240 304 l10 26 M250 304 l-12 24','#222',5)+
P('M150 196 C170 184 230 184 246 196 L240 288 L156 288Z','#5FB3E6')+
ln('M316 222 L332 130','#C99464',9)+P('M310 222 q6 30 10 34 q6 -6 6 -32Z','#222')+hand(318,214,13,SK)+hand(88,230,13,SK)+
head(194,162,26,{style:'kid',hair:'#3A2A20',eyes:'open',mouth:'smile'})};

// 23 们 plural – una persona (亻) en la puerta (门) por donde se asoma todo un grupo de amigos
S['们']={bg:['#E8F1FF','#B9CFF2'],art:floor(310,'#D7DFF0','#B7C3DD')+
D(lg('mn','#C99464','#8E5F36')+lg('mi','#FFF4D6','#F4D99E'))+
R(158,106,134,204,4,'url(#mi)')+
head(198,170,22,{style:'short',hair:'#3A2A20',eyes:'open',mouth:'grin'})+head(250,164,22,{style:'long',hair:'#8A4B2A',eyes:'smile',mouth:'smile'})+head(224,214,22,{style:'curly',hair:'#2B1E16',eyes:'open',mouth:'o'})+
P('M176 236 L272 236 L280 310 L168 310Z','#7CC46A')+
P('M70 170 C90 160 112 160 120 170 L118 310 L70 310Z','#E8682A')+head(96,100,26,{style:'short',hair:'#5B3A26',eyes:'smile',mouth:'grin'})+sl('M118 180 L150 150','#E8682A',16)+hand(154,146,10,SK)};

// 24 客 invitado – llega un invitado a la casa (宀) con un regalo: el 口 es la caja con moño
S['客']={bg:['#FFEFD6','#F7CC92'],art:floor(316,'#EFD3AA','#DDB886')+
D(lg('kr','#F2634A','#C2402A')+lg('kg','#FF6B81','#D93A5A'))+
P('M80 116 L200 44 L320 116 L300 122 L200 64 L100 122Z','url(#kr)')+
R(150,128,100,130,6,'#9C6B3F')+C(234,196,5,'#FFC93C')+
R(134,254,108,58,6,'url(#kg)')+R(180,254,16,58,0,'#FFE066')+P('M188 254 c-30 -30 -40 0 0 0 c30 -30 40 0 0 0Z','#FFE066')+
head(300,186,24,{style:'short',hair:'#3A2A20',eyes:'smile',mouth:'grin'})+P('M282 158 h36 l-4 -18 h-28Z','#3E4A7A')+E(300,160,30,5,'#3E4A7A')+P('M280 212 L322 212 L330 310 L272 310Z','#4FA3E0')};

// 25 工 trabajo – viga de acero naranja con remaches y casco amarillo encima; llave inglesa al costado
S['工']={bg:['#FFF4D1','#F6D98C'],art:floor(300,'#C9CDD3','#A7AEB8')+P('M60 300 l20 -50 l20 50Z M300 300 l20 -50 l20 50Z','#FF8A00')+ln('M70 280 h20 M310 280 h20','#fff',5)+
D(lg('gi','#FFA149','#E0661F'))+
P('M124 110 L288 106 L290 140 L124 144Z','url(#gi)')+P('M176 140 L210 140 L210 250 L176 250Z','url(#gi)')+P('M66 248 L340 248 L340 282 L66 282Z','url(#gi)')+
C(140,126,4,'#9E4512')+C(270,122,4,'#9E4512')+C(90,266,4,'#9E4512')+C(316,266,4,'#9E4512')+
P('M158 106 C160 64 236 62 238 104Z','#FFD43B')+R(150,100,96,10,4,'#F2B705')+ln('M196 66 V100','#F2B705',5)+
ln('M300 210 L360 160','#9AA3AD',10)+C(362,158,12,'#9AA3AD')+C(366,154,6,'#FFF4D1')};

// 26 作 hacer – un trabajador (亻) pinta con rodillo; 乍 es el estante de herramientas con latas de pintura
S['作']={bg:['#E3F1FB','#AFD3EE'],art:floor(320,'#D8CBB5','#BCA987')+
D(lg('zv','#FF9F45','#E8682A'))+
R(236,190,80,10,3,'#9C6B3F')+R(236,238,80,10,3,'#9C6B3F')+R(250,160,26,30,4,'#4FC3F7')+R(282,164,24,26,4,'#FF6B81')+R(256,208,22,30,4,'#7BD86B')+R(286,212,22,26,4,'#FFD43B')+
P('M112 150 C130 142 150 144 154 152 L150 300 L104 300Z','url(#zv)')+ln('M118 170 h30 M116 200 h32','#FFE066',5)+
ln('M154 170 L196 140','#8B5A33',5)+R(186,118,40,22,6,'#4FC3F7')+hand(154,172,11,SK)+
R(106,300,20,22,5,'#2B2D42')+R(130,300,20,22,5,'#2B2D42')+
head(134,108,26,{style:'short',hair:'#3A2A20',eyes:'open',mouth:'smile'})+P('M110 96 C112 70 156 70 158 96Z','#FFD43B')+drop(212,160,6,'#4FC3F7')};

// 27 我 yo – un nene se señala el pecho orgulloso y su banderita (戈) dice "¡yo!"
S['我']={bg:['#FFF0D6','#F8CF96'],art:
D(lg('ws','#FFD54A','#F2A900')+lg('wf','#FF6B6B','#D93A3A'))+
P('M236 90 L300 112 L250 140Z','url(#wf)')+star(260,114,8,'#FFE066')+
P('M92 168 C120 156 200 154 214 166 L210 300 L96 300Z','url(#ws)')+star(150,232,16,'#E63946')+
hand(170,222,12,SK)+sl('M120 180 L166 222','#F2A900',16)+
head(126,96,32,{style:'kid',hair:'#3A2A20',eyes:'smile',mouth:'grin'})+spark(60,60,10,'#fff')};

// 28 你 vos – una persona (亻) te saluda con la mano y su globo de diálogo (尔) te habla a vos
S['你']={bg:['#E6F4FF','#B3D8F5'],art:
D(lg('nb','#FFFFFF','#E3ECF5')+lg('nn','#4FC3B5','#2A9286'))+
P('M180 70 C180 54 300 50 310 66 L316 260 C316 300 290 316 240 316 L200 316 L176 340 L182 312 C170 300 172 260 172 240Z','url(#nb)')+
P('M100 150 C116 142 140 142 146 150 L144 310 L96 310Z','url(#nn)')+sl('M140 160 L160 120','#2A9286',16)+hand(162,112,11,SK)+ln('M150 92 q6 -8 14 -4 M168 96 q8 -2 10 6','#fff',3)+
head(122,104,28,{style:'long',hair:'#5B3A26',eyes:'smile',mouth:'grin'})};

// 29 您 usted – saludo respetuoso: persona que ofrece una taza de té y debajo el corazón (心) de la cortesía
S['您']={bg:['#FBEAF2','#EDBDD2'],art:
D(lg('nh','#FF7F96','#E0405A'))+
P('M200 330 C110 290 90 240 120 220 C150 204 180 220 200 244 C220 220 250 204 280 220 C310 240 290 290 200 330Z','url(#nh)')+E(140,240,10,16,'#fff',.6,-30)+
P('M232 80 h44 l-6 30 h-32Z','#fff')+ln('M276 88 q14 4 4 16','#fff',4)+ln('M246 70 q-6 -10 4 -18 M260 70 q-6 -10 4 -18','#fff',3,.8)+
head(130,62,26,{style:'bun',hair:'#2B1E16',eyes:'closed',mouth:'smile'})+spark(330,160,8,'#fff')};

// 30 他 él – un chico (亻, gorra azul) con su patineta: el gancho de 也 es la tabla con ruedas
S['他']={bg:['#E0F0FF','#A9CDEE'],art:floor(310,'#C9D3DE','#A9B4C2')+
D(lg('ts','#4F8BEA','#2D5FBF'))+
P('M98 150 C116 142 140 142 146 152 L144 300 L94 300Z','url(#ts)')+ln('M104 180 h36','#9FC3FF',5)+R(96,298,20,20,5,'#2B2D42')+R(122,298,20,20,5,'#2B2D42')+
P('M172 260 C190 280 300 280 322 256 L324 270 C300 294 186 294 170 274Z','#FF8A00')+C(204,296,12,'#2B2D42')+C(292,296,12,'#2B2D42')+C(204,296,4,'#ccc')+C(292,296,4,'#ccc')+
head(124,104,28,{style:'short',hair:'#2B1E16',eyes:'open',mouth:'grin'})+P('M96 98 C98 64 152 64 154 98Z','#2D5FBF')+P('M150 94 h30 q-4 -10 -30 -8Z','#2D5FBF')};

// 31 她 ella – una chica (女 = vestido rosa) y su cartera (也) colgada del brazo
S['她']={bg:['#FFE6EE','#F6B7CB'],art:
D(lg('td','#F78FB3','#D9497A')+lg('tb','#B07CE0','#7A48B8'))+
P('M124 92 C110 150 96 200 72 300 L160 302 C152 240 144 170 136 92Z','url(#td)')+ln('M82 266 Q118 278 156 270','#fff',4,.6)+
ln('M190 210 Q234 120 284 170','#7A48B8',6)+P('M172 208 L292 166 L300 270 C300 286 290 292 276 292 L196 292 C182 292 176 286 174 270Z','url(#tb)')+R(220,214,30,14,5,'#FFD43B')+
head(124,58,28,{style:'long',hair:'#8A4B2A',eyes:'smile',mouth:'smile'})+E(148,40,8,6,'#F2667E')};

// 32 它 eso (animales) – una viborita mascota bajo su techito (宀): el gancho es su cuerpo verde
S['它']={bg:['#EAF7DC','#BFE3A0'],art:floor(310,'#CFE7B5','#B0D392')+
D(lg('tr','#F2634A','#C2402A')+lg('tg','#7BD86B','#3E9E44'))+
P('M84 140 L200 60 L316 140 L296 144 L200 80 L104 144Z','url(#tr)')+
sl('M150 178 C160 260 170 300 230 298 C270 298 286 280 286 248','url(#tg)',30)+sl('M240 182 L170 236','url(#tg)',24)+
C(290,236,20,'#5DBE5A')+C(284,230,4,'#222')+C(298,230,4,'#222')+ln('M290 254 v12 l-5 6 M290 266 l5 6','#E63946',3)};

// 33 这 este – 辶 es el camino y 文 un cartel señalizador: una mano grande apunta "¡este!"
S['这']={bg:['#FFF4DA','#F6D9A0'],art:
D(lg('zr','#A7AEB8','#7D8693')+lg('zs','#C99464','#8E5F36'))+
P('M60 270 C140 260 260 300 340 290 L360 330 C260 340 140 300 50 310Z','url(#zr)')+ln('M90 288 h20 M170 296 h20 M250 310 h20','#fff',4)+
R(176,140,128,80,8,'url(#zs)')+R(234,220,14,70,3,'#7E5434')+P('M196 170 h70 l14 10 -14 10 h-70Z','#FFE066')+
P('M90 40 h40 v-12 l30 22 -30 22 v-12 h-40Z','#FF6B81')+C(100,40,0,'#fff')};

// 34 那 aquel – una bandera roja (阝) en una colina lejana: "aquella de allá"
S['那']={bg:['#DDF0FF','#9FCDEF'],art:'<path d="M0 260 Q100 180 220 240 Q300 200 400 250 V400 H0Z" fill="#9BD686"/><path d="M0 300 Q200 250 400 300 V400 H0Z" fill="#7CC46A"/>'+cloud(110,60,0.5)+
D(lg('nf','#FF6B6B','#D93A3A'))+
P('M228 100 L300 92 L282 150 L310 206 L230 220Z','url(#nf)')+
R(120,130,40,40,4,'#FFF6E2')+P('M114 132 L140 110 L166 132Z','#E4572E')};

// 35 哪 ¿cuál? – 口 se mira con una lupa y 那 es un mapa con su chinche: ¿dónde está?
S['哪']={bg:['#F2ECFF','#CDBDF2'],art:
D(lg('qm','#FFF6E2','#F2DDB6'))+
P('M140 96 L320 92 L330 330 L140 330Z','url(#qm)')+ln('M200 96 V330 M260 94 V330','#E2C79A',3)+ln('M150 200 q40 -30 80 10 t90 -20','#4FC3F7',6,.7)+
C(290,200,10,'#E63946')+C(288,196,3,'#fff')+
C(96,168,46,'#BFE6FF',.55)+'<circle cx="96" cy="168" r="46" fill="none" stroke="#8D99AE" stroke-width="8"/>'+ln('M128 202 L160 240','#8D99AE',12)+
qmark(70,70,22,'#7A48B8')};

// 36 谁 ¿quién? – un búho (隹 = pájaro) que pregunta "¿quién? ¿quién?"; 讠 es su globo de pregunta
S['谁']={bg:['#2E3A6E','#5C6BB0'],art:star(60,40,6,'#FFE066')+star(340,50,8,'#FFE066')+C(330,90,22,'#FFF3A0')+C(340,84,20,'#2E3A6E')+
D(lg('qo','#C9946A','#8E5F36'))+
R(150,300,200,16,6,'#7E5434')+
P('M180 120 C200 70 310 70 320 120 L326 290 C300 316 210 316 182 290Z','url(#qo)')+P('M206 200 C220 170 290 170 302 200 L300 280 C280 300 226 300 208 280Z','#F2DDB6')+
C(230,128,20,'#fff')+C(286,124,20,'#fff')+C(232,130,9,'#222')+C(284,126,9,'#222')+P('M252 140 l10 14 10 -14Z','#FFB703')+
qmark(90,110,26,'#FFE066')};

// 37 什 qué – una persona curiosa (亻) frente a una caja misteriosa: 十 es la cinta dorada de la caja
S['什']={bg:['#FFF0E0','#F7CDA6'],art:
D(lg('sx','#A98BE0','#6E4CB8'))+
R(166,98,148,216,10,'url(#sx)')+R(294,98,20,216,0,'#4E3592',.5)+P('M240 74 c-30 -30 -40 6 0 6 c40 0 30 -36 0 -6Z','#FFD43B')+
qmark(204,250,18,'#fff')+qmark(280,250,18,'#fff')+
P('M98 150 C116 142 136 142 142 150 L140 300 L94 300Z','#4FC3B5')+
head(120,104,28,{style:'short',hair:'#3A2A20',eyes:'wide',mouth:'o'})+qmark(70,50,18,'#E8682A')};

// 38 么 ¿qué? – un gatito curioso juega con un ovillo de lana (el triángulo) y el hilo sigue los trazos
S['么']={bg:['#FFEAF2','#F5BCD3'],art:floor(318,'#F3D3DC','#E7B6C4')+
D(rg('mo','#FF9AB8','#D9497A'))+
C(206,240,44,'url(#mo)')+ln('M176 220 q30 -20 60 6 M172 250 q34 -16 70 6 M186 270 q20 -10 40 0','#fff',3,.6)+
P('M300 300 C300 270 320 262 340 262 C360 262 372 276 370 300Z','#F9BE76')+P('M314 266 l4 -16 10 14Z M348 264 l8 -14 6 16Z','#F9BE76')+C(330,282,3,'#222')+C(350,282,3,'#222')+
qmark(90,70,22,'#D9497A')+qmark(310,90,16,'#D9497A')};

// 39 怎 ¿cómo? – engranajes de una idea (乍) sobre un corazón (心) que piensa cómo hacerlo; lamparita encendida
S['怎']={bg:['#E9F6FF','#B3DAF3'],art:
D(lg('zh','#FF7F96','#E0405A')+rg('zl','#FFF7B0','#FFC93C'))+
C(236,150,40,'#9AA3AD')+C(236,150,16,'#E9F6FF')+C(140,210,26,'#C7CED6')+C(140,210,10,'#E9F6FF')+
P('M200 330 C110 296 92 250 120 230 C150 214 180 230 200 250 C220 230 250 214 280 230 C308 250 290 296 200 330Z','url(#zh)')+
C(320,70,24,'url(#zl)')+R(310,92,20,14,3,'#8D99AE')+spark(286,52,7,'#FFB703')+spark(354,50,7,'#FFB703')};

// 40 样 forma – un árbol (木) y una ovejita lanuda (羊) con cuernos en los dos puntos de arriba
S['样']={bg:['#E6F6DA','#B4DD9C'],art:ground(320)+
D(lg('yt','#6ED36B','#3E9E44'))+
C(118,92,40,'url(#yt)')+C(90,120,26,'url(#yt)')+C(150,120,26,'url(#yt)')+
C(214,180,30,'#fff')+C(258,170,32,'#fff')+C(290,200,28,'#fff')+C(240,220,36,'#fff')+C(200,230,26,'#fff')+C(286,250,28,'#fff')+
R(214,280,12,40,5,'#4A3A3A')+R(270,280,12,40,5,'#4A3A3A')+
E(232,120,24,28,'#5A4848')+C(222,116,4,'#fff')+C(242,116,4,'#fff')+ln('M194 92 q-10 20 10 26 M270 72 q14 20 -6 30','#C9A26A',7)};

// 41 几 ¿cuántos? – mesita baja (几) con unas pocas frutas encima para contar
S['几']={bg:['#FFF1D6','#F7D49A'],art:floor(306,'#EAD0A8','#D6B17E')+
D(lg('jt','#C99464','#8E5F36'))+
R(132,100,112,22,6,'url(#jt)')+C(160,84,16,'#E63946')+C(196,80,18,'#FFB703')+C(232,86,14,'#7BD86B')+E(156,78,4,6,'#fff',.6)+
qmark(320,120,26,'#E8682A')};

// 42 多 mucho – noche llena de estrellas: los dos 夕 son dos lunas y hay muchísimas estrellas
S['多']={bg:['#2D3570','#6A5FB0'],art:
D(lg('dm','#FFF3A0','#FFC93C'))+
P('M200 60 C130 70 110 140 140 190 C100 140 120 70 200 60Z','url(#dm)')+P('M240 170 C160 190 140 270 180 320 C130 270 150 190 240 170Z','url(#dm)')+
star(60,60,9,'#FFE066')+star(330,60,11,'#FFE066')+star(300,140,8,'#fff')+star(70,170,7,'#fff')+star(340,240,10,'#FFE066')+star(60,300,9,'#FFE066')+star(300,330,7,'#fff')+star(110,350,6,'#fff')+star(250,40,6,'#fff')+star(360,320,6,'#fff')};

// 43 少 poco – frasco de vidrio casi vacío: apenas dos caramelos en el fondo
S['少']={bg:['#FFEBD9','#F7C79C'],art:shadow(200,334,100,.15)+
'<rect x="100" y="90" width="200" height="240" rx="30" fill="#DFF3FF" opacity=".55" stroke="#9FC8E6" stroke-width="6"/>'+R(118,62,164,30,8,'#E8682A')+
C(150,308,14,'#FF6B81')+C(184,312,12,'#4FC3F7')+E(124,180,8,40,'#fff',.6)};

// 44 大 grande – un hombre enorme con los brazos abiertos al lado de un ratoncito chiquito
S['大']={bg:['#E3F3FF','#A9D3F2'],art:ground(310)+
D(lg('dd','#FF8A50','#D9532A'))+
hand(104,180,14,SK)+hand(296,164,14,SK)+
P('M160 168 L210 166 L226 220 L186 220Z','url(#dd)')+P('M166 170 C176 150 200 150 210 168 L222 230 L170 232Z','url(#dd)')+
shoe(84,306,16)+shoe(336,306,16)+
head(184,48,28,{style:'short',hair:'#2B1E16',eyes:'open',mouth:'grin'})+
E(350,300,14,10,'#9AA3AD')+C(340,290,6,'#C7CED6')+C(358,296,2,'#222')};

// 45 小 pequeño – un pollito chiquito al pie del gancho, picoteando las semillitas que caen (los dos puntos)
S['小']={bg:['#FFF6D6','#FFE08A'],art:ground(300,'#B5D96A','#93C24E')+
D(rg('xc','#FFF3A0','#FFC93C'))+
C(250,262,34,'url(#xc)')+C(262,226,22,'url(#xc)')+C(268,222,3,'#222')+P('M282 228 l12 4 -12 4Z','#FF8A00')+E(240,266,14,8,'#F5B700')+
E(100,240,6,4,'#A8693D')+E(310,226,6,4,'#A8693D')+E(286,280,4,3,'#A8693D')};

// 46 好 bueno – mamá (女) abraza a su hijo (子): lo bueno
S['好']={bg:['#FFE8E8','#F6B9B9'],art:heart(330,60,14,'#F2667E')+heart(80,330,10,'#F2667E')+spark(60,60,9,'#fff')+
D(lg('hm','#F78FB3','#D9497A')+lg('hc','#FFD54A','#F2A900'))+
P('M128 92 C112 150 98 200 74 296 L166 298 C156 240 148 170 140 92Z','url(#hm)')+
P('M200 200 C220 190 260 190 276 200 L270 300 L206 300Z','url(#hc)')+hand(180,202,13,SK)+hand(332,194,13,SK)+
head(128,58,28,{style:'bun',hair:'#5B3A26',eyes:'smile',mouth:'smile'})+head(234,78,26,{style:'kid',hair:'#3A2A20',eyes:'smile',mouth:'grin'})};

// 47 高 alto – torre-pagoda altísima: el punto es la aguja, el horizontal el alero y los 口 sus ventanas
S['高']={bg:['#DDEFFF','#A0CBEE'],art:cloud(70,150,0.45)+cloud(340,230,0.4)+ground(318)+
D(lg('gw','#FFF6E2','#F0D9AE')+lg('gr','#F2634A','#C2402A'))+
R(110,116,180,204,6,'url(#gw)')+R(268,116,22,204,0,'#E2C79A',.7)+
P('M90 122 Q200 96 310 110 L296 126 Q200 112 104 136Z','url(#gr)')+P('M160 196 Q200 186 250 190 L244 204 Q200 200 166 208Z','#C2402A')+
R(156,136,64,40,4,'#9ED3F3')+R(174,238,52,40,4,'#9ED3F3')+R(186,290,30,30,8,'#8B5A33')+
P('M192 70 L196 30 L200 70Z','#FFC93C')+C(196,30,6,'#FFC93C')};

// 48 兴 alegría – festejo: brazos arriba (horizontal), piernas saltando y fuegos artificiales en los tres trazos de arriba
S['兴']={bg:['#2F3B78','#6E62B8'],art:
D(lg('xg','#FFD54A','#F2A900'))+
star(120,110,10,'#FF6B81')+star(190,80,10,'#4FC3F7')+star(270,80,12,'#FFE066')+spark(80,60,8,'#fff')+spark(330,120,9,'#fff')+
C(60,250,6,'#FF6B81')+C(340,260,6,'#7BD86B')+R(100,330,10,6,2,'#FFE066')+R(300,320,10,6,2,'#4FC3F7')+
hand(72,208,13,SK)+hand(332,203,13,SK)+
P('M166 210 L236 206 L240 250 L170 252Z','url(#xg)')+shoe(98,306,14,'#FF6B81')+shoe(292,306,14,'#FF6B81')+
head(200,170,26,{style:'kid',hair:'#3A2A20',eyes:'smile',mouth:'grin'})};

// 49 热 caliente – olla al rojo vivo con vapor (执) sobre cuatro llamas (灬)
S['热']={bg:['#FFF0D6','#FFC48A'],art:sun(345,60,22)+
D(lg('rp','#FF8A50','#C9301E')+lg('rf','#FFD54A','#FF5A1F'))+
P('M80 140 L320 120 L310 230 C300 250 100 250 90 230Z','url(#rp)')+R(60,132,24,12,5,'#7E2A1A')+R(316,114,24,12,5,'#7E2A1A')+E(160,170,18,30,'#fff',.25)+
ln('M150 110 q-10 -16 4 -32 M200 104 q-10 -16 4 -32 M250 100 q-10 -16 4 -32','#fff',5,.8)+
P('M110 320 C90 300 100 270 120 254 C124 280 140 284 136 320Z','url(#rf)')+P('M170 320 C150 296 162 266 178 252 C182 280 198 286 190 320Z','url(#rf)')+P('M222 320 C206 296 214 268 232 254 C236 282 252 286 244 320Z','url(#rf)')+P('M276 320 C258 298 268 270 286 252 C290 280 306 286 298 320Z','url(#rf)')};

// 50 冷 frío – 冫 son carámbanos de hielo; 令 es una casita con techo nevado bajo los copos
S['冷']={bg:['#E4F2FF','#A9CDEE'],art:'<path d="M0 300 Q200 280 400 300 V400 H0Z" fill="#fff"/>'+
D(lg('lr','#7FA8E0','#3E6FB8'))+
P('M200 66 L120 216 L134 218 L200 92 L270 170 L340 190 L346 178 L276 160Z','url(#lr)')+P('M200 70 L126 210 L140 200 L200 90Z','#fff')+
R(160,220,110,90,6,'#FFF6E2')+R(196,250,30,60,4,'#8B5A33')+
P('M90 100 l-6 30 -6 -30Z M90 200 l-6 30 -6 -30Z','#BFE6FF')+
star(60,60,7,'#fff')+star(320,80,8,'#fff')+star(340,250,7,'#fff')+star(60,260,6,'#fff')};

// 51 漂 flotar / lindo – barquito de papel lindo que flota (票) sobre el agua (氵 = gotas)
S['漂']={bg:['#E0F4FF','#A7D7F2'],art:
D(lg('pw','#6EC6FF','#2F86C9'))+
P('M0 290 q40 -16 80 0 t80 0 t80 0 t80 0 t80 0 V400 H0Z','url(#pw)')+ln('M20 320 q30 -10 60 0 M200 330 q30 -10 60 0','#fff',4,.7)+
P('M150 240 L320 230 L290 286 L176 290Z','#fff')+P('M240 230 L240 120 L300 226Z','#FFE3EC')+P('M236 232 L236 130 L180 230Z','#fff')+
heart(270,180,10,'#F2667E')+drop(110,110,10,'#6EC6FF')+drop(100,160,10,'#6EC6FF')};

// 52 亮 brillante – farol chino encendido: el 口 es la luz y irradia brillo a su alrededor
S['亮']={bg:['#2E3466','#5E5AA6'],art:
D('<radialGradient id="lg2"><stop offset="0" stop-color="#FFF4B0"/><stop offset="1" stop-color="#FFF4B0" stop-opacity="0"/></radialGradient>'+rg('ll','#FFE38A','#E0402A',.5,.4,.7))+
C(200,180,170,'url(#lg2)')+
E(200,170,80,72,'url(#ll)')+R(160,96,80,16,6,'#C2402A')+R(160,236,80,16,6,'#C2402A')+ln('M170 110 q-30 60 0 126 M230 110 q30 60 0 126','#FFC93C',3,.8)+
spark(70,70,12,'#FFE066')+spark(330,80,12,'#FFE066')+spark(80,300,9,'#fff')+spark(330,300,9,'#fff')};

// 53 忙 ocupado – una persona apurada (忄, gotas de sudor) y su escritorio (亡) con papeles y un reloj despertador sonando
S['忙']={bg:['#FFF0DC','#F6CC9A'],art:
D(lg('mg','#C99464','#8E5F36'))+
R(176,188,150,70,6,'url(#mg)')+R(196,150,60,40,3,'#fff')+R(200,140,60,40,3,'#F4F4F8')+R(260,160,50,30,3,'#FFF3B0')+
C(300,96,30,'#FF6B6B')+C(300,96,22,'#fff')+ln('M300 96 V80 M300 96 l12 6','#222',3)+C(278,70,8,'#FFC93C')+C(322,70,8,'#FFC93C')+ln('M262 62 l-8 -8 M338 62 l8 -8','#E63946',3)+
P('M110 140 C124 134 140 134 146 140 L144 316 L108 316Z','#5AA9E6')+
head(128,48,24,{style:'short',hair:'#3A2A20',eyes:'wide',mouth:'o',brows:'sad'})+drop(70,60,8,'#7FC7F2')+drop(180,40,7,'#7FC7F2')};

// 54 累 cansado – 田 es una cara cansada (ojeras, ojos a medio cerrar) y 糸 su cuerpo desplomado; "Zzz"
S['累']={bg:['#E6E6F8','#BDBDE6'],art:
D(lg('lf',SK,SK2)+lg('lb','#8E9BD6','#5A68AE'))+
R(120,74,144,90,26,'url(#lf)')+P('M146 116 h24 M210 112 h24','none')+ln('M146 118 q12 8 24 0 M212 114 q12 8 24 0','#2b2b2b',4)+E(158,128,12,4,'#9C8CC0',.6)+E(224,124,12,4,'#9C8CC0',.6)+E(192,148,8,6,'#8A2E3B')+
P('M140 170 C170 160 230 158 256 170 L270 316 L124 316Z','url(#lb)')+
ln('M292 70 h20 l-20 22 h20 M320 40 h14 l-14 16 h14','#fff',4)};

// 55 快 rápido – corredor a toda velocidad: el cuadrado es su cara, el horizontal los brazos y las barridas las piernas; 忄 son líneas de velocidad
S['快']={bg:['#E4F6FF','#A9DAF5'],art:ground(320)+
D(lg('ks','#FF6B6B','#D93A3A'))+
ln('M30 120 h50 M20 170 h60 M40 220 h40 M30 270 h50','#fff',6,.8)+
P('M180 200 L260 196 L250 250 L196 252Z','url(#ks)')+hand(150,214,12,SK)+hand(330,204,12,SK)+
C(220,166,36,SK)+C(206,164,4,'#222')+C(236,162,4,'#222')+ln('M208 182 q12 8 24 0','#7a3a2a',3)+P('M186 150 C190 120 250 116 256 148 C236 136 206 136 186 150Z','#3A2A20')+
shoe(140,310,14,'#2B2D42')+shoe(340,312,14,'#2B2D42')+C(110,320,14,'#E7DCC8',.8)+C(90,312,10,'#E7DCC8',.7)};

// 56 慢 lento – un caracol: el caparazón espiral sobre 曼 y su cuerpo a lo largo del 又; 忄 es la estela
S['慢']={bg:['#EAF6DD','#BCDDA0'],art:ground(322)+
D(rg('mc','#FFC27A','#C2702A'))+
P('M150 300 C160 270 300 270 330 296 C340 310 160 316 150 300Z','#E9C89A')+ln('M300 280 L310 236 M318 284 L334 244','#E9C89A',6)+C(310,234,5,'#222')+C(334,242,5,'#222')+
C(222,150,74,'url(#mc)')+'<path d="M222 150 m-10 0 a10 10 0 1 1 20 0 a20 20 0 1 1 -40 0 a30 30 0 1 1 60 0 a40 40 0 1 1 -80 0 a50 50 0 1 1 100 0" fill="none" stroke="#8E4A1A" stroke-width="5"/>'+
ln('M60 300 q20 6 40 0','#CFE6F5',6,.8)};

// 57 新 nuevo – hacha nueva y reluciente (斤) junto a la leña recién cortada con un brote nuevo (亲)
S['新']={bg:['#FFF4DA','#F5D79C'],art:floor(310,'#E8CFA5','#D3B07E')+
D(lg('xa','#E8EEF4','#9AA6B4'))+
E(130,290,60,18,'#C99464')+E(130,290,50,12,'#F2D6A8')+ln('M100 290 a30 8 0 0 0 60 0','#B98A5A',2)+P('M130 270 C120 240 140 226 150 222 C150 246 142 260 130 270Z','#7BD86B')+
P('M236 100 L290 88 L296 140 L238 136Z','url(#xa)')+E(260,108,14,6,'#fff',.8)+R(268,140,14,190,5,'#A8693D')+
spark(320,70,12,'#FFE066')+spark(210,70,8,'#FFE066')+spark(330,180,7,'#fff')};

// 58 对 correcto – una mano (又) con pulgar arriba junto a un examen con una gran tilde verde (寸)
S['对']={bg:['#E4F7E6','#ABDDB2'],art:
D(lg('dp','#FFFFFF','#E9EEF3'))+
R(186,70,140,250,10,'url(#dp)')+ln('M210 100 h90 M210 120 h70 M210 300 h80','#C5CCD8',4)+ln('M286 200 l14 14 26 -36','#3FB24E',8)+
P('M90 150 C110 130 170 130 176 150 L170 250 C150 270 110 270 90 250Z','#FFD2A8')+E(110,130,10,24,'#FFD2A8',null,-10)+
star(70,70,10,'#FFE066')+spark(350,60,8,'#fff')};

// 59 错 equivocado – hoja de examen llena de cruces rojas (昔) y un lápiz rojo (钅)
S['错']={bg:['#FFE7E3','#F5B4A8'],art:
D(lg('cp','#FFFFFF','#EEE6E3'))+
R(176,70,160,260,10,'url(#cp)')+ln('M300 110 l20 20 M320 110 l-20 20 M300 240 l20 20 M320 240 l-20 20','#E63946',5)+ln('M196 290 h60','#C5CCD8',4)+
P('M60 300 L130 80 L150 86 L80 306Z','#E63946')+P('M60 300 L80 306 L64 320Z','#F2D6A8')+R(124,70,26,14,3,'#F2A0A8')};

// 60 真 verdadero – lupa que comprueba un diamante auténtico: 目 dentro del lente y 八 el mango y el brillo
S['真']={bg:['#E8F1FF','#B6CDF2'],art:
D(lg('zd','#C4F1FF','#4FA9E8'))+
C(194,196,78,'#E8F7FF',.6)+'<circle cx="194" cy="196" r="78" fill="none" stroke="#C99464" stroke-width="10"/>'+ln('M250 254 L300 320','#8E5F36',16)+
P('M164 170 L224 170 L242 194 L194 246 L146 194Z','url(#zd)')+P('M164 170 L194 194 L224 170 M146 194 H242','none')+ln('M164 170 L194 194 L224 170','#fff',2,.8)+
spark(90,80,12,'#FFE066')+spark(310,80,10,'#FFE066')+spark(330,180,8,'#fff')};

// 61 贵 caro – cofre del tesoro (贝 = concha, dinero) lleno de monedas, con una corona dorada arriba (中)
S['贵']={bg:['#FFF3D6','#F6D58C'],art:
D(lg('gc','#C99464','#8E5F36')+lg('gk','#FFE066','#E0A100'))+
P('M140 110 L160 70 L190 100 L210 64 L230 100 L260 70 L270 110 Z','url(#gk)')+C(210,60,6,'#E63946')+C(160,66,5,'#4FC3F7')+C(260,66,5,'#4FC3F7')+
R(140,192,124,140,10,'url(#gc)')+R(140,240,124,10,0,'#FFC93C')+R(194,226,16,30,4,'#FFC93C')+
C(110,316,14,'url(#gk)')+C(296,320,14,'url(#gk)')+C(320,300,12,'url(#gk)')+spark(320,140,10,'#fff')+spark(80,200,8,'#fff')};

// 62 远 lejos – una ruta (辶) que se pierde en el horizonte hacia montañas lejanas (元)
S['远']={bg:['#FFE3C7','#F7B78A'],art:sun(240,110,26)+
'<path d="M0 220 L80 150 L150 210 L230 140 L320 210 L400 160 V400 H0Z" fill="#B7A6D9"/><path d="M0 250 Q200 230 400 250 V400 H0Z" fill="#9BD686"/>'+
P('M190 250 L214 250 L340 400 L60 400Z','#8E99A6')+ln('M202 260 V280 M202 300 V330 M202 350 V390','#fff',4)};

// 63 近 cerca – la casa está acá nomás: 斤 enmarca la puerta y 辶 es el caminito corto que llega
S['近']={bg:['#E2F2FF','#AFD3F0'],art:ground(300)+
D(lg('jh','#FFF6E2','#F0D9AE')+lg('jr','#F2634A','#C2402A'))+
R(180,110,140,190,4,'url(#jh)')+P('M164 116 L250 56 L336 116Z','url(#jr)')+R(228,180,44,120,6,'#8B5A33')+C(262,240,4,'#FFC93C')+
P('M60 300 C120 290 200 300 240 300 L260 330 C200 336 120 330 50 330Z','#E9D3A8')};

// 64 长 largo – una chica de pelo larguísimo que flota en el viento a lo largo de los trazos
S['长']={bg:['#FDEAF6','#EEB9DA'],art:
D(lg('ch','#8A4B2A','#5B2E18'))+
P('M150 70 C240 60 270 140 240 200 C280 250 330 270 360 300 C300 310 240 290 200 240 C170 270 170 300 150 320 C130 260 140 160 150 70Z','url(#ch)')+
ln('M210 120 q30 50 20 90 M230 240 q50 40 110 56','#B5784E',4,.7)+
head(150,70,28,{style:'long',hair:'#6B3A1F',eyes:'smile',mouth:'smile'})+E(174,52,8,6,'#F2667E')};

S['大']={bg:['#E3F3FF','#A9D3F2'],art:ground(310)+sun(340,70,20)+
D(lg('dd','#FF8A50','#D9532A')+lg('dp','#3E6FD1','#27479A'))+
sl('M112 180 L286 164','url(#dd)',34)+hand(98,182,15,SK)+hand(302,162,15,SK)+
P('M150 170 C170 156 220 154 236 168 L226 236 L160 238Z','url(#dd)')+
sl('M168 232 L140 274 L94 300','url(#dp)',30)+sl('M198 196 L262 280 L326 300','url(#dp)',30)+
shoe(82,306,18)+shoe(338,306,18)+
head(184,46,28,{style:'short',hair:'#2B1E16',eyes:'open',mouth:'grin'})+
E(366,302,12,9,'#9AA3AD')+C(358,294,5,'#C7CED6')+C(372,298,2,'#222')+ln('M378 304 q10 0 12 -8','#9AA3AD',2)};
S['几']={bg:['#FFF1D6','#F7D49A'],art:floor(300,'#EAD0A8','#D6B17E')+shadow(200,304,120,.15)+
D(lg('jt','#D9A46E','#8E5F36'))+
P('M120 98 L250 92 L256 124 L116 130Z','url(#jt)')+P('M116 130 L256 124 L256 132 L116 138Z','#6E4425')+
sl('M150 128 L144 220 L92 296','#A8693D',18)+sl('M226 124 L222 240 L236 286 L310 288','#A8693D',18)+
C(150,80,16,'#E63946')+E(146,74,4,6,'#fff',.6)+C(190,76,18,'#FFB703')+E(186,70,4,6,'#fff',.6)+C(228,80,14,'#7BD86B')+ln('M150 64 l2 -8 M190 58 l2 -8','#6E4425',3)+
qmark(320,110,26,'#E8682A')+qmark(70,200,16,'#E8682A')};
S['小']={bg:['#FFF6D6','#FFE08A'],art:ground(300,'#B5D96A','#93C24E')+shadow(262,298,50,.15)+
D(rg('xc','#FFF3A0','#FFC93C'))+
E(262,262,42,36,'url(#xc)')+C(282,214,26,'url(#xc)')+C(290,208,4,'#222')+C(291,207,1.5,'#fff')+P('M306 214 l14 5 -14 6Z','#FF8A00')+P('M240 258 C250 240 274 244 276 262 C262 272 248 270 240 258Z','#F5B700')+ln('M252 296 v10 M272 296 v10','#FF8A00',3)+E(296,224,6,4,'#F58FA8',.6)+
E(100,248,7,4,'#A8693D')+E(318,236,7,4,'#A8693D')+E(330,286,5,3,'#A8693D')+spark(80,90,10,'#fff')};

module.exports=S;
