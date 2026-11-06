// Leitor da Sea Falcon / Bluing Hearts (bluing-hearts.com/<ano>/<mes>/<dia>/<modelo>/)
//  - .product-detail-box: "Sizes" = "280g・250g・220g" (às vezes também medidas)
//  - .product-colors-box: foto, "09 Pink back" (código + nome em inglês) e nome em japonês
//  - .product-txt: texto em japonês e em inglês
import { limpar, semScripts, numero, pesos, videos, montarTamanhos, montarCores } from '../lib/html.js';

export function lerPagina(html) {
  const h = semScripts(html);
  const nameJa = limpar((h.match(/<h1 class="product-headline">[\s\S]*?<span class="ttl-jp">([\s\S]*?)<\/span>/) || [])[1]) || null;

  const detalhes = [...h.matchAll(/<span class="product-detail-h">([\s\S]*?)<\/span>\s*<span class="product-detail-b">([\s\S]*?)<\/span>/g)]
    .map(m => ({ k: limpar(m[1]), v: limpar(m[2]) }));
  const listaPesos = [...new Set(detalhes.filter(d => /size|weight|ウエイト|重さ|サイズ/i.test(d.k)).flatMap(d => pesos(d.v)))];
  // medidas no formato "115g:120mm" ou "115g/120mm", se houver
  const medidas = new Map();
  for (const d of detalhes) for (const m of d.v.matchAll(/(\d+(?:\.\d+)?)\s*g\s*[:：\/=]\s*(\d+(?:\.\d+)?)\s*mm/gi)) medidas.set(parseFloat(m[1]), parseFloat(m[2]));
  const sizes = montarTamanhos(listaPesos.map(w => ({ weightG: w, lengthMm: medidas.get(w) ?? null })));

  const itens = [...h.matchAll(/<div class="product-colors-box">([\s\S]*?)<\/div>/g)].map(m => {
    const b = m[1];
    const en = limpar((b.match(/class="product-colors-en">([\s\S]*?)<\/span>/) || [])[1]);
    const jp = limpar((b.match(/class="product-colors-jp">([\s\S]*?)<\/span>/) || [])[1]);
    const cod = (en.match(/^([0-9A-Z]{1,4}(?:-\d+)?)\s+/) || [])[1];
    const nomeEn = cod ? en.slice(cod.length).trim() : en;
    return {
      nameJa: jp || nomeEn,
      name: nomeEn ? nomeEn.replace(/\b\w/g, x => x.toUpperCase()) : undefined,
      code: cod,
      image: (b.match(/<img[^>]+src="([^"]+)"/) || [])[1] || null,
    };
  });
  const colors = montarCores(itens, sizes.map(s => s.weightG));

  const txt = (h.match(/<div class="product-txt">([\s\S]*?)<\/div>/) || [])[1] || '';
  const paragrafos = [...txt.matchAll(/<p>([\s\S]*?)<\/p>/g)].map(m => limpar(m[1])).filter(Boolean);
  const description = paragrafos.filter(p => /[ぁ-んァ-ヶ一-龠]/.test(p)).join('\n\n') || paragrafos.join('\n\n');
  const features = [...txt.matchAll(/[–-]\s*([^<\n]+?)\s*(?:<br|<\/li)/g)].map(m => limpar(m[1]).replace(/:$/, ''))
    .filter(Boolean).map(t => ({ ja: t, pt: '' }));

  return { nameJa, discontinued: false, sizes, colors, features, description, videos: videos(h) };
}
