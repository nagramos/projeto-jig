const http=require('http'),fs=require('fs'),path=require('path');const root=path.resolve(process.argv[2]);
const t={'.html':'text/html; charset=utf-8','.svg':'image/svg+xml','.jpg':'image/jpeg','.webp':'image/webp','.gif':'image/gif','.ico':'image/x-icon','.png':'image/png','.json':'application/json; charset=utf-8'};
http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';const f=path.join(root,p);
if(!f.startsWith(root))return r.writeHead(403).end();fs.readFile(f,(e,d)=>e?(console.error(e.message),r.writeHead(404).end("404")):r.writeHead(200,{'content-type':t[path.extname(f)]||'application/octet-stream'}).end(d))}).listen(+process.argv[3]||4321);
