// Comparador de 2 jigs (/comparar/?a=&b=): dados compactos lidos no navegador. A página tem noindex e fica fora do sitemap.
import { jigs, fabricante, urlJig, pesos, textoPesos, nomePais, ehVertical } from './dados.js';
import { numL } from './i18n.js';

const TIPO = {
  'metal-jig': { pt: 'Metal jig', en: 'Metal jig', ja: 'メタルジグ' },
  'jig-hibrido': { pt: 'Jig híbrido', en: 'Hybrid jig', ja: 'ハイブリッドジグ' },
  'tai-rubber': { pt: 'Tai rubber', en: 'Tai rubber', ja: 'タイラバ' },
  'vib': { pt: 'Vibração (VIB)', en: 'Vibration (VIB)', ja: 'バイブレーション' },
  'jig-head': { pt: 'Jig head', en: 'Jig head', ja: 'ジグヘッド' },
};

function faixaMm(j, lang) {
  const l = [...new Set((j.sizes || []).map(s => s.lengthMm).filter(Boolean))].sort((a, b) => a - b);
  if (!l.length) return '';
  return l.length === 1 ? `${numL(l[0], lang)} mm` : `${numL(l[0], lang)}–${numL(l.at(-1), lang)} mm`;
}

export function dadosComparar(lang = 'pt') {
  return jigs.map(j => {
    const f = fabricante(j.manufacturer);
    return {
      d: j.id, u: urlJig(j, lang), n: j.name, m: f?.name || '', p: f?.country ? nomePais(f.country, lang) : '',
      i: j.images?.main || '', w: textoPesos(pesos(j), lang), q: pesos(j).length, l: faixaMm(j, lang), c: j.colors?.length || 0,
      t: TIPO[j.category]?.[lang] || TIPO[j.category]?.pt || '', v: ehVertical(j) ? 1 : 0, o: j.discontinued ? 1 : 0, s: j.series || '',
    };
  });
}
