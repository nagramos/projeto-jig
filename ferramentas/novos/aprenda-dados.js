// Página Aprenda — dados. Lê ferramentas/brutos/jigpedia-aprenda-videos.json (curadoria do editor) e grava:
//   data/aprenda.json         seções, destaque e faixa "Seleção para começar" (só ids, na ordem de exibição)
//   data/videos/<id>.json     um registro por vídeo (23 únicos; um vídeo em vários lugares = um registro só)
// Os 3 vídeos novos tinham título "a confirmar": título original e canal foram conferidos no YouTube (oEmbed);
// o título em português e a legenda são rascunhos feitos a partir do título e ficam marcados para revisão.
import fs from 'node:fs'; import path from 'node:path';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';
const src = JSON.parse(fs.readFileSync(new URL('../brutos/jigpedia-aprenda-videos.json', import.meta.url), 'utf8'));

// metadados conferidos no YouTube em 08/11/2026 (oEmbed 200 = incorporação permitida)
const NOVOS = {
  '8dycJh6jLpA': { titulo: 'Como pescar cavalas com o Jigpara (Major Craft)', original: '[Major Craft Jigpara] How to catch Mackerel? [Light Shore Jigging]',
    canal: 'Japanese Fishing Tactics | JDM Tackle & Rigs', secao: 'equipamentos', fabricante: 'major-craft',
    descricao: 'Light shore jigging para cavalas usando o Jigpara, da Major Craft.', tags: ['Light shore jigging', 'Cavala', 'Jigpara'] },
  'gRgHxqD-wGU': { titulo: 'Como começar no light shore jigging e evoluir: arremesso, jerk e fisgada', original: '【保存版】ライトショアジギングの始め方～中級者へ上達のヒント！キャスト　ジグのしゃくり方　合わせ　フッキング　沼田純一プロ解説',
    canal: 'GoGoGoFishing Nabu · Junichi Numata', secao: 'tecnicas',
    descricao: 'Guia de início no light shore jigging, com dicas para chegar ao nível intermediário: arremesso, jerk e fisgada. Reprodução começa em 15min23s.', tags: ['Aula completa', 'Numata', 'Nabu'] },
  'VTN6GPmWplY': { titulo: '10 metal jigs que pescam só recolhendo (imagens submarinas)', original: '巻くだけで釣れてしまうメタルジグ10選　動きがわかる水中映像　【ライトショアジギング】',
    canal: 'GoGoGoFishing Nabu', secao: 'equipamentos',
    descricao: 'Dez jigs de recolhimento simples, com imagens submarinas do movimento de cada um.', tags: ['Tipos de jig', 'Imagem submarina', 'Nabu'] },
};
const ytLink = (id, s) => `https://www.youtube.com/watch?v=${id}${s ? `&t=${s}s` : ''}`;
const registros = new Map();
const reg = (id, extra) => {
  if (registros.has(id)) throw new Error('id repetido: ' + id);
  registros.set(id, extra);
};

// seções
const secoes = src.sections.map(s => {
  const ids = [];
  for (const v of s.videos) {
    ids.push(v.id);
    reg(v.id, { titulo: v.title, original: v.original, canal: v.author, ano: v.year || null, duracao: v.duration || null, descricao: v.description, tags: v.tags,
      inicio: v.start_seconds || 0, curto: v.tags.includes('Short'), fonteInicio: v.timestamp_source || null, secao: s.key });
  }
  return { id: s.key, indice: s.index, rotulo: s.label, titulo: s.title, eyebrow: s.eyebrow, intro: s.intro, dica: s.tip, videos: ids };
});
// vídeos novos (faixa "Seleção para começar") entram também na seção temática aprovada
const selecao = [];
for (const l of src.landing_videos) {
  const n = NOVOS[l.id]; if (!n) throw new Error('sem metadados: ' + l.id);
  selecao.push(l.id);
  reg(l.id, { titulo: n.titulo, original: n.original, canal: n.canal, ano: null, duracao: null, descricao: n.descricao, tags: n.tags, inicio: l.start_seconds || 0, curto: false,
    secao: n.secao, fabricante: n.fabricante || null, metadados: 'título original e canal conferidos no YouTube; título em português e legenda em rascunho, a revisar' });
  secoes.find(s => s.id === n.secao).videos.push(l.id);
}
// destaque = mesmo registro do SeaRide da seção 02
const dest = src.featured.id; if (!registros.has(dest)) throw new Error('destaque sem registro');

fs.mkdirSync(path.join(DATA, 'videos'), { recursive: true });
for (const [id, r] of registros) {
  gravarJson(path.join(DATA, 'videos', id + '.json'), { titulo: r.titulo, original: r.original, youtube: ytLink(id, r.inicio), youtubeId: id, canal: r.canal, ano: r.ano, duracao: r.duracao,
    descricao: r.descricao, tags: r.tags, inicio: r.inicio, curto: r.curto, fabricante: r.fabricante || null, jig: null, tema: r.secao, colecao: 'aprenda', destaqueHome: id === dest,
    ...(r.fonteInicio ? { fonteInicio: r.fonteInicio } : {}), ...(r.metadados ? { metadados: r.metadados } : {}) });
}
gravarJson(path.join(DATA, 'aprenda.json'), { titulo: 'Aprenda a pescar com jigs', rotulo: 'Aprenda', destaque: dest, selecao, secoes });
console.log('videos:', registros.size, '| secoes:', secoes.length, '| selecao:', selecao.length);
