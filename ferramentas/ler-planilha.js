const fs=require('fs');const d=process.argv[2];
const ss=fs.existsSync(d+'/xl/sharedStrings.xml')?[...fs.readFileSync(d+'/xl/sharedStrings.xml','utf8').matchAll(/<si>([\s\S]*?)<\/si>/g)].map(m=>[...m[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map(x=>x[1]).join('')):[];
const sh=fs.readFileSync(d+'/xl/worksheets/sheet1.xml','utf8');
const dec=s=>s.replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'");
const rows=[...sh.matchAll(/<row[^>]*>([\s\S]*?)<\/row>/g)].map(r=>{const o={};for(const c of r[1].matchAll(/<c r="([A-Z]+)\d+"([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)){const t=(c[2].match(/t="(\w+)"/)||[])[1];let v=(c[3]||'').match(/<v>([\s\S]*?)<\/v>/);v=v?v[1]:((c[3]||'').match(/<t[^>]*>([\s\S]*?)<\/t>/)||[])[1];if(v==null)continue;o[c[1]]=dec(t==='s'?ss[+v]:v)}return o});
fs.writeFileSync(process.argv[3],JSON.stringify(rows,null,1));console.log(rows.length);
