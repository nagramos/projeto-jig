import sharp from 'sharp';import fs from 'fs';
const S=300/130;
const D={ 1:{
 tamen:{x:[115,300],ys:[1000,1055,1110,1160],c:['1','2','3','5']},
 kyu:{x:[368,558],ys:[995,1050,1107,1158,1210],c:['01','02','03','04','05']},
 suberu:{x:[608,802],ys:[997,1050,1107,1157,1212],c:['01','02','03','04','05']},
 isshi:{x:[852,1045],ys:[1000,1053,1105,1158,1210],c:['01','02','03','04','05']}},
 2:{
 chispa:{x:[285,450],ys:[997,1055,1112,1168],c:['94','941','945','982']},
 shoto:{x:[485,637],ys:[995,1035,1075,1113,1150,1185,1215],c:['01','02','03','04','05','06','07'],h:16},
 caster:{x:[685,828],ys:[997,1038,1080,1118,1158],c:['02','11','12','17','19'],h:19},
 buki:{x:[870,1028],ys:[997,1050,1102,1153,1205],c:['01','02','03','04','05']}}};
fs.mkdirSync('cores',{recursive:true});
for(const [pg,ms] of Object.entries(D))for(const [m,o] of Object.entries(ms))for(let i=0;i<o.ys.length;i++){const h=o.h||26;
 const l=Math.round(o.x[0]*S),t=Math.round((o.ys[i]-h)*S);
 await sharp(`p-${pg}.png`).extract({left:l,top:t,width:Math.round((o.x[1]-o.x[0])*S),height:Math.round(2*h*S)}).toFile(`cores/${m}-${o.c[i]}.png`);}
