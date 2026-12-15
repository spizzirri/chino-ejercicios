// v7 pase 11: 再 y 很 legibles también sin trazos
const K=require('./v7k4.js');const {shadow,spark,heart,drop,ln,P,C,E,R,D,U,star}=K;
const S={};
const tx=(x,y,s,sz,c)=>'<text x="'+x+'" y="'+y+'" font-family="Arial, sans-serif" font-size="'+sz+'" font-weight="bold" fill="'+c+'" text-anchor="middle">'+s+'</text>';
const eyes=(x,y,d)=>C(x-d,y,2.6,'#212121')+C(x+d,y,2.6,'#212121');

// 再 otra vez – máquina de garra completa: el horizontal de arriba es el borde del cartel ↻, el 冂 el marco de la vitrina,
// el vertical del medio el cable de la garra, el corto la barra del carro y el horizontal largo el tablero de mandos
const bulbs=[110,134,158,182,218,242,266,290].map(x=>C(x,22,4,'#FFF59D')).join('');
S['再']={bg:['#F3E5F5','#E1BEE7'],art:R(0,334,400,66,0,'#9575CD')+shadow(200,338,118,.3)+
// cartel
R(92,12,216,90,16,'#EC407A')+bulbs+'<path d="M226 58 A26 26 0 1 1 214 36" stroke="#FFFFFF" stroke-width="10" fill="none" stroke-linecap="round"/>'+P('M204 22 L226 34 L206 50Z','#FFFFFF')+
// vitrina
R(104,96,192,136,6,'#AD1457')+R(114,104,172,122,4,'#B3E5FC')+P('M124 110 L160 110 L124 170Z','#FFFFFF',.55)+P('M250 110 L262 110 L190 222 L178 222Z','#FFFFFF',.3)+
// premios (lejos de los trazos)
C(150,206,14,'#F48FB1')+C(142,190,5,'#F48FB1')+E(146,188,4,11,'#F48FB1')+E(156,188,4,11,'#F48FB1')+C(232,206,13,'#BA68C8')+C(170,198,19,'#A1887F')+C(156,182,7,'#A1887F')+C(184,182,7,'#A1887F')+C(170,205,7,'#D7CCC8')+eyes(170,194,6)+
C(126,200,14,'#81C784')+C(119,187,5,'#81C784')+C(133,187,5,'#81C784')+eyes(126,197,5)+
C(266,196,17,'#FFD54F')+P('M280 196 L290 200 L280 204Z','#FF8F00')+eyes(264,191,5)+
C(196,210,9,'#E53935')+
// garra
ln('M196 100 L196 200','#78909C',4)+R(186,196,20,8,3,'#607D8B')+'<path d="M188 204 Q178 214 186 226 M204 204 Q214 214 206 226" stroke="#607D8B" stroke-width="5" fill="none" stroke-linecap="round"/>'+R(150,100,100,10,3,'#90A4AE')+
U('再',0,'#AD1457',14)+U('再',1,'#880E4F',14)+U('再',2,'#880E4F',14)+U('再',3,'#78909C',6)+U('再',4,'#90A4AE',10)+
// gabinete
R(98,226,204,108,10,'#F06292')+U('再',5,'#6A1B9A',18)+
C(178,262,10,'#E53935')+R(175,262,6,22,3,'#37474F')+E(178,286,16,6,'#37474F')+
R(262,252,24,40,5,'#37474F')+R(271,258,6,28,3,'#FFD54F')+
R(150,298,70,26,5,'#4A148C')+R(156,304,58,14,3,'#311B92')};

// 很 muy – un helado ENORME de siete bochas al lado de uno normal: 艮 son las bochas (el cuadro, la crema entre bochas),
// la barquilla en el cucurucho y los chorreados; 彳 son las rayas del empapelado y el barquillo del helado chico
const stripes=[-120,-40,40,120,200,280,360].map(o=>'<path d="M'+(o+74)+' 0 L'+(o-110)+' 330" stroke="#F8BBD0" stroke-width="14" opacity=".55"/>').join('');
const sc=[[238,206,40,'#F06292'],[236,172,38,'#FFF59D'],[240,138,38,'#A5D6A7'],[236,104,36,'#CE93D8'],[240,72,34,'#FFCC80'],[237,42,30,'#80DEEA']];
S['很']={bg:['#FCE4EC','#F8BBD0'],art:stripes+U('很',0,'#F8BBD0',14,.9)+U('很',1,'#F8BBD0',14,.9)+
R(0,322,400,78,0,'#F48FB1')+R(0,316,400,10,0,'#EC407A')+shadow(240,326,64,.3)+shadow(124,326,34,.3)+
// helado chico normal
P('M98 264 L150 264 L124 322Z','#E0A458')+ln('M106 276 L136 304 M142 276 L114 306','#C68642',3)+C(124,248,28,'#80CBC4')+C(113,237,6,'#FFFFFF',.6)+U('很',2,'#E0A458',8)+
// cucurucho grande
P('M190 222 L286 222 L238 324Z','#E0A458')+ln('M200 240 L262 300 M276 240 L214 300 M226 290 L256 260','#C68642',3)+
sc.map(([x,y,r,c])=>C(x,y,r,c)+C(x-r*.4,y-r*.4,r*.18,'#FFFFFF',.6)).join('')+C(238,12,12,'#E53935')+
U('很',3,'#FFFFFF',8,.85)+U('很',4,'#FFFFFF',7,.85)+U('很',5,'#FFFFFF',7,.85)+
U('很',6,'#C68642',12)+U('很',7,'#F06292',10)+U('很',8,'#F06292',9)+drop(342,288,6,'#F06292')+drop(346,306,5,'#F06292')+E(346,324,22,5,'#F06292')+
star(150,90,9,'#FFD54F')+star(330,120,8,'#FFD54F')+star(320,56,6,'#FFD54F')};
module.exports=S;
