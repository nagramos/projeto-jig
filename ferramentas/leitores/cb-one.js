// Leitor da CB One (cb-one.co.jp/products/<modelo>/)
//  - tabela: 重量(g) | 全長(mm) | 本体価格(円) ("ASK" = preço sob consulta)
//  - as fotos das cores vêm em imagens com 2 cores cada, com o nome escrito na própria
//    imagem ("C1-LONGLIDE-1.png"): entram como galeria, não como cores separadas
import { limpar, semScripts, numero, pesos, tabelas, videos, montarTamanhos } from '../lib/html.js';

export function lerPagina(html) {
  const h = semScripts(html);
  const titulo = limpar((h.match(/<title>([\s\S]*?)<\/title>/) || [])[1]);

  const sizes = montarTamanhos(tabelas(h).filter(t => /重量|重さ|WEIGHT/i.test(t.cab[0] || '')).flatMap(t => {
    const iMm = t.cab.findIndex(c => /全長|LENGTH/i.test(c));
    const iPreco = t.cab.findIndex(c => /価格|PRICE/i.test(c));
    return t.linhas.map(l => ({ weightG: pesos(l[0])[0] ?? numero(l[0]), lengthMm: iMm >= 0 ? numero(l[iMm]) : null, priceJpy: iPreco >= 0 ? numero(l[iPreco]) : null }));
  }));

  const iFeat = h.indexOf('FEATURE');
  const galeria = [...new Set([...h.slice(0, iFeat > 0 ? iFeat : undefined).matchAll(/<img[^>]+src="([^"]+)"/g)].map(m => m[1]))]
    .filter(src => /\.png($|\?)/i.test(src) && !/main|TOP_|logo|icon/i.test(src));

  const textos = [...h.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)].map(m => limpar(m[1]))
    .filter(t => t.length > 40 && /[ぁ-んァ-ヶ一-龠]/.test(t) && !/Cookie/i.test(t));

  return {
    nameJa: null,
    nome: titulo.split('|')[0].trim(),
    discontinued: false,
    sizes,
    colors: [],
    galeria,
    features: [],
    description: textos.slice(0, 3).join('\n\n'),
    videos: videos(h),
  };
}
