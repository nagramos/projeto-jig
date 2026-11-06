// Leitor da Nature Boys (www.e-natureboys.com/lure/<modelo>)
//  - tabela "deitada": Weight/重量 | 210g | 310g ... e 小売価格(税別) | ¥3,300 ...
//  - COLOR LINEUP: 1 foto por cor (carregamento tardio: data-src); o código oficial vem no
//    nome do arquivo ("DR-01K.jpg") e o nome da cor só aparece escrito na imagem,
//    então a cor fica com o código como nome, para conferir
import { limpar, semScripts, numero, pesos, tabelas, videos, montarTamanhos, montarCores } from '../lib/html.js';

export function lerPagina(html) {
  const h = semScripts(html).replace(/<noscript>[\s\S]*?<\/noscript>/g, '');
  const nameJa = null;

  const tamanhos = [];
  for (const t of tabelas(h)) {
    const linhas = [t.cab, ...t.linhas];
    const lPeso = linhas.find(l => /weight|重量|重さ/i.test(l[0] || ''));
    if (!lPeso) continue;
    const lMm = linhas.find(l => /length|全長|サイズ/i.test(l[0] || ''));
    const lPreco = linhas.find(l => /価格|price/i.test(l[0] || ''));
    lPeso.slice(1).forEach((c, i) => tamanhos.push({ weightG: pesos(c)[0] ?? numero(c), lengthMm: lMm ? numero(lMm[i + 1]) : null, priceJpy: lPreco ? numero(lPreco[i + 1]) : null }));
  }
  const sizes = montarTamanhos(tamanhos);

  const iCor = h.search(/COLOR LINEUP|カラーラインナップ/);
  const fimCor = iCor >= 0 ? h.slice(iCor + 20).search(/<h2/) : -1;
  const blocoCor = iCor >= 0 ? h.slice(iCor, fimCor > 0 ? iCor + 20 + fimCor : undefined) : '';
  const itens = [...blocoCor.matchAll(/<img[^>]+data-src="([^"]+\.(?:jpe?g|png|webp)(?:\?[^"]*)?)"/gi)].map(m => {
    const arq = decodeURIComponent(m[1].split('/').pop()).replace(/\.\w+$/, '').replace(/-\d+x\d+$/, '');
    return { code: arq, nameJa: arq, name: arq, image: m[1].startsWith('//') ? 'https:' + m[1] : m[1] };
  });
  const colors = montarCores(itens, sizes.map(s => s.weightG));

  const corpo = iCor > 0 ? h.slice(0, iCor) : h;
  const features = [...corpo.matchAll(/<h4 class="wp-block-heading">([\s\S]*?)<\/h4>/g)].map(m => limpar(m[1])).filter(Boolean).map(ja => ({ ja, pt: '' }));
  const description = [...corpo.matchAll(/<p class="wp-block-paragraph">([\s\S]*?)<\/p>/g)].map(m => limpar(m[1])).filter(t => t.length > 30).join('\n\n');

  return { nameJa, discontinued: false, sizes, colors, features, description, videos: videos(h) };
}
