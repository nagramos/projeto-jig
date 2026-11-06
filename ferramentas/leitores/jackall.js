// Leitor da Jackall (www.jackall.co.jp/saltwater/.../products/<modelo>/)
//  - tabela SPEC: Name | Length | Weight | Type | Price
//  - COLOR CHART: .product-color-list__item com o nome (.title), foto e JAN de cada peso
//  - destaques: .product-concept__item (título + texto)
import { limpar, semScripts, numero, pesos, tabelas, videos, montarTamanhos, montarCores } from '../lib/html.js';

export function lerPagina(html, url) {
  const h = semScripts(html);
  const nameJa = limpar((h.match(/<div class="title-main">([\s\S]*?)<\/div>/) || [])[1]) || null;

  const spec = tabelas(h).find(t => t.cab[0] === 'Name' && t.cab.includes('Weight'));
  const sizes = montarTamanhos((spec?.linhas || []).map(l => {
    const col = n => l[spec.cab.indexOf(n)];
    return { weightG: pesos(col('Weight'))[0] ?? numero(col('Weight')), lengthMm: numero(col('Length')), priceJpy: numero(col('Price')) };
  }));

  const iCores = h.search(/id="link-color"|COLOR CHART|class="product-color-list/);
  const blocoCores = iCores >= 0 ? h.slice(iCores) : '';
  const itens = blocoCores.split('<div class="product-color-list__item"').slice(1).map(b => {
    const nome = limpar((b.match(/<span class="title">([\s\S]*?)<\/span>/) || [])[1]);
    const jan = [...b.matchAll(/(\d+(?:\.\d+)?)g\s*JAN:\s*(\d{13})/gi)];
    // "TACHIGO SILVER/タチゴシルバー": nome em inglês / japonês
    const duplo = nome.match(/^([A-Za-z0-9 .&'+-]+)\/(.+)$/);
    return {
      nameJa: duplo ? duplo[2].trim() : nome,
      name: duplo ? duplo[1].trim().toLowerCase().replace(/\b\w/g, x => x.toUpperCase()) : undefined,
      weightsG: [...new Set(jan.map(m => parseFloat(m[1])))],
      jan: [...new Set(jan.map(m => m[2]))],
      image: (b.match(/<img[^>]+src="([^"]+)"/) || [])[1] || null,
      isNew: /NEW/.test((b.match(/class="[^"]*new[^"]*"/i) || [''])[0]),
    };
  });
  const colors = montarCores(itens, sizes.map(s => s.weightG));

  const destaques = [...h.matchAll(/<h2 class="title"[^>]*>([\s\S]*?)<\/h2>\s*<div class="desc"[^>]*>([\s\S]*?)<\/div>/g)]
    .map(m => ({ titulo: limpar(m[1]), texto: limpar(m[2]) }));
  const chamada = limpar((h.match(/<h2 class="title-main[^"]*">([\s\S]*?)<\/h2>/) || [])[1]);

  return {
    nameJa,
    discontinued: false,
    sizes,
    colors,
    features: destaques.map(d => ({ ja: d.titulo, pt: '' })),
    description: [chamada, ...destaques.map(d => d.texto)].filter(Boolean).join('\n\n'),
    videos: videos(h),
  };
}
