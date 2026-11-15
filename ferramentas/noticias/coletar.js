// Coletor semanal das Notícias (roda no GitHub toda segunda-feira; também dá para rodar à mão: node ferramentas/noticias/coletar.js).
// Lê só feeds públicos (YouTube, RSS e o feed indicado nas páginas das fábricas), guarda apenas título, fonte, data, link
// e (nos vídeos) o código do vídeo. Nunca copia texto de matéria nem foto. Sem dependências: usa o fetch do Node 20+.
//   Entrada : data/fontes-noticias.json
//   Saída   : data/noticias-auto.json (itens dos últimos 12 meses) e data/fontes-noticias-status.json (relatório por fonte)
//   Ocultar um item: acrescente o link dele em data/noticias-ocultas.json
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { decodificar, lerFeed } from './feed.js';
import { classificar, relevante, idiomaDoTitulo, acharMarca, JANELA_DIAS } from '../../src/lib/noticias-regras.js';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const D = f => path.join(RAIZ, 'data', f);
const ler = (f, padrao) => { try { return JSON.parse(fs.readFileSync(D(f), 'utf8')); } catch { return padrao; } };
const UA = 'Mozilla/5.0 (compatible; JigpediaColetor/1.0; +https://jigpedia.com)';
const pausa = ms => new Promise(r => setTimeout(r, ms));
const HOJE = new Date();
const CORTE = HOJE.getTime() - JANELA_DIAS * 864e5;
const GUARDAR = HOJE.getTime() - 366 * 864e5;

async function baixar(url, aceita = 'application/xml,text/xml,text/html,*/*') {
  const r = await fetch(url, { headers: { 'user-agent': UA, accept: aceita, 'accept-language': 'ja,en;q=0.8' }, redirect: 'follow', signal: AbortSignal.timeout(25000) });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.text();
}

// robots.txt: só para páginas de fábricas (feeds e YouTube são públicos). Regra simples: grupo "*".
const robotsCache = new Map();
async function robotsPermite(url) {
  const u = new URL(url);
  if (!robotsCache.has(u.origin)) {
    let regras = [];
    try {
      const txt = await baixar(u.origin + '/robots.txt', 'text/plain');
      let valeParaTodos = false;
      for (const linha of txt.split(/\r?\n/)) {
        const m = linha.replace(/#.*/, '').match(/^\s*([A-Za-z-]+)\s*:\s*(.*?)\s*$/);
        if (!m) continue;
        if (/^user-agent$/i.test(m[1])) valeParaTodos = m[2] === '*';
        else if (valeParaTodos && /^disallow$/i.test(m[1]) && m[2]) regras.push(m[2]);
      }
    } catch { regras = []; }
    robotsCache.set(u.origin, regras);
  }
  return !robotsCache.get(u.origin).some(r => u.pathname.startsWith(r));
}

async function canalDoYoutube(f) {
  if (f.channelId) return f.channelId;
  let pagina = f.handle ? `https://www.youtube.com/@${f.handle}` : null;
  if (!pagina && f.semente) {
    const o = JSON.parse(await baixar(`https://www.youtube.com/oembed?url=${encodeURIComponent(f.semente)}&format=json`, 'application/json'));
    pagina = o.author_url;
  }
  if (!pagina) throw new Error('sem handle, channelId nem vídeo-semente');
  const html = await baixar(pagina, 'text/html');
  const m = html.match(/"externalId":"(UC[\w-]{22})"/) || html.match(/channel\/(UC[\w-]{22})/);
  if (!m) throw new Error('não achei o código do canal na página');
  return m[1];
}

async function descobrirFeed(site) {
  if (!(await robotsPermite(site))) throw new Error('robots.txt não permite ler a página');
  const html = await baixar(site, 'text/html');
  const m = html.match(/<link[^>]+type=["']application\/(?:rss|atom)\+xml["'][^>]*>/i);
  if (!m) return null;
  const href = m[0].match(/href=["']([^"']+)["']/i);
  return href ? new URL(decodificar(href[1]), site).href : null;
}

async function coletarFonte(f) {
  let feeds = [];
  if (f.tipo === 'youtube') feeds = [`https://www.youtube.com/feeds/videos.xml?channel_id=${await canalDoYoutube(f)}`];
  else if (f.tipo === 'rss') feeds = f.feeds;
  else if (f.tipo === 'site') { const u = await descobrirFeed(f.site); if (!u) return { sem: 'sem feed' }; feeds = [u]; }
  const achados = [];
  for (const u of feeds) {
    try { achados.push(...lerFeed(await baixar(u)).slice(0, 40)); } catch (e) { if (feeds.length === 1) throw e; }
    await pausa(400);
  }
  return { achados };
}

const fabricantes = fs.readdirSync(D('manufacturers')).filter(n => n.endsWith('.json')).map(n => ler('manufacturers/' + n, {}));
const fontes = ler('fontes-noticias.json', { fontes: [] }).fontes;
const ocultas = new Set(ler('noticias-ocultas.json', []));
const guardadas = ler('noticias-auto.json', { itens: [] }).itens;
const porUrl = new Map(guardadas.map(i => [i.url, i]));
const relatorio = [];
// Reaplica as regras (filtro e linha) ao que já estava guardado, para que mudanças de regra valham também para itens antigos.
const fontePorId = new Map(fontes.map(f => [f.id, f]));
for (const [url, i] of [...porUrl]) {
  const f = fontePorId.get(i.fonteId);
  if (!f) continue;
  if (!relevante(i.titulo, f.forcar)) { porUrl.delete(url); continue; }
  i.linha = classificar(i.titulo, f.linha);
}

const SEM_REDE = process.env.SEM_REDE === '1'; // só reclassifica o que já está guardado, sem acessar a internet
for (const f of (SEM_REDE ? [] : fontes)) {
  const r = { id: f.id, nome: f.nome, tipo: f.tipo, em: HOJE.toISOString() };
  try {
    const { achados = [], sem } = await coletarFonte(f);
    if (sem) { r.estado = 'sem feed'; r.itens = 0; relatorio.push(r); console.log(`- ${f.id}: ${sem}`); continue; }
    let novos = 0, aceitos = 0;
    for (const a of achados) {
      if (a.t < CORTE || ocultas.has(a.url)) continue;
      if (!relevante(a.titulo, f.forcar)) continue;
      aceitos++;
      if (porUrl.has(a.url)) continue;
      const item = {
        id: crypto.createHash('sha1').update(a.url).digest('hex').slice(0, 10),
        data: new Date(a.t).toISOString().slice(0, 10), fonte: f.nome, fonteId: f.id, url: a.url, titulo: a.titulo,
        idioma: f.idioma || idiomaDoTitulo(a.titulo), formato: f.tipo === 'youtube' ? 'video' : 'artigo',
        linha: classificar(a.titulo, f.linha), marca: f.marca || acharMarca(a.titulo, fabricantes), videoId: a.videoId || null, imagem: f.fotos ? a.imagem || null : null,
        pt: null, en: null,
      };
      porUrl.set(a.url, item); novos++;
    }
    Object.assign(r, { estado: 'ok', itens: aceitos, novos });
    console.log(`✓ ${f.id}: ${aceitos} itens na janela, ${novos} novos`);
  } catch (e) {
    r.estado = 'erro'; r.motivo = String(e.message || e).slice(0, 160); r.itens = 0;
    console.log(`✗ ${f.id}: ${r.motivo}`);
  }
  relatorio.push(r);
  await pausa(600);
}

// Itens sem foto no feed: procura a imagem de destaque (og:image) na própria página, no máximo 60 por execução.
if (SEM_REDE) { fs.writeFileSync(D('noticias-auto.json'), JSON.stringify({ atualizadoEm: ler('noticias-auto.json', {}).atualizadoEm, itens: [...porUrl.values()].filter(i => !ocultas.has(i.url)).sort((a, b) => b.data.localeCompare(a.data)) }, null, 1) + '\n'); process.exit(0); }
const fotosPorFonte = new Map(fontes.map(f => [f.id, !!f.fotos]));
let buscadas = 0;
for (const i of porUrl.values()) {
  if (buscadas >= 60) break;
  if (i.formato !== 'artigo' || i.imagem || i.imagemTentada || !fotosPorFonte.get(i.fonteId)) continue;
  buscadas++; i.imagemTentada = true;
  try {
    if (!(await robotsPermite(i.url))) continue;
    const html = (await baixar(i.url, 'text/html')).slice(0, 200000);
    const m = html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i) || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i);
    if (m) { const u = new URL(decodificar(m[1]), i.url).href; if (u.startsWith('https:')) i.imagem = u; }
  } catch { /* sem foto: o cartão usa a capa colorida */ }
  await pausa(500);
}
console.log(`Páginas consultadas para foto: ${buscadas}`);

const itens = [...porUrl.values()].filter(i => Date.parse(i.data) >= GUARDAR && !ocultas.has(i.url)).sort((a, b) => b.data.localeCompare(a.data));
fs.writeFileSync(D('noticias-auto.json'), JSON.stringify({ atualizadoEm: HOJE.toISOString().slice(0, 10), itens }, null, 1) + '\n');
fs.writeFileSync(D('fontes-noticias-status.json'), JSON.stringify({ executadoEm: HOJE.toISOString(), fontes: relatorio }, null, 1) + '\n');
console.log(`Total guardado: ${itens.length} itens; fontes ok: ${relatorio.filter(r => r.estado === 'ok').length}/${relatorio.length}`);
