// Artigos da seção Aprenda: glossário (um termo por página) e guias (artigos longos).
// Os textos são arquivos Markdown em src/artigos/glossario/ e src/artigos/guias/. Ver src/artigos/LEIA-ME.md.
import { jigs, fabricante } from './dados.js';

const arqGlossario = import.meta.glob('../artigos-gerado/glossario/*.md', { eager: true });
const arqGuias = import.meta.glob('../artigos-gerado/guias/*.md', { eager: true });

const CAMPOS = ['titulo', 'resumo', 'revisado'];

function carregar(arquivos, tipo) {
  const itens = Object.entries(arquivos).map(([caminho, m]) => {
    const slug = caminho.split('/').pop().replace(/\.md$/, '');
    const f = m.frontmatter || {};
    for (const c of CAMPOS) if (!f[c]) throw new Error(`Artigo ${tipo}/${slug}: falta o campo "${c}" no cabeçalho.`);
    const marcas = (f.marcas || []).map(id => fabricante(id) || (() => { throw new Error(`Artigo ${tipo}/${slug}: marca não encontrada: ${id}`); })());
    const jigsCitados = (f.jigs || []).map(ref => {
      const [fab, s] = String(ref).split('/');
      return jigs.find(j => j.manufacturer === fab && j.slug === s) || (() => { throw new Error(`Artigo ${tipo}/${slug}: jig não encontrado: ${ref}`); })();
    });
    return {
      slug, tipo,
      titulo: f.titulo, termo: f.termo || '', resumo: f.resumo, revisado: f.revisado instanceof Date ? f.revisado.toISOString().slice(0, 10) : String(f.revisado).slice(0, 10),
      ordem: f.ordem ?? 999, fontes: f.fontes || [], relacionados: f.relacionados || [],
      marcas, jigs: jigsCitados, Content: m.Content,
    };
  });
  return itens;
}

export const glossario = carregar(arqGlossario, 'glossario').sort((a, b) => a.titulo.localeCompare(b.titulo, 'pt', { sensitivity: 'base' }));
export const guias = carregar(arqGuias, 'guias').sort((a, b) => a.ordem - b.ordem || a.titulo.localeCompare(b.titulo, 'pt'));

export const urlArtigo = a => `/aprenda/${a.tipo}/${a.slug}/`;
export const urlLista = tipo => `/aprenda/${tipo}/`;

/** Artigo relacionado a partir do slug (procura primeiro no glossário, depois nos guias). */
export const achar = slug => glossario.find(a => a.slug === slug) || guias.find(a => a.slug === slug);

/** Inicial para o índice A–Z do glossário. */
export const inicial = a => a.titulo.normalize('NFD').replace(/[̀-ͯ]/g, '').charAt(0).toUpperCase();
