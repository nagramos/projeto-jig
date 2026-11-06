// Leitor da Owner / Cultiva, linha 撃投 GEKITO (www.gekito.com/<modelo>/)
// A página traz uma ficha em tabela de 2 colunas:
//   サイズ: 30g、40g、60g
//   カラーリスト: 30g・・・01ピンク、02ネイビー… 40g・・・01ピンク…   (cores por grupo de peso)
//   コンセプト: texto
// e uma imagem só com todas as cores ("*_color.jpg"), que entra como galeria.
import { semScripts, pesos, tabelas, videos, montarTamanhos, montarCores } from '../lib/html.js';

export function lerPagina(html) {
  const h = semScripts(html);
  const ficha = new Map(tabelas(h).flatMap(t => [t.cab, ...t.linhas]).filter(l => l.length >= 2).map(l => [l[0].replace(/[:：]\s*$/, ''), l.slice(1).join(' ')]));
  const listaPesos = pesos(ficha.get('サイズ') || '');
  const sizes = montarTamanhos(listaPesos.map(w => ({ weightG: w })));

  // "30g・・・01ピンク、02ネイビー 40g、60g...01ピンク、..." -> grupos de pesos + cores
  const lista = ficha.get('カラーリスト') || '';
  const partes = lista.split(/((?:\d+(?:\.\d+)?g[、,・\s]*)+)(?:・・・|\.\.\.|…)/).map(s => s.trim());
  const porCodigo = new Map();
  for (let i = 1; i < partes.length; i += 2) {
    const ws = pesos(partes[i]);
    for (const c of (partes[i + 1] || '').split(/[、,]/).map(x => x.trim()).filter(Boolean)) {
      const m = c.match(/^(\d{1,3}[A-Z]?)\s*(.+)$/);
      const it = { code: m ? m[1] : undefined, nameJa: m ? m[2] : c, weightsG: ws };
      const k = (it.code || '') + '|' + it.nameJa;
      const a = porCodigo.get(k);
      if (a) a.weightsG = [...new Set([...a.weightsG, ...ws])]; else porCodigo.set(k, it);
    }
  }
  const colors = montarCores([...porCodigo.values()], listaPesos);

  const galeria = [...new Set([...h.matchAll(/data-large="([^"]+_color\d*\.(?:jpe?g|png))"/gi)].map(m => m[1]))];

  return {
    nameJa: null,
    discontinued: false,
    sizes,
    colors,
    galeria,
    features: [],
    description: ficha.get('コンセプト') || '',
    videos: videos(h),
  };
}
