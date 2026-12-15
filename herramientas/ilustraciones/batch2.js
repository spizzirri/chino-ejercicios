// TANDA 2/4 – índices 65–124 de data.js, diseñados a mano al nivel v6 (viewBox 400, formas apoyadas en los trazos)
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

// 65 白 blanco – un vaso de leche bien blanca: 日 es el vaso y el punto de arriba la pajita
S['白']={bg:['#E3F1FB','#AFD3EE'],art:shadow(192,312,96,.16)+spark(80,90,10,'#fff')+spark(320,120,9,'#fff')+
D(lg('bw','#FFFFFF','#E4ECF3')+lg('bg2','#CFE8FA','#9FCBEA'))+
P('M100 150 L290 148 L266 306 C264 314 258 318 250 318 L140 318 C132 318 126 314 124 306Z','url(#bg2)')+
P('M108 186 L284 184 L264 304 C262 310 256 312 250 312 L140 312 C134 312 130 310 128 304Z','url(#bw)')+P('M108 186 q30 -14 60 0 t60 0 t56 0','#fff')+
E(132,240,7,40,'#fff',.8)+ln('M196 160 L232 60','#F25C6E',10)+ln('M200 150 L236 50','#fff',3,.5)+
P('M300 300 C300 280 320 272 340 286 L350 312 L300 312Z','#fff')+C(330,292,3,'#222')};

// 66 红 rojo – ovillo de lana roja (纟) y un rodillo pintando una franja roja (工)
S['红']={bg:['#FFF0E6','#F8C9AE'],art:
D(rg('hr','#FF7A7A','#B0172B')+lg('hp','#E63946','#B0172B'))+
C(124,196,56,'url(#hr)')+ln('M84 170 q40 -20 80 10 M76 200 q50 -20 90 16 M88 230 q30 -10 66 6','#FFB3B3',4,.7)+ln('M170 230 q30 20 40 60','#E63946',4)+
P('M190 252 L340 248 L340 272 L190 276Z','url(#hp)')+R(190,152,124,26,12,'#E63946')+R(196,156,112,6,3,'#FF9A9A')+R(234,178,14,72,4,'#8B5A33')+drop(300,290,9,'#E63946')};

// 67 病 enfermo – nene en cama (疒) con termómetro y bolsa de hielo; el 丙 es su manta
S['病']={bg:['#E7F3F6','#B5D8E0'],art:floor(318,'#D9E6EA','#B9CDD3')+
D(lg('bb','#8FC8F0','#4F92CC'))+
R(80,120,22,200,6,'#C99464')+R(80,250,250,22,6,'#C99464')+
E(226,190,30,30,'#FFE7D4')+head(226,192,28,{style:'short',hair:'#3A2A20',eyes:'closed',mouth:'flat',brows:'sad'})+E(226,166,30,12,'#9FDCF5')+
ln('M240 204 L278 192','#E63946',4)+C(280,191,4,'#E63946')+
P('M150 226 L300 220 L300 290 L156 290Z','url(#bb)')+ln('M160 250 h130','#fff',4,.6)+drop(260,150,7,'#7FC7F2')};

// 68 是 ser – ¡sí, es eso! el sol (日) brilla arriba y abajo un nene camina asintiendo con su tilde verde
S['是']={bg:['#FFF6D6','#FFDD8A'],art:ground(300,'#B5D96A','#93C24E')+
D(rg('ss','#FFF3A0','#FFB703'))+
C(198,128,64,'#FFE38A',.5)+R(150,86,104,84,20,'url(#ss)')+
C(300,250,28,'#3FB24E')+ln('M286 250 l10 10 18 -22','#fff',6)+
P('M170 196 L230 192 L236 246 L176 250Z','#4FA3E0')+shoe(90,306,14)+shoe(318,306,14)};

// 69 有 tener – una mano (𠂇) sostiene un regalo: el 月 es la caja con moño
S['有']={bg:['#FDE9F2','#F2BCD5'],art:spark(320,80,10,'#fff')+heart(70,320,10,'#F2667E')+
D(lg('yg','#FF6B81','#D93A5A'))+
R(156,166,100,144,8,'url(#yg)')+R(198,166,16,144,0,'#FFE066')+P('M206 166 c-40 -40 -50 4 0 0 c50 4 40 -40 0 0Z','#FFE066')+R(236,170,20,138,0,'#A82242',.4)+
sl('M70 250 L150 200','#FFD2A8',30)+hand(150,200,16,'#FFD2A8')};

// 70 没 no tener – caja de cartón vacía (殳) con una cruz roja; 氵 son las últimas gotas que quedan
S['没']={bg:['#EFEFF4','#C9CAD8'],art:shadow(240,312,90,.15)+
D(lg('mb','#D9A86E','#A8763E'))+
P('M160 190 L320 190 L310 310 L170 310Z','url(#mb)')+P('M160 190 L130 160 L200 160 L230 190Z','#E8BC86')+P('M320 190 L350 160 L280 160 L250 190Z','#C9945A')+
ln('M230 230 l40 40 M270 230 l-40 40','#E63946',8)+drop(140,100,8,'#7FB2E0')+drop(110,160,7,'#7FB2E0')};

// 71 在 estar en – el pin de ubicación clavado en el terreno (土)
S['在']={bg:['#E4F4FF','#ABD5F0'],art:'<path d="M0 260 Q200 240 400 260 V400 H0Z" fill="#9BD686"/>'+ln('M20 330 h360','#7CC46A',8)+
D(rg('zp','#FF7A7A','#C9233A'))+
P('M216 60 C270 60 300 110 270 160 L216 240 L162 160 C132 110 162 60 216 60Z','url(#zp)')+C(216,118,22,'#fff')+E(196,90,8,14,'#fff',.6)+E(216,248,30,8,'#1b2a3a',.2)};

// 72 叫 llamar – 口 es la boca que grita y el gancho un megáfono con ondas de sonido
S['叫']={bg:['#FFF0D6','#F8CF96'],art:
D(lg('jm','#FF8A50','#D9532A'))+
C(122,184,50,SK)+C(110,170,5,'#222')+C(140,170,5,'#222')+
P('M200 140 L280 90 L290 300 L200 200Z','url(#jm)')+E(285,195,14,105,'#FFB27A')+
ln('M310 140 q20 50 0 100 M330 120 q30 70 0 140','#E8682A',5)};

// 73 来 venir – alguien viene corriendo hacia vos con los brazos abiertos (horizontales) y pasos (diagonales)
S['来']={bg:['#E6F6E2','#B4DEA8'],art:ground(310)+
D(lg('ls','#FFD54A','#F2A900'))+
hand(90,208,13,SK)+hand(310,198,13,SK)+
P('M150 116 L250 110 L254 210 L152 216Z','url(#ls)')+heart(200,160,14,'#F2667E')+
shoe(86,296,16,'#3E6FD1')+shoe(334,300,16,'#3E6FD1')+
head(190,58,24,{style:'short',hair:'#3A2A20',eyes:'smile',mouth:'grin'})};

// 74 去 ir – la valija (厶) lista para irse por el camino (土)
S['去']={bg:['#E8F1FF','#B6CDF2'],art:'<path d="M0 240 H400 V400 H0Z" fill="#9BD686"/>'+P('M180 400 L195 240 L215 240 L240 400Z','#C7B79A')+sun(320,80,22)+
D(lg('qv','#A98BE0','#6E4CB8'))+
R(140,220,140,90,14,'url(#qv)')+R(180,206,60,18,8,'none')+ln('M186 220 v-12 h48 v12','#4E3592',6)+R(140,250,140,10,0,'#4E3592',.5)+C(160,318,8,'#333')+C(260,318,8,'#333')+
P('M300 150 h30 v-14 l26 24 -26 24 v-14 h-30Z','#3FB24E')};

// 75 回 volver – volver a casa: el 口 grande es la casa, el chico su puerta, y la flecha gira de vuelta
S['回']={bg:['#FFF2DE','#F6D3A2'],art:
D(lg('hw','#FFF6E2','#F0D9AE')+lg('hr2','#F2634A','#C2402A'))+
P('M80 120 L200 50 L320 120Z','url(#hr2)')+R(96,120,192,170,4,'url(#hw)')+
R(160,166,70,62,6,'#8B5A33')+C(218,200,4,'#FFC93C')+
ln('M340 230 a60 60 0 1 1 -40 -120','#3FB24E',8)+P('M300 96 l-6 30 26 -10Z','#3FB24E')};

// 76 看 mirar – una mano (手) haciendo visera sobre un ojo enorme (目) que mira lejos
S['看']={bg:['#E4F4FF','#ABD5F0'],art:
D(rg('ki','#6EC6FF','#1F5FA8'))+
P('M90 110 C150 70 260 70 300 110 C280 140 230 150 190 140 C150 150 110 140 90 110Z','#FFD2A8')+
P('M150 260 C160 200 250 200 260 260 C250 300 160 300 150 260Z','#fff')+C(206,258,24,'url(#ki)')+C(206,258,10,'#111')+C(214,250,5,'#fff')+
R(160,190,96,120,10,'none')};

// 77 见 ver – un ojo (目) que camina sobre dos piernas (儿)
S['见']={bg:['#FFF0E0','#F7CDA6'],art:ground(316)+
D(rg('jo','#7FD6A8','#1E8A5A'))+
P('M128 160 C140 90 250 90 258 160 C252 230 140 230 128 160Z','#fff')+C(196,160,30,'url(#jo)')+C(196,160,13,'#111')+C(206,150,6,'#fff')+ln('M138 108 q58 -30 110 0','#3A2A20',5)+
shoe(88,318,16,'#E63946')+shoe(326,306,16,'#E63946')};

// 78 听 escuchar – auriculares: 口 es un parlante, 斤 el otro, unidos por la vincha; notas musicales
S['听']={bg:['#EDE6FF','#C7B6F0'],art:
D(lg('th','#7C6BC9','#4E3F9A'))+
ln('M100 140 C100 30 280 30 300 120','#4E3F9A',14)+
R(66,136,90,100,24,'url(#th)')+R(76,146,70,80,18,'#B8A8F0')+
R(186,150,120,120,30,'url(#th)')+R(198,162,96,96,24,'#B8A8F0')+
P('M330 70 v40 a10 10 0 1 1 -6 -9 v-31Z','#FF6B81')+P('M70 300 v30 a9 9 0 1 1 -6 -8 v-22Z','#FF6B81')};

// 79 说 hablar – persona que habla (兑: cara con boca abierta) y su globo de diálogo (讠)
S['说']={bg:['#E4F4FF','#ABD5F0'],art:
D(lg('sb2','#FFFFFF','#E3ECF5'))+
P('M30 140 C30 110 150 110 160 140 L160 260 C160 290 130 290 100 290 L80 320 L84 290 C40 290 30 280 30 260Z','url(#sb2)')+
C(232,170,60,SK)+C(214,150,6,'#222')+C(252,150,6,'#222')+E(230,190,22,14,'#8A2E3B')+P('M180 130 C180 90 290 90 290 140 C270 120 200 120 180 130Z','#3A2A20')+
P('M190 230 L280 226 L300 320 L170 320Z','#4FC3B5')};

// 80 话 habla – boca (口) con lengua (舌) que charla por teléfono; globo de palabras (讠)
S['话']={bg:['#FFEFE3','#F6C7AA'],art:
D(lg('hph','#FF6B6B','#C9233A'))+
P('M40 140 C40 110 140 110 150 140 L150 250 C150 280 120 280 90 280 L70 310 L74 280 C46 280 40 270 40 250Z','#fff')+ln('M60 170 h70 M60 200 h56 M60 230 h66','#C5CCD8',5)+
P('M180 230 L290 222 C292 270 270 300 236 300 C200 300 180 270 180 230Z','#8A2E3B')+E(234,282,30,14,'#F27A9B')+
P('M300 60 C330 70 340 110 320 140 L300 130 C310 110 304 90 290 80Z','url(#hph)')};

// 81 读 leer en voz alta – libro abierto (卖) que se lee en voz alta, con ondas de sonido (讠)
S['读']={bg:['#E9F6E4','#B9DFA8'],art:
D(lg('dbk','#FFFFFF','#E9E2D0'))+
P('M150 200 C190 180 220 186 230 200 C240 186 270 180 320 200 L320 316 C270 300 240 306 230 318 C220 306 190 300 150 316Z','url(#dbk)')+ln('M230 200 V318','#C9B98A',3)+ln('M164 230 q30 -10 56 0 M164 260 q30 -10 56 0 M242 230 q30 -10 64 0 M242 260 q30 -10 64 0','#AFC3D6',3)+
ln('M50 120 q-14 30 0 60 M30 110 q-20 40 0 80','#3FB24E',5)+P('M300 60 v34 a9 9 0 1 1 -6 -8 v-26Z','#E8682A')};

// 82 写 escribir – un lápiz que escribe (与) sobre una hoja rayada; 冖 es la tapa del cuaderno
S['写']={bg:['#FFF6E0','#F6DDA8'],art:
D(lg('xp','#FFE066','#F5B700'))+
R(80,90,210,230,10,'#fff')+ln('M100 140 h170 M100 180 h170 M100 220 h170 M100 290 h170','#BFD6EC',3)+R(80,90,210,24,10,'#4FA3E0')+
P('M300 80 L330 100 L240 300 L220 286Z','url(#xp)')+P('M220 286 L240 300 L216 316Z','#F2D6A8')+P('M300 80 L330 100 L338 84 L310 66Z','#F27A9B')+ln('M120 250 q20 -20 40 0 t40 0','#222',4)};

// 83 学 estudiar – un nene (子) con birrete de graduado (冖) y su borla (los tres puntos)
S['学']={bg:['#E8EEFF','#B8C6F2'],art:
D(lg('xc2','#3E4A7A','#1F2850'))+
P('M90 160 L200 120 L310 150 L200 196Z','url(#xc2)')+R(150,166,100,30,6,'#2B355E')+ln('M300 154 L310 230','#FFC93C',5)+C(310,236,8,'#FFC93C')+
head(198,220,30,{style:'kid',hair:'#3A2A20',eyes:'open',mouth:'grin'})+
P('M150 250 L250 248 L266 330 L136 330Z','#4FA3E0')+R(120,282,60,40,6,'#E63946')+star(80,90,9,'#FFE066')+star(330,70,9,'#FFE066')};

// 84 习 practicar – un pichón practicando volar: 习 es su ala con plumas
S['习']={bg:['#E4F4FF','#A9D3F2'],art:cloud(320,320,0.5)+
D(lg('xb','#7FD6F2','#2F96C9'))+
E(220,230,64,46,'url(#xb)')+C(280,200,30,'url(#xb)')+C(290,194,5,'#222')+P('M308 202 l18 6 -18 6Z','#FFB703')+
P('M126 106 L264 106 L240 272 C200 230 160 160 126 106Z','#A6E3FA')+ln('M150 130 L250 120 M170 170 L246 160 M196 210 L242 200','#fff',4,.8)};

// 85 吃 comer – 口 es la boca abierta con dientes y la curva de 乞 el cuenco de arroz humeante con palillos
S['吃']={bg:['#FFE9D6','#F6C49B'],art:
D(lg('cb','#7DB3E6','#3A74BF'))+
C(118,190,52,SK)+P('M92 170 h56 v40 h-56Z','#8A2E3B')+R(94,172,52,8,2,'#fff')+E(120,204,18,6,'#F27A9B')+
P('M180 236 C186 190 300 186 320 236Z','#fff')+P('M174 240 L326 240 C324 290 290 316 250 316 C210 316 176 290 174 240Z','url(#cb)')+ln('M196 266 q14 -8 28 0 t28 0 t28 0 t28 0','#fff',4,.8)+
ln('M340 120 L220 210 M350 136 L230 218','#A8662F',6)+ln('M236 180 q-10 -16 4 -32 M270 176 q-10 -16 4 -32','#fff',4,.8)};

// 86 喝 beber – 口 es la boca y 曷 un vaso de jugo con pajita
S['喝']={bg:['#FFF4D6','#FFD98A'],art:
D(lg('hj','#FFB347','#F27A1A'))+
C(116,180,48,SK)+E(124,186,10,12,'#8A2E3B')+
P('M180 100 L290 96 L276 312 L194 312Z','#E8F6FF',.8)+P('M184 150 L286 146 L276 312 L194 312Z','url(#hj)')+E(210,240,8,40,'#fff',.4)+
ln('M250 160 L270 60 L300 50','#F25C6E',8)+C(240,120,14,'#7BD86B')+P('M226 114 h28 v-6 h-28Z','#3E9E44')};

// 87 做 hacer – una persona (亻) construye una caja (古) con su martillo (攵)
S['做']={bg:['#E3F1FB','#AFD3EE'],art:floor(316,'#D8CBB5','#BCA987')+
D(lg('zw','#D9A86E','#A8763E'))+
R(132,150,90,150,6,'url(#zw)')+ln('M140 200 h74 M140 250 h74','#8E5F36',3)+
P('M90 160 C100 152 116 152 120 160 L118 310 L86 310Z','#E8682A')+head(104,108,22,{style:'short',hair:'#3A2A20',eyes:'open',mouth:'smile'})+
R(230,90,60,28,6,'#8D99AE')+R(254,116,12,120,4,'#A8693D')+spark(320,140,10,'#FFE066')};

// 88 买 comprar – bolsa de compras (el gancho de arriba es la manija) llena de cosas y monedas
S['买']={bg:['#FFEAF2','#F5BCD3'],art:
D(lg('mbag','#FF8FB3','#D9497A'))+
P('M110 116 L280 104 L300 300 L100 300Z','url(#mbag)')+ln('M150 116 C150 50 240 50 240 110','#B8306A',8)+
C(160,100,18,'#7BD86B')+C(240,92,16,'#FFB703')+R(190,70,22,40,4,'#4FC3F7')+
C(320,300,16,'#FFC93C')+C(320,300,8,'#E0A100')+C(80,310,12,'#FFC93C')+star(200,240,16,'#fff')};

// 89 卖 vender – puesto de mercado con toldo a rayas (十 y 冖 arriba) y mercadería, cartelito de precio
S['卖']={bg:['#FFF2DC','#F6D3A2'],art:floor(310,'#E8CFA5','#D3B07E')+
D(lg('ma','#FF6B6B','#D93A3A'))+
P('M90 130 L300 120 L320 170 L70 180Z','url(#ma)')+P('M120 128 L150 126 L140 176 L110 178Z M180 125 L210 124 L210 174 L180 175Z M240 122 L270 121 L276 171 L246 172Z','#fff')+
R(90,260,230,50,6,'#A8693D')+C(140,252,14,'#E63946')+C(180,250,14,'#FFB703')+C(260,252,14,'#7BD86B')+
P('M300 210 l30 0 10 14 -10 14 -30 0Z','#FFE066')+C(308,224,3,'#A8693D')};

// 90 开 abrir – portón: los horizontales son el dintel, las verticales los postes y las puertas se abren hacia la luz
S['开']={bg:['#FFF6D6','#FFDD8A'],art:floor(300,'#EAD0A8','#D6B17E')+
D('<radialGradient id="kl"><stop offset="0" stop-color="#FFFBE0"/><stop offset="1" stop-color="#FFE38A" stop-opacity="0"/></radialGradient>')+
R(150,110,84,190,0,'#FFFBE0')+C(192,200,120,'url(#kl)')+
P('M150 116 L96 140 L96 300 L150 300Z','#8B5A33')+P('M234 116 L290 140 L290 310 L234 300Z','#8B5A33')+C(140,210,5,'#FFC93C')+C(244,210,5,'#FFC93C')+
spark(192,160,12,'#fff')};

// 91 坐 sentarse – dos amigos (人人) sentados en un banco (土)
S['坐']={bg:['#E6F6E2','#B4DEA8'],art:ground(310)+
D(lg('zb2','#C99464','#8E5F36'))+
R(90,240,220,18,6,'url(#zb2)')+R(110,256,12,48,4,'#7E5434')+R(276,256,12,48,4,'#7E5434')+
P('M100 150 L150 150 L156 236 L100 236Z','#E8682A')+head(126,108,24,{style:'short',hair:'#3A2A20',eyes:'smile',mouth:'grin'})+
P('M240 150 L290 150 L296 236 L240 236Z','#4FA3E0')+head(266,98,24,{style:'long',hair:'#8A4B2A',eyes:'smile',mouth:'grin'})};

// 92 住 vivir – una persona (亻) frente a su casa (主: el punto es la chimenea)
S['住']={bg:['#E2F2FF','#AFD3F0'],art:ground(300)+
D(lg('zh2','#FFF6E2','#F0D9AE')+lg('zr2','#F2634A','#C2402A'))+
R(170,150,140,150,4,'url(#zh2)')+P('M156 156 L240 90 L324 156Z','url(#zr2)')+R(212,240,36,60,4,'#8B5A33')+R(260,180,30,26,3,'#9ED3F3')+
P('M100 170 C110 160 130 160 136 170 L134 300 L96 300Z','#7BD86B')+head(116,118,24,{style:'short',hair:'#3A2A20',eyes:'smile',mouth:'grin'})};

// 93 睡 dormir – ojo cerrado (目) y una camita con manta (垂) bajo la luna; "Zzz"
S['睡']={bg:['#2E3466','#5E5AA6'],art:C(320,70,26,'#FFF3A0')+C(332,62,24,'#2E3466')+star(60,50,7,'#FFE066')+star(250,40,6,'#fff')+
D(lg('sbl','#8FC8F0','#4F78CC'))+
R(70,110,80,180,16,'#FFE7D4')+ln('M84 200 q26 16 52 0','#222',5)+
P('M160 200 L320 190 L320 300 L160 300Z','url(#sbl)')+R(150,290,180,16,4,'#C99464')+E(200,180,30,16,'#fff')+
ln('M340 120 h16 l-16 18 h16','#fff',4)};

// 94 觉 sueño – un nene dormido (见 con ojo cerrado) que sueña con estrellitas (los tres trazos de arriba)
S['觉']={bg:['#3A3F7A','#7A6BC0'],art:
D(lg('jbl','#A9D8F7','#5FA8E0'))+
star(146,108,9,'#FFE066')+star(184,88,9,'#FFE066')+star(226,96,10,'#FFE066')+
P('M150 166 C150 150 228 150 228 166 L226 250 L150 250Z','#FFE7D4')+ln('M168 206 q10 8 20 0 M200 206 q10 8 20 0','#222',4)+
P('M80 260 L330 250 L330 320 L80 320Z','url(#jbl)')+ln('M300 180 h14 l-14 16 h14','#fff',4)};

// 95 想 pensar, extrañar – 心 es el corazón y arriba una burbuja de pensamiento con un árbol (木) y una cara querida (目)
S['想']={bg:['#FFEAF2','#F5BCD3'],art:
D(lg('xh','#FF7F96','#E0405A'))+
P('M60 160 C40 90 120 50 170 70 C220 30 320 60 300 130 C330 180 280 240 220 230 C180 260 90 240 80 200Z','#fff')+
C(150,140,30,'#7BD86B')+R(144,150,10,70,3,'#A8693D')+C(246,160,30,SK)+C(236,154,3,'#222')+C(256,154,3,'#222')+ln('M238 170 q8 6 16 0','#7a3a2a',3)+
P('M200 330 C110 296 92 250 120 236 C150 220 180 236 200 256 C220 236 250 220 280 236 C308 250 290 296 200 330Z','url(#xh)')};

// 96 要 querer – una nena (女 = vestido) estira los brazos queriendo el frasco de galletitas (西)
S['要']={bg:['#FFF0D6','#F8CF96'],art:
D(lg('yd','#F78FB3','#D9497A'))+
R(130,120,140,72,12,'#DFF3FF')+R(126,108,148,16,6,'#E8682A')+C(160,160,12,'#C98B50')+C(200,156,12,'#C98B50')+C(240,162,12,'#C98B50')+
P('M190 190 L130 300 L270 316 L220 200Z','url(#yd)')+hand(84,230,13,SK)+hand(320,220,13,SK)+heart(330,90,12,'#F2667E')};

// 97 会 saber/reunión – reunión bajo un mismo techo (人): mesa (横) y tres cabezas alrededor
S['会']={bg:['#E8F1FF','#B6CDF2'],art:
D(lg('hr3','#F2634A','#C2402A')+lg('ht','#C99464','#8E5F36'))+
P('M80 214 L190 70 L340 204Z','#FFF6E2')+P('M70 220 L190 64 L350 200 L330 206 L190 90 L90 226Z','url(#hr3)')+
head(150,170,18,{style:'short',hair:'#3A2A20',eyes:'smile',mouth:'smile'})+head(196,150,18,{style:'long',hair:'#8A4B2A',eyes:'smile',mouth:'smile'})+head(244,168,18,{style:'curly',hair:'#2B1E16',eyes:'smile',mouth:'smile'})+
R(110,224,180,16,6,'url(#ht)')+R(130,240,10,80,3,'#7E5434')+R(260,240,10,80,3,'#7E5434')};

// 98 能 poder – un oso fuerte (能 era "oso") levantando una pesa
S['能']={bg:['#FFF0DC','#F6CC9A'],art:floor(318,'#E8CFA5','#D3B07E')+
D(lg('nbe','#B5804F','#7E5434'))+
C(140,110,40,'url(#nbe)')+C(110,76,14,'#7E5434')+C(170,76,14,'#7E5434')+E(140,124,18,12,'#E9C89A')+C(126,104,4,'#222')+C(154,104,4,'#222')+
P('M100 180 C120 160 180 160 190 180 L190 310 L96 310Z','url(#nbe)')+E(144,240,30,40,'#E9C89A')+
ln('M220 120 L320 120','#555',8)+R(208,96,18,48,4,'#333')+R(314,96,18,48,4,'#333')};

// 99 爱 amar – una mano (爫) entrega un gran corazón; 友 abajo son los amigos que se quieren
S['爱']={bg:['#FFE4EA','#F6B0C2'],art:
D(lg('ah','#FF6B81','#D93A5A'))+
P('M200 320 C90 270 80 200 120 176 C150 160 184 176 200 200 C216 176 250 160 280 176 C320 200 310 270 200 320Z','url(#ah)')+E(140,200,12,20,'#fff',.6,-30)+
P('M130 80 C160 60 240 60 260 80 L250 110 L140 116Z','#FFD2A8')+heart(80,80,12,'#F2667E')+heart(330,90,10,'#F2667E')};

// 100 喜 alegría – tambor festivo rojo (喜 era un tambor) sobre su soporte, con confeti
S['喜']={bg:['#FFF0D6','#F8C98E'],art:
D(lg('xd','#F25C4A','#B8233A'))+
P('M120 140 L280 134 C290 180 290 210 280 236 L120 240 C110 210 110 170 120 140Z','url(#xd)')+E(200,137,80,10,'#F6E7BE')+E(200,238,80,10,'#F6E7BE')+C(130,190,4,'#FFC93C')+C(270,186,4,'#FFC93C')+
ln('M150 250 L130 330 M250 250 L270 330','#8B5A33',8)+
R(70,60,10,6,2,'#4FC3F7')+R(320,70,10,6,2,'#FFE066')+C(80,200,5,'#7BD86B')+C(330,210,5,'#FF6B81')+star(330,140,9,'#FFE066')};

// 101 欢 alegre – una persona que canta feliz con la boca abierta (欠) y aplaude (又); notas musicales
S['欢']={bg:['#E4F7E6','#ABDDB2'],art:
D(lg('hs','#FFD54A','#F2A900'))+
P('M210 160 C230 150 270 150 280 160 L290 300 L200 300Z','url(#hs)')+
head(240,110,30,{style:'kid',hair:'#3A2A20',eyes:'smile',mouth:'open'})+
hand(110,200,16,SK)+
P('M320 60 v30 a9 9 0 1 1 -6 -8 v-22Z','#E8682A')+P('M70 90 v30 a9 9 0 1 1 -6 -8 v-22Z','#E8682A')+spark(120,260,8,'#fff')};

// 102 认 reconocer – ¡ah, sos vos!: una persona (人) saluda al reconocer a alguien; 讠 es su exclamación
S['认']={bg:['#FFF2DE','#F6D3A2'],art:ground(320)+
D(lg('rs','#4FC3B5','#2A9286'))+
P('M200 120 C220 110 250 110 256 120 L262 220 L190 230Z','url(#rs)')+head(228,72,26,{style:'short',hair:'#3A2A20',eyes:'wide',mouth:'open'})+
shoe(144,312,15)+shoe(336,312,15)+hand(274,100,11,SK)+spark(300,70,10,'#FFE066')};

// 103 识 conocer – el conocimiento se enciende: 口 es una lamparita brillante sobre su rosca (八)
S['识']={bg:['#2F3B78','#6E62B8'],art:
D('<radialGradient id="sl"><stop offset="0" stop-color="#FFF7B0"/><stop offset="1" stop-color="#FFF7B0" stop-opacity="0"/></radialGradient>'+rg('sb3','#FFF7B0','#FFC93C'))+
C(240,160,120,'url(#sl)')+P('M240 80 C300 80 320 140 296 186 L280 210 L200 210 L184 186 C160 140 180 80 240 80Z','url(#sb3)')+R(204,210,72,30,6,'#9AA3AD')+ln('M206 222 h68','#C7CED6',3)+
spark(330,70,10,'#fff')+spark(150,70,8,'#fff')};

// 104 谢 agradecer – un ramo de flores (身) para dar las gracias, con un corazón (寸)
S['谢']={bg:['#FFEAF2','#F5BCD3'],art:
D(lg('xw','#B9E3FF','#6DB4E8'))+
C(180,110,24,'#FF6B81')+C(220,100,22,'#FFB703')+C(160,150,20,'#B07CE0')+C(206,140,24,'#FF8FAB')+C(180,110,8,'#FFE066')+C(206,140,8,'#FFE066')+
P('M150 170 L240 170 L210 300 L176 300Z','url(#xw)')+
heart(300,240,24,'#E63946')};

// 105 请 por favor, invitar – una tarjeta de invitación (青) en su sobre con sello de corazón
S['请']={bg:['#FFF4E0','#F6D8A6'],art:
D(lg('qe','#FFFFFF','#F0E6D8'))+
R(170,96,150,220,10,'url(#qe)')+P('M170 106 L245 170 L320 106','none')+ln('M176 104 L245 168 L314 104','#E2C79A',4)+heart(245,240,16,'#E63946')+
ln('M196 280 h98','#C9B98A',3)+spark(340,80,10,'#FFE066')+star(70,80,8,'#FFE066')};

// 106 问 preguntar – alguien se asoma por la puerta (门) y pregunta con la boca (口); signos de pregunta
S['问']={bg:['#EDE6FF','#C7B6F0'],art:
D(lg('wd','#C99464','#8E5F36'))+
R(110,100,190,200,4,'#FFF4D6')+P('M110 100 L60 120 L60 320 L110 300Z','url(#wd)')+
C(205,200,44,SK)+C(190,184,4,'#222')+C(220,184,4,'#222')+P('M182 152 C190 136 220 136 230 152 C210 146 196 146 182 152Z','#3A2A20')+
qmark(330,90,22,'#7A48B8')+qmark(60,60,16,'#7A48B8')};

// 107 打 golpear – la mano (扌) con martillo pega sobre un clavo (丁) en la madera
S['打']={bg:['#E3F1FB','#AFD3EE'],art:
D(lg('dm2','#C7CED6','#7D8693'))+
R(80,290,280,40,6,'#C99464')+ln('M100 304 h80 M220 316 h100','#A8763E',3)+
R(120,60,60,34,6,'url(#dm2)')+R(144,90,14,180,5,'#A8693D')+
P('M190 156 L320 150 L320 166 L190 170Z','#9AA3AD')+spark(200,130,10,'#FFE066')+ln('M220 120 l10 -16 M246 126 l14 -12','#FFB703',4)};

// 108 给 dar – un regalo para vos: 合 es la caja con tapa y 纟 la cinta del moño
S['给']={bg:['#FDE9F2','#F2BCD5'],art:
D(lg('gg','#4FC3B5','#2A9286')+lg('gl','#7FD6CA','#3FB0A2'))+
P('M180 160 L300 150 L310 196 L170 206Z','url(#gl)')+R(180,206,120,100,6,'url(#gg)')+R(230,150,18,156,0,'#FF6B81')+
P('M239 152 c-40 -50 -60 6 0 0 c60 6 40 -50 0 0Z','#FF6B81')+
sl('M120 90 Q80 180 130 200 Q90 260 140 280','#FF8FAB',10)+heart(80,320,10,'#F2667E')};

// 109 找 buscar – mano (扌) con linterna que ilumina buscando (戈 = el haz de luz)
S['找']={bg:['#2F3B78','#5C6BB0'],art:
D('<linearGradient id="zl2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFF7B0"/><stop offset="1" stop-color="#FFF7B0" stop-opacity="0"/></linearGradient>')+
P('M170 150 L380 60 L380 330 L170 190Z','url(#zl2)')+R(110,140,64,50,10,'#E63946')+R(166,134,14,62,4,'#9AA3AD')+hand(120,200,14,SK)+
star(330,200,10,'#FFE066')+qmark(300,120,16,'#fff')};

// 110 等 esperar – bambú (竹) arriba y un gran reloj (寺) mientras se espera en el banco
S['等']={bg:['#E6F6E2','#B4DEA8'],art:
D(lg('db2','#7BD86B','#3E9E44'))+
E(110,100,30,10,'url(#db2)',null,-40)+E(170,96,28,9,'url(#db2)',null,10)+E(240,80,30,10,'url(#db2)',null,-30)+E(290,96,28,9,'url(#db2)',null,15)+
C(200,240,76,'#fff')+'<circle cx="200" cy="240" r="76" fill="none" stroke="#E8682A" stroke-width="10"/>'+ln('M200 240 V190 M200 240 L236 256','#222',6)+C(200,240,6,'#222')};

// 111 走 caminar – persona que camina: 土 su torso, 止 sus pies dando pasos; huellas
S['走']={bg:['#FFF2DE','#F6D3A2'],art:ground(318)+
D(lg('zs2','#4FA3E0','#2D5FBF'))+
P('M150 120 L250 116 L260 200 L140 204Z','url(#zs2)')+head(194,60,24,{style:'short',hair:'#3A2A20',eyes:'open',mouth:'smile'})+
shoe(84,322,16,'#E8682A')+shoe(334,316,16,'#E8682A')+E(40,350,8,5,'#C9A26A')+E(60,370,8,5,'#C9A26A')};

// 112 跑 correr – zapatilla de correr (包) a toda velocidad, con la pierna (足) y líneas de velocidad
S['跑']={bg:['#E4F6FF','#A9DAF5'],art:
D(lg('ps','#FF6B6B','#D93A3A'))+
P('M190 190 L300 186 C300 230 320 250 330 270 L330 304 L180 304 C176 270 182 230 190 190Z','url(#ps)')+R(176,296,160,14,6,'#fff')+ln('M210 220 l30 -6 M210 246 l30 -6','#fff',4)+
P('M100 120 L150 116 L160 280 L96 280Z','#2D5FBF')+ln('M20 200 h50 M30 240 h40 M20 280 h56','#fff',6,.8)};

// 113 到 llegar – la flecha (至) llega al blanco y la bandera (刂) marca la meta
S['到']={bg:['#FFF6D6','#FFDD8A'],art:
C(150,240,60,'#E63946')+C(150,240,42,'#fff')+C(150,240,24,'#E63946')+
R(270,90,10,220,3,'#8B5A33')+P('M280 90 L340 110 L280 130Z','#3FB24E')+
ln('M60 120 L150 230','#8B5A33',5)+P('M150 230 l-16 -4 6 -10Z','#555')};

// 114 进 entrar – un caminito (辶) que entra por el portón (井) abierto
S['进']={bg:['#E2F2FF','#AFD3F0'],art:
D(lg('jg','#C99464','#8E5F36'))+
R(170,100,140,180,4,'#FFFBE0')+P('M170 110 L140 130 L140 290 L170 280Z','url(#jg)')+P('M310 110 L340 130 L340 290 L310 280Z','url(#jg)')+
P('M60 290 C150 280 250 300 330 300 L340 330 C250 330 150 320 50 320Z','#E9D3A8')+
P('M200 230 h40 v-14 l26 24 -26 24 v-14 h-40Z','#3FB24E')};

// 115 出 salir – un brote sale de la maceta (凵) y crece hacia afuera (山)
S['出']={bg:['#E9F6E4','#B9DFA8'],art:
D(lg('cp2','#E07A4F','#B4532E')+lg('cg','#7BD86B','#3E9E44'))+
P('M120 230 L280 230 L270 320 L130 320Z','url(#cp2)')+R(110,220,180,20,6,'#C9653B')+
P('M200 160 C230 120 270 120 280 140 C260 160 230 162 200 160Z','url(#cg)')+P('M196 160 C170 120 130 120 120 140 C140 160 170 162 196 160Z','url(#cg)')+
P('M200 60 l-14 20 h28Z','#3FB24E')};

// 116 上 arriba – un globo sube (la vertical es su hilo) por encima del suelo (horizontal) con flecha hacia arriba
S['上']={bg:['#E4F4FF','#ABD5F0'],art:cloud(320,90,0.5)+
D(rg('sg2','#FF9AB8','#D9497A'))+
P('M190 30 C240 30 250 90 196 120 C140 90 150 30 190 30Z','url(#sg2)')+E(176,56,8,14,'#fff',.6)+
P('M260 150 l20 -30 20 30 h-12 v40 h-16 v-40Z','#3FB24E')+
'<path d="M0 290 H400 V400 H0Z" fill="#9BD686"/>'};

// 117 下 abajo – un paracaidista baja: el horizontal es el paracaídas y la vertical su cuerda
S['下']={bg:['#E4F4FF','#ABD5F0'],art:'<path d="M0 330 H400 V400 H0Z" fill="#9BD686"/>'+
D(lg('xp2','#FF6B6B','#D93A3A'))+
P('M80 112 C100 40 300 40 322 106Z','url(#xp2)')+P('M150 60 C170 50 230 50 250 60 L240 108 L160 110Z','#FFE066')+
head(196,300,18,{style:'short',hair:'#3A2A20',eyes:'wide',mouth:'o'})+
P('M276 220 l20 30 20 -30 h-12 v-40 h-16 v40Z','#3FB24E')};

// 118 用 usar – una caja de herramientas (用) lista para usar, con llave y destornillador
S['用']={bg:['#FFF0D6','#F8CF96'],art:
D(lg('yt2','#E63946','#B0172B'))+
R(110,100,170,190,10,'url(#yt2)')+R(110,150,170,10,0,'#8E1328',.5)+
ln('M300 90 L340 300','#9AA3AD',10)+C(300,86,12,'#9AA3AD')+R(330,280,18,40,5,'#FFB703')};

// 119 穿 vestirse – una remera colgada de la percha (穴) que alguien se pone (牙)
S['穿']={bg:['#E6F0FF','#B6CCF2'],art:
D(lg('ct','#4FC3B5','#2A9286'))+
ln('M196 60 q0 -20 16 -14','#8D99AE',5)+
P('M130 170 L180 160 C190 170 220 170 230 160 L290 172 L310 210 L280 220 L280 320 L150 320 L150 220 L120 210Z','url(#ct)')+star(214,250,14,'#FFE066')};

// 120 知 saber – una flecha (矢) que da justo en el blanco: el 口 es la diana
S['知']={bg:['#FFF6D6','#FFDD8A'],art:
C(256,214,54,'#E63946')+C(256,214,38,'#fff')+C(256,214,20,'#E63946')+
ln('M60 90 L240 210','#8B5A33',6)+P('M60 90 l-10 -20 20 8Z M60 90 l-20 -6 10 18Z','#3FB24E')+spark(320,120,10,'#fff')};

// 121 道 camino – la ruta (辶) lleva a un cartel indicador (首) con flechas
S['道']={bg:['#E6F6E2','#B4DEA8'],art:
P('M60 280 C150 270 250 300 330 300 L340 340 C250 340 150 320 50 320Z','#A7AEB8')+
D(lg('dsn','#C99464','#8E5F36'))+
R(180,110,110,160,8,'url(#dsn)')+R(226,270,16,30,3,'#7E5434')+
P('M290 140 h30 l14 12 -14 12 h-30Z','#FFE066')+P('M180 200 h-30 l-14 12 14 12 h30Z','#FFE066')};

// 122 帮 ayudar – salvavidas (巾) colgando con su soga: alguien te ayuda
S['帮']={bg:['#E0F4FF','#A7D7F2'],art:
'<path d="M0 300 q50 -16 100 0 t100 0 t100 0 t100 0 V400 H0Z" fill="#5BB4E8"/>'+
C(196,256,64,'#E63946')+C(196,256,34,'#E0F4FF')+P('M150 210 L170 230 M240 210 L220 230','none')+
P('M146 206 A64 64 0 0 1 176 196 L184 226 A34 34 0 0 0 170 232Z M246 306 A64 64 0 0 1 216 316 L208 286 A34 34 0 0 0 222 280Z','#fff')+
ln('M196 192 L196 60','#C9A26A',5)};

// 123 玩 jugar – bloques de juguete apilados (王) y un nene (元) que juega con su pelota
S['玩']={bg:['#FFF0E6','#F8C9AE'],art:floor(310,'#EAD0A8','#D6B17E')+
R(86,104,90,24,4,'#FF6B81')+R(86,170,80,24,4,'#4FC3F7')+R(80,232,94,30,4,'#FFD54A')+
P('M200 186 L290 176 L300 280 L190 280Z','#7BD86B')+head(240,120,26,{style:'kid',hair:'#3A2A20',eyes:'smile',mouth:'grin'})+
C(330,290,22,'#E63946')+ln('M310 290 h40 M330 270 v40','#fff',4)};

// 124 起 levantarse – el sol sale y el despertador (己) suena: ¡arriba!
S['起']={bg:['#FFE9C7','#F7B98A'],art:sun(120,90,26)+
D(lg('qc','#FF6B6B','#D93A3A'))+
C(268,210,56,'url(#qc)')+C(268,210,42,'#fff')+ln('M268 210 V180 M268 210 l20 10','#222',5)+C(232,152,14,'#FFC93C')+C(304,152,14,'#FFC93C')+
ln('M220 130 l-10 -12 M316 130 l10 -12','#E63946',4)+P('M240 268 l-10 20 M296 268 l10 20','none')};

S['看']={bg:['#E4F4FF','#ABD5F0'],art:cloud(330,90,0.45)+
D(rg('ki','#6EC6FF','#1F5FA8')+lg('kh','#FFE0C2','#F2AE86'))+
P('M84 104 C140 64 250 60 306 100 C300 118 280 128 260 124 L270 140 C230 146 190 140 160 140 C130 146 100 136 84 104Z','url(#kh)')+ln('M120 96 q10 20 20 30 M170 86 q8 22 12 40 M220 84 q4 22 4 40','#E9A97C',3)+
P('M100 258 C140 196 290 196 330 258 C290 320 140 320 100 258Z','#fff')+ln('M100 258 C140 196 290 196 330 258','#2B1E16',5)+
C(286,256,30,'url(#ki)')+C(290,256,13,'#111')+C(298,246,6,'#fff')+ln('M110 238 l-14 -10 M130 222 l-10 -14 M310 236 l14 -10','#2B1E16',4)};
S['见']={bg:['#FFF0E0','#F7CDA6'],art:ground(316)+
D(rg('jo','#7FD6A8','#1E8A5A'))+
P('M96 160 C130 76 290 76 320 160 C290 244 130 244 96 160Z','#fff')+ln('M96 160 C130 76 290 76 320 160','#3A2A20',5)+
C(278,160,32,'url(#jo)')+C(282,160,14,'#111')+C(290,150,6,'#fff')+ln('M110 136 l-14 -12 M134 112 l-8 -16 M306 136 l14 -12','#3A2A20',4)+
shoe(88,318,16,'#E63946')+shoe(326,306,16,'#E63946')};
S['下']={bg:['#E4F4FF','#ABD5F0'],art:'<path d="M0 340 Q200 320 400 340 V400 H0Z" fill="#9BD686"/>'+cloud(330,170,0.4)+
D(lg('xp2','#FF6B6B','#D93A3A'))+
P('M80 112 C100 36 300 36 322 106Z','url(#xp2)')+P('M150 58 C170 46 230 46 250 58 L240 108 L160 110Z','#FFE066')+
ln('M90 110 L186 250 M314 106 L210 250','#555',2.5)+
P('M180 250 L216 250 L222 300 L176 300Z','#3E6FD1')+head(198,232,18,{style:'short',hair:'#3A2A20',eyes:'wide',mouth:'grin'})+shoe(186,306,8)+shoe(212,306,8)+
P('M276 230 l20 30 20 -30 h-12 v-40 h-16 v40Z','#3FB24E')};
S['用']={bg:['#FFF0D6','#F8CF96'],art:floor(310,'#EAD0A8','#D6B17E')+shadow(200,312,110,.15)+
D(lg('yt2','#F25C4A','#B0172B'))+
ln('M160 96 V70 h80 V96','#555',10)+
R(100,92,196,214,14,'url(#yt2)')+R(100,150,196,12,0,'#8E1328',.5)+R(270,92,26,214,0,'#8E1328',.3)+R(180,140,36,22,4,'#C7CED6')+
E(130,180,8,40,'#fff',.25)+
ln('M310 70 L340 300','#9AA3AD',10)+C(308,64,14,'#9AA3AD')+C(308,64,6,'#FFF0D6')+R(80,40,14,60,4,'#FFB703')+R(84,90,6,40,2,'#C7CED6')};

module.exports=S;
