// Enriquece fichas já cadastradas com fotos extras e vídeos do YouTube das páginas OFICIAIS do próprio modelo.
//   node ferramentas/enriquecer.js --marca jackall [--marca smith ...]     (todas as fichas da marca)
//   node ferramentas/enriquecer.js jackall/anchovymetal-type-1 ...         (fichas específicas)
// Regras: até 3 fotos por modelo, em j.usage (seção "Mais fotos"); vídeos novos do YouTube em j.videos.
//   - descarta imagens < 480 px, faixas largas (proporção > 2,2, em geral banners com texto), logos/ícones/menus e fotos já cadastradas no catálogo;
//   - descarta imagens e vídeos que aparecem em mais de uma página da mesma marca (menu, rodapé, "outros produtos", vídeo institucional).
//   - o Jackall tem leitor próprio (só as seções de conceito e fotos do produto); as demais marcas usam o leitor genérico.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { DATA, PUBLIC, lerJson, gravarJson, baixar, pausa } from './lib/comum.js';

const MAX = 3, LARGURA_MIN = 480, PROPORCAO_MAX = 2.2;
const attr = (tag, nome) => (tag.match(new RegExp(`${nome}="([^"]*)"`)) || [])[1] || null;
const imgsDe = (html, base) => [...html.matchAll(/<img\b[^>]*>/gi)].map(m => attr(m[0], 'data-src') || attr(m[0], 'data-lazy-src') || attr(m[0], 'src')).filter(Boolean)
  .map(u => { try { return new URL(u.replace(/&amp;/g, '&'), base).href; } catch { return null; } }).filter(Boolean);
const nomeArq = u => decodeURIComponent(u.split('?')[0].split('/').pop()).toLowerCase();
const RUIM = /logo|icon|ico_|btn|button|banner|bnr|nav|menu|header|footer|sprite|arrow|bg_|bg-|common|loading|spacer|blank|twitter|facebook|instagram|youtube|line_|share|pagetop|\.svg|\.gif|\/themes\//i;
const youtube = html => [...new Set([...html.matchAll(/(?:youtube(?:-nocookie)?\.com\/(?:embed\/|watch\?v=)|youtu\.be\/)([\w-]{11})/g)].map(m => m[1]))];

const EXTRATORES = {
  jackall(html, url) {
    const a = [html.indexOf('product-concept'), html.indexOf('product-feature')].filter(i => i >= 0).sort((x, y) => x - y)[0];
    if (a === undefined) return [];
    const fim = html.indexOf('product-spec', a);
    return imgsDe(html.slice(a, fim > a ? fim : undefined), url).filter(u => !/(_sp_|_sp\.|\bsp_|-sp\b)/i.test(nomeArq(u)));
  },
  generico(html, url) {
    return imgsDe(html, url).filter(u => /\.(jpe?g|png|webp)(\?|$)/i.test(u) && !RUIM.test(u) && !/(^|\/)c_\d+\./i.test(u));
  },
};

const args = process.argv.slice(2); const alvos = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--marca') { const m = args[++i]; for (const f of fs.readdirSync(path.join(DATA, 'jigs', m)).filter(x => x.endsWith('.json'))) alvos.push(`${m}/${f.slice(0, -5)}`); }
  else alvos.push(args[i]);
}
// fotos já usadas em qualquer ficha do catálogo (nome do arquivo)
const conhecidas = new Set();
for (const fab of fs.readdirSync(path.join(DATA, 'jigs'))) for (const f of fs.readdirSync(path.join(DATA, 'jigs', fab)).filter(x => x.endsWith('.json'))) {
  const j = lerJson(path.join(DATA, 'jigs', fab, f));
  for (const u of [j.images?.main, ...(j.images?.gallery || []), ...(j.colors || []).flatMap(c => [c.image, c.sourceImage]), ...(j.versions || []).flatMap(v => [v.image, ...(v.colors || []).flatMap(c => [c.image, c.sourceImage])])].filter(Boolean)) conhecidas.add(nomeArq(u));
}
// fase 1: lê as páginas
const paginas = [];
for (const id of alvos) {
  const [fab, slug] = id.split('/'); const arq = path.join(DATA, 'jigs', fab, slug + '.json'); const j = lerJson(arq); const url = j?.links?.manufacturer;
  if (!j || !url) { console.log(`${id}: pulado`); continue; }
  try { const html = await baixar(url); paginas.push({ id, fab, slug, arq, j, url, html, cand: [...new Set((EXTRATORES[fab] || EXTRATORES.generico)(html, url))] }); }
  catch (e) { console.log(`${id}: erro ${e.message}`); }
  await pausa(350);
}
const contagemYt = new Map(); for (const p of paginas) for (const y of youtube(p.html)) contagemYt.set(p.fab + '|' + y, (contagemYt.get(p.fab + '|' + y) || 0) + 1);
const contagem = new Map(); for (const p of paginas) for (const u of p.cand) { const k = p.fab + '|' + nomeArq(u); contagem.set(k, (contagem.get(k) || 0) + 1); }
// fase 2: baixa, confere o tamanho e grava
for (const p of paginas) {
  const { j } = p; const usage = [...(j.usage || [])]; let novos = 0;
  const usadas = new Set(usage.map(u => nomeArq(u.source || u.image)));
  for (const u of p.cand) {
    if (usage.length >= MAX) break;
    const n = nomeArq(u);
    if (conhecidas.has(n) || usadas.has(n) || contagem.get(p.fab + '|' + n) > 1) continue;
    try {
      const buf = await baixar(u, { binario: true }); const meta = await sharp(buf).metadata();
      if ((meta.width || 0) < LARGURA_MIN || meta.width / meta.height > PROPORCAO_MAX) continue;
      const rel = `/images/jigs/${p.fab}/${p.slug}/uso-${usage.length + 1}.webp`; const dest = path.join(PUBLIC, rel);
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      await sharp(buf).resize({ width: 1000, withoutEnlargement: true }).webp({ quality: 82 }).toFile(dest);
      usage.push({ image: rel, source: u }); novos++; await pausa(250);
    } catch { /* imagem indisponível: segue */ }
  }
  const ids = new Set((j.videos || []).map(v => v.youtubeId)); const videos = [...(j.videos || [])]; let nv = 0;
  for (const y of youtube(p.html)) if (!ids.has(y) && !(paginas.length > 1 && contagemYt.get(p.fab + '|' + y) > 1)) { videos.push({ provider: 'youtube', youtubeId: y, title: '', scope: 'model', lang: 'ja' }); nv++; }
  if (novos || nv) { j.usage = usage; j.videos = videos; gravarJson(p.arq, j); }
  console.log(`${p.id}: +${novos} foto(s), +${nv} vídeo(s)`);
}
