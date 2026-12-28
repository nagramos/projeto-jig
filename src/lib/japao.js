// Compra no Japão a partir de um jig: termo de busca em japonês e links diretos para 3 lojas (as mesmas do Light Game).
// Só links de busca, sem afiliado. O mesmo termo é montado na página /jigs-a-venda/ (JigsAVenda.astro).
export function termoJapao(jig, fab) {
  const marca = fab?.nameJa ? fab.nameJa.split(/[／/・|]/)[0].trim() : (fab?.name || '');
  const base = (jig.nameJa || jig.name || '').trim();
  const modelo = marca && base.startsWith(marca) && base.length > marca.length + 1 ? base.slice(marca.length).trim() : base;
  const partes = [marca, modelo].filter(Boolean);
  if (!partes.some(p => p.includes('ジグ'))) partes.push('メタルジグ');
  return partes.join(' ');
}
export function mercadosJapao(termo) {
  const e = encodeURIComponent(termo);
  return [
    ['Rakuten', `https://search.rakuten.co.jp/search/mall/${e}/201916/`],
    ['Amazon JP', `https://www.amazon.co.jp/s?k=${e}&i=sporting`],
    ['Yahoo! Shopping', `https://shopping.yahoo.co.jp/search?p=${e}&cid=38074`],
  ];
}
// página de anúncios (usados, leilões, lotes) já com o jig escolhido e a busca iniciada
export const urlVendaDoJig = (base, jig) => `${base}?fab=${encodeURIComponent(jig.manufacturer)}&modelo=${encodeURIComponent(jig.slug)}&q=1`;
