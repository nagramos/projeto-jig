// Títulos e descrições das páginas de marca e de jig, escritos para o que as pessoas digitam no Google
// ("jig Major Craft", "Jigpara Short cores e pesos"). Só dados reais do catálogo; nada inventado.
import { pesos, textoPesos, nomePais, totalCores } from './dados.js';

/** Corta em até `max` caracteres, no fim de uma palavra, sem deixar o texto pendurado. */
export function cortar(texto, max = 155) {
  const t = texto.replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const c = t.slice(0, max - 1);
  return c.slice(0, c.lastIndexOf(' ')).replace(/[,;:(\s]+$/, '') + '…';
}
const temMarca = (nome, marca) => nome.toLowerCase().includes(marca.toLowerCase());

export function tituloFab(fab, lang = 'pt') {
  const e = fab.editorial?.meta?.[lang === 'en' ? 'en' : 'pt']?.title; if (e) return e;
  return lang === 'en' ? `${fab.name} jigs: models, weights and colors` : `Jigs ${fab.name}: modelos, pesos e cores`;
}
// O título da ficha leva o nome e a marca e, se couber, o que a página traz. O Google corta por volta de 60 caracteres e o site
// acrescenta " · Jigpedia" (11), então o texto aqui tem até 54: tenta a versão completa, depois duas mais curtas e, por último, só o nome.
const TITULO_MAX = 54;
export function tituloJig(jig, fab, lang = 'pt') {
  const nome = temMarca(jig.name, fab.name) ? jig.name : `${jig.name} ${fab.name}`;
  const comMedidas = (jig.sizes || []).some(s => s.lengthMm); // só promete "medidas" se a ficha mostra comprimento
  const versoes = lang === 'en'
    ? [...(comMedidas ? [`${nome}: weights, colors and sizes`] : []), `${nome}: weights and colors`, `${nome}: weights`]
    : [...(comMedidas ? [`${nome}: pesos, cores e medidas`] : []), `${nome}: pesos e cores`, `${nome}: pesos`];
  return versoes.find(v => v.length <= TITULO_MAX) || nome;
}

export function descricaoFab(fab, jigsFab, lang = 'pt') {
  const e = fab.editorial?.meta?.[lang === 'en' ? 'en' : 'pt']?.description; if (e) return e;
  const n = jigsFab.length;
  const cores = totalCores(jigsFab);
  const pais = nomePais(fab.country, lang);
  const todos = [...new Set(jigsFab.flatMap(pesos))].sort((a, b) => a - b);
  const faixa = todos.length ? (todos.length === 1 ? textoPesos(todos, lang) : `${textoPesos([todos[0]], lang).replace(' g', '')}–${textoPesos([todos.at(-1)], lang)}`) : '';
  const top = [...jigsFab].sort((a, b) => (b.colors?.length || 0) - (a.colors?.length || 0)).slice(0, 3).map(j => j.name);
  const lista = top.length > 1 ? `${top.slice(0, -1).join(', ')} ${lang === 'en' ? 'and' : 'e'} ${top.at(-1)}` : top.join('');
  if (lang === 'en') {
    return cortar(`${fab.name}${pais ? ` (${pais})` : ''}: ${n} ${n === 1 ? 'jig' : 'jigs'}${faixa ? ` from ${faixa}` : ''}${cores ? `, ${cores} colors` : ''}, with photos and sizes.${lista ? ` Models: ${lista}.` : ''} On Jigpedia.`);
  }
  return cortar(`${fab.name}${pais ? ` (${pais})` : ''}: ${n} ${n === 1 ? 'jig' : 'jigs'}${faixa ? ` de ${faixa}` : ''}${cores ? `, ${cores} cores` : ''}, com fotos e medidas.${lista ? ` Modelos: ${lista}.` : ''} Na Jigpedia.`);
}

export function descricaoJig(jig, fab, lang = 'pt') {
  const cores = jig.colors || [];
  const pesosTxt = textoPesos(pesos(jig), lang);
  const comps = [...new Set((jig.sizes || []).filter(s => s.lengthMm).map(s => s.lengthMm))];
  const jan = cores.some(c => c.jan?.length);
  const pais = nomePais(fab.country, lang);
  if (lang === 'en') {
    return cortar(`Metal jig ${jig.name} by ${fab.name}${pais ? ` (${pais})` : ''}: ${pesosTxt || 'weights to be added'}${comps.length ? `, ${comps.slice(0, 3).join(' / ')} mm` : ''}${cores.length ? `, ${cores.length} ${cores.length === 1 ? 'color' : 'colors'}` : ''}. Photos, ${jan ? 'JAN codes, ' : ''}sizes and the maker's link on Jigpedia.`);
  }
  return cortar(`Metal jig ${jig.name} (${fab.name}${pais ? `, ${pais}` : ''}): ${pesosTxt || 'pesos a cadastrar'}${comps.length ? `, ${comps.slice(0, 3).join(' / ')} mm` : ''}${cores.length ? `, ${cores.length} ${cores.length === 1 ? 'cor' : 'cores'}` : ''}. Fotos, ${jan ? 'códigos JAN, ' : ''}medidas e link do fabricante na Jigpedia.`);
}

/** JAN por peso: se a lista tem o mesmo tamanho que os pesos da cor, cada código vai para o seu peso; senão só a lista. */
export function janDaCor(cor, lang = 'pt') {
  const lista = (cor.jan || []).filter(Boolean);
  if (!lista.length) return [];
  const pw = cor.weightsG || [];
  return lista.map((codigo, i) => ({ codigo, peso: pw.length === lista.length ? pw[i] : null }));
}
