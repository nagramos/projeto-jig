// Leitor da Beat (beat-jig.com/<modelo>/)
//  - grade de fotos das cores (.vcex-image-grid-entry-figure); o nome vem na legenda
//    (figcaption), mas várias páginas não têm legenda: aí a cor fica "カラー N" para conferir
//  - tabela Spec / Price: サイズ | ボディー寸法(mm) | 価格(税別)
import { limpar, semScripts, numero, pesos, tabelas, videos, montarTamanhos, montarCores } from '../lib/html.js';

export function lerPagina(html) {
  const h = semScripts(html);
  const nameJa = limpar((h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1]) || null;

  const sizes = montarTamanhos(tabelas(h).filter(t => /サイズ|重さ|ウエイト/.test(t.cab[0] || '')).flatMap(t => {
    const iMm = t.cab.findIndex(c => /寸法|全長|mm/i.test(c));
    const iPreco = t.cab.findIndex(c => /価格/.test(c));
    return t.linhas.map(l => ({ weightG: pesos(l[0])[0] ?? null, lengthMm: iMm >= 0 ? numero(l[iMm]) : null, priceJpy: iPreco >= 0 ? numero(l[iPreco]) : null }));
  }));

  const figs = [...h.matchAll(/<figure class="vcex-image-grid-entry-figure[\s\S]*?<\/figure>/g)].map(m => m[0]);
  const itens = figs.map((f, i) => {
    const legenda = limpar((f.match(/<figcaption[^>]*>([\s\S]*?)<\/figcaption>/) || [])[1]);
    const src = (f.match(/<img[^>]+src="([^"]+)"/) || [])[1] || null;
    // foto grande no lugar da miniatura ("-232x116.webp" -> ".webp")
    const grande = src ? src.replace(/-\d+x\d+(\.\w+)$/, '$1') : null;
    const n = String(i + 1).padStart(2, '0');
    return { code: n, nameJa: legenda || `カラー${n}`, name: legenda ? undefined : `Color ${n}`, image: grande };
  });
  const colors = montarCores(itens, sizes.map(s => s.weightG));

  const iSpec = h.search(/Spec \/ Price|<table/);
  const corpo = h.slice(0, iSpec > 0 ? iSpec : undefined);
  const chamada = limpar((corpo.match(/<h2 class="wp-block-heading">([\s\S]*?)<\/h2>/) || [])[1]);
  const textos = [...corpo.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)].map(m => limpar(m[1])).filter(t => t.length > 30 && /[ぁ-んァ-ヶ一-龠]/.test(t));
  const description = [chamada, ...textos].filter(Boolean).join('\n\n');

  return { nameJa, discontinued: false, sizes, colors, features: [], description, videos: videos(h) };
}
