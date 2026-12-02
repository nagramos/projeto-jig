// Dicionário de cores (/aprenda/cores/): liga cada termo de cor (アカキン, グロー, イワシ…) às cores do catálogo.
// Os termos ficam em data/cores-termos.json; uma cor entra num termo quando o nome japonês contém um dos
// "sinonimos" e nenhum dos "excluir".
import { jigs, fabricante, pesos, urlJig, FAIXAS } from './dados.js';
import { rota } from './i18n.js';

const arquivo = import.meta.glob('../../data/cores-termos.json', { eager: true, import: 'default' });
const DADOS = Object.values(arquivo)[0] || { termos: [] };

export const GRUPOS_COR = [
  { id: 'efeito', pt: 'Efeitos', en: 'Effects', ja: '効果・発光' },
  { id: 'cor', pt: 'Cores', en: 'Colors', ja: 'カラー' },
  { id: 'padrao', pt: 'Padrões', en: 'Patterns', ja: 'パターン' },
  { id: 'isca', pt: 'Iscas imitadas', en: 'Baitfish', ja: 'ベイトフィッシュ' },
];

const casa = (t, nomeJa) => !!nomeJa && t.sinonimos.some(s => nomeJa.includes(s)) && !t.excluir.some(x => nomeJa.includes(x));

/** todas as cores do catálogo (de todas as versões), com o jig de origem */
const todasCores = jigs.flatMap(j => {
  const lista = [...(j.colors || []), ...(j.versions || []).flatMap(v => v.colors || [])];
  const vistos = new Set();
  return lista.filter(c => { const k = `${c.code}|${c.nameJa}|${c.image}`; if (vistos.has(k)) return false; vistos.add(k); return true; })
    .map(c => ({ jig: j, cor: c }));
});

const porId = new Map(todasCores.map(x => [`${x.jig.manufacturer}/${x.jig.slug}#${x.cor.code}`, x]));

export const termosCor = DADOS.termos.map(t => {
  const itens = todasCores.filter(x => casa(t, x.cor.nameJa));
  // quadro = foto recortada (public/images/cores/<termo>-<n>.webp, gerada por ferramentas/gerar-fotos-cores.js)
  const fotos = t.fotos.map(id => porId.get(id)).filter(x => x?.cor.image);
  const quadro = fotos.map((x, i) => `/images/cores/${t.slug}-${i + 1}.webp`);
  return {
    ...t, itens, fotos, quadro,
    nCores: itens.length,
    nJigs: new Set(itens.map(x => x.jig.id)).size,
    nMarcas: new Set(itens.map(x => x.jig.manufacturer)).size,
  };
});

export const urlCores = (lang = 'pt') => rota(lang, '/aprenda/cores/');
export const urlTermoCor = (t, lang = 'pt') => rota(lang, `/aprenda/cores/${t.slug}/`);

/** termos que aparecem no nome japonês de uma cor (para os links da ficha do jig). Um termo que só aparece
 *  dentro de outro (ピンク dentro de ブルーピンク, ゴールド dentro de レッドゴールド) fica de fora. */
export const termosDaCor = nomeJa => {
  const achados = termosCor.filter(t => t.fotos.length && casa(t, nomeJa));
  const presentes = t => t.sinonimos.filter(s => nomeJa.includes(s));
  // fica de fora o termo cujas grafias presentes estão todas dentro da grafia (mais longa) de outro termo presente
  return achados.filter(t => !achados.some(o => o !== t && presentes(t).every(s => presentes(o).some(x => x.length > s.length && x.includes(s)))));
};

/** pesos de uma cor: os da própria cor; se não houver, os do jig */
export const pesosDaCor = (x) => {
  const l = (x.cor.weightsG || []).filter(w => w != null);
  return l.length ? [...new Set(l)].sort((a, b) => a - b) : pesos(x.jig);
};
export const faixasDaCor = x => FAIXAS.filter(f => pesosDaCor(x).some(w => w >= f.min && w <= f.max)).map(f => f.id);

/** outros termos presentes no nome de uma cor deste termo. O próprio termo é tirado do nome antes,
 *  para não contar ゴールド dentro de レッドゴールド (que já é アカキン). */
export function outrosTermos(t, nomeJa) {
  const resto = t.sinonimos.reduce((s, x) => s.split(x).join(' '), nomeJa || '');
  return termosCor.filter(o => o.slug !== t.slug && casa(o, resto)).map(o => o.slug);
}

/** termos que mais aparecem junto com este (para o filtro "junto com") */
export function termosJuntos(t, n = 6) {
  const conta = new Map();
  for (const x of t.itens) for (const s of outrosTermos(t, x.cor.nameJa)) conta.set(s, (conta.get(s) || 0) + 1);
  return [...conta].sort((a, b) => b[1] - a[1]).slice(0, n).map(([slug, total]) => ({ termo: termosCor.find(o => o.slug === slug), total }));
}

export const linkCor = (x, lang = 'pt') => urlJig(x.jig, lang) + '#secao-cores';
export { fabricante };
