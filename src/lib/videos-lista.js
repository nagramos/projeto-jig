// Registros compactos dos vídeos para a página Vídeos: o servidor desenha a primeira página com eles e o navegador
// busca o arquivo /videos/busca.json (todos os registros) só quando a pessoa pesquisa, filtra ou pede mais vídeos.
import { videosCatalogo, urlJig } from './dados.js';
import { rota } from './i18n.js';
import { norm } from './busca.js';

export const TIPOS = {
  subaquatica: { pt: 'Ação subaquática', en: 'Underwater action' },
  demonstracao: { pt: 'Demonstração', en: 'Demonstration' },
  pescaria: { pt: 'Pescaria', en: 'Fishing trip' },
  tecnica: { pt: 'Técnica', en: 'Technique' },
};

/** [{ i: id, t: título mostrado, o: título original (se há título editorial), c: canal, l: idioma, k: tipo, g: tags, f: id da marca, fn: marca,
 *     fu: página de vídeos da marca, j: [[nome, url da ficha]], v: variante, q: texto de busca normalizado }] */
export function registrosVideos(lang = 'pt') {
  return videosCatalogo().map(v => {
    const ed = v.ed || {};
    const titulo = ed.titulo ? (ed.titulo[lang] || ed.titulo.pt) : (v.title || v.jigs[0].name);
    const tipo = ed.tipo && TIPOS[ed.tipo] ? ed.tipo : '';
    const tags = ed.tags ? (ed.tags[lang] || ed.tags.pt || []) : [];
    const todasTags = ed.tags ? [...(ed.tags.pt || []), ...(ed.tags.en || [])] : [];
    const q = norm([titulo, v.title, ed.titulo?.pt, ed.titulo?.en, v.channel, v.fab?.name, ...v.jigs.map(j => j.name), ed.variante?.nome, tipo && TIPOS[tipo].pt, tipo && TIPOS[tipo].en, ...todasTags].filter(Boolean).join(' '));
    return {
      i: v.id, t: titulo, o: ed.titulo ? (v.title || '') : '', c: v.channel || '', l: v.lang || '', k: tipo, g: tags,
      f: v.fab?.id || '', fn: v.fab?.name || '', fu: v.fab ? rota(lang, `/videos/${v.fab.id}/`) : '',
      j: v.jigs.map(j => [j.name, urlJig(j, lang)]), v: ed.variante?.nome || '', vu: ed.variante?.url || '', q,
    };
  });
}
