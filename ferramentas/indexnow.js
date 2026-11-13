// Avisa Bing, Yandex e outros buscadores (protocolo IndexNow) que páginas do Jigpedia mudaram, sem esperar o rastreio.
// A chave fica em public/c2fa8bd8531acbde4198ba7032640056.txt (o arquivo precisa estar no ar em https://jigpedia.com/c2fa8bd8531acbde4198ba7032640056.txt).
//   node ferramentas/indexnow.js            envia TODAS as páginas do sitemap (use depois de grandes mudanças)
//   node ferramentas/indexnow.js /jigs/x/y/ envia só os endereços indicados
// O Google não usa IndexNow: para ele, vale o sitemap no Search Console.
const KEY = 'c2fa8bd8531acbde4198ba7032640056';
const SITE = 'https://jigpedia.com';
const args = process.argv.slice(2);
let urls = args.map(a => (a.startsWith('http') ? a : SITE + a));
if (!urls.length) {
  const xml = await (await fetch(SITE + '/sitemap.xml')).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
}
for (let i = 0; i < urls.length; i += 5000) {
  const lote = urls.slice(i, i + 5000);
  const r = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify({ host: 'jigpedia.com', key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: lote }) });
  console.log(`lote ${i / 5000 + 1}: ${lote.length} endereços, resposta ${r.status}`);
}
