// Leitor da Hayabusa (www.hayabusa.co.jp/hayabusa/products/<id>/index.html)
//  - tabela: 重さ | No | カラー | メーカー希望小売価格(税込) | JAN (1 linha por peso e cor)
//  - fotos no slider: "<品番>_<No>.png" com a legenda "1.リアル魚鱗..."
//  - texto: .contentText01 e destaques em .text
import { limpar, semScripts, numero, tabelas, videos, montarTamanhos, montarCores } from '../lib/html.js';

export function lerPagina(html) {
  const h = semScripts(html);
  const tab = tabelas(h).filter(t => t.cab.includes('カラー') && t.cab.some(c => /重さ|重量|ウエイト/.test(c)));
  const tamanhos = [], itens = [];
  for (const t of tab) {
    const col = re => t.cab.findIndex(c => re.test(c));
    const iPeso = col(/重さ|重量|ウエイト/), iNo = col(/^No/i), iCor = col(/^カラー$/), iPreco = col(/価格/), iJan = col(/JAN/), iMm = col(/全長|サイズ/);
    for (const l of t.linhas) {
      const w = numero(l[iPeso]);
      tamanhos.push({ weightG: w, priceJpy: iPreco >= 0 && /\d/.test(l[iPreco]) ? parseInt(l[iPreco].replace(/\D/g, ''), 10) : null, lengthMm: iMm >= 0 ? numero(l[iMm]) : null });
      itens.push({ code: iNo >= 0 ? l[iNo] : undefined, nameJa: l[iCor], weightsG: w != null ? [w] : [], jan: iJan >= 0 && l[iJan] ? [l[iJan]] : [] });
    }
  }
  const sizes = montarTamanhos(tamanhos);

  // fotos do slider: legenda "1.nome" ou "3,nome"
  const fotos = new Map();
  for (const m of h.matchAll(/<img src="([^"]+)" alt="(\d+)[.,．、]\s*[^"]*"/g)) if (!fotos.has(m[2])) fotos.set(m[2], m[1]);
  for (const it of itens) it.image = fotos.get(String(numero(it.code))) || null;
  // tabela vazia no site: as cores saem das legendas das fotos ("1.ケイムラブルーイワシ")
  if (!itens.length) {
    for (const m of h.matchAll(/<img src="([^"]+)" alt="(\d+)[.,．、]\s*([^"]+)"/g)) {
      if (!itens.some(it => it.code === m[2])) itens.push({ code: m[2], nameJa: limpar(m[3]), image: m[1], weightsG: [] });
    }
  }
  const colors = montarCores(itens, sizes.map(s => s.weightG)).map(c => ({ ...c, code: String(c.code).padStart(2, '0') }));

  const description = [...h.matchAll(/class="contentText01"[^>]*>([\s\S]*?)<\/(?:p|div)>/g)].map(m => limpar(m[1])).filter(Boolean).join('\n\n');
  const features = [...h.matchAll(/<p class="text">([\s\S]*?)<\/p>/g)].map(m => limpar(m[1])).filter(t => t.length > 10).map(ja => ({ ja, pt: '' }));

  return { nameJa: null, discontinued: false, sizes, colors, features, description, videos: videos(h) };
}
