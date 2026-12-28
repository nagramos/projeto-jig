// Página Favoritos: dados compactos dos jigs, buscados no navegador só quando a pessoa tem jigs salvos.
import { jigs, fabricante, urlJig, pesos, faixaPesos } from './dados.js';
import { JIGS_A_VENDA } from './recursos.js';
import { urlVendaDoJig } from './japao.js';
import { rota } from './i18n.js';

export function dadosFavoritosJigs(lang = 'pt') {
  return jigs.map(j => ({
    d: j.id, u: urlJig(j, lang), n: j.name, m: fabricante(j.manufacturer)?.name || '',
    i: j.images?.main || '', w: faixaPesos(pesos(j), lang), c: j.colors?.length || 0, o: j.discontinued ? 1 : 0,
    // v: página de anúncios no Japão já com este jig escolhido (só marcas japonesas e com a venda ligada)
    ...(JIGS_A_VENDA && fabricante(j.manufacturer)?.country === 'JP' ? { v: urlVendaDoJig(rota(lang, '/jigs-a-venda/'), j) } : {}),
  }));
}
