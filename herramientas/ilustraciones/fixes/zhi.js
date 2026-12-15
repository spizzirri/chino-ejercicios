// Variante v7 de 知 (zhī, saber) – una persona con sombrero mira contenta un estante lleno de libros (v7b: cabeza unida por cuello y hombros, brillos en vez de lamparita).
// 矢 = la persona: 丿 de arriba = pluma del sombrero, 一 corto = ala del sombrero, 一 largo = brazos abiertos,
// 丿 largo = pierna/faldón izquierdo, 丶 = pierna derecha. 口 = el marco del estante con libros de colores adentro.
const L=require('../lib.js');const {lg,rg,shadow,spark,head,f}=L;
const S={};
const ln=(d,c,w,o)=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+(w||3)+'" fill="none" stroke-linecap="round" stroke-linejoin="round"'+(o?' opacity="'+o+'"':'')+'/>';
const P=(d,c,o)=>'<path d="'+d+'" fill="'+c+'"'+(o!=null?' opacity="'+o+'"':'')+'/>';
const C=(x,y,r,c,o)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"'+(o!=null?' opacity="'+o+'"':'')+'/>';
const E=(x,y,rx,ry,c,o)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'"'+(o!=null?' opacity="'+o+'"':'')+'/>';
const R=(x,y,w,h,rx,c,o)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+c+'"'+(o!=null?' opacity="'+o+'"':'')+'/>';
const D=s=>'<defs>'+s+'</defs>';
const star=(x,y,r,c)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*0.45:r;d+=(i?'L':'M')+f(x+Math.cos(a)*rr)+' '+f(y+Math.sin(a)*rr);}return '<path d="'+d+'Z" fill="'+c+'"/>';};
// fila de libros entre x0 y x1, base en y, altura máx h
function books(x0,x1,y,h,cols,seed){let s='',x=x0,i=seed||0;const W=[11,9,13,10,12,8,11];const H=[1,.86,.94,.78,1,.9,.82];
 while(x<x1-6){const w=Math.min(W[i%W.length],x1-x);const hh=h*H[(i*3)%H.length];const c=cols[i%cols.length];
  if(i%5===3&&x+w+14<x1){s+='<g transform="rotate(14 '+f(x)+' '+y+')">'+R(x,y-hh*0.92,w,hh*0.92,1.5,c)+'</g>';x+=w+6;}
  else{s+=R(x,y-hh,w,hh,1.5,c)+R(x+2,y-hh+5,w-4,3,1,'#fff',.55)+R(x+2,y-10,w-4,2.5,1,'#000',.18);x+=w+1.5;}
  i++;}return s;}
const BK=['#E63946','#2A9D8F','#F4A261','#457B9D','#8E6CC9','#F2C14E','#3FB24E','#FF7A9A'];
S['知']={bg:['#FFF4DC','#F6D9A8'],art:
// pared de biblioteca y piso de madera
R(0,296,400,104,0,'#D9A86C')+'<path d="M0 296 H400" stroke="#B9824A" stroke-width="6"/>'+ln('M0 330 H400 M0 366 H400','#C99258',3,.7)+
R(330,40,46,60,6,'#FFFFFF',.55)+ln('M353 40 V100 M330 70 H376','#E8C690',3)+
// estante (口): mueble de madera más grande que el marco de los trazos, con dos repisas
D(lg('zw','#C98B52','#8E5A2E')+lg('zi','#7A4A26','#5B3519'))+
shadow(258,300,62,.2)+
R(206,150,104,148,8,'url(#zw)')+R(216,162,84,118,4,'url(#zi)')+
R(206,150,104,8,4,'#E0A86B')+R(212,292,10,10,2,'#6B4020')+R(294,292,10,10,2,'#6B4020')+
// libros: arriba del mueble, repisa 1, repisa 2
books(212,300,150,26,['#457B9D','#F2C14E','#E63946','#2A9D8F'],2)+
books(220,296,210,40,BK,0)+R(216,210,84,7,2,'#B77B45')+
books(220,296,276,52,BK,4)+R(216,276,84,6,2,'#B77B45')+
// macetita sobre el mueble
R(282,128,18,16,3,'#E07A5F')+P('M291 128 C280 110 276 104 284 100 C290 110 291 118 291 128 C292 116 296 106 304 104 C304 114 298 122 291 128Z','#3FB24E')+
// persona (矢): cuerpo con saco siguiendo brazos (一 largo) y piernas (丿 y 丶); todo conectado
D(lg('zc','#4A7FC1','#2C5A94')+lg('zp','#5B4636','#3B2C21'))+
shadow(150,306,74,.18)+
// piernas que salen de la cadera: izquierda sobre el 丿 largo, derecha sobre el 丶
P('M156 240 C150 266 120 290 86 300 L80 312 C126 306 162 284 180 246Z','url(#zp)')+
P('M178 240 C188 252 198 266 204 278 L210 286 C208 262 200 246 196 236Z','url(#zp)')+
E(86,308,18,8,'#2B2B2B')+E(208,284,15,7,'#2B2B2B')+
// brazos (detrás del torso) que salen de los hombros; manos pegadas a la punta de cada manga
P('M162 196 C130 204 104 212 80 213 L80 229 C106 229 134 224 164 216Z','url(#zc)')+
P('M196 194 C206 192 218 190 226 190 L227 205 C218 207 207 209 198 212Z','url(#zc)')+
C(73,221,10,'#FFD7B5')+C(70,218,3,'#fff',.4)+C(232,197,9,'#FFD7B5')+
// cuello que une la cabeza con el saco
R(183,184,15,16,4,'#F2AE86')+
// saco/torso con hombros redondeados bajo la cabeza
P('M150 200 C156 190 176 188 190 188 C204 188 210 194 210 202 C208 224 202 240 198 254 L156 254 C152 238 148 220 150 200Z','url(#zc)')+
P('M190 190 L180 206 L190 252 L200 206Z','#FFE7A8')+P('M190 190 L184 198 L190 212 L196 198Z','#E63946')+C(190,226,2.6,'#2C5A94')+C(190,240,2.6,'#2C5A94')+
P('M172 190 L184 210 L186 192Z M208 192 L196 210 L194 192Z','#3B6FB0')+
// cabeza contenta: el sombrero se apoya sobre ella
head(190,170,21,{style:'short',hair:'#5A3A26',eyes:'smile',mouth:'grin'})+
// sombrero: copa + cinta arriba del ala (一 corto); el ala tapa la frente; pluma sobre el 丿 de arriba
D(lg('zh','#8C5A3C','#5E3A24'))+
P('M164 146 C162 118 168 104 190 102 C212 104 218 118 216 146Z','url(#zh)')+R(164,132,52,9,2,'#E63946')+
P('M120 150 C142 140 196 132 228 138 C228 148 214 156 192 156 C166 158 136 158 120 150Z','#5E3A24')+
P('M172 140 C156 132 140 116 132 92 C130 84 132 76 136 74 C150 84 162 100 168 116 C171 124 173 132 172 140Z','#F2C14E')+
ln('M170 138 C158 118 146 96 136 76','#C7932A',2.5)+
// brillos y estrellitas de "saber" alrededor de la cabeza y del estante
spark(246,96,13,'#FFD23F')+spark(268,64,8,'#FFFFFF')+spark(228,62,6,'#FFD23F')+spark(84,120,8,'#FFFFFF')+spark(320,186,7,'#fff')+
star(300,90,9,'#FFB703')+star(118,74,6,'#FFB703')};
module.exports=S;
