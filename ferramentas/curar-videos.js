// Aplica uma curadoria de vídeos (ferramentas/brutos/videos/<arquivo>.json) às fichas, buscando título e canal no oEmbed do YouTube.
// Uso: NODE_USE_ENV_PROXY=1 node ferramentas/curar-videos.js populares
import fs from 'node:fs'; import path from 'node:path';
const RAIZ = path.resolve(import.meta.dirname, '..');
const cur = JSON.parse(fs.readFileSync(path.join(RAIZ, `ferramentas/brutos/videos/${process.argv[2]}.json`), 'utf8'));
const OFICIAL = /DAIWA Salt Water Fishing|DAIWA JAPAN|SHIMANO TV公式|Shimano Fishing NZ|DUO公式|Palms official|JACKALLSTATION|XESTATV|studio jackson|Megabass Channel|リトルジャック|Little Jack/i;
const ids = [...new Set(Object.values(cur.fichas).flat())]; const info = {};
for (const id of ids) {
  const r = await fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${id}&format=json`);
  if (r.status !== 200) { console.log('INDISPONÍVEL', id, r.status); continue; }
  const d = await r.json(); info[id] = { title: d.title, channel: d.author_name };
}
const idioma = t => /[぀-ヿ一-鿿]/.test(t) ? 'ja' : /[가-힯]/.test(t) ? 'ko' : 'en';
let n = 0;
for (const [chave, lista] of Object.entries(cur.fichas)) {
  const f = path.join(RAIZ, `data/jigs/${chave}.json`); const j = JSON.parse(fs.readFileSync(f, 'utf8'));
  const tem = new Set((j.videos || []).map(v => v.youtubeId)); const vs = [...(j.videos || [])];
  for (const id of lista) {
    if (tem.has(id) || !info[id]) continue;
    vs.push({ provider: 'youtube', youtubeId: id, title: info[id].title, channel: info[id].channel, scope: 'family', lang: idioma(info[id].title), origin: OFICIAL.test(info[id].channel) ? 'official' : 'third-party' }); n++;
  }
  j.videos = vs; fs.writeFileSync(f, JSON.stringify(j, null, 2) + '\n');
}
console.log('vínculos novos:', n, '| vídeos:', Object.keys(info).length);
