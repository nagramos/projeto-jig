// Leitor da Megabass (www.megabass.co.jp/site/products/<modelo>/)
//  - SPEC: <dl> com linhas dt/dd ("Type" = "20g : ￥900 30g : ￥950", "Length" = "95mm", ...)
//  - COLOR VARIATION: .page_products__variation__block (foto grande no href, nome em inglês)
//  - TECHNOLOGY: títulos dos destaques
import { limpar, semScripts, numero, pesos, videos, montarTamanhos, montarCores } from '../lib/html.js';

export function lerPagina(html) {
  const h = semScripts(html);
  const nameJa = limpar((h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1]) || null;

  const linhas = [...h.matchAll(/<dt class="page_products__spec__table__th">([\s\S]*?)<\/dt>\s*<dd class="page_products__spec__table__td">([\s\S]*?)<\/dd>/g)]
    .map(m => ({ k: limpar(m[1]), v: m[2].split(/<br\s*\/?>/i).map(limpar).filter(Boolean) }));
  const tam = new Map();
  for (const l of linhas) {
    for (const parte of l.v) {
      const w = pesos(parte)[0];
      if (w == null) continue;
      const t = tam.get(w) || { weightG: w };
      const preco = parte.match(/[¥￥]\s*([\d,]+)/);
      if (preco) t.priceJpy = numero(preco[1]);
      const mm = parte.match(/(\d+(?:\.\d+)?)\s*mm/i);
      if (mm) t.lengthMm = parseFloat(mm[1]);
      tam.set(w, t);
    }
  }
  // comprimento único ("Length: 95mm") quando há um peso só
  const lLen = linhas.find(l => /length|全長/i.test(l.k));
  if (lLen && tam.size === 1) { const t = [...tam.values()][0]; t.lengthMm ??= numero(lLen.v.join(' ')); }
  const sizes = montarTamanhos([...tam.values()]);

  const itens = [...h.matchAll(/<a class="page_products__variation__block[^"]*" href="([^"]+)"[\s\S]*?<span class="page_products__variation__block__title">([\s\S]*?)<\/span>/g)]
    .map(m => {
      const nome = limpar(m[2]);
      return { nameJa: nome, name: nome.toLowerCase().replace(/\b\w/g, x => x.toUpperCase()), image: m[1] };
    });
  const colors = montarCores(itens, sizes.map(s => s.weightG));

  const features = [...h.matchAll(/<h3 class="page_products__technology__block__title">([\s\S]*?)<\/h3>/g)]
    .map(m => limpar(m[1])).filter(Boolean).map(ja => ({ ja, pt: '' }));
  const iMovie = h.indexOf('MOVIES');
  const description = [...h.slice(0, iMovie > 0 ? iMovie : undefined).matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)].map(m => limpar(m[1]))
    .filter(t => t.length > 40 && /[ぁ-んァ-ヶ一-龠]/.test(t)).slice(0, 4).join('\n\n');

  return { nameJa, discontinued: false, sizes, colors, features, description, videos: videos(h) };
}
