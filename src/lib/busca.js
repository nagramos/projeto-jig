// Busca do catálogo (usada pela página /jigs/ no servidor e no navegador, para que todas as buscas do site se comportem igual).
// Compara sem maiúsculas, acentos, hífens ou espaços; cada palavra pode estar em um campo diferente (marca, modelo, nome japonês),
// em qualquer ordem; e a correspondência exata de marca + modelo vem primeiro.

/** minúsculas, sem acento, só letras e números separados por um espaço. Kana, kanji e letras de largura total são preservados. */
export const norm = s => String(s ?? '').normalize('NFKC').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').normalize('NFC')
  .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
export const compacto = s => norm(s).replace(/ /g, '');

/** Campos de busca de um jig: b = texto normalizado de tudo; k = nomes (oficial, japonês, apelidos) sem espaços, separados por "|". */
export function camposBusca(j, fab) {
  const nomes = [j.name, j.nameJa, ...(Array.isArray(j.aliases) ? j.aliases : [])].filter(Boolean);
  return { b: norm([...nomes, fab?.name, fab?.nameJa, j.series].filter(Boolean).join(' ')), k: [...new Set(nomes.map(compacto))].join('|') };
}

/** Pontuação de um jig para a consulta (já separada em palavras); null = não corresponde. mw = palavras da marca (normalizadas). */
export function pontua(palavras, c, mw) {
  if (!palavras.length) return 0;
  const sem = c.b.replace(/ /g, '');
  const soltas = c.b.split(' ');
  // uma letra ou número isolado ("r" em "zeake r sardine") só vale como palavra inteira; senão casaria com qualquer nome que tenha essa letra
  if (!palavras.every(p => /^[a-z0-9]$/.test(p) ? soltas.includes(p) : c.b.includes(p) || sem.includes(p))) return null;
  const pm = mw.split(' ');
  const marca = palavras.filter(p => pm.includes(p)), resto = palavras.filter(p => !pm.includes(p));
  const modelo = resto.join(''), todas = palavras.join('');
  const nomes = c.k.split('|');
  let s = 0;
  if (modelo) {
    if (nomes.includes(modelo) || nomes.includes(todas)) s += 100;
    else if (nomes.some(n => n.startsWith(modelo))) s += 40;
    else if (nomes.some(n => n.includes(modelo))) s += 15;
  }
  if (marca.length) s += 20;
  return s - Math.min(nomes[0]?.length || 0, 40) / 100; // entre iguais, o nome mais curto (a versão base) vem antes da variante
}
