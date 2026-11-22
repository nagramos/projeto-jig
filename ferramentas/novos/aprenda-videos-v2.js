// Cadastra as aulas em vídeo (data/videos/<id>.json, colecao "aprenda") a partir de ferramentas/brutos/aprenda/curadoria-v2.json.
// Para vídeos novos busca título original e canal no oEmbed do YouTube. Uso: NODE_USE_ENV_PROXY=1 node ferramentas/novos/aprenda-videos-v2.js
import fs from 'node:fs'; import path from 'node:path';
const RAIZ = path.resolve(import.meta.dirname, '../..');
const cur = JSON.parse(fs.readFileSync(path.join(RAIZ, 'ferramentas/brutos/aprenda/curadoria-v2.json'), 'utf8'));
const idioma = t => /[぀-ヿ一-鿿]/.test(t) ? 'ja' : 'en';
let novos = 0, atualizados = 0;
for (const v of cur.videos) {
  const f = path.join(RAIZ, 'data/videos', `${v.id}.json`);
  let d = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null;
  if (!d) {
    const r = await fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${v.id}&format=json`);
    if (r.status !== 200) { console.log('INDISPONÍVEL', v.id, r.status); continue; }
    const o = await r.json();
    d = { titulo: v.titulo, original: o.title, youtube: `https://www.youtube.com/watch?v=${v.id}`, youtubeId: v.id, canal: o.author_name, ano: null, duracao: null, descricao: '', tags: [], inicio: 0, curto: false, idiomaOriginal: idioma(o.title), colecao: 'aprenda' };
    novos++;
  } else atualizados++;
  d.titulo = v.titulo; d.colecao = 'aprenda';
  d.nivel = v.nivel; d.estilos = v.estilos; d.assuntos = v.assuntos; d.peixes = v.peixes; d.tipos = v.tipos; d.entradas = v.entradas;
  d.selo = /^(Short|\d+ min)$/.test(v.selo) ? v.selo : ''; if (d.selo === 'Short') d.curto = true;
  fs.writeFileSync(f, JSON.stringify(d, null, 2) + '\n');
}
// vídeo de barco (fora do escopo da página)
const fora = path.join(RAIZ, 'data/videos/dQJxXz7Gbpc.json'); if (fs.existsSync(fora)) fs.unlinkSync(fora);
console.log({ novos, atualizados });
