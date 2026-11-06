// Leitor da Deepliner (www.deepliner.com/jig/<modelo>.html)
// Página simples: foto do modelo, ações, texto ("特性") e pesos ("バリエーション ●30g ●40g ...").
// As cores não aparecem nessa página.
import { limpar, numero, pesos, montarTamanhos } from '../lib/html.js';

export function lerPagina(html) {
  const texto = limpar(html.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ''));
  const trecho = (de, ate) => { const i = texto.indexOf(de); if (i < 0) return ''; const j = ate ? texto.indexOf(ate, i + de.length) : -1; return texto.slice(i + de.length, j > 0 ? j : undefined).trim(); };

  const variacao = trecho('バリエーション', '図解') || trecho('バリエーション');
  const sizes = montarTamanhos([...new Set(pesos(variacao))].map(w => ({ weightG: w })));
  const iAcao = texto.lastIndexOf('アクション', texto.indexOf('特性'));
  const acoes = (iAcao >= 0 ? texto.slice(iAcao + 5, texto.indexOf('特性', iAcao)) : '')
    .split(/[■・,、]/).map(s => s.trim()).filter(s => s && s.length < 20 && !/[。、]/.test(s));
  const description = trecho('特性', 'バリエーション');

  // foto do produto: a primeira "_l.jpg" do conteúdo
  const foto = (html.match(/<img[^>]+src="([^"]+_l\.jpe?g)"/i) || [])[1];

  return {
    nameJa: null,
    discontinued: false,
    sizes,
    colors: [],
    galeria: foto ? [foto] : [],
    features: acoes.map(ja => ({ ja, pt: '' })),
    description,
    videos: [],
  };
}
