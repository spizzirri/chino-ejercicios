// Kit pase 4: el objeto se construye SOBRE la geometría de los trazos
const K=require('./v7kit.js');const L=require('../lib.js');
const I=ch=>L.inkData(ch).d;
// U: "tubo" de color a lo largo del trazo i (el trazo negro queda como contorno/nervio del objeto)
const U=(ch,i,c,w,o)=>'<path d="'+I(ch)[i]+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linecap="round" stroke-linejoin="round"'+(o!=null?' opacity="'+o+'"':'')+'/>';
const room=(y,fl,fl2)=>K.R(0,y,400,400-y,0,fl||'#E8C9A0')+'<path d="M0 '+y+' H400" stroke="'+(fl2||'#D2AE7E')+'" stroke-width="6"/>';
module.exports=Object.assign({},K,{I,U,room});
