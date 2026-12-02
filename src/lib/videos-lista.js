// Registros compactos dos vídeos para a página Vídeos: o servidor desenha a primeira página com eles e o navegador
// busca o arquivo /videos/busca.json (todos os registros) só quando a pessoa pesquisa, filtra ou pede mais vídeos.
import { videosCatalogo, urlJig } from './dados.js';
import { rota } from './i18n.js';
import { norm } from './busca.js';

export const TIPOS = {
  subaquatica: { pt: 'Ação subaquática', en: 'Underwater action', ja: '水中アクション' },
  demonstracao: { pt: 'Demonstração', en: 'Demonstration', ja: '解説・デモ' },
  pescaria: { pt: 'Pescaria', en: 'Fishing trip', ja: '実釣' },
  tecnica: { pt: 'Técnica', en: 'Technique', ja: 'テクニック' },
};

/** [{ i: id, t: título mostrado, o: título original (se há título editorial), c: canal, l: idioma, k: tipo, g: tags, f: id da marca, fn: marca,
 *     fu: página de vídeos da marca, j: [[nome, url da ficha]], v: variante, q: texto de busca normalizado }] */
export function registrosVideos(lang = 'pt') {
  return videosCatalogo().map(v => {
    const ed = v.ed || {};
    const titulo = lang === 'ja'
      ? (ed.titulo?.ja || v.title || v.jigs[0].name)
      : (ed.titulo ? (ed.titulo[lang] || ed.titulo.pt) : (v.title || v.jigs[0].name));
    const tipo = ed.tipo && TIPOS[ed.tipo] ? ed.tipo : '';
    const tags = ed.tags ? (lang === 'ja' ? (ed.tags.ja || []) : (ed.tags[lang] || ed.tags.pt || [])) : [];
    const todasTags = ed.tags ? [...(ed.tags.pt || []), ...(ed.tags.en || []), ...(ed.tags.ja || [])] : [];
    const q = norm([titulo, v.title, ed.titulo?.pt, ed.titulo?.en, ed.titulo?.ja, v.channel, v.fab?.name, v.fab?.nameJa, ...v.jigs.flatMap(j => [j.name, j.nameJa]), ed.variante?.nome, tipo && TIPOS[tipo].pt, tipo && TIPOS[tipo].en, tipo && TIPOS[tipo].ja, ...todasTags].filter(Boolean).join(' '));
    return {
      i: v.id, t: titulo, o: lang !== 'ja' && ed.titulo ? (v.title || '') : '', c: v.channel || '', l: v.lang || '', k: tipo, g: tags,
      f: v.fab?.id || '', fn: v.fab?.name || '', fu: v.fab ? rota(lang, `/videos/${v.fab.id}/`) : '',
      j: v.jigs.map(j => [j.name, urlJig(j, lang)]), v: ed.variante?.nome || '', vu: ed.variante?.url || '', q,
    };
  });
}
