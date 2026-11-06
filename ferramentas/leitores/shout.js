// Leitor da Shout (shout-net.com/products/<modelo>/)
//  - tabela "deitada": linhas 品番 | 重さ (pesos) | 全長 | 希望小売価格 e depois 1 linha por cor
//    ("#24(S) ゼブラグロー" | código | código ...; vazio ou "-" = não existe naquele peso)
//  - fotos: <img> seguida da legenda "#24(ゼブラグロー)"
import { limpar, semScripts, numero, pesos, tabelas, videos, montarTamanhos, montarCores } from '../lib/html.js';

export function lerPagina(html) {
  const h = semScripts(html);
  const titulo = limpar((h.match(/<title>([\s\S]*?)<\/title>/) || [])[1]);
  const nameJa = titulo.split(/\s+-\s+/)[0].trim() || null;

  const todas = tabelas(h).map(t => [t.cab, ...t.linhas]);
  const tamanhos = [], itens = [];
  for (const linhas of todas) {
    const lPeso = linhas.find(l => /重さ|重量|ウエイト|WEIGHT/i.test(l[0] || ''));
    if (!lPeso) continue;
    const ws = lPeso.slice(1).map(c => pesos(c)[0] ?? numero(c));
    const lMm = linhas.find(l => /全長|長さ|サイズ|LENGTH/i.test(l[0] || ''));
    const lPreco = linhas.find(l => /価格|PRICE/i.test(l[0] || ''));
    const fatorMm = lMm && /cm/i.test(lMm.join(' ')) ? 10 : 1; // "全長(cm)" ou "23cm"
    ws.forEach((w, i) => tamanhos.push({ weightG: w, lengthMm: lMm && numero(lMm[i + 1]) != null ? numero(lMm[i + 1]) * fatorMm : null, priceJpy: lPreco ? numero(lPreco[i + 1]) : null }));
    for (const l of linhas) {
      const m = (l[0] || '').match(/^(?:NEW\s*)?#\s*(\d+[A-Z]?)\s*(?:\(([A-Z]+)\))?\s*(.*)$/i);
      if (!m) continue;
      itens.push({
        code: m[1],
        nameJa: m[3].trim() || m[1],
        isNew: /^NEW/i.test(l[0]),
        weightsG: ws.filter((w, i) => w != null && l[i + 1] && !/^[-ー－‐]$/.test(l[i + 1])),
      });
    }
  }
  const sizes = montarTamanhos(tamanhos);

  // fotos: "<img src=...> #24(ゼブラグロー)"
  const fotos = new Map();
  for (const m of h.matchAll(/<img[^>]+src="([^"]+)"[^>]*>(?:\s*<\/?[a-z][^>]*>)*\s*(?:NEW\s*)?#\s*(\d+[A-Z]?)(?![0-9])/gi)) {
    if (!fotos.has(m[2])) fotos.set(m[2], m[1]);
  }
  for (const it of itens) it.image = fotos.get(it.code) || null;
  // sem tabela de cores: usa as legendas das fotos
  if (!itens.length) {
    for (const m of h.matchAll(/<img[^>]+src="([^"]+)"[^>]*>(?:\s*<\/?[a-z][^>]*>)*\s*(?:NEW\s*)?#\s*(\d+[A-Z]?)\s*[(（]?([^)）<]+)/gi)) {
      itens.push({ code: m[2], nameJa: limpar(m[3]), image: m[1] });
    }
  }
  const colors = montarCores(itens, sizes.map(s => s.weightG));

  const iTab = h.indexOf('<table');
  const description = [...(iTab > 0 ? h.slice(0, iTab) : h).matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)].map(m => limpar(m[1]))
    .filter(t => t.length > 40 && /[ぁ-んァ-ヶ一-龠]/.test(t)).slice(0, 4).join('\n\n');

  return { nameJa, discontinued: false, sizes, colors, features: [], description, videos: videos(h) };
}
