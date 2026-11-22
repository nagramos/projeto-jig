// Página Favoritos: dados compactos dos jigs, buscados no navegador só quando a pessoa tem jigs salvos.
import { jigs, fabricante, urlJig, pesos, faixaPesos } from './dados.js';

export function dadosFavoritosJigs(lang = 'pt') {
  return jigs.map(j => ({
    d: j.id, u: urlJig(j, lang), n: j.name, m: fabricante(j.manufacturer)?.name || '',
    i: j.images?.main || '', w: faixaPesos(pesos(j), lang), c: j.colors?.length || 0, o: j.discontinued ? 1 : 0,
  }));
}
