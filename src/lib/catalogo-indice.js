// Índice compacto do catálogo (/jigs/indice.json e /en/jigs/indice.json).
// Carregado sob demanda pelo Catálogo (/jigs/) e pela busca com autocomplete da Home,
// evitando embutir ~450 KB de JSON inline no HTML de cada página.
import { jigs, fabricantes, fabricante, urlJig, urlFab, nomePais, pesos, faixaPesos, faixasDoJig, ehVertical, atualizadoEm, totalJigsMarca } from './dados.js';
import { norm, camposBusca } from './busca.js';
import { termosCor } from './cores.js';

const ehTG = j => /\btg\b|tungst[eê]n|タングステン/i.test(`${j.name || ''} ${j.nameJa || ''} ${j.series || ''}`);

// Mapa jig.id -> lista de slugs de termos de cor presentes no modelo
const coresPorJig = (() => {
  const m = new Map();
  for (const t of termosCor) {
    if (!t.fotos.length) continue;
    for (const it of t.itens) {
      let s = m.get(it.jig.id);
      if (!s) { s = new Set(); m.set(it.jig.id, s); }
      s.add(t.slug);
    }
  }
  return m;
})();

export function gerarIndiceCatalogo(lang = 'pt') {
  const marcas = Object.fromEntries(fabricantes.map(f => [f.id, norm([f.name, f.nameJa].filter(Boolean).join(' '))]));
  const fabsInfo = Object.fromEntries(fabricantes.map(f => [f.id, {
    n: f.name,
    ja: f.nameJa || '',
    l: f.logo || '',
    dk: f.logoBg === 'dark' ? 1 : 0,
    p: f.country || '',
    pn: nomePais(f.country, lang),
    u: urlFab(f, lang),
    t: totalJigsMarca(f),
    ed: f.editorial ? 1 : 0,
  }]));
  const itens = jigs.map(j => {
    const fab = fabricante(j.manufacturer);
    const ps = pesos(j);
    const cr = coresPorJig.get(j.id);
    return {
      d: j.id,
      u: urlJig(j, lang),
      n: j.name,
      m: fab?.name || '',
      f: j.manufacturer,
      g: [j.manufacturer, fab?.parent].filter(Boolean).join(' '),
      p: fab?.country || '',
      x: faixasDoJig(j).join(' '),
      e: ps.filter(Number.isInteger).map(w => `${w}-g`).join(' '),
      ...camposBusca(j, fab),
      i: j.images?.main || '',
      w: faixaPesos(ps, lang),
      wm: ps.length ? ps[0] : 99999,
      c: j.colors?.length || 0,
      o: j.discontinued ? 1 : 0,
      v: ehVertical(j) ? 1 : 0,
      tg: ehTG(j) ? 1 : 0,
      vd: j.videos?.length ? 1 : 0,
      cr: cr ? [...cr].join(' ') : '',
      dt: atualizadoEm(j),
    };
  });
  return { marcas, fabsInfo, itens };
}
