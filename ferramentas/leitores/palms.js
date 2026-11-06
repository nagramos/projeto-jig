// Leitor da Palms (www.palmsjapan.com/lure/products/<modelo>)
//  - tabela .spec: 1 linha por peso (código | "Body weight 30g" | 95mm | 8色 | Hook | 本体価格 ¥990)
//  - COLOR VARIATION: div.inner com foto (title = nome) e código da cor
//  - Feature: títulos h3; texto de apresentação em <p>
import { limpar, semScripts, numero, pesos, tabelas, videos, montarTamanhos, montarCores } from '../lib/html.js';

export function lerPagina(html) {
  const h = semScripts(html);
  const titulo = limpar((h.match(/<title>([\s\S]*?)<\/title>/) || [])[1]);
  const nameJa = (titulo.split('|')[0].split(' / ')[1] || '').trim() || null;

  const linhas = tabelas(h).flatMap(t => [t.cab, ...t.linhas]);
  const sizes = montarTamanhos(linhas.map(l => {
    const celPeso = l.find(c => pesos(c).length);
    if (!celPeso) return {};
    const mm = l.find(c => /^\d+(?:\.\d+)?\s*mm$/i.test(c));
    const preco = l.find(c => /[¥￥]/.test(c));
    return { weightG: pesos(celPeso)[0], lengthMm: mm ? numero(mm) : null, priceJpy: preco ? numero(preco.split(/[¥￥]/)[1]) : null };
  }));

  const iCor = h.search(/<div class="color">/);
  const blocoCor = iCor >= 0 ? h.slice(iCor, h.indexOf('class="pan"', iCor) > 0 ? h.indexOf('class="pan"', iCor) : undefined) : '';
  const itens = [...blocoCor.matchAll(/<a href="([^"]+)"[^>]*title="([^"]*)"[^>]*>[\s\S]*?<p>([\s\S]*?)<\/p>/g)].map(m => {
    const linhasP = m[3].split(/<br\s*\/?>/i).map(limpar).filter(Boolean);
    return {
      nameJa: limpar(m[2]) || linhasP[0],
      code: linhasP.length > 1 ? linhasP.at(-1) : undefined,
      image: m[1],
    };
  });
  const colors = montarCores(itens, sizes.map(s => s.weightG));

  const iFeat = h.indexOf('id="feature"');
  const iMovie = h.indexOf('id="movie"');
  const blocoFeat = iFeat >= 0 ? h.slice(iFeat, iMovie > iFeat ? iMovie : iCor > iFeat ? iCor : undefined) : '';
  const features = [...blocoFeat.matchAll(/<h3>([\s\S]*?)<\/h3>/g)].map(m => limpar(m[1])).filter(Boolean).map(ja => ({ ja, pt: '' }));
  const antesSpec = h.slice(0, Math.max(h.indexOf('id="spec"'), 0) || undefined);
  const description = [...antesSpec.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)].map(m => limpar(m[1]))
    .filter(t => t.length > 40 && !/Copyright|cookie/i.test(t)).join('\n\n');

  return { nameJa, discontinued: false, sizes, colors, features, description, videos: videos(h) };
}
