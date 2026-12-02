// Títulos e descrições das páginas de marca e de jig, escritos para o que as pessoas digitam no Google
// ("jig Major Craft", "Jigpara Short cores e pesos"). Só dados reais do catálogo; nada inventado.
import { pesos, textoPesos, faixaOz, nomePais, totalCores, ehVertical, ehTG } from './dados.js';

/** Corta em até `max` caracteres, no fim de uma palavra (ou sem espaços no japonês), sem deixar o texto pendurado. */
export function cortar(texto, max = 155) {
  const t = texto.replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const c = t.slice(0, max - 1);
  const sp = c.lastIndexOf(' ');
  return (sp > max * 0.5 ? c.slice(0, sp) : c).replace(/[,;:(\s、。・]+$/, '') + '…';
}
const temMarca = (nome, marca) => nome.toLowerCase().includes(marca.toLowerCase());

/** Termo principal em inglês conforme a classificação real do modelo no catálogo. */
function tipoEn(jig, nome) {
  const tg = ehTG(jig), vert = ehVertical(jig);
  const temJig = /\bjig\b/i.test(nome);
  if (tg && vert) return 'tungsten slow pitch jig';
  if (tg) return /tungsten/i.test(nome) ? (temJig ? '' : 'metal jig') : (temJig ? 'tungsten' : 'tungsten jig');
  if (vert) return /slow\s*pitch|vertical/i.test(nome) ? (temJig ? '' : 'jig') : (temJig ? 'slow pitch' : 'slow pitch jig');
  return temJig ? '' : 'metal jig';
}

export function tituloFab(fab, lang = 'pt') {
  const e = fab.editorial?.meta?.[lang]?.title; if (e) return e;
  if (lang === 'ja') {
    const marca = fab.nameJa && fab.nameJa !== fab.name ? `${fab.nameJa} (${fab.name})` : fab.name;
    const completo = `${marca}のメタルジグ一覧：モデル・重さ・カラー`;
    if (completo.length <= 54) return completo;
    return `${fab.nameJa || fab.name}のメタルジグ一覧：重さ・カラー`;
  }
  return lang === 'en' ? `${fab.name} metal jigs: models, weights & colors` : `Jigs ${fab.name}: modelos, pesos e cores`;
}
// O título da ficha leva o nome e a marca e, se couber, o que a página traz. O Google corta por volta de 60 caracteres e o site
// acrescenta " · Jigpedia" (11), então o texto aqui tem até 54: tenta a versão completa, depois duas mais curtas e, por último, só o nome.
const TITULO_MAX = 54;
export function tituloJig(jig, fab, lang = 'pt') {
  const nome = temMarca(jig.name, fab.name) ? jig.name : `${jig.name} ${fab.name}`;
  const comMedidas = (jig.sizes || []).some(s => s.lengthMm); // só promete "medidas" se a ficha mostra comprimento
  if (lang === 'ja') {
    const marcaJa = fab.nameJa || fab.name;
    const jaTemMarca = n => temMarca(n, fab.name) || (fab.nameJa && n.includes(fab.nameJa));
    const baseDuplo = jig.nameJa && jig.nameJa !== jig.name ? `${jig.nameJa} (${jig.name})` : jig.name;
    const nomeDuplo = jaTemMarca(baseDuplo) ? baseDuplo : `${baseDuplo} ${marcaJa}`;
    const baseSimples = jig.nameJa || jig.name;
    const nomeSimples = jaTemMarca(baseSimples) ? baseSimples : `${baseSimples} ${marcaJa}`;
    const versoes = [
      `${nomeDuplo}：重さ・カラー・スペック`,
      `${nomeDuplo}：重さ・カラー`,
      `${nomeSimples}：重さ・カラー・スペック`,
      `${nomeSimples}：重さ・カラー`,
      nomeDuplo,
      nomeSimples,
    ];
    return versoes.find(v => v.length <= TITULO_MAX) || nomeSimples;
  }
  if (lang === 'en') {
    const tipo = tipoEn(jig, nome);
    const versoes = tipo
      ? [
          ...(comMedidas ? [`${nome} ${tipo}: weights, colors & sizes`] : []),
          `${nome} ${tipo}: weights & colors`,
          `${nome} — ${tipo}`,
          `${nome}: weights & colors`,
          `${nome}: weights`,
        ]
      : [
          ...(comMedidas ? [`${nome}: weights, colors & sizes`] : []),
          `${nome}: weights & colors`,
          `${nome}: weights`,
        ];
    return versoes.find(v => v.length <= TITULO_MAX) || nome;
  }
  const versoes = [...(comMedidas ? [`${nome}: pesos, cores e medidas`] : []), `${nome}: pesos e cores`, `${nome}: pesos`];
  return versoes.find(v => v.length <= TITULO_MAX) || nome;
}

export function descricaoFab(fab, jigsFab, lang = 'pt') {
  const e = fab.editorial?.meta?.[lang]?.description; if (e) return e;
  const n = jigsFab.length;
  const cores = totalCores(jigsFab);
  const pais = nomePais(fab.country, lang);
  const todos = [...new Set(jigsFab.flatMap(pesos))].sort((a, b) => a - b);
  const faixa = todos.length ? (todos.length === 1 ? textoPesos(todos, lang) : `${textoPesos([todos[0]], lang).replace(' g', '')}–${textoPesos([todos.at(-1)], lang)}`) : '';
  if (lang === 'ja') {
    const marca = fab.nameJa && fab.nameJa !== fab.name ? `${fab.nameJa}（${fab.name}）` : fab.name;
    const topJa = [...jigsFab].sort((a, b) => (b.colors?.length || 0) - (a.colors?.length || 0)).slice(0, 3).map(j => j.nameJa || j.name).join('、');
    const temVert = jigsFab.some(ehVertical);
    const temTg = jigsFab.some(ehTG);
    const extras = [temVert && 'スロージギング', temTg && 'タングステン'].filter(Boolean);
    const tipoFab = extras.length ? `（${extras.join('・')}対応）` : '';
    return cortar(`${marca}${pais ? `・${pais}` : ''}のメタルジグ${n}モデル${tipoFab}。${faixa ? `重さ${faixa}` : ''}${cores ? `、全${cores}カラー` : ''}、写真・サイズ・スペック掲載。${topJa ? `代表モデル：${topJa}。` : ''}Jigpedia。`, 125);
  }
  const top = [...jigsFab].sort((a, b) => (b.colors?.length || 0) - (a.colors?.length || 0)).slice(0, 3).map(j => j.name);
  const lista = top.length > 1 ? `${top.slice(0, -1).join(', ')} ${lang === 'en' ? 'and' : 'e'} ${top.at(-1)}` : top.join('');
  if (lang === 'en') {
    const oz = faixaOz(todos);
    const temVert = jigsFab.some(ehVertical);
    const temTg = jigsFab.some(ehTG);
    const extras = [temVert && 'slow pitch', temTg && 'tungsten'].filter(Boolean);
    const tipoFab = extras.length ? ` (${extras.join(' & ')})` : '';
    return cortar(`${fab.name}${pais ? ` (${pais})` : ''}: ${n} ${n === 1 ? 'metal jig' : 'metal jigs'}${tipoFab}${faixa ? ` from ${faixa}${oz ? ` (${oz})` : ''}` : ''}${cores ? `, ${cores} colors` : ''}, photos & sizes.${lista ? ` Models: ${lista}.` : ''} On Jigpedia.`);
  }
  return cortar(`${fab.name}${pais ? ` (${pais})` : ''}: ${n} ${n === 1 ? 'jig' : 'jigs'}${faixa ? ` de ${faixa}` : ''}${cores ? `, ${cores} cores` : ''}, com fotos e medidas.${lista ? ` Modelos: ${lista}.` : ''} Na Jigpedia.`);
}

export function descricaoJig(jig, fab, lang = 'pt') {
  const cores = jig.colors || [];
  const listaPesos = pesos(jig);
  const pesosTxt = textoPesos(listaPesos, lang);
  const comps = [...new Set((jig.sizes || []).filter(s => s.lengthMm).map(s => s.lengthMm))];
  const jan = cores.some(c => c.jan?.length);
  const pais = nomePais(fab.country, lang);
  if (lang === 'ja') {
    const nomeJig = jig.nameJa && jig.nameJa !== jig.name ? `${jig.nameJa}（${jig.name}）` : jig.name;
    const marca = fab.nameJa && fab.nameJa !== fab.name ? `${fab.nameJa}（${fab.name}）` : fab.name;
    const tg = ehTG(jig), vert = ehVertical(jig);
    const prefixo = tg && vert ? 'タングステン・スロージギング用メタルジグ'
      : tg ? 'タングステン（TG）メタルジグ'
      : vert ? 'スロージギング・バーチカル用メタルジグ'
      : 'メタルジグ';
    return cortar(`${marca}の${prefixo}「${nomeJig}」。${pesosTxt ? `重さ${pesosTxt}` : ''}${comps.length ? `、全長${comps.slice(0, 3).join('/')}mm` : ''}${cores.length ? `、全${cores.length}カラー` : ''}。カラー写真・${jan ? 'JANコード・' : ''}スペック一覧をJigpediaで掲載。`, 125);
  }
  if (lang === 'en') {
    const oz = faixaOz(listaPesos);
    const tg = ehTG(jig), vert = ehVertical(jig);
    const prefixo = tg && vert ? 'Tungsten slow pitch metal jig'
      : tg ? 'Tungsten (TG) metal jig'
      : vert ? 'Slow pitch & vertical metal jig'
      : 'Metal jig';
    return cortar(`${prefixo} ${jig.name} by ${fab.name}${pais ? ` (${pais})` : ''}: ${pesosTxt ? `${pesosTxt}${oz ? ` (${oz})` : ''}` : 'weights to be added'}${comps.length ? `, ${comps.slice(0, 3).join(' / ')} mm` : ''}${cores.length ? `, ${cores.length} ${cores.length === 1 ? 'color' : 'colors'}` : ''}. Photos, ${jan ? 'JAN codes, ' : ''}sizes & specs on Jigpedia.`);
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
