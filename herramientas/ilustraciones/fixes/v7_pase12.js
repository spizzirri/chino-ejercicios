// v7 pase 12: 狗 perro – perro sentado de perfil (mira a la izquierda) que "da la pata".
// 犭: la oreja larga caída (丿 de arriba), el pecho y la pata delantera con el pie (el gancho largo),
//     la otra pata que se estira para dar la pata (丿 de abajo).
// 句: la correa colgada del gancho (丿), el lomo y el muslo trasero con la pata (𠃌), la mancha del costado (口).
const K=require('./v7k4.js');const {shadow,ln,P,C,E,R,U}=K;
const S={};
const FUR='#E0A867',FUR2='#C98A4B',DARK='#8A5A33',CREAM='#FBEBD2';
S['狗']={bg:['#E3F2FD','#BBDEFB'],art:
// piso y sombra
R(0,312,400,88,0,'#A5D6A7')+R(0,308,400,8,0,'#81C784')+shadow(200,318,150,.28)+
// gancho de la pared y correa (丿 de 句) que baja hasta el collar
C(222,62,7,'#90A4AE')+ln('M222 62 L222 72','#78909C',4)+
'<ellipse cx="224" cy="80" rx="11" ry="9" fill="none" stroke="#E53935" stroke-width="7"/>'+
// cola (detrás del cuerpo) moviéndose
'<path d="M292 252 C330 246 346 214 340 182" stroke="'+FUR2+'" stroke-width="22" fill="none" stroke-linecap="round"/>'+
ln('M352 170 q10 8 6 20 M364 160 q14 14 8 32','#5D4037',3,.55)+
// cuerpo sentado: lomo (𠃌 arriba), anca redonda a la derecha, pecho detrás del trazo largo
P('M128 128 C150 150 176 160 203 158 C236 152 266 136 294 144 C318 158 320 232 308 270 C300 296 282 308 258 308 L150 308 C156 270 158 210 140 160 Z',FUR)+
// pecho claro
P('M132 140 C150 160 162 200 160 250 C158 280 156 300 152 308 L120 308 C126 270 128 220 118 175 Z',CREAM)+
// muslo trasero (anca) y pata trasera con el pie hacia adelante (gancho del 𠃌)
E(266,240,46,58,FUR2)+E(256,226,26,30,FUR,.6)+
U('狗',4,FUR2,20)+E(244,300,30,12,FUR2)+
// mancha del costado (口)
P('M178 196 C200 190 226 186 236 196 C238 214 234 236 228 240 C214 246 200 250 194 250 C184 230 180 214 178 196 Z',DARK,.85)+
// pata delantera derecha (gancho largo del 犭) con el pie
U('狗',1,FUR,30)+E(116,284,26,13,FUR)+
// la otra pata, estirada para dar la pata (丿 de abajo del 犭)
U('狗',2,FUR,26)+C(70,258,17,FUR)+ln('M60 252 l-4 6 M66 266 l-3 7 M76 268 l1 7','#8A5A33',2.5,.7)+
// collar rojo con chapita y la correa que llega hasta él
'<path d="M120 132 C140 150 160 158 182 160" stroke="#E53935" stroke-width="10" fill="none" stroke-linecap="round"/>'+C(166,170,8,'#FFC93C')+C(166,170,3.5,'#E0A100')+
U('狗',3,'#E53935',9)+
P('M168 58 C192 56 198 84 186 104 C178 92 170 76 168 58 Z',DARK)+
// cabeza (mira a la izquierda): cráneo, hocico, nariz, ojo, boca y lengua
E(138,82,48,42,FUR)+P('M100 72 C82 72 62 80 56 94 C54 108 66 116 84 116 C100 116 112 108 116 96 Z',CREAM)+
E(58,90,10,8,'#2B2B2B')+C(55,87,2.5,'#FFFFFF')+
C(132,70,8,'#2B2B2B')+C(134,67,2.8,'#FFFFFF')+ln('M120 56 q10 -6 20 0','#5D4037',3)+
ln('M64 106 q16 10 34 2','#5D4037',3)+P('M80 110 C80 128 96 130 98 112 Z','#F27A9B')+
// oreja larga y caída (丿 de arriba del 犭)
P('M146 70 C170 74 168 104 150 122 C136 138 120 156 112 176 C104 194 80 196 72 182 C64 166 80 146 96 130 C112 114 128 94 146 70 Z',DARK)+P('M140 92 C128 112 110 132 96 150 C88 162 86 172 90 178','none')+ln('M138 96 C124 116 106 136 92 156','#A87046',4,.7)};
module.exports=S;
