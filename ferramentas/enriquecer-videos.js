// Preenche título, canal e idioma dos vídeos das fichas (data/jigs/*/*.json) pelo oEmbed do YouTube
// e retira vídeos que não existem mais (404) ou não podem ser incorporados (401).
// Uso: NODE_USE_ENV_PROXY=1 node ferramentas/enriquecer-videos.js [--aplicar]
import fs from 'node:fs'; import path from 'node:path';
const RAIZ = path.resolve(import.meta.dirname, '..'); const CACHE = path.join(RAIZ, 'ferramentas/brutos/videos/oembed-cache.json');
const aplicar = process.argv.includes('--aplicar');
const arquivos = fs.globSync('data/jigs/*/*.json', { cwd: RAIZ }).map(f => path.join(RAIZ, f));
const jigs = arquivos.map(f => ({ f, j: JSON.parse(fs.readFileSync(f, 'utf8')) }));
const ids = [...new Set(jigs.flatMap(({ j }) => (j.videos || []).filter(v => v.youtubeId && !v.title).map(v => v.youtubeId)))];
const cache = fs.existsSync(CACHE) ? JSON.parse(fs.readFileSync(CACHE, 'utf8')) : {};
const falta = ids.filter(i => !cache[i]);
console.log(`${ids.length} vídeos sem título; ${falta.length} a consultar`);
async function consulta(id) {
  for (let t = 0; t < 3; t++) {
    try {
      const r = await fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${id}&format=json`);
      if (r.status === 200) { const d = await r.json(); return { ok: true, title: d.title, channel: d.author_name }; }
      if (r.status === 404 || r.status === 401 || r.status === 403 || r.status === 400) return { ok: false, status: r.status };
    } catch {}
    await new Promise(r => setTimeout(r, 500 * (t + 1)));
  }
  return { ok: false, status: 'erro' };
}
let pos = 0;
await Promise.all(Array.from({ length: 8 }, async () => { while (pos < falta.length) { const id = falta[pos++]; cache[id] = await consulta(id); } }));
fs.mkdirSync(path.dirname(CACHE), { recursive: true }); fs.writeFileSync(CACHE, JSON.stringify(cache, null, 1));
const idioma = t => /[぀-ヿ一-鿿]/.test(t) ? 'ja' : /[가-힯]/.test(t) ? 'ko' : null;
let preenchidos = 0, retirados = 0, erros = 0; const mortos = new Set();
for (const { f, j } of jigs) {
  if (!j.videos?.length) continue; let mudou = false; const novos = [];
  for (const v of j.videos) {
    const c = !v.title && cache[v.youtubeId];
    if (!c) { novos.push(v); continue; }
    if (c.ok) { v.title = c.title; v.channel = c.channel; const l = idioma(c.title); if (l) v.lang = l; else if (v.lang === 'ja') delete v.lang; novos.push(v); preenchidos++; mudou = true; }
    else if (c.status === 'erro') { erros++; novos.push(v); }
    else { retirados++; mortos.add(v.youtubeId); mudou = true; }
  }
  if (mudou && aplicar) { j.videos = novos; fs.writeFileSync(f, JSON.stringify(j, null, 2) + '\n'); }
}
console.log({ preenchidos, retirados, vídeosIndisponíveis: mortos.size, erros, aplicado: aplicar });
