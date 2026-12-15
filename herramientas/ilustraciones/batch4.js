// TANDA 4/4 – índices 184–242 (sin los 9 aprobados) de data.js, diseñados a mano al nivel v6 (viewBox 400, formas apoyadas en los trazos)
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

// 184 商 comercio – almacén: el techo (亠) es el toldo, 冏 el mostrador con la caja registradora (口) y la mercadería
S['商']={bg:['#FFF2DE','#F6D3A2'],art:floor(312,'#EAD0A8','#D6B17E')+
D(lg('sa','#FF6B6B','#D93A3A')+lg('sc','#C99464','#8E5F36'))+
P('M70 128 L330 112 L344 160 L56 176Z','url(#sa)')+P('M104 126 L136 124 L128 172 L96 174Z M168 122 L200 120 L200 168 L168 170Z M232 118 L264 116 L270 164 L238 166Z M296 114 L326 112 L336 160 L306 162Z','#fff')+
R(120,168,154,140,6,'url(#sc)')+R(160,236,70,50,6,'#4FA3E0')+R(168,244,54,18,3,'#BFE6FF')+C(180,276,4,'#fff')+C(196,276,4,'#fff')+C(212,276,4,'#fff')+
C(80,300,14,'#E63946')+C(330,300,14,'#7BD86B')+C(300,296,10,'#FFB703')};

// 185 店 tienda – 广 es el techo de la tienda y 占 la vidriera con productos y el cartel de "abierto"
S['店']={bg:['#E8F1FF','#B6CDF2'],art:floor(320,'#D8DEE8','#B9C3D3')+
D(lg('dr','#3FB24E','#2A8A3A')+lg('dw','#DFF3FF','#9FD0F0'))+
R(110,120,190,200,4,'#FFF6E2')+P('M100 116 L310 104 L320 150 L90 162Z','url(#dr)')+P('M120 116 l20 0 -6 42 -20 2Z M170 113 l20 -1 0 42 -20 1Z M220 110 l20 -1 4 42 -20 1Z M270 107 l20 -1 6 42 -20 1Z','#fff')+
R(160,236,110,64,4,'url(#dw)')+C(186,286,10,'#E63946')+C(214,286,10,'#FFB703')+C(242,286,10,'#B07CE0')+
R(220,170,70,24,6,'#E63946')+R(228,178,54,8,3,'#fff')+R(140,240,14,80,0,'#C99464')};

// 186 院 patio – patio con casita (完 = techo y paredes), un árbol y el portón con bandera (阝)
S['院']={bg:['#E6F6E2','#B4DEA8'],art:ground(310)+
D(lg('yw','#FFF6E2','#F0D9AE')+lg('yr','#F2634A','#C2402A'))+
R(176,120,124,190,4,'url(#yw)')+P('M160 126 L240 70 L320 126Z','url(#yr)')+R(220,240,40,70,6,'#8B5A33')+R(260,150,30,26,3,'#9ED3F3')+
P('M100 110 L150 104 L148 186 L118 184Z','#3E6FD1')+C(70,250,30,'#5DBE5A')+R(66,260,8,50,3,'#8B5A33')};

// 187 里 dentro – una huerta cercada: los cuadros de 田 tienen verduras adentro y 土 es la tierra
S['里']={bg:['#E4F4FF','#ABD5F0'],art:'<path d="M0 230 H400 V400 H0Z" fill="#B88A5A"/>'+sun(330,60,20)+
D(lg('lv','#6ED36B','#3E9E44'))+
R(124,100,130,100,8,'#8E5F36')+C(156,128,14,'url(#lv)')+C(224,124,14,'url(#lv)')+C(156,172,14,'#FF8A00')+C(224,168,14,'#E63946')+
ln('M70 240 V300 M110 240 V300 M290 240 V300 M330 240 V300','#C99464',6)+ln('M60 260 H350','#C99464',5)};

// 188 前 adelante – cartel de "adelante" con flecha hacia arriba sobre el camino; 刂 son los postes
S['前']={bg:['#E6F6E2','#B4DEA8'],art:
P('M140 400 L190 120 L210 120 L260 400Z','#A7AEB8')+ln('M200 380 V340 M200 300 V270 M200 240 V220','#fff',4)+
D(lg('qa','#5DBE5A','#2F8A3A'))+
R(110,130,180,170,14,'url(#qa)',.35)+P('M200 60 l50 50 h-30 v40 h-40 v-40 h-30Z','#fff')+P('M200 70 l38 38 h-26 v36 h-24 v-36 h-26Z','#3FB24E')};

// 189 后 detrás – un nene visto de espaldas con su mochila (口) en la espalda
S['后']={bg:['#FFF0E0','#F7CDA6'],art:floor(320,'#EAD0A8','#D6B17E')+
D(lg('hb','#E8682A','#B4431A'))+
C(200,130,44,'#3A2A20')+P('M120 180 L290 168 L300 320 L130 320Z','#4FA3E0')+
R(150,216,120,96,16,'url(#hb)')+R(170,256,80,40,8,'#FF9F6A')+ln('M170 216 V180 M250 216 V176','#B4431A',8)};

// 190 面 fideos – un cuenco (el marco) lleno de fideos (las verticales) con palillos y vapor
S['面']={bg:['#FFF0D6','#F8CF96'],art:shadow(200,326,110,.15)+
D(lg('mb','#F25C4A','#B0172B'))+
ln('M150 80 q-10 -20 4 -40 M250 76 q-10 -20 4 -40','#fff',5,.8)+
P('M100 170 L300 160 C300 260 260 310 200 310 C140 310 100 260 100 170Z','url(#mb)')+E(200,166,100,14,'#FFE7A8')+
ln('M130 168 q10 40 0 80 M170 166 q10 50 0 100 M230 166 q-10 50 0 100 M270 166 q-10 40 0 80','#F7D474',6)+
ln('M300 60 L180 200 M316 70 L196 206','#A8662F',6)+ln('M120 230 q80 30 160 0','#FFC93C',4,.8)};

// 191 外 afuera – de noche, afuera: la luna (夕) y una carpa de campamento con el cartel (卜)
S['外']={bg:['#232B5E','#5A5AA8'],art:'<path d="M0 300 Q200 280 400 300 V400 H0Z" fill="#3E6B4A"/>'+
D(rg('wm','#FFF7C2','#FFC93C')+lg('wt','#FF8A50','#D9532A'))+
P('M150 90 C80 110 70 210 120 260 C90 200 100 130 150 90Z','url(#wm)')+
P('M210 300 L270 150 L340 300Z','url(#wt)')+P('M270 150 L250 300 L290 300Z','#7E2A1A')+
star(60,60,7,'#fff')+star(330,70,8,'#FFE066')+star(200,40,6,'#fff')};

// 192 左 izquierda – una mano izquierda (𠂇) señala con la flecha a la izquierda; 工 es la herramienta que sostiene
S['左']={bg:['#E4F4FF','#ABD5F0'],art:
D(lg('zl','#FF8A50','#D9532A'))+
P('M30 110 l60 -50 v30 h80 v40 h-80 v30Z','url(#zl)')+
P('M160 210 C180 200 260 200 280 212 L276 300 L162 300Z','#FFD2A8')+R(196,204,20,90,6,'#FFD2A8')};

// 193 右 derecha – una mano derecha (𠂇) sostiene una caja (口) y la flecha apunta a la derecha
S['右']={bg:['#E6F6E2','#B4DEA8'],art:
D(lg('yr2','#3FB24E','#2A8A3A'))+
P('M370 110 l-60 -50 v30 h-80 v40 h80 v30Z','url(#yr2)')+
R(150,220,120,90,8,'#FFD54A')+R(150,220,120,16,8,'#F2A900')+hand(140,262,14,'#FFD2A8')+hand(280,262,14,'#FFD2A8')};

// 194 边 lado – el borde del camino (辶) con su cerquita y flores al costado
S['边']={bg:['#E4F4FF','#ABD5F0'],art:'<path d="M0 240 H400 V400 H0Z" fill="#9BD686"/>'+
P('M40 280 C140 270 260 300 340 300 L360 340 C260 340 140 320 30 320Z','#A7AEB8')+ln('M80 296 h20 M180 304 h20 M280 314 h20','#fff',4)+
ln('M170 160 V240 M220 156 V240 M270 150 V240','#C99464',6)+ln('M160 190 H290','#C99464',5)+
C(310,240,8,'#FF6B81')+C(330,250,8,'#FFB703')+C(150,250,8,'#B07CE0')};

// 195 房 casa, habitación – 户 es la puerta con su ventanita y 方 la habitación con una cama
S['房']={bg:['#FFF2DE','#F6D3A2'],art:floor(310,'#EAD0A8','#D6B17E')+
D(lg('fw','#FFF6E2','#F0D9AE')+lg('fr','#F2634A','#C2402A'))+
R(110,100,200,210,4,'url(#fw)')+P('M90 108 L210 40 L330 108Z','url(#fr)')+
R(160,120,90,50,4,'#9ED3F3')+ln('M205 120 V170 M160 145 H250','#fff',3)+
R(150,240,150,40,8,'#8FC8F0')+E(170,236,20,10,'#fff')};

// 196 间 entre – la luz del sol (日) se cuela entre las dos hojas de la puerta (门)
S['间']={bg:['#FFF6D6','#FFDD8A'],art:
D(rg('js','#FFF3A0','#FFB703')+lg('jd','#C99464','#8E5F36'))+
R(110,100,180,200,0,'#FFFBE0')+C(200,200,60,'url(#js)')+ln('M200 120 V140 M200 260 V280 M130 200 H150 M250 200 H270','#FF8A00',6)+
P('M106 104 L70 124 L70 310 L106 300Z','url(#jd)')+P('M290 104 L330 124 L330 310 L290 300Z','url(#jd)')};

// 197 路 camino – un camino que serpentea (各) y un pie que camina (足), con un autito a lo lejos
S['路']={bg:['#E4F4FF','#ABD5F0'],art:'<path d="M0 200 H400 V400 H0Z" fill="#9BD686"/>'+
P('M230 200 L250 200 C300 260 200 300 320 400 L160 400 C110 320 240 260 230 200Z','#A7AEB8')+ln('M240 220 q30 40 -10 80 q-30 40 20 90','#fff',4)+
R(260,220,36,18,6,'#E63946')+C(268,240,5,'#333')+C(288,240,5,'#333')+
shoe(100,270,18,'#E8682A')+E(60,330,8,5,'#C9A26A')+E(80,350,8,5,'#C9A26A')};

// 199 飞 volar – un avioncito: el gancho grande es su ala y los dos trazos chicos la estela
S['飞']={bg:['#BFE3FA','#7FC0EC'],art:cloud(90,300,0.5)+cloud(320,80,0.45)+
D(lg('fa','#FFFFFF','#C9D6E3'))+
P('M90 150 L240 116 C260 112 270 130 256 140 L120 180Z','url(#fa)')+P('M200 128 L250 250 L290 280 L230 140Z','#E63946')+P('M100 160 L80 120 L110 150Z','#E63946')+
C(220,130,5,'#4FA3E0')+C(200,136,5,'#4FA3E0')+ln('M260 160 q20 20 50 40 M250 200 q30 20 50 30','#fff',5,.8)};

// 200 机 máquina – un robotito: 几 es su cuerpo metálico con patas y 木 la antena-palanca
S['机']={bg:['#E8F1FF','#B6CDF2'],art:floor(316,'#D8DEE8','#B9C3D3')+
D(lg('jr','#C7CED6','#8D99AE'))+
R(190,110,90,80,14,'url(#jr)')+C(216,146,10,'#4FC3F7')+C(254,146,10,'#4FC3F7')+C(218,144,4,'#fff')+C(256,144,4,'#fff')+R(220,170,30,6,3,'#555')+ln('M235 110 V80','#555',4)+C(235,76,7,'#E63946')+
R(186,196,100,90,10,'url(#jr)')+C(236,240,14,'#FFB703')+R(206,214,20,8,3,'#3FB24E')+
C(90,250,22,'#9AA3AD')+C(90,250,8,'#E8F1FF')};

// 202 视 ver (tele) – una tele: 见 es la pantalla con un ojo y 礻 su antena
S['视']={bg:['#2E3466','#5E5AA6'],art:
D(lg('st','#C99464','#8E5F36')+lg('ss','#8FE0FF','#3E9EDC'))+
R(170,90,140,150,16,'url(#st)')+R(184,104,112,112,10,'url(#ss)')+P('M186 106 L230 106 L200 214 L186 214Z','#fff',.25)+
C(300,226,5,'#FFC93C')+ln('M200 240 L190 300 M280 240 L292 300','#7E5434',8)+
ln('M100 60 L140 110 M180 60 L140 110','#9AA3AD',4)};

// 203 影 película / sombra – pantalla de cine (景) iluminada por el proyector: 彡 son los rayos de luz
S['影']={bg:['#2A2A40','#4A4A70'],art:
D('<linearGradient id="yl" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#FFF7B0"/><stop offset="1" stop-color="#FFF7B0" stop-opacity="0"/></linearGradient>')+
R(70,70,170,240,6,'#F4F4F8')+R(60,60,190,12,4,'#E63946')+P('M290 180 L240 80 L240 300Z','url(#yl)')+
R(290,160,60,40,8,'#555')+C(300,150,14,'#333')+C(330,150,14,'#333')+C(300,150,5,'#999')+C(330,150,5,'#999')+
P('M110 260 C130 220 180 220 200 260Z','#8FC8F0')+P('M120 260 L150 200 L180 260Z','#5DBE5A',.8)};

// 204 脑 cerebro / compu – un cerebro rosado (右) lleno de ideas con chispa y la pantalla de la compu (月)
S['脑']={bg:['#EDE6FF','#C7B6F0'],art:
D(rg('nb','#FFB3C8','#E0558A'))+
P('M180 160 C170 110 220 90 250 110 C280 86 330 110 320 150 C350 170 340 230 310 240 C310 280 260 300 230 280 C200 300 170 270 180 240 C150 220 160 180 180 160Z','url(#nb)')+
ln('M210 140 q20 10 10 30 q-10 20 20 30 M270 130 q-10 20 10 40 q20 20 0 50','#C9336A',4)+
R(80,100,90,170,8,'#3E4A7A')+R(88,110,74,150,4,'#8FE0FF')+P('M300 60 l-14 26 h14 l-10 24 26 -32 h-14 l8 -18Z','#FFB703')};

// 205 书 libro – un libro abierto con renglones: la vertical es el lomo y el punto el señalador
S['书']={bg:['#FFF0D6','#F8CF96'],art:shadow(200,330,130,.15)+
D(lg('sb','#FFFFFF','#E9E2D0'))+
P('M70 140 C130 120 180 126 196 140 C212 126 262 120 330 140 L330 310 C262 290 212 296 196 316 C180 296 130 290 70 310Z','url(#sb)')+P('M60 300 L70 140 L70 310 C130 290 180 296 196 316 C212 296 262 290 330 310 L340 300 L340 320 C262 306 212 312 196 330 C180 312 130 306 60 320Z','#E63946')+
ln('M90 170 q40 -10 90 0 M90 200 q40 -10 90 0 M212 170 q40 -10 100 0 M212 200 q40 -10 100 0','#AFC3D6',3)+P('M270 130 L296 130 L296 180 L283 170 L270 180Z','#3FB24E')};

// 206 东 este – el sol que sale detrás del árbol (东 = sol enredado en el árbol), por el este
S['东']={bg:['#FFE0B8','#BFE3FA'],art:'<path d="M0 270 H400 V400 H0Z" fill="#9BD686"/>'+
D(rg('ds','#FFF3A0','#FF8A00')+lg('dt','#6ED36B','#3E9E44'))+
C(200,170,80,'url(#ds)')+ln('M200 60 V76 M120 100 l10 10 M280 100 l-10 10','#FF8A00',6)+
C(120,220,40,'url(#dt)',.85)+C(290,220,40,'url(#dt)',.85)+R(196,200,10,90,3,'#8B5A33')};

// 207 西 oeste – atardecer por el oeste y un nido (西 era un nido) con pajaritos
S['西']={bg:['#FFB98A','#B07CB8'],art:
D(rg('xs','#FFE38A','#E8682A')+lg('xn','#C99464','#8E5F36'))+
C(200,140,70,'url(#xs)')+'<path d="M0 230 H400 V400 H0Z" fill="#6B4E7A"/>'+
P('M100 180 L300 168 C296 260 260 290 200 290 C140 290 104 260 100 180Z','url(#xn)')+ln('M110 210 q90 20 180 -6 M116 240 q84 20 170 -6','#5E3B22',3)+
C(170,166,16,'#4FA3E0')+C(230,162,16,'#FFD54A')+P('M182 166 l8 2 -8 4Z M242 162 l8 2 -8 4Z','#FF8A00')};

// 208 衣 ropa – un kimono/remera: el punto y el horizontal son el cuello y los hombros, las barridas la tela
S['衣']={bg:['#FFEAF2','#F5BCD3'],art:
D(lg('yk','#7C6BC9','#4E3F9A'))+
P('M100 140 L160 120 L200 150 L240 120 L300 140 L330 200 L290 210 L300 320 L100 320 L110 210 L70 200Z','url(#yk)')+P('M160 120 L200 150 L240 120 L220 120 L200 136 L180 120Z','#fff')+
R(100,240,200,16,0,'#FFC93C')+C(150,290,8,'#FF8FAB')+C(250,290,8,'#FF8FAB')};

// 209 服 ropa – un placard (月) y una camisa colgada de su percha (卩 + 又)
S['服']={bg:['#E8F1FF','#B6CDF2'],art:
D(lg('fp','#C99464','#8E5F36')+lg('fs','#FF8A50','#D9532A'))+
R(70,90,110,230,8,'url(#fp)')+C(160,200,5,'#FFC93C')+
ln('M240 80 q0 -16 14 -12','#8D99AE',4)+ln('M200 100 L240 82 L290 100','#8D99AE',4)+
P('M200 104 L240 96 L290 104 L330 160 L300 170 L300 300 L190 300 L190 170 L170 160Z','url(#fs)')+ln('M244 100 V300','#B4431A',3)};

// 210 桌 mesa – mesa de madera: el horizontal largo es la tapa, 木 las patas, y encima una lámpara y libros
S['桌']={bg:['#FFF2DE','#F6D3A2'],art:floor(320,'#EAD0A8','#D6B17E')+
D(lg('zt','#D9A86E','#8E5F36'))+
P('M80 228 L310 222 L316 248 L76 254Z','url(#zt)')+
R(140,130,90,60,8,'#FFE38A',.0)+ln('M194 130 V200','#555',5)+P('M160 130 L230 130 L212 96 L178 96Z','#4FA3E0')+
R(240,196,60,14,3,'#E63946')+R(244,184,52,12,3,'#3FB24E')};

// 211 椅 silla – una silla con respaldo (木) y almohadón rojo en el asiento (奇)
S['椅']={bg:['#E6F6E2','#B4DEA8'],art:floor(320,'#D8CBB5','#BCA987')+
D(lg('yc','#D9A86E','#8E5F36')+lg('ys','#FF6B6B','#D93A3A'))+
R(100,80,50,240,10,'url(#yc)')+ln('M110 120 h30 M110 160 h30','#8E5F36',4)+
P('M150 170 L320 166 L326 196 L150 200Z','url(#yc)')+E(240,166,70,12,'url(#ys)')+ln('M270 200 V310 M180 200 V310','#8E5F36',10)};

// 212 票 boleto – un boleto con su borde troquelado, estrella y código
S['票']={bg:['#2F3B78','#6E62B8'],art:
D(lg('pt','#FFE38A','#F5B700'))+
P('M80 90 L320 80 L330 310 L90 320Z','url(#pt)')+'<path d="M84 230 L326 220" stroke="#2F3B78" stroke-width="4" stroke-dasharray="6 8"/>'+
C(86,230,12,'#2F3B78')+C(324,220,12,'#2F3B78')+star(290,120,14,'#E63946')+ln('M120 280 v20 M128 280 v20 M140 280 v20 M146 280 v20 M158 280 v20','#5E3B22',3)};

// 214 米 arroz – granos de arroz dispersos (los puntos) y una bolsa de arroz detrás de los trazos
S['米']={bg:['#FFF6E0','#F6DDA8'],art:
D(lg('mb2','#F2E3C6','#D6BE8F'))+
P('M120 120 C130 90 270 90 280 120 L300 320 L100 320Z','url(#mb2)')+ln('M140 120 q60 -20 120 0','#A8763E',4)+C(200,250,30,'#E63946',.85)+
E(90,130,7,4,'#fff',null,-30)+E(310,110,7,4,'#fff',null,30)+E(80,260,7,4,'#fff')+E(330,250,7,4,'#fff',null,40)+E(140,340,7,4,'#fff')+E(260,350,7,4,'#fff')};

// 216 水 agua – chorro de agua que cae (la vertical) y salpica (las barridas), con gotas
S['水']={bg:['#E0F4FF','#A7D7F2'],art:
D(lg('sw2','#6EC6FF','#2F86C9'))+
'<path d="M0 300 q40 -14 80 0 t80 0 t80 0 t80 0 t80 0 V400 H0Z" fill="url(#sw2)"/>'+ln('M30 330 q30 -10 60 0 M250 340 q30 -10 60 0','#fff',4,.7)+
P('M180 40 L210 40 L208 290 L182 290Z','#9FD8FA',.8)+
drop(100,130,14,'#4FA3E0')+drop(310,110,14,'#4FA3E0')+drop(80,240,10,'#4FA3E0')+drop(330,240,10,'#4FA3E0')+drop(250,80,8,'#4FA3E0')};

// 217 果 fruta – un árbol (木) con una gran fruta (田) colgando: una naranja jugosa
S['果']={bg:['#E6F6DA','#B4DD9C'],art:ground(320)+
D(rg('gf','#FFD27A','#F28C1A')+lg('gl','#6ED36B','#3E9E44'))+
E(130,90,30,14,'url(#gl)',null,-30)+E(270,86,30,14,'url(#gl)',null,30)+
C(190,128,62,'url(#gf)')+E(170,104,12,18,'#fff',.5,-30)+ln('M190 66 V50','#5E3B22',5)+
R(184,200,14,120,4,'#8B5A33')};

// 218 菜 verdura – canasta de verduras: 艹 son las hojas del repollo y 木 la canasta con zanahoria
S['菜']={bg:['#E9F6E4','#B9DFA8'],art:
D(rg('cv','#B8F0A0','#4EAE45')+lg('cb2','#E9B56A','#B47B34'))+
C(200,130,70,'url(#cv)')+ln('M200 70 q-20 60 0 120 M160 90 q20 40 10 90 M240 90 q-20 40 -10 90','#2F8A3A',4)+
P('M300 120 L340 80 L320 190 Z','#FF8A00')+E(330,74,10,16,'#5DBE5A',null,30)+
P('M90 220 L310 214 L290 320 L110 320Z','url(#cb2)')+ln('M100 250 H300 M106 284 H296','#8E5F36',3)};

// 220 奶 leche – mamá (女) y una botella de leche (乃) con manchas de vaca
S['奶']={bg:['#E4F4FF','#ABD5F0'],art:
D(lg('nm','#FFFFFF','#DDE6EE'))+
P('M120 90 C110 150 96 200 74 300 L166 300 C156 240 148 170 136 90Z','#F78FB3')+head(124,58,26,{style:'bun',hair:'#5B3A26',eyes:'smile',mouth:'smile'})+
R(220,100,40,30,6,'#4FA3E0')+P('M200 130 L280 130 L300 180 L300 300 C300 312 290 318 280 318 L210 318 C200 318 190 312 190 300 L190 180Z','url(#nm)')+
P('M210 200 C230 190 240 220 220 230 C200 236 196 210 210 200Z M260 250 C280 240 290 270 270 280 C250 286 246 260 260 250Z','#333')+E(206,250,6,30,'#fff',.6)};

// 222 鸡 pollo – una gallina (鸟) con su cresta roja, y 又 es el nido con un huevo
S['鸡']={bg:['#FFF4D6','#FFD98A'],art:floor(316,'#E8CFA5','#D3B07E')+
D(lg('jh','#FFFFFF','#E9E2D4'))+
P('M200 140 C220 100 280 100 290 140 L310 220 C320 280 270 300 230 290 C190 280 180 240 200 140Z','url(#jh)')+P('M230 100 q10 -24 20 -6 q10 -18 18 4 q8 -10 10 8Z','#E63946')+C(262,130,5,'#222')+P('M290 134 l18 6 -18 6Z','#FFB703')+E(286,152,6,9,'#E63946')+
E(110,280,50,18,'#C99464')+E(110,268,18,22,'#FFF6E2')};

// 223 蛋 huevo – un huevo frito (yema dorada) y un huevo entero en su hueverita
S['蛋']={bg:['#FFF0E0','#F7CDA6'],art:
D(rg('dy','#FFE066','#F2A900'))+
P('M80 210 C70 150 160 120 210 150 C270 130 340 170 320 230 C340 290 250 320 200 300 C140 320 70 280 80 210Z','#fff')+C(200,220,40,'url(#dy)')+E(186,206,10,7,'#fff',.7)+
E(320,110,26,34,'#FFF6E2')+P('M296 130 L344 130 L338 160 L302 160Z','#4FA3E0')};

// 227 气 aire – remolinos de viento y vapor: el gancho largo es la corriente que se enrosca
S['气']={bg:['#E4F4FF','#ABD5F0'],art:cloud(320,80,0.5)+
ln('M60 120 q60 -30 120 0 t100 0','#fff',8,.8)+ln('M60 190 q70 -30 140 0 q40 20 60 -10','#fff',8,.8)+
ln('M110 270 q40 -40 80 0 q30 40 60 0','#fff',8,.6)+
C(320,300,22,'#FF6B81')+ln('M320 322 q-6 20 4 40','#555',2)+E(312,292,5,8,'#fff',.6)};

// 228 手 mano – una mano abierta: los horizontales cruzan la palma y la vertical es el dedo largo
S['手']={bg:['#FFF0E6','#F8C9AE'],art:
D(lg('sh','#FFE0C2','#F2AE86'))+
P('M120 180 C120 120 280 110 290 170 L290 260 C290 310 250 330 200 330 C150 330 120 300 120 260Z','url(#sh)')+
R(124,70,30,130,15,'url(#sh)')+R(164,50,30,140,15,'url(#sh)')+R(204,46,30,140,15,'url(#sh)')+R(244,64,30,130,15,'url(#sh)')+P('M280 200 C310 180 340 190 330 220 L300 260Z','url(#sh)')+
ln('M150 250 q50 20 100 0','#E9A97C',3)};

// 229 山 montaña – tres picos nevados: cada trazo vertical es la cumbre de una montaña
S['山']={bg:['#CDE8FA','#8FC6EE'],art:sun(330,60,20)+
D(lg('sm','#8E99C8','#5A68AE')+lg('sm2','#7C87B8','#4A5698'))+
P('M30 300 L110 170 L190 300Z','url(#sm2)')+P('M110 330 L194 70 L280 330Z','url(#sm)')+P('M220 300 L288 150 L370 300Z','url(#sm2)')+
P('M194 70 L170 144 L184 136 L194 150 L206 136 L218 144Z','#fff')+P('M288 150 L272 186 L288 180 L302 186Z','#fff')+
'<path d="M0 300 Q200 280 400 300 V400 H0Z" fill="#9BD686"/>'};

// 230 再 otra vez – flechas circulares que vuelven a empezar alrededor del 再
S['再']={bg:['#E6F6E2','#B4DEA8'],art:
'<path d="M80 200 A120 120 0 0 1 300 120" fill="none" stroke="#3FB24E" stroke-width="16" stroke-linecap="round"/>'+P('M300 90 L320 140 L270 134Z','#3FB24E')+
'<path d="M320 210 A120 120 0 0 1 100 290" fill="none" stroke="#4FA3E0" stroke-width="16" stroke-linecap="round"/>'+P('M100 320 L80 270 L130 276Z','#4FA3E0')};

// 231 关 cerrar – un candado cerrado: los dos puntos de arriba son el arco y el cuerpo dorado el cierre
S['关']={bg:['#E8F1FF','#B6CDF2'],art:
D(lg('gl2','#FFE38A','#D4A017'))+
'<path d="M140 160 V110 a60 60 0 0 1 120 0 V160" fill="none" stroke="#9AA3AD" stroke-width="20"/>'+
R(110,150,180,160,20,'url(#gl2)')+C(200,220,14,'#5E3B22')+R(194,224,12,34,4,'#5E3B22')+E(140,190,10,30,'#fff',.4)};

// 232 系 relación – un hilo rojo que une (系 = hilo): el ovillo y dos manos atadas por la cinta
S['系']={bg:['#FFEAF2','#F5BCD3'],art:
'<path d="M60 300 C120 200 280 200 340 300" fill="none" stroke="#E63946" stroke-width="6"/>'+
hand(60,300,18,SK)+hand(340,300,18,SK)+C(200,170,46,'#E63946')+ln('M170 150 q30 -20 60 6 M164 180 q36 -16 70 6','#FF9A9A',4)+heart(200,80,12,'#E63946')};

// 233 汉 chino (Han) – un bote dragón (又) que navega el río (氵)
S['汉']={bg:['#FFF0E0','#F7CDA6'],art:
D(lg('hr','#6EC6FF','#2F86C9')+lg('hd','#E63946','#B0172B'))+
'<path d="M0 270 q40 -14 80 0 t80 0 t80 0 t80 0 t80 0 V400 H0Z" fill="url(#hr)"/>'+
P('M140 250 L340 250 C330 280 300 290 260 290 L170 290 C150 280 140 270 140 250Z','url(#hd)')+P('M330 250 C340 220 370 210 380 230 C370 240 350 250 340 256Z','url(#hd)')+C(366,226,3,'#FFC93C')+
ln('M180 250 V170 M240 250 V170','#8B5A33',4)+P('M180 170 L230 180 L180 200Z','#FFC93C')};

// 234 语 idioma – globos de diálogo en distintos idiomas alrededor de un mundo (吾 = la boca que habla)
S['语']={bg:['#E4F4FF','#ABD5F0'],art:
D(rg('yg','#7FD6F2','#2F86C9'))+
C(240,200,80,'url(#yg)')+P('M200 150 C230 140 250 170 240 190 C220 200 200 180 200 150Z M260 220 C290 210 300 250 280 270 C260 270 250 240 260 220Z','#5DBE5A')+
R(60,60,90,50,14,'#fff')+ln('M76 80 h56 M76 94 h40','#C5CCD8',4)+R(300,50,80,50,14,'#FFE38A')+ln('M314 70 h50 M314 84 h30','#C9A26A',4)};

// 235 课 clase – pizarrón con la lección (果) y la maestra que habla (讠)
S['课']={bg:['#FDF2DC','#F1D6A6'],art:floor(320,'#E8CFA5','#D3B07E')+
D(lg('kb','#3E8E5E','#24603C'))+
R(160,80,190,170,8,'#9C6B3F')+R(170,90,170,150,4,'url(#kb)')+ln('M190 120 h40 M190 150 h60 M260 200 l10 10 20 -24','#fff',4,.85)+
P('M60 180 C76 170 100 170 106 180 L104 320 L56 320Z','#B07CE0')+head(82,138,24,{style:'bun',hair:'#3A2A20',eyes:'open',mouth:'smile',glasses:'#333'})};

// 236 文 escritura – un pincel de caligrafía que traza sobre el papel con su tintero
S['文']={bg:['#FFF6E0','#F6DDA8'],art:
R(60,90,280,250,8,'#FFFDF5')+R(50,84,300,14,6,'#C99464')+R(50,332,300,14,6,'#C99464')+
ln('M310 40 L250 120','#8B5A33',10)+P('M250 120 l-14 26 22 -14Z','#222')+
E(320,300,26,12,'#333')+E(320,296,18,6,'#555')};

// 237 色 color – una paleta de pintor con manchas de colores debajo del 色
S['色']={bg:['#FFF0F6','#F5C7DE'],art:
D(lg('cp','#E9C089','#B98A50'))+
P('M80 200 C70 110 200 60 290 110 C350 140 340 220 290 230 C260 236 260 270 280 290 C300 320 250 340 180 330 C110 320 86 270 80 200Z','url(#cp)')+C(250,250,16,'#FFF0F6')+
C(130,170,18,'#E63946')+C(180,120,18,'#FFB703')+C(250,120,18,'#3FB24E')+C(300,170,16,'#4FA3E0')+C(140,250,18,'#B07CE0')+C(190,300,14,'#FF8FAB')+
ln('M330 330 L270 260','#8B5A33',8)+P('M270 260 l-12 -14 20 6Z','#4FA3E0')};

// 238 还 todavía / devolver – un bumerán que vuelve por el camino (辶)
S['还']={bg:['#E6F6E2','#B4DEA8'],art:
P('M40 280 C140 270 260 300 340 300 L360 340 C260 340 140 320 30 320Z','#E9D3A8')+
D(lg('hb2','#FF8A50','#D9532A'))+
P('M190 110 L260 140 L320 120 L310 136 L260 160 L196 128Z','url(#hb2)')+
'<path d="M330 180 A100 70 0 1 1 180 110" fill="none" stroke="#3FB24E" stroke-width="5" stroke-dasharray="10 8"/>'};

// 239 安 tranquilo – bajo el techo de la casa (宀) una mujer (女) toma su té en paz
S['安']={bg:['#E6F0FF','#B6CCF2'],art:
D(lg('ar','#F2634A','#C2402A'))+
P('M60 140 L200 50 L340 140 L316 146 L200 74 L84 146Z','url(#ar)')+R(90,140,220,180,4,'#FFF6E2')+
P('M190 156 L140 300 L280 316 L220 160Z','#F78FB3')+head(250,150,22,{style:'bun',hair:'#3A2A20',eyes:'closed',mouth:'smile'})+
R(290,260,24,20,4,'#fff')+ln('M296 254 q-4 -10 2 -16','#C5CCD8',3)};

// 240 雪 nieve – nube (雨) que suelta copos y abajo un muñeco de nieve (彐)
S['雪']={bg:['#DCEBF7','#A7C8E4'],art:'<path d="M0 320 Q200 300 400 320 V400 H0Z" fill="#fff"/>'+
D(lg('xc','#FFFFFF','#DCE5EE'))+
P('M100 140 C80 140 74 110 96 100 C96 70 140 60 156 80 C170 54 240 50 250 82 C276 70 310 90 300 120 C320 130 314 150 292 150Z','url(#xc)')+
C(196,290,44,'#fff')+C(196,226,32,'#fff')+C(186,220,4,'#222')+C(206,220,4,'#222')+P('M196 230 l16 4 -16 4Z','#FF8A00')+R(170,196,52,10,3,'#E63946')+
star(70,190,8,'#fff')+star(330,200,8,'#fff')+star(60,280,6,'#fff')+star(340,290,6,'#fff')};

// 241 懂 entender – ¡ah, entiendo!: una lamparita se enciende (董) sobre el corazón que comprende (忄)
S['懂']={bg:['#2F3B78','#6E62B8'],art:
D('<radialGradient id="dl"><stop offset="0" stop-color="#FFF7B0"/><stop offset="1" stop-color="#FFF7B0" stop-opacity="0"/></radialGradient>'+rg('db','#FFF7B0','#FFC93C'))+
C(240,200,130,'url(#dl)')+P('M240 70 C310 70 330 140 300 190 L284 220 L196 220 L180 190 C150 140 170 70 240 70Z','url(#db)')+R(200,220,80,40,6,'#9AA3AD')+
heart(100,200,22,'#FF6B81')+spark(340,80,10,'#fff')+spark(150,60,8,'#fff')};

// 242 descansar – una persona (亻) apoyada contra un árbol (木) a la sombra, descansando
S['休']={bg:['#E6F6DA','#B4DD9C'],art:ground(310)+
D(lg('xt','#6ED36B','#3E9E44'))+
C(250,100,60,'url(#xt)')+C(200,140,36,'url(#xt)')+C(300,140,36,'url(#xt)')+C(236,80,16,'#A8EBA4',.6)+
P('M90 170 C104 160 124 160 130 170 L128 300 L86 300Z','#4FA3E0')+head(108,120,24,{style:'short',hair:'#3A2A20',eyes:'closed',mouth:'smile'})+
ln('M60 80 h14 l-14 16 h14','#5B3A26',3)};

S['后']={bg:['#FFF0E0','#F7CDA6'],art:floor(320,'#EAD0A8','#D6B17E')+shadow(210,322,100,.15)+
D(lg('hb','#E8682A','#B4431A')+lg('hs','#5AA9E6','#2F6FB3'))+
P('M120 170 L290 160 L300 320 L130 320Z','url(#hs)')+C(206,112,44,'#5B3A26')+P('M170 92 C190 70 230 70 246 94 C226 86 196 86 170 92Z','#7A5038')+C(164,118,8,SK2)+C(248,118,8,SK2)+
R(148,214,124,100,18,'url(#hb)')+R(166,252,88,46,10,'#FF9F6A')+R(196,240,28,10,4,'#FFE066')+ln('M170 214 V172 M250 214 V168','#B4431A',9)+
P('M60 110 h-30 l20 -18 M30 110 l20 18','none')+ln('M80 70 H30 M30 70 l16 -12 M30 70 l16 12','#E63946',6)};
S['机']={bg:['#E8F1FF','#B6CDF2'],art:floor(316,'#D8DEE8','#B9C3D3')+shadow(250,318,80,.15)+
D(lg('jr','#DDE3EA','#8D99AE'))+
R(186,70,120,80,16,'url(#jr)')+C(222,108,13,'#4FC3F7')+C(270,108,13,'#4FC3F7')+C(225,105,5,'#fff')+C(273,105,5,'#fff')+R(226,132,44,7,3,'#555')+ln('M246 70 V44','#555',4)+C(246,40,8,'#E63946')+
R(170,150,150,120,14,'url(#jr)')+C(300,190,10,'#FFB703')+R(186,166,50,16,4,'#3FB24E')+R(186,190,30,8,3,'#E63946')+
R(186,270,26,40,6,'#8D99AE')+R(280,270,26,40,6,'#8D99AE')+
C(80,120,26,'#9AA3AD')+C(80,120,10,'#E8F1FF')+C(110,170,16,'#C7CED6')+C(110,170,6,'#E8F1FF')};
S['系']={bg:['#FFEAF2','#F5BCD3'],art:
D(rg('xy','#FF7A7A','#C9233A'))+
'<path d="M70 300 C130 210 270 210 330 300" fill="none" stroke="#E63946" stroke-width="7"/>'+
P('M40 300 C40 280 70 270 84 286 L90 320 L50 326Z','#FFD2A8')+P('M360 300 C360 280 330 270 316 286 L310 320 L350 326Z','#FFD2A8')+
C(200,150,56,'url(#xy)')+ln('M160 130 q40 -26 80 8 M152 160 q48 -20 96 8 M166 186 q30 -14 60 4','#FFB3B3',4)+
ln('M246 186 q30 30 0 60','#E63946',5)+heart(320,90,14,'#E63946')+heart(80,90,10,'#F2667E')};
S['气']={bg:['#DDF0FF','#9FCDEF'],art:cloud(310,80,0.55)+cloud(90,320,0.4)+
ln('M40 120 q60 -34 120 0 t110 0','#fff',10,.9)+ln('M30 190 q70 -34 140 0 q40 20 70 -10','#fff',10,.85)+ln('M60 250 q40 -30 80 0','#fff',8,.7)+
'<path d="M330 240 C350 220 380 230 376 256 C372 280 340 284 330 262" fill="none" stroke="#fff" stroke-width="6"/>'+
C(340,330,24,'#FF6B81')+E(332,322,6,9,'#fff',.6)+ln('M340 354 q-6 20 4 40','#555',2)+
P('M110 80 C100 60 120 40 140 50 C150 70 130 90 110 80Z','#7BD86B')};

module.exports=S;
