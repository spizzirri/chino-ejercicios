// TANDA 3/4 – índices 125–183 (sin 校, aprobado) de data.js, diseñados a mano al nivel v6 (viewBox 400, formas apoyadas en los trazos)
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

// 125 床 cama – 广 es el respaldo de madera y 木 la cama con almohada y frazada; luna en la ventana
S['床']={bg:['#2F3B78','#6E62B8'],art:C(330,70,22,'#FFF3A0')+C(340,64,20,'#2F3B78')+star(270,50,6,'#fff')+star(80,330,0.1,'#fff')+
D(lg('cw','#C99464','#8E5F36')+lg('cb','#8FC8F0','#4F78CC'))+
P('M110 110 L290 104 L290 140 L130 146 L126 320 L100 320Z','url(#cw)')+
E(200,170,48,20,'#fff')+E(186,164,16,6,'#E9EEF5')+
P('M140 186 L300 176 L320 270 L130 280Z','url(#cb)')+ln('M150 214 L306 204 M146 246 L312 236','#BFE0FA',4,.7)+P('M130 280 L320 270 L320 290 L130 300Z','#2F5AA8')+
R(126,296,14,30,4,'#7E5434')+R(306,286,14,34,4,'#7E5434')+ln('M346 120 h14 l-14 16 h14','#fff',3)};

// 126 的 de (posesión) – mi mochila: 白 es la mochila azul y 勺 la etiqueta con corazón que dice que es mía
S['的']={bg:['#E4F4FF','#ABD5F0'],art:shadow(140,300,70,.15)+
D(lg('dm','#5AA9E6','#2F6FB3'))+
P('M84 150 C84 120 172 120 172 150 L170 280 C170 292 160 296 150 296 L104 296 C94 296 86 292 86 280Z','url(#dm)')+ln('M104 130 C104 100 152 100 152 130','#2F6FB3',8)+R(96,206,66,50,10,'#7EC0F0')+C(129,216,4,'#FFC93C')+
ln('M172 170 L220 160','#E8682A',3)+P('M220 140 L300 150 L290 290 L230 300 C210 280 214 200 220 140Z','#FFE3B8')+heart(256,220,18,'#E63946')};

// 127 吗 ¿...? – el caballito (马) de juguete pregunta con su boca (口): "¿sí o no?"
S['吗']={bg:['#FFF0D6','#F8CF96'],art:floor(318,'#EAD0A8','#D6B17E')+
D(lg('mh','#C98B50','#8E5F36'))+
P('M180 100 L270 96 L300 210 L290 290 L200 296 L190 200Z','url(#mh)')+P('M180 100 C160 90 160 120 180 130Z','#5B3A26')+ln('M182 96 q-10 50 0 100','#5B3A26',10)+C(250,130,6,'#222')+C(252,128,2,'#fff')+
P('M150 300 Q240 340 330 300','none')+ln('M150 306 Q240 340 330 306','#8B5A33',8)+
C(118,186,46,'#fff')+qmark(118,180,26,'#E8682A')+qmark(340,80,18,'#E8682A')};

// 128 呢 ¿y vos? – alguien sentado en su silla (尼) devuelve la pregunta con su globo (口)
S['呢']={bg:['#EDE6FF','#C7B6F0'],art:floor(318,'#DCD2F2','#C2B5E6')+
D(lg('nc','#4FC3B5','#2A9286'))+
P('M190 104 L270 96 L270 150 L196 160Z','#FFE7D4')+C(214,124,4,'#222')+C(246,120,4,'#222')+ln('M222 140 q10 6 20 0','#7a3a2a',3)+P('M184 104 C190 70 270 66 276 100Z','#3A2A20')+
P('M180 166 L276 152 L280 230 L184 236Z','url(#nc)')+ln('M200 240 L200 296 L320 296 L320 240','#8B5A33',10)+
C(118,176,48,'#fff')+qmark(110,170,22,'#7A48B8')+qmark(332,70,16,'#7A48B8')};

// 129 了 listo – una caña de pescar: el trazo de arriba es la caña y el gancho ya atrapó un pez. ¡Listo!
S['了']={bg:['#E0F4FF','#A7D7F2'],art:'<path d="M0 260 q40 -14 80 0 t80 0 t80 0 t80 0 t80 0 V400 H0Z" fill="#5BB4E8"/>'+ln('M20 300 q30 -10 60 0 M260 320 q30 -10 60 0','#fff',4,.7)+
D(lg('lf','#FFB347','#F27A1A'))+
P('M110 280 C120 250 180 250 196 280 C180 310 120 310 110 280Z','url(#lf)')+P('M110 280 l-24 -18 0 36Z','#F27A1A')+C(176,276,4,'#222')+ln('M140 268 v24 M156 266 v28','#FFD9A8',3)+
C(330,90,24,'#3FB24E')+ln('M318 90 l8 8 16 -18','#fff',5)};

// 130 吧 ¡dale! – "¡vamos de picnic!": 口 es el globo con la propuesta y 巴 la canasta con su manija
S['吧']={bg:['#E6F6E2','#B4DEA8'],art:ground(300)+
D(lg('bb','#E9B56A','#B47B34'))+
P('M180 180 L290 176 L300 280 L170 280Z','url(#bb)')+ln('M176 210 h118 M174 246 h122 M200 180 V280 M235 178 V280 M268 178 V280','#8E5F36',3)+P('M170 280 L300 280 L296 296 L176 296Z','#8E5F36')+
P('M184 172 L210 150 L250 156 L290 170Z','#E63946')+R(196,150,60,8,4,'#fff',.5)+
C(110,180,46,'#fff')+P('M104 160 v26 M104 198 v4','none')+ln('M110 156 v28','#E8682A',8)+C(110,200,5,'#E8682A')};

// 131 啊 ¡ah! – sorpresa: una caja sorpresa (阿) de la que salta un payasito; 口 grita "¡ah!"
S['啊']={bg:['#FFF4D6','#FFD98A'],art:
D(lg('ab','#B07CE0','#7A48B8'))+
R(150,230,150,90,8,'url(#ab)')+star(225,276,16,'#FFE066')+ln('M226 230 q-20 -14 0 -28 q20 -14 0 -28 q-20 -14 0 -28','#9AA3AD',5)+
head(226,110,30,{style:'curly',hair:'#E63946',eyes:'wide',mouth:'open'})+C(226,124,7,'#E63946')+
C(100,170,40,'#fff')+ln('M100 150 v26','#E63946',8)+C(100,192,5,'#E63946')+spark(320,80,10,'#E8682A')};

// 132 不 no – señal de prohibido: el círculo rojo y su barra siguen la diagonal del trazo
S['不']={bg:['#F2F2F6','#D2D3DE'],art:
'<circle cx="200" cy="210" r="140" fill="#fff" stroke="#E63946" stroke-width="26"/>'+ln('M110 300 L290 120','#E63946',26,.85)+
P('M120 60 l12 -12 M280 50 l12 12','none')+head(332,330,22,{style:'short',hair:'#3A2A20',eyes:'open',mouth:'sad',brows:'angry'})};

// 133 很 muy – medidor al máximo: 艮 es el tablero con la aguja en la zona roja; 彳 son líneas de velocidad
S['很']={bg:['#FFF0E6','#F8C9AE'],art:
D('<linearGradient id="hg" x1="0" x2="1"><stop offset="0" stop-color="#3FB24E"/><stop offset=".5" stop-color="#FFD43B"/><stop offset="1" stop-color="#E63946"/></linearGradient>')+
P('M170 230 A90 90 0 0 1 350 230 Z','#fff')+'<path d="M186 230 A74 74 0 0 1 334 230" fill="none" stroke="url(#hg)" stroke-width="20"/>'+ln('M260 230 L330 170','#222',6)+C(260,230,10,'#222')+
ln('M40 120 h50 M30 170 h60 M40 220 h40','#E8682A',5,.6)+spark(340,100,10,'#E63946')};

// 134 也 también – un pato (el gancho es su cuerpo) y su patito que lo sigue: "yo también"
S['也']={bg:['#E0F4FF','#A7D7F2'],art:'<path d="M0 300 q40 -12 80 0 t80 0 t80 0 t80 0 t80 0 V400 H0Z" fill="#5BB4E8"/>'+
D(rg('yd','#FFF3A0','#FFC93C'))+
P('M140 220 C150 300 300 310 316 240 C300 260 200 260 140 220Z','url(#yd)')+C(316,214,26,'url(#yd)')+C(322,208,4,'#222')+P('M338 214 l20 4 -20 8Z','#FF8A00')+
C(80,280,18,'url(#yd)')+C(86,266,12,'url(#yd)')+C(90,264,2,'#222')+P('M96 266 l10 2 -10 4Z','#FF8A00')};

// 135 都 todos – toda la gente junta (者 = multitud) bajo su bandera (阝)
S['都']={bg:['#FFF2DE','#F6D3A2'],art:floor(310,'#EAD0A8','#D6B17E')+
D(lg('df','#4FA3E0','#2D5FBF'))+
P('M236 110 L300 104 L280 170 L312 222 L240 234Z','url(#df)')+star(268,160,12,'#FFE066')+
head(90,230,20,{style:'short',hair:'#3A2A20',eyes:'smile',mouth:'grin'})+head(140,250,20,{style:'long',hair:'#8A4B2A',eyes:'smile',mouth:'grin'})+head(190,236,20,{style:'curly',hair:'#2B1E16',eyes:'smile',mouth:'grin'})+head(116,200,18,{style:'kid',hair:'#5B3A26',eyes:'smile',mouth:'grin'})+head(166,196,18,{style:'bun',hair:'#3A2A20',eyes:'smile',mouth:'grin'})+
R(70,268,150,42,10,'#E8682A')};

// 136 和 y, con – la planta de arroz (禾) y su cuenco (口): van juntos, arroz y cuenco
S['和']={bg:['#FFF6DE','#F6DCA0'],art:
D(lg('hb','#7DB3E6','#3A74BF'))+
E(130,96,12,26,'#F2C14E',null,-20)+E(170,90,12,26,'#F2C14E',null,20)+E(110,130,10,20,'#E8B23A',null,-40)+ln('M146 112 V320','#9BBE4A',6)+
P('M200 196 L300 190 C300 240 280 260 250 260 C220 260 200 240 200 196Z','url(#hb)')+P('M206 196 C220 170 290 166 296 192Z','#fff')+
P('M240 290 h20 v-20 h12 v20 h20 v12 h-20 v20 h-12 v-20 h-20Z','#E8682A')};

// 137 太 demasiado – alguien (大) con una torre de helado de demasiadas bochas; el punto es la que se cae
S['太']={bg:['#FFEAF2','#F5BCD3'],art:ground(320)+
D(lg('tb','#FF8A50','#D9532A'))+
hand(96,178,14,SK)+hand(304,164,14,SK)+P('M160 170 L210 166 L222 236 L170 238Z','url(#tb)')+shoe(84,312,16)+shoe(336,312,16)+
P('M300 150 L320 150 L310 190Z','#E9B56A')+C(310,140,12,'#FF8FAB')+C(310,120,12,'#8B5A33')+C(310,100,12,'#FFF3B0')+C(310,80,12,'#7BD86B')+C(310,60,12,'#FF6B81')+
C(184,280,10,'#FF8FAB')+head(186,48,26,{style:'short',hair:'#2B1E16',eyes:'wide',mouth:'o',brows:'sad'})};

// 138 一 uno – un solo pajarito posado en el cable (el trazo)
S['一']={bg:['#E4F4FF','#ABD5F0'],art:sun(330,80,24)+cloud(90,90,0.5)+R(40,190,8,210,3,'#8B5A33')+R(352,186,8,214,3,'#8B5A33')+
D(lg('yb','#FF6B6B','#D93A3A'))+
E(200,168,30,24,'url(#yb)')+C(220,150,16,'url(#yb)')+C(226,146,3,'#222')+P('M236 150 l12 3 -12 5Z','#FFB703')+P('M176 166 L150 156 L170 180Z','#B0172B')+ln('M196 190 v10 M208 190 v10','#FFB703',3)+
'<path d="M0 340 H400 V400 H0Z" fill="#9BD686"/>'};

// 139 二 dos – dos pajaritos, uno en cada cable
S['二']={bg:['#E4F4FF','#ABD5F0'],art:sun(60,60,20)+R(70,120,8,280,3,'#8B5A33')+R(330,110,8,290,3,'#8B5A33')+
D(lg('eb','#4FC3F7','#2F86C9')+lg('ey','#FFD54A','#F2A900'))+
E(200,112,24,20,'url(#eb)')+C(216,98,13,'url(#eb)')+C(220,95,3,'#222')+P('M228 98 l10 3 -10 4Z','#FFB703')+
E(240,226,26,22,'url(#ey)')+C(258,210,14,'url(#ey)')+C(262,206,3,'#222')+P('M271 210 l10 3 -10 4Z','#FF8A00')+
'<path d="M0 340 H400 V400 H0Z" fill="#9BD686"/>'};

// 140 三 tres – torta de tres pisos: cada trazo es el borde de un piso, con velitas arriba
S['三']={bg:['#FFEAF2','#F5BCD3'],art:shadow(208,330,140,.15)+
D(lg('sc','#FFE3EC','#F5A8C0'))+
R(150,122,110,70,10,'url(#sc)')+R(146,196,116,70,10,'#FFF3D6')+R(90,270,240,56,10,'url(#sc)')+
ln('M152 142 q14 10 28 0 t28 0 t28 0 t22 0 M150 216 q14 10 28 0 t28 0 t28 0 t26 0 M94 290 q20 12 40 0 t40 0 t40 0 t40 0 t40 0 t36 0','#fff',4,.8)+
R(176,82,8,30,3,'#4FC3F7')+R(200,78,8,32,3,'#7BD86B')+R(224,82,8,30,3,'#FFB703')+drop(180,72,6,'#FF8A00')+drop(204,68,6,'#FF8A00')+drop(228,72,6,'#FF8A00')};

// 141 四 cuatro – una ventana de cuatro vidrios (口 + 儿 = parteluces) con cortinas y cuatro macetitas
S['四']={bg:['#FFF2DE','#F6D3A2'],art:
D(lg('sw','#CDEBFF','#86C2EE'))+
R(92,128,196,140,6,'url(#sw)')+P('M98 134 L150 134 L130 262 L98 262Z','#fff',.3)+
P('M70 116 C100 130 110 190 90 280 L60 280 L60 116Z','#E63946')+P('M310 116 C280 130 270 190 290 280 L320 280 L320 116Z','#E63946')+
R(80,268,230,16,4,'#C99464')+C(110,258,10,'#FF6B81')+C(160,258,10,'#FFB703')+C(230,258,10,'#B07CE0')+C(280,258,10,'#4FC3F7')};

// 142 五 cinco – una estrella de cinco puntas brillante detrás del 五
S['五']={bg:['#2F3B78','#6E62B8'],art:
D(rg('wy','#FFF7B0','#FFB703'))+
'<path d="M200 50 L238 150 L344 152 L260 216 L290 320 L200 258 L110 320 L140 216 L56 152 L162 150Z" fill="url(#wy)"/>'+E(170,140,10,22,'#fff',.6,-30)+
star(60,60,7,'#fff')+star(340,60,8,'#fff')+star(350,330,6,'#fff')};

// 143 六 seis – un dado mostrando el seis
S['六']={bg:['#E8F1FF','#B6CDF2'],art:shadow(200,330,120,.15)+
D(lg('ld','#FFFFFF','#DCE3EE'))+
R(80,80,240,240,36,'url(#ld)')+P('M300 90 C320 110 320 290 300 310 L310 300 C324 280 324 120 310 100Z','#B8C2D2')+
C(132,130,18,'#E63946')+C(268,130,18,'#E63946')+C(132,200,18,'#E63946')+C(268,200,18,'#E63946')+C(132,270,18,'#E63946')+C(268,270,18,'#E63946')};

// 144 七 siete – arcoíris de siete colores; el gancho es el suelo donde apoya
S['七']={bg:['#E4F4FF','#ABD5F0'],art:cloud(70,250,0.5)+cloud(330,250,0.5)+
'<g fill="none" stroke-width="12"><path d="M60 250 A140 140 0 0 1 340 250" stroke="#E63946"/><path d="M72 250 A128 128 0 0 1 328 250" stroke="#FF8A00"/><path d="M84 250 A116 116 0 0 1 316 250" stroke="#FFD43B"/><path d="M96 250 A104 104 0 0 1 304 250" stroke="#3FB24E"/><path d="M108 250 A92 92 0 0 1 292 250" stroke="#4FA3E0"/><path d="M120 250 A80 80 0 0 1 280 250" stroke="#3E4AB8"/><path d="M132 250 A68 68 0 0 1 268 250" stroke="#8E44AD"/></g>'};

// 145 八 ocho – un pulpo de ocho patas: los dos trazos son dos de sus tentáculos
S['八']={bg:['#E0F4FF','#8FCBEF'],art:'<path d="M0 330 Q200 310 400 330 V400 H0Z" fill="#F2D6A8"/>'+
D(rg('bo','#FF9AB8','#C9336A'))+
ln('M150 200 Q110 280 80 300 M170 210 Q160 290 130 320 M230 210 Q240 290 270 320 M250 200 Q300 270 330 290 M140 180 Q90 220 60 220 M260 180 Q310 220 340 220','#E0559A',16)+
P('M120 170 C110 80 290 80 280 170 C270 210 130 210 120 170Z','url(#bo)')+C(170,150,12,'#fff')+C(230,150,12,'#fff')+C(172,152,6,'#222')+C(232,152,6,'#222')+ln('M190 180 q10 8 20 0','#7a1a3a',3)+E(160,110,12,8,'#fff',.4)};

// 146 九 nueve – bola de bolos (el gancho la lleva rodando) hacia nueve pinos
S['九']={bg:['#E9E6FA','#BEB6EC'],art:'<path d="M0 300 H400 V400 H0Z" fill="#E9C89A"/>'+ln('M0 320 H400','#D3AE7A',3)+
D(rg('jb','#7C6BC9','#2E2266'))+
C(110,240,40,'url(#jb)')+C(100,226,5,'#111')+C(118,222,5,'#111')+C(112,240,5,'#111')+
E(300,200,7,16,'#fff')+E(320,200,7,16,'#fff')+E(340,200,7,16,'#fff')+E(290,240,7,16,'#fff')+E(310,240,7,16,'#fff')+E(330,240,7,16,'#fff')+E(350,240,7,16,'#fff')+E(300,280,7,16,'#fff')+E(340,280,7,16,'#fff')+
ln('M293 196 h14 M313 196 h14 M333 196 h14','#E63946',2)};

// 147 十 diez – un barrilete: 十 son sus varillas y la cola tiene diez moñitos
S['十']={bg:['#E4F4FF','#ABD5F0'],art:cloud(320,320,0.4)+
D(lg('sk','#FF6B81','#E0405A'))+
P('M200 60 L310 180 L200 300 L90 180Z','url(#sk)')+P('M200 60 L310 180 L200 180Z','#FFD54A')+P('M90 180 L200 180 L200 300Z','#6EC6FF')+
ln('M200 300 Q180 340 220 360 Q260 380 300 360','#555',2)+
P('M190 320 l-8 -6 0 12Z M190 320 l8 -6 0 12Z M216 352 l-8 -6 0 12Z M216 352 l8 -6 0 12Z M250 370 l-8 -6 0 12Z M250 370 l8 -6 0 12Z M284 366 l-8 -6 0 12Z M284 366 l8 -6 0 12Z','#7BD86B')};

// 148 百 cien – medalla de oro con el "100" (日 es la medalla, el horizontal su cinta)
S['百']={bg:['#FFF4D6','#FFD98A'],art:
D(rg('bm','#FFF3A0','#E0A100'))+
P('M120 40 L170 110 L230 110 L280 40 L240 40 L200 96 L160 40Z','#E63946')+
C(200,226,90,'url(#bm)')+'<circle cx="200" cy="226" r="74" fill="none" stroke="#FFE38A" stroke-width="5"/>'+
ln('M330 290 l0 0','#fff',1)+spark(330,110,12,'#fff')+spark(70,290,9,'#fff')};

// 149 零 cero – nube con lluvia (雨) y abajo un termómetro marcando cero y un charquito congelado
S['零']={bg:['#E4F2FF','#A9CDEE'],art:
D(lg('lc','#FFFFFF','#DCE5EE'))+
P('M100 140 C80 140 74 110 96 100 C96 70 140 60 156 80 C170 54 240 50 250 82 C276 70 310 90 300 120 C320 130 314 150 292 150Z','url(#lc)')+
drop(120,180,8,'#7FB2E0')+drop(330,200,8,'#7FB2E0')+
R(320,230,18,90,9,'#fff')+C(329,322,14,'#4FA3E0')+R(325,300,8,20,3,'#4FA3E0')+ln('M340 290 h8','#222',2)+
E(150,340,60,10,'#BFE6FF')};

// 150 两 dos (par) – balanza con dos platillos que cuelgan del marco (冂)
S['两']={bg:['#FFF2DE','#F6D3A2'],art:
D(lg('lb','#FFE38A','#E0A100'))+
R(194,90,12,230,4,'url(#lb)')+E(200,330,70,10,'url(#lb)')+
ln('M110 180 L90 250 M110 180 L140 250 M290 170 L270 250 M290 170 L320 250','#B58500',3)+
P('M80 250 L150 250 C146 274 84 274 80 250Z','url(#lb)')+P('M260 250 L330 250 C326 274 264 274 260 250Z','url(#lb)')+
C(116,240,12,'#E63946')+C(296,240,12,'#7BD86B')};

// 151 年 año – almanaque del año con anillos arriba y fuegos artificiales de Año Nuevo
S['年']={bg:['#2F3B78','#6E62B8'],art:
D(lg('nc2','#FFFFFF','#E6E9F2'))+
R(90,120,220,210,14,'url(#nc2)')+R(90,120,220,46,14,'#E63946')+R(90,150,220,16,0,'#E63946')+
C(140,120,8,'#C7CED6')+C(260,120,8,'#C7CED6')+
star(60,60,9,'#FFE066')+star(340,70,11,'#FF6B81')+spark(330,330,9,'#fff')+spark(60,330,8,'#fff')};

// 152 月 luna – una luna creciente brillante detrás del 月 en el cielo estrellado
S['月']={bg:['#232B5E','#5A5AA8'],art:
D(rg('ym','#FFF7C2','#FFC93C'))+
C(200,196,120,'#FFF3A0',.15)+P('M250 70 C150 60 90 150 110 230 C130 300 210 340 280 320 C200 300 160 230 180 160 C190 120 220 90 250 70Z','url(#ym)')+
star(320,90,9,'#fff')+star(330,200,7,'#FFE066')+star(70,80,7,'#fff')+star(320,320,6,'#fff')};

// 153 日 sol – un sol radiante: el 日 es su cara cuadrada con mejillas
S['日']={bg:['#FFF6D6','#FFD07A'],art:
D(rg('rs','#FFF3A0','#FFB703'))+
ln('M200 40 V70 M200 330 V360 M70 200 H100 M300 200 H330 M110 110 l20 20 M290 110 l-20 20 M110 290 l20 -20 M290 290 l-20 -20','#FF8A00',10)+
R(120,100,150,220,30,'url(#rs)')+E(150,250,12,7,'#FF8A6A',.7)+E(240,250,12,7,'#FF8A6A',.7)};

// 154 号 número – cartelito de turno con número (口) colgado de su soporte (丂)
S['号']={bg:['#E8F1FF','#B6CDF2'],art:
D(lg('hn','#FF6B6B','#D93A3A'))+
C(196,110,56,'url(#hn)')+C(196,110,40,'#fff')+ln('M188 88 l10 -6 v50','#E63946',8)+
R(110,200,180,110,10,'#fff')+ln('M130 230 h140 M130 260 h100','#C5CCD8',4)+C(260,280,14,'#FFE066')};

// 155 天 cielo – una persona (大) bajo el cielo azul: los horizontales son el cielo con sol y nubes
S['天']={bg:['#BFE3FA','#7FC0EC'],art:sun(320,60,22)+cloud(80,60,0.45)+ground(300)+
D(lg('ts','#FF8A50','#D9532A'))+
hand(96,190,13,SK)+hand(300,176,13,SK)+P('M160 190 L220 184 L226 240 L166 244Z','url(#ts)')+
shoe(86,300,15)+shoe(330,306,15)};

// 156 今 hoy – almanaque de hoy: el techo (人) es la tapa y el día marcado con una estrella
S['今']={bg:['#FFF2DE','#F6D3A2'],art:
D(lg('jc','#FFFFFF','#EEE6E0'))+
P('M190 60 L340 196 L60 230Z','#E63946')+R(90,200,210,130,10,'url(#jc)')+
R(110,250,24,18,3,'#E6E9F2')+R(150,250,24,18,3,'#E6E9F2')+R(240,250,24,18,3,'#E6E9F2')+R(110,290,24,18,3,'#E6E9F2')+
star(200,270,20,'#FFC93C')};

// 157 明 claro / mañana – el sol (日) y la luna (月) juntos: el día que viene, todo brilla
S['明']={bg:['#FFE9B0','#5A5AA8'],art:
D(rg('ms','#FFF3A0','#FFB703')+rg('mm','#FFF7C2','#FFC93C'))+
P('M0 0 H200 V400 H0Z','#FFE38A',.5)+P('M200 0 H400 V400 H200Z','#2F3B78',.6)+
R(84,96,90,150,20,'url(#ms)')+ln('M128 60 V80 M128 260 V280 M50 170 H70','#FF8A00',8)+
P('M270 80 C200 90 180 200 210 260 C240 310 290 320 330 300 C270 280 250 210 270 160Z','url(#mm)')+star(330,80,7,'#fff')+star(340,200,6,'#fff')};

// 158 昨 ayer – el sol (日) que ya se puso y la hoja de almanaque (乍) arrancada con flecha para atrás
S['昨']={bg:['#FFD7B5','#C78FB8'],art:
D(rg('zs','#FFC27A','#E8682A'))+
C(120,250,50,'url(#zs)')+'<path d="M0 260 H400 V400 H0Z" fill="#8E6BBF"/>'+
P('M200 90 L310 80 L320 300 L210 300Z','#fff')+P('M290 300 L320 300 L320 270Z','#E6E9F2')+R(200,82,112,24,4,'#E63946')+
P('M130 120 h40 v-14 l-26 24 26 24 v-14 h-40Z','#E63946')};

// 159 星 estrella – la estrella (日) brilla sobre la tierra donde algo nace (生)
S['星']={bg:['#232B5E','#5A5AA8'],art:'<path d="M0 320 Q200 300 400 320 V400 H0Z" fill="#3E6B4A"/>'+
D(rg('xs','#FFF7B0','#FFC93C'))+
C(194,128,90,'#FFF3A0',.15)+'<path d="M194 40 L216 100 L280 102 L230 140 L248 200 L194 166 L140 200 L158 140 L108 102 L172 100Z" fill="url(#xs)"/>'+
star(70,80,7,'#fff')+star(330,70,8,'#fff')+star(340,220,6,'#FFE066')+star(60,240,6,'#fff')};

// 160 期 período – almanaque semanal (其 = la grilla) y la luna (月) que marca el mes
S['期']={bg:['#E8F1FF','#B6CDF2'],art:
D(lg('qc','#FFFFFF','#E6E9F2')+rg('qm','#FFF7C2','#FFC93C'))+
R(70,80,160,240,10,'url(#qc)')+R(70,80,160,30,10,'#4FA3E0')+ln('M90 140 h120 M90 180 h120 M90 220 h120 M90 260 h120 M110 120 V300 M150 120 V300 M190 120 V300','#DCE3EE',2)+
P('M300 90 C230 100 220 220 250 270 C270 300 300 310 330 296 C280 270 270 200 290 150Z','url(#qm)')};

// 161 点 hora / punto – despertador (占) que marca la hora en punto y cuatro puntitos de color (灬)
S['点']={bg:['#FFF0E0','#F7CDA6'],art:
D(lg('dc','#FF6B6B','#D93A3A'))+
C(206,160,74,'url(#dc)')+C(206,160,58,'#fff')+ln('M206 160 V114 M206 160 L240 160','#222',6)+C(206,160,6,'#222')+C(156,96,14,'#FFC93C')+C(256,96,14,'#FFC93C')+
C(116,282,14,'#FF6B81')+C(172,278,14,'#FFB703')+C(224,278,14,'#7BD86B')+C(284,282,14,'#4FC3F7')};

// 162 分 minuto / dividir – un cuchillo (刀) divide la pizza en porciones (八 son los cortes)
S['分']={bg:['#FFF4D6','#FFD98A'],art:
D(rg('fp','#FFE38A','#E8A23A'))+
C(190,250,96,'#E8A23A')+C(190,250,84,'url(#fp)')+C(150,230,10,'#E63946')+C(220,280,10,'#E63946')+C(200,210,10,'#E63946')+C(160,290,10,'#E63946')+E(240,236,8,6,'#7BD86B')+
ln('M190 166 V334 M106 250 H274','#C9852A',3)+
P('M300 60 L340 90 L250 190 L236 176Z','#C7CED6')+R(300,40,20,40,6,'#5B3A26')};

// 163 钟 reloj, campana – campana dorada (中) que suena colgada; 钅 es el metal brillante
S['钟']={bg:['#FFF2DE','#F6D3A2'],art:
D(lg('zb','#FFE38A','#D4A017'))+
ln('M250 40 V80','#8B5A33',6)+P('M250 80 C200 80 190 140 190 200 C190 250 170 270 160 290 L340 290 C330 270 310 250 310 200 C310 140 300 80 250 80Z','url(#zb)')+E(230,140,10,30,'#fff',.4)+C(250,306,16,'#B58500')+
ln('M130 200 q-14 30 0 60 M110 190 q-20 40 0 80 M360 200 q14 30 0 60','#E8682A',4)};

// 164 时 tiempo, hora – el sol (日) recorre el día y el reloj de péndulo (寸) marca las horas
S['时']={bg:['#E8F1FF','#B6CDF2'],art:
D(rg('ss2','#FFF3A0','#FFB703')+lg('sw','#C99464','#8E5F36'))+
R(84,100,80,180,18,'url(#ss2)')+
R(200,70,100,250,14,'url(#sw)')+C(250,130,40,'#fff')+ln('M250 130 V100 M250 130 L272 140','#222',5)+ln('M250 180 L230 270','#E0A100',5)+C(230,276,14,'#FFC93C')};

// 165 候 momento, esperar – alguien (亻) espera en la parada mirando el reloj
S['候']={bg:['#E6F6E2','#B4DEA8'],art:floor(310,'#C9CDD3','#A7AEB8')+
P('M96 160 C110 150 130 150 136 160 L134 310 L94 310Z','#E8682A')+head(114,110,24,{style:'short',hair:'#3A2A20',eyes:'open',mouth:'flat'})+
R(300,60,12,250,4,'#5C6B80')+R(260,60,90,46,8,'#3FB24E')+P('M280 76 h50 v14 h-50Z','#fff')+
C(220,250,40,'#fff')+'<circle cx="220" cy="250" r="40" fill="none" stroke="#4FA3E0" stroke-width="8"/>'};

// 166 午 mediodía – el sol en lo más alto y la sombra cortita a sus pies (la vertical)
S['午']={bg:['#BFE3FA','#7FC0EC'],art:'<path d="M0 300 H400 V400 H0Z" fill="#9BD686"/>'+
D(rg('ws','#FFF3A0','#FFB703'))+
C(200,60,36,'url(#ws)')+ln('M200 8 V18 M150 30 l8 8 M250 30 l-8 8 M140 70 H152 M248 70 H260','#FF8A00',6)+
E(200,330,40,8,'#1b2a3a',.25)+C(330,120,30,'#fff')+ln('M330 120 V98 M330 120 V98','#222',4)+ln('M330 96 V120','#E63946',4)};

// 167 现 ahora – una tele que muestra en vivo (见 = ojo mirando la pantalla) y el punto rojo de "en vivo"
S['现']={bg:['#2E3466','#5E5AA6'],art:
D(lg('xt','#3E4A7A','#1F2850')+lg('xs','#8FE0FF','#3E9EDC'))+
R(166,80,170,160,16,'url(#xt)')+R(180,94,142,132,10,'url(#xs)')+P('M182 96 L240 96 L200 224 L182 224Z','#fff',.25)+
C(310,108,8,'#E63946')+ln('M210 250 L196 300 M290 250 L304 300','#555',6)+
R(70,110,100,180,10,'#C99464',.0)};

// 168 岁 años – torta de cumpleaños: las tres puntas de 山 son velitas encendidas y 夕 la porción
S['岁']={bg:['#FFEAF2','#F5BCD3'],art:shadow(200,330,120,.15)+
D(lg('sc2','#FFE3EC','#F5A8C0'))+
drop(130,70,10,'#FF8A00')+drop(194,50,10,'#FF8A00')+drop(262,62,10,'#FF8A00')+
P('M90 170 L310 160 L320 320 L80 320Z','url(#sc2)')+ln('M90 200 q20 14 40 0 t40 0 t40 0 t40 0 t40 0 t40 0','#fff',6,.9)+
C(130,260,6,'#E63946')+C(270,270,6,'#4FC3F7')+C(200,300,6,'#FFB703')};

// 169 半 mitad – una naranja cortada justo a la mitad por la vertical
S['半']={bg:['#FFF4D6','#FFD98A'],art:shadow(200,340,120,.15)+
D(rg('bo2','#FFD27A','#F28C1A'))+
C(190,220,110,'#F28C1A')+C(190,220,96,'url(#bo2)')+
ln('M190 130 V310 M120 160 L260 280 M260 160 L120 280 M100 220 H280','#FFF3D6',4,.8)+C(190,220,12,'#FFF3D6')};

// 170 早 temprano – el sol (日) sale por el horizonte y un brotecito (十) se despierta
S['早']={bg:['#FFE0B8','#BFE3FA'],art:'<path d="M0 214 H400 V400 H0Z" fill="#9BD686"/>'+
D(rg('zs2','#FFF3A0','#FF8A00'))+
R(140,80,110,96,24,'url(#zs2)')+ln('M120 60 l14 14 M270 60 l-14 14 M110 130 h18 M262 130 h18','#FF8A00',6)+
P('M196 240 C170 214 140 220 132 236 C154 252 180 252 196 240Z','#5DBE5A')+P('M196 240 C222 214 252 220 260 236 C238 252 212 252 196 240Z','#5DBE5A')};

// 171 晚 noche – atardecer violeta con luna, y un conejito (免) que se va a dormir
S['晚']={bg:['#3A3F7A','#B07CB8'],art:'<path d="M0 300 Q200 280 400 300 V400 H0Z" fill="#4E6B5A"/>'+C(340,60,20,'#FFF3A0')+C(350,54,18,'#3A3F7A')+
D(lg('wr','#F4F0FA','#C9C2DE'))+
R(80,120,60,150,12,'#FFC27A',.6)+
E(250,250,56,46,'url(#wr)')+C(250,180,32,'url(#wr)')+E(232,130,9,30,'url(#wr)')+E(266,130,9,30,'url(#wr)')+E(232,134,4,20,'#F7A9BC')+E(266,134,4,20,'#F7A9BC')+ln('M238 182 q6 4 12 0 M256 182 q6 4 12 0','#222',3)+
star(60,60,7,'#fff')+star(200,40,6,'#fff')};

// 172 钱 dinero – pila de monedas (钅) y un billete verde (戋)
S['钱']={bg:['#E6F6E2','#B4DEA8'],art:
D(lg('qb','#8FD68A','#3E9E44')+rg('qcn','#FFF3A0','#E0A100'))+
P('M180 120 L320 100 L330 290 L190 300Z','url(#qb)')+C(256,200,30,'#C8EFC4')+ln('M196 130 L314 114 M200 280 L320 270','#C8EFC4',4)+
E(120,300,50,14,'url(#qcn)')+E(120,280,50,14,'url(#qcn)')+E(120,260,50,14,'url(#qcn)')+E(120,240,50,14,'url(#qcn)')+spark(70,180,9,'#fff')};

// 148 百 (redefinido con el "100" dibujado en la medalla)
S['百']={bg:['#FFF4D6','#FFD98A'],art:
D(rg('bm','#FFF3A0','#E0A100'))+
P('M120 40 L170 110 L230 110 L280 40 L240 40 L200 96 L160 40Z','#E63946')+P('M150 40 L176 76 L190 56Z','#B0172B')+
C(200,226,94,'url(#bm)')+'<circle cx="200" cy="226" r="78" fill="none" stroke="#FFE38A" stroke-width="5"/>'+
ln('M300 300 v40 M286 310 l14 -10','#B58500',6)+'<ellipse cx="326" cy="320" rx="11" ry="20" fill="none" stroke="#B58500" stroke-width="6"/><ellipse cx="356" cy="320" rx="11" ry="20" fill="none" stroke="#B58500" stroke-width="6"/>'+
spark(330,110,12,'#fff')+spark(70,290,9,'#fff')+E(160,180,14,24,'#fff',.4,-30)};

// 173 块 pedazo / yuan – una barra de chocolate (夬) con un pedazo partido y una moneda (土)
S['块']={bg:['#FFF0E0','#F7CDA6'],art:
D(lg('kc','#9C5B34','#5E3018')+rg('kk','#FFF3A0','#E0A100'))+
R(170,140,150,170,8,'url(#kc)')+ln('M220 140 V310 M270 140 V310 M170 196 H320 M170 252 H320','#4A240F',4)+R(170,140,150,10,6,'#B87A50',.6)+
P('M290 80 L340 70 L350 120 L300 130Z','url(#kc)')+R(170,280,150,30,0,'#E8E2D0')+
C(110,270,36,'url(#kk)')+'<circle cx="110" cy="270" r="26" fill="none" stroke="#B58500" stroke-width="4"/>'};

// 174 个 clasificador – un paraguas: 人 es la tela y la vertical el mango
S['个']={bg:['#DCEBF7','#A7C8E4'],art:drop(60,80,10,'#7FB2E0')+drop(340,100,10,'#7FB2E0')+drop(80,300,8,'#7FB2E0')+drop(330,290,8,'#7FB2E0')+
D(lg('gu','#FF6B81','#D93A5A'))+
P('M60 230 C80 120 140 70 194 66 C250 70 320 120 344 210 C320 196 300 196 280 214 C260 196 220 196 200 214 C180 196 140 196 120 214 C100 200 80 210 60 230Z','url(#gu)')+P('M194 66 C170 100 160 160 160 210 L200 214 C196 160 196 100 194 66Z','#FFC2CC',.5)+
ln('M200 320 q0 22 -20 22 q-14 0 -14 -14','#5B3A26',8)};

// 175 本 libro / raíz – el árbol (木) con la raíz marcada (horizontal de abajo) y un libro abierto al pie
S['本']={bg:['#E6F6DA','#B4DD9C'],art:'<path d="M0 260 H400 V400 H0Z" fill="#B88A5A"/>'+
D(lg('bt','#6ED36B','#3E9E44'))+
C(194,96,60,'url(#bt)')+C(130,120,36,'url(#bt)')+C(260,120,36,'url(#bt)')+C(176,80,16,'#A8EBA4',.6)+
ln('M190 262 q-30 30 -60 40 M194 262 q30 30 70 36 M192 262 v60','#7E5434',6)+R(130,250,120,14,6,'#FFE066',.7)+
P('M270 320 C300 306 320 310 330 320 C340 310 360 306 390 320 L390 370 C360 356 340 360 330 372 C320 360 300 356 270 370Z','#fff')};

// 176 杯 taza – una taza de café humeante (不) con su asa (el punto) y un saquito de té colgando del 木
S['杯']={bg:['#FFE9D6','#F6C49B'],art:shadow(250,330,110,.15)+
D(lg('bc','#FFFFFF','#DCD3C2'))+
'<path d="M296 200 C340 196 346 270 300 270" fill="none" stroke="#E4DCCB" stroke-width="14"/>'+
P('M180 140 L310 132 C312 230 300 300 250 310 C200 300 182 240 180 140Z','url(#bc)')+E(245,138,64,10,'#8B5A33')+E(230,136,20,3,'#C98B50')+
ln('M210 120 q-10 -20 4 -40 M260 116 q-10 -20 4 -40','#fff',5,.9)+
ln('M130 70 V200','#A8693D',3)+R(116,200,30,36,4,'#E8B23A')+R(120,180,22,14,2,'#fff')};

// 177 些 algunos – unas cuantas galletitas sobre una bandeja (二)
S['些']={bg:['#FFF2DE','#F6D3A2'],art:
D(rg('xg','#F2C27A','#C98B3A'))+
E(200,300,150,24,'#E6E9F2')+E(200,296,130,16,'#fff')+
C(140,130,30,'url(#xg)')+C(260,120,30,'url(#xg)')+C(200,250,26,'url(#xg)')+C(130,130,4,'#5B3A26')+C(150,140,4,'#5B3A26')+C(250,110,4,'#5B3A26')+C(270,130,4,'#5B3A26')+C(196,246,4,'#5B3A26')+C(210,258,4,'#5B3A26')};

// 178 口 boca – una gran boca sonriente: el 口 enmarca los labios, dientes y lengua
S['口']={bg:['#FFE4E1','#F8B5B0'],art:
D(lg('kl','#FF7A8A','#D93A5A'))+
P('M90 200 C120 110 280 110 310 200 C280 300 120 300 90 200Z','url(#kl)')+P('M126 190 C150 160 250 160 274 190 C250 270 150 270 126 190Z','#5A1A28')+
R(140,176,120,22,6,'#fff')+E(200,244,40,18,'#F27A9B')+E(150,150,20,8,'#fff',.4)};

// 180 中 centro, China – farol rojo: 口 es el cuerpo, la vertical su cordón y borla dorada
S['中']={bg:['#2F2A55','#6A4F8A'],art:
D(rg('zl','#FF8A6A','#C9233A'))+
C(196,170,120,'#FF6B4A',.12)+
E(196,170,96,66,'url(#zl)')+ln('M140 116 q-20 54 0 108 M252 116 q20 54 0 108 M196 104 V236','#FFC93C',3,.8)+R(150,98,92,14,6,'#FFC93C')+R(150,228,92,14,6,'#FFC93C')+
P('M186 300 L206 300 L214 340 L178 340Z','#FFC93C')+star(70,70,7,'#FFE066')+star(330,70,8,'#FFE066')};

// 181 国 país – un castillo: 囗 son las murallas con almenas, 玉 la joya del reino adentro, y bandera
S['国']={bg:['#E0F0FF','#A9CDEE'],art:'<path d="M0 320 H400 V400 H0Z" fill="#9BD686"/>'+
D(lg('gwall','#E6E0D4','#B9AE9A')+lg('gj','#7FE0D6','#2A9286'))+
R(108,100,190,220,4,'url(#gwall)')+P('M108 100 v-20 h20 v20 h22 v-20 h20 v20 h22 v-20 h20 v20 h22 v-20 h20 v20 h22 v-20 h22 v20Z','#B9AE9A')+
ln('M210 80 V30','#555',4)+P('M210 30 L250 40 L210 52Z','#E63946')+
P('M200 140 l40 30 -14 56 h-52 l-14 -56Z','url(#gj)')+R(184,280,40,40,20,'#8B5A33')};

// 182 京 capital – el gran portón de la capital: techo dorado (亠), ventana (口) y columnas rojas (小)
S['京']={bg:['#FFE9C7','#F7B98A'],art:floor(310,'#E8CFA5','#D3B07E')+
D(lg('jr','#FFD54A','#D4A017')+lg('jw','#E04848','#A82230'))+
P('M60 130 Q200 100 340 116 L320 140 Q200 130 80 150Z','url(#jr)')+
R(110,140,180,170,4,'url(#jw)')+R(140,154,120,50,4,'#FFE38A')+R(176,250,48,60,24,'#5A1A20')+
C(200,60,8,'#FFC93C')};

// 183 北 norte – dos personas de espaldas (los dos lados) y una brújula cuya aguja apunta al norte
S['北']={bg:['#E4F4FF','#ABD5F0'],art:
D(lg('bc2','#FFFFFF','#DCE5EE'))+
C(200,200,110,'url(#bc2)')+'<circle cx="200" cy="200" r="110" fill="none" stroke="#C99464" stroke-width="12"/>'+
P('M200 96 L218 200 L182 200Z','#E63946')+P('M200 304 L218 200 L182 200Z','#8D99AE')+C(200,200,8,'#222')+
P('M190 60 v-24 l20 24 v-24','none')+ln('M188 70 V44 L212 70 V44','#E63946',5)};

S['现']={bg:['#2E3466','#5E5AA6'],art:
D(lg('xt','#3E4A7A','#1F2850')+lg('xs','#8FE0FF','#3E9EDC')+rg('xe','#7FD6A8','#1E8A5A'))+
R(60,80,290,200,18,'url(#xt)')+R(76,96,258,168,10,'url(#xs)')+P('M78 98 L170 98 L120 262 L78 262Z','#fff',.2)+
P('M180 180 C200 120 310 120 330 180 C310 240 200 240 180 180Z','#fff')+C(300,180,22,'url(#xe)')+C(304,180,10,'#111')+C(310,172,4,'#fff')+
C(100,118,9,'#E63946')+R(114,112,40,12,4,'#E63946')+
ln('M150 280 L120 330 M260 280 L290 330','#9AA3AD',8)+R(100,326,210,10,5,'#9AA3AD')};
S['吗']={bg:['#FFF0D6','#F8CF96'],art:floor(318,'#EAD0A8','#D6B17E')+
D(lg('mh','#C98B50','#8E5F36'))+
ln('M150 306 Q240 340 330 306','#8B5A33',9)+
P('M186 110 C200 70 270 70 286 100 L300 140 C304 160 290 170 276 160 L262 150 L270 210 L290 290 L200 296 L192 210Z','url(#mh)')+
P('M190 104 C176 120 172 170 184 210 L198 206 C190 170 192 130 204 108Z','#5B3A26')+P('M206 82 l-6 -26 22 18Z','#8E5F36')+
C(252,110,7,'#222')+C(255,107,2.5,'#fff')+E(288,150,6,4,'#5B3A26')+R(200,190,80,14,6,'#E63946')+
C(110,186,46,'#fff')+qmark(110,180,26,'#E8682A')+qmark(340,70,16,'#E8682A')};
S['午']={bg:['#BFE3FA','#7FC0EC'],art:'<path d="M0 300 H400 V400 H0Z" fill="#9BD686"/>'+
D(rg('ws','#FFF3A0','#FFB703'))+
C(200,58,34,'url(#ws)')+ln('M200 6 V16 M152 26 l8 8 M248 26 l-8 8 M140 62 H152 M248 62 H260','#FF8A00',6)+
E(200,334,36,8,'#1b2a3a',.25)+
C(330,250,34,'#fff')+'<circle cx="330" cy="250" r="34" fill="none" stroke="#E8682A" stroke-width="6"/>'+ln('M330 250 V222 M330 250 V226','#222',5)+C(330,250,4,'#222')};
S['候']={bg:['#E6F6E2','#B4DEA8'],art:floor(310,'#C9CDD3','#A7AEB8')+
P('M96 160 C110 150 130 150 136 160 L134 310 L94 310Z','#E8682A')+head(114,110,24,{style:'short',hair:'#3A2A20',eyes:'open',mouth:'flat'})+
R(320,60,10,250,4,'#5C6B80')+R(290,50,70,40,8,'#3FB24E')+R(302,62,46,14,4,'#fff')+
C(346,150,26,'#fff')+'<circle cx="346" cy="150" r="26" fill="none" stroke="#4FA3E0" stroke-width="5"/>'+ln('M346 150 V132 M346 150 L360 156','#222',4)};

module.exports=S;
