// Leitor da Zeake (zeake.jp/<modelo>/, site feito no Brizy)
//  - preços como texto: "price 価格 6g ￥650(￥715) 10g ￥680(￥748)…" (sem imposto e, entre parênteses, com)
//  - cores como texto "ピンク FS003" seguido da foto; em algumas páginas as fotos não têm nome
import { limpar, semScripts, videos, montarTamanhos, montarCores } from '../lib/html.js';

export function lerPagina(html) {
  const h = semScripts(html);
  const texto = limpar(h);

  const iPreco = texto.search(/price\s*価格/i);
  const trechoPreco = iPreco >= 0 ? texto.slice(iPreco, iPreco + 600) : '';
  const sizes = montarTamanhos([...trechoPreco.matchAll(/(\d+(?:\.\d+)?)\s*g\s*[￥¥]\s*([\d,]+)/g)]
    .map(m => ({ weightG: parseFloat(m[1]), priceJpy: parseInt(m[2].replace(/,/g, ''), 10) })));

  // página como sequência "[IMG url] nome código": a foto vem antes do nome
  const seq = limpar(h.replace(/<img\b[^>]*\bsrc="([^"]+)"[^>]*>/gi, ' [IMG $1] '));
  const itens = [...seq.matchAll(/\[IMG (\S+)\]\s*([^\[\]]{1,25}?)\s+([A-Z]{1,4}-?\d{2,4}[A-Z]?)(?=\s|$)/g)]
    .filter(m => !/^(price|hook|TOP)/i.test(m[2]) && /\.(jpe?g|png|webp)/i.test(m[1]))
    .map(m => ({ code: m[3], nameJa: m[2].trim(), image: m[1] }));
  const colors = montarCores(itens, sizes.map(s => s.weightG));

  const description = [...h.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)].map(m => limpar(m[1]))
    .filter(t => t.length > 30 && /[ぁ-んァ-ヶ一-龠]/.test(t) && !/Copyright|拡大表示|税込/.test(t)).slice(0, 4).join('\n\n');

  return { nameJa: null, discontinued: false, sizes, colors, features: [], description, videos: videos(h) };
}
