// Leitor da Shimano (fish.shimano.com/ja-JP/product/lure/.../<codigo>.html)
// Como a página é organizada:
//  - nome do produto no <h1 class="product-main__logo">;
//  - tabela de especificação (table.spec-table__table), 1 linha por cor e peso:
//    品番 | カラー番号 | カラー | タイプ | 全長(mm) | 重量(g) | 本体価格(円) | 商品コード | JANコード;
//  - LINE-UP: .thumbnail__item com a foto de cada SKU e o título "JV-F11Y 110g 001 シルバーミラー";
//  - KEY FEATURE: títulos (h3.cmp-title__text) e textos (div.article__content <p>) até a próxima seção.
// Obs.: o site bloqueia acessos vindos de servidores na nuvem; rode pelo seu computador.
import { limpar, semScripts, numero, pesos, tabelas, videos, montarTamanhos, montarCores } from '../lib/html.js';
import { traduzirCor } from '../lib/cores.js';

/** Trecho da página entre a seção <h2 id="<id>"> e a próxima seção. */
function secao(h, id) {
  const i = h.search(new RegExp(`<h2 class="headline__head[^"]*" id="${id}"`));
  if (i < 0) return '';
  const resto = h.slice(i + 10);
  const fim = resto.search(/<h2 class="headline__head[^"]*" id="/);
  return fim < 0 ? resto : resto.slice(0, fim);
}

export function lerPagina(html) {
  const h = semScripts(html);
  const nameJa = limpar((h.match(/<h1 class="product-main__logo">([\s\S]*?)<\/h1>/) || [])[1]) || null;

  // ---- Tabela de especificação
  const linhas = [];
  for (const t of tabelas(h).filter(t => t.cab.some(c => /カラー/.test(c)) && t.cab.some(c => /重量|自重/.test(c)))) {
    const col = re => t.cab.findIndex(c => re.test(c));
    const cCod = col(/カラー番号|カラーNo/i), cCor = t.cab.findIndex((c, i) => /カラー/.test(c) && i !== cCod);
    const cMm = col(/全長|長さ|サイズ/), cPeso = col(/重量|自重/), cPreco = col(/価格/), cJan = col(/JAN/);
    for (const l of t.linhas) {
      const peso = numero(l[cPeso]) ?? pesos(l.join(' '))[0];
      const nome = cCor >= 0 ? l[cCor] : '';
      if (peso == null || !nome) continue;
      linhas.push({
        peso, nome,
        code: cCod >= 0 ? l[cCod] : null,
        lengthMm: cMm >= 0 ? numero(l[cMm]) : null,
        priceJpy: cPreco >= 0 ? numero(l[cPreco]) : null,
        jan: cJan >= 0 && /^\d{13}$/.test(l[cJan]) ? l[cJan] : null,
      });
    }
  }
  const sizes = montarTamanhos(linhas.map(l => ({ weightG: l.peso, lengthMm: l.lengthMm, priceJpy: l.priceJpy })));

  // ---- Fotos de cada SKU (LINE-UP): "JV-F11Y 110g 001 シルバーミラー" -> foto em 962 px
  const fotos = new Map();
  for (const m of h.matchAll(/<div class="thumbnail__item[^"]*">\s*<div class="thumbnail__title">([\s\S]*?)<\/div>\s*<div class="thumbnail__img">\s*<a href="([^"]+)"/g)) {
    const titulo = limpar(m[1]);
    const cor = titulo.replace(/^\S+\s+\d+(?:\.\d+)?g\s+(?:\d{2,3}\s+)?/i, '').trim();
    if (cor && !fotos.has(cor)) fotos.set(cor, m[2]);
  }

  // código de cor só se for único por nome (senão o leitor numera)
  const codigos = new Map();
  for (const l of linhas) if (l.code && !codigos.has(l.nome)) codigos.set(l.nome, l.code);
  const unicos = new Set(codigos.values()).size === codigos.size;

  // "Sイワシ" / "STフルグロー...": prefixo do acabamento (S = Scaleboost) separado da tradução
  const traduzir = ja => {
    const m = ja.match(/^([A-Z]{1,3})(?=[^\x00-\x7F])(.+)$/);
    return m ? `${m[1]} ${traduzirCor(m[2])}` : traduzirCor(ja);
  };

  const colors = montarCores(linhas.map(l => ({
    nameJa: l.nome,
    name: traduzir(l.nome),
    code: unicos ? codigos.get(l.nome) : undefined,
    weightsG: [l.peso],
    jan: l.jan ? [l.jan] : [],
    image: fotos.get(l.nome) || null,
  })), sizes.map(s => s.weightG));

  // ---- Textos (KEY FEATURE)
  const kf = secao(h, 'keyfeature');
  const features = [...kf.matchAll(/<h3 class="cmp-title__text">([\s\S]*?)<\/h3>/g)]
    .map(m => limpar(m[1])).filter(Boolean).map(ja => ({ ja, pt: '' }));
  const description = [...kf.matchAll(/<p>([\s\S]*?)<\/p>/g)].map(m => limpar(m[1]))
    .filter(t => t && !t.startsWith('※')).join('\n\n');

  return {
    nameJa,
    discontinued: false,
    sizes,
    colors,
    features,
    description,
    videos: videos(h),
  };
}
