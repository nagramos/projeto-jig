// Auditoria de SEO técnico do Jigpedia. Só lê; não altera nada.
// Lê a pasta dist/ (rode `npm run build` antes) e confere cada página: título, descrição, canônico, hreflang, h1, Open Graph,
// dados estruturados, alt das imagens, texto raso, duplicidades, links internos quebrados, páginas órfãs e cobertura do sitemap.
//   node ferramentas/auditar-seo.js                 resumo por verificação
//   node ferramentas/auditar-seo.js --detalhe titulo-curto   lista as páginas daquela verificação ("tudo" para todas)
//   node ferramentas/auditar-seo.js --tipo fabricantes       restringe a um tipo de página (home, fabricantes, jigs, peso, pais, aprenda, noticias, outros)
//   node ferramentas/auditar-seo.js --json                   saída em JSON
//   node ferramentas/auditar-seo.js --vivo                   também confere robots.txt, sitemaps e redirecionamento do www no site publicado (rede)
import fs from 'node:fs';
import path from 'node:path';

const RAIZ = path.resolve(import.meta.dirname, '..'), DIST = path.join(RAIZ, 'dist'), SITE = 'https://jigpedia.com';
const args = process.argv.slice(2);
const opc = n => { const i = args.indexOf(n); return i >= 0 ? (args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : true) : null; };
const detalhe = opc('--detalhe'), tipoFiltro = opc('--tipo'), json = args.includes('--json'), vivo = args.includes('--vivo');
if (!fs.existsSync(DIST)) { console.log('Pasta dist/ não existe. Rode: npm run build'); process.exit(1); }

const CHECAGENS = {
  'sem-titulo': ['erro', 'Página sem <title>'],
  'titulo-curto': ['aviso', 'Título com menos de 25 caracteres'],
  'titulo-longo': ['aviso', 'Título com mais de 65 caracteres (o Google corta)'],
  'titulo-duplicado': ['aviso', 'Mesmo título em mais de uma página'],
  'sem-descricao': ['erro', 'Página sem meta description'],
  'descricao-curta': ['aviso', 'Descrição com menos de 70 caracteres'],
  'descricao-longa': ['aviso', 'Descrição com mais de 170 caracteres'],
  'descricao-duplicada': ['aviso', 'Mesma descrição em mais de uma página'],
  'sem-canonico': ['erro', 'Sem link canônico'],
  'canonico-diferente': ['aviso', 'Canônico aponta para outra página'],
  'sem-hreflang': ['aviso', 'Sem hreflang (pt-BR, en, x-default)'],
  'hreflang-sem-par': ['erro', 'hreflang aponta para página que não existe no dist'],
  'sem-h1': ['erro', 'Página sem <h1>'],
  'varios-h1': ['aviso', 'Mais de um <h1>'],
  'sem-og-imagem': ['aviso', 'Sem imagem Open Graph'],
  'json-ld-invalido': ['erro', 'Dados estruturados com JSON inválido'],
  'json-ld-sem-tipo': ['aviso', 'Sem nenhum dado estruturado'],
  'product-sem-oferta': ['erro', 'Tipo Product sem offers, review ou aggregateRating (o Search Console reclama)'],
  'img-sem-alt': ['aviso', 'Imagem sem atributo alt'],
  'texto-raso': ['aviso', 'Menos de 150 palavras de texto visível'],
  'link-quebrado': ['erro', 'Link interno para página que não existe'],
  'orfa': ['aviso', 'Nenhuma outra página linka para ela'],
  'fora-do-sitemap': ['aviso', 'Página no dist que não está no sitemap'],
  'noindex': ['info', 'Página com noindex (esperado em /gpt/ e 404)'],
};

const tipoDe = u => (u === '/' || u === '/en/' ? 'home' : (u.replace(/^\/en/, '').split('/')[1] || 'outros').replace(/^(fabricantes|jigs|peso|pais|aprenda|noticias)$/, '$1').replace(/^(?!fabricantes$|jigs$|peso$|pais$|aprenda$|noticias$).*/, 'outros'));
const paginas = [];
(function varrer(d) { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.isDirectory()) { if (!['_astro', 'images', 'admin', 'app', 'gpt'].includes(f.name) || d !== DIST) varrer(p); } else if (f.name === 'index.html') paginas.push(p); } })(DIST);

const urlDe = p => '/' + path.relative(DIST, path.dirname(p)).replace(/\\/g, '/') + '/'; // '/' vira '//' abaixo
const norm = u => { u = u.replace(SITE, '').split('#')[0].split('?')[0]; if (!u.startsWith('/')) return null; if (!/\.[a-z0-9]+$/i.test(u) && !u.endsWith('/')) u += '/'; return u.replace(/^\/\/$/, '/'); };
const existentes = new Set(paginas.map(p => (urlDe(p) === '//' ? '/' : urlDe(p))));
// o Cloudflare também serve /caminho a partir de caminho.html (ex.: /jogos/jiglab/jogo)
const existePagina = u => existentes.has(u) || fs.existsSync(path.join(DIST, u, 'index.html')) || fs.existsSync(path.join(DIST, u.replace(/\/$/, '') + '.html'));
const sitemap = new Set(); const smf = path.join(DIST, 'sitemap.xml');
if (fs.existsSync(smf)) for (const m of fs.readFileSync(smf, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)) sitemap.add(norm(m[1]));

const achados = Object.fromEntries(Object.keys(CHECAGENS).map(k => [k, []]));
const titulos = new Map(), descricoes = new Map(), recebe = new Map();
const marca = (k, url, nota) => achados[k].push(nota ? `${url} (${nota})` : url);
const txt = s => s.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();

let analisadas = 0;
for (const p of paginas) {
  let url = urlDe(p); if (url === '//') url = '/';
  const tipo = tipoDe(url); if (tipoFiltro && tipoFiltro !== true && tipo !== tipoFiltro) continue;
  analisadas++;
  const h = fs.readFileSync(p, 'utf8');
  const robots = (h.match(/<meta[^>]+name="robots"[^>]+content="([^"]*)"/i) || [])[1] || '';
  if (/noindex/i.test(robots)) { marca('noindex', url); continue; }
  const titulo = txt((h.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '');
  const desc = ((h.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/i) || [])[1] || '').trim();
  if (!titulo) marca('sem-titulo', url); else { if (titulo.length < 25) marca('titulo-curto', url, titulo); if (titulo.length > 65) marca('titulo-longo', url, titulo.length + ' car.'); { const ch = (url.startsWith('/en/') ? 'en|' : 'pt|') + titulo; titulos.set(ch, [...(titulos.get(ch) || []), url]); } }
  if (!desc) marca('sem-descricao', url); else { if (desc.length < 70) marca('descricao-curta', url, desc.length + ' car.'); if (desc.length > 170) marca('descricao-longa', url, desc.length + ' car.'); { const ch = (url.startsWith('/en/') ? 'en|' : 'pt|') + desc; descricoes.set(ch, [...(descricoes.get(ch) || []), url]); } }
  const can = (h.match(/<link[^>]+rel="canonical"[^>]+href="([^"]*)"/i) || [])[1];
  if (!can) marca('sem-canonico', url); else if (norm(can) !== url) marca('canonico-diferente', url, can);
  const hl = [...h.matchAll(/<link[^>]+rel="alternate"[^>]+hreflang="([^"]*)"[^>]+href="([^"]*)"/gi)];
  if (!hl.length) marca('sem-hreflang', url); else for (const [, , href] of hl) { const n = norm(href); if (n && !existePagina(n)) { marca('hreflang-sem-par', url, href); break; } }
  const h1s = (h.match(/<h1[\s>]/gi) || []).length; if (!h1s) marca('sem-h1', url); else if (h1s > 1) marca('varios-h1', url, h1s + ' h1');
  if (!/property="og:image"/i.test(h)) marca('sem-og-imagem', url);
  const ld = [...h.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)];
  if (!ld.length) marca('json-ld-sem-tipo', url);
  for (const [, c] of ld) { try { const j = JSON.parse(c); for (const o of [].concat(j['@graph'] || j)) if (o?.['@type'] === 'Product' && !o.offers && !o.review && !o.aggregateRating) marca('product-sem-oferta', url); } catch { marca('json-ld-invalido', url); } }
  const imgs = [...h.matchAll(/<img\b[^>]*>/gi)].filter(m => !/\balt=/i.test(m[0])); if (imgs.length) marca('img-sem-alt', url, imgs.length + ' img');
  const corpo = txt((h.match(/<body[\s\S]*<\/body>/i) || [h])[0]); if (corpo.split(' ').length < 150 && tipo !== 'outros') marca('texto-raso', url, corpo.split(' ').length + ' palavras');
  if (sitemap.size && !sitemap.has(url)) marca('fora-do-sitemap', url);
  for (const [, href] of h.matchAll(/<a\b[^>]+href="([^"]+)"/gi)) { const n = norm(href); if (!n || n === url) continue; if (/\.[a-z0-9]+$/i.test(n)) continue; recebe.set(n, (recebe.get(n) || 0) + 1); if (!existePagina(n) && !n.startsWith('/gpt/')) marca('link-quebrado', url, href); }
}
for (const [t, us] of titulos) if (us.length > 1) for (const u of us) marca('titulo-duplicado', u, `${us.length} páginas: "${t.slice(3, 53)}"`);
for (const [d, us] of descricoes) if (us.length > 1) for (const u of us) marca('descricao-duplicada', u, `${us.length} páginas`);
for (const u of existentes) if (!tipoFiltro && u !== '/' && u !== '/en/' && !recebe.has(u) && u !== '/404/') marca('orfa', u);

const total = Object.fromEntries(Object.entries(achados).map(([k, v]) => [k, v.length]));
let vivoRes = null;
if (vivo) {
  vivoRes = {};
  for (const [nome, u] of [['robots', SITE + '/robots.txt'], ['sitemap', SITE + '/sitemap.xml'], ['sitemap-imagens', SITE + '/sitemap-imagens.xml'], ['www', 'https://www.jigpedia.com/'], ['home', SITE + '/']]) {
    try { const r = await fetch(u, { redirect: 'manual', signal: AbortSignal.timeout(20000) }); vivoRes[nome] = `${r.status}${r.headers.get('location') ? ' → ' + r.headers.get('location') : ''}`; } catch (e) { vivoRes[nome] = 'sem resposta (' + e.message + ')'; }
  }
}
if (json) { console.log(JSON.stringify({ analisadas, total, achados: detalhe ? achados : undefined, vivo: vivoRes }, null, 2)); process.exit(0); }
console.log(`Páginas analisadas: ${analisadas} (de ${paginas.length} no dist)${tipoFiltro && tipoFiltro !== true ? `, tipo ${tipoFiltro}` : ''}`);
for (const [k, [nivel, texto]] of Object.entries(CHECAGENS)) { const n = total[k]; if (!n && !detalhe) continue; console.log(`${n ? (nivel === 'erro' ? '✗' : nivel === 'aviso' ? '!' : 'i') : '✓'} ${k.padEnd(20)} ${String(n).padStart(5)}  ${texto}`); if (detalhe && (detalhe === 'tudo' || detalhe === k)) for (const u of achados[k].slice(0, 200)) console.log('      ' + u); }
if (vivoRes) { console.log('\nSite publicado:'); for (const [k, v] of Object.entries(vivoRes)) console.log(`  ${k.padEnd(16)} ${v}`); }
