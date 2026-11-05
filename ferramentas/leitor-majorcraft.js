const fs=require('fs');const s=fs.readFileSync(process.argv[2],'utf8');
const clean=t=>t.replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const groups=[...s.matchAll(/size_list_item js-toggle_block_switch" data-size="([^"]+)"/g)].map(m=>m[1]);
const parseW=g=>{const n=g.replace('g','').split('・').map(Number);return n};
const colors=[...s.matchAll(/color_list_item js-toggle_block[^"]*" data-size="([^"]*)">([\s\S]*?)<\/li>/g)].map(m=>{
 const full=(m[2].match(/<a href="([^"]+)"/)||[])[1];
 const spans=[...m[2].matchAll(/<span[^>]*>([\s\S]*?)<\/span>/g)].map(x=>clean(x[1]));
 const cap=spans[0]; const code=(cap.match(/^#(\d+)/)||[])[1];
 const tags=[...m[2].matchAll(/tag_text">([^<]*)/g)].map(x=>x[1].trim());
 const sub=clean((m[2].split('</span>\n')[1]||'')); 
 const weights=m[1].split(',').flatMap(parseW);
 return {code,nameJa:cap.replace(/^#\d+\s*/,''),weights,tags,extra:spans.slice(1).filter(x=>x&&!tags.includes(x)),image:full};
});
const rows=[...s.matchAll(/<td[^>]*>\s*([\d.]+g)\s*<\/td>/g)].map(m=>m[1]);
console.log(JSON.stringify({title:clean((s.match(/<title>([^<]*)/)||[])[1]),groups,rows,colors},null,1));
