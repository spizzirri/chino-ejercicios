// v7 pase 14: 卖 vender rehecho – puesto de feria: la vendedora ofrece una bolsa de manzanas (sin cliente, pedido de Damian).
// 十 = el cartel con el precio arriba del toldo; 乛 = el borde del toldo (con la solapa a la derecha);
// los dos puntos = dos manzanas de la canasta; 大: el horizontal es la tabla del puesto, el 撇 el cuerpo de la vendedora
// que sigue en una pata de la mesa y el 捺 la otra pata
const K=require('./v7k4.js');const {shadow,ln,P,C,E,R,U,fig,floor}=K;
const S={};
const apple=(x,y,r)=>C(x,y,r,'#E53935')+C(x-r*0.35,y-r*0.35,r*0.28,'#FF8A80')+ln('M'+x+' '+(y-r)+' l2 -6','#5D4037',3)+E(x+5,y-r-4,5,2.5,'#43A047');
S['卖']={bg:['#FFF8E1','#FFECB3'],art:floor(318,'#D7CCC8','#BCAAA4')+
// postes y toldo
R(98,140,10,180,3,'#8D6E63')+R(296,140,10,180,3,'#8D6E63')+
P('M100 110 L262 98 L280 112 L278 150 L104 160Z','#FFFFFF')+P('M100 110 L132 108 L136 158 L104 160Z M164 106 L196 104 L200 155 L168 157Z M228 101 L260 99 L266 152 L232 154Z','#E53935')+
P('M262 98 L280 112 L278 150 L256 178 L254 140Z','#C62828')+
// cartel con el precio (十)
R(144,58,118,56,10,'#FFD54F')+'<rect x="144" y="58" width="118" height="56" rx="10" fill="none" stroke="#F9A825" stroke-width="4"/>'+
'<text x="166" y="96" font-size="26" fill="#BF360C" font-family="sans-serif" font-weight="bold">$</text><text x="226" y="96" font-size="26" fill="#BF360C" font-family="sans-serif" font-weight="bold">5</text>'+
// vendedora parada detrás de la mesa
fig({h:[208,184],r:16,sh:[200,216],hp:[194,272],sw:22,shirt:'#43A047',pants:'#4E342E',
 la:[[178,236],[170,244]],ra:[[226,224],[262,226]],ll:[[188,296],[184,316]],rl:[[200,296],[204,316]],ho:{style:'bun',mouth:'smile'}})+
// mesa del puesto (大): tabla + patas cruzadas
P('M88 242 L292 224 L320 232 L320 244 L292 236 L88 254Z','#8D6E63')+ln('M192 250 C186 280 150 302 105 314','#795548',9)+U('卖',7,'#795548',9)+
// canasta con manzanas (los dos puntos son dos manzanas)
P('M116 214 L184 210 L178 238 L122 240Z','#D7A35B')+ln('M120 222 h60','#B07D3A',3)+apple(160,180,14)+apple(148,210,14)+apple(128,206,11)+apple(172,206,11)+
// bolsa de manzanas que la vendedora ofrece
P('M256 214 L286 214 L290 244 L252 244Z','#FFE0B2')+apple(266,212,7)+apple(278,210,7)+
// etiqueta de precio en la bolsa que ofrece
P('M286 222 l14 -6 l6 12 l-14 6z','#FFF59D')+C(290,222,2,'#8D6E63')+
shadow(200,324,130,.2)};
module.exports=S;
