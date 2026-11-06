// Leitor da Jackson (jackson.jp/products/<modelo>)
//  - 製品紹介 (About): texto de apresentação
//  - 製品ラインナップ (Lineup): .photoBox com foto e "CIW イワシ (7gの規格無し)"
//  - 製品仕様 (Spec): tabela Weight | Size | Hook | 価格(税込)
import { limpar, semScripts, numero, pesos, tabelas, videos, montarTamanhos, montarCores } from '../lib/html.js';

export function lerPagina(html) {
  const h = semScripts(html);
  const nameJa = limpar((h.match(/<section class="pageTitle">[\s\S]*?<span class="en">[\s\S]*?<\/span>([\s\S]*?)<\/h3>/) || [])[1]) || null;

  const ePeso = c => /weig|ウエイト|ウェイト|重さ/i.test(c);
  const linhas = tabelas(h).filter(t => t.cab.some(ePeso));
  const sizes = montarTamanhos(linhas.flatMap(t => {
    const iPeso = t.cab.findIndex(ePeso);
    const iMm = t.cab.findIndex(c => /size|length|全長|サイズ/i.test(c));
    const iPreco = t.cab.findIndex(c => /価格|price/i.test(c));
    return t.linhas.map(l => ({
      weightG: pesos(l[iPeso])[0] ?? null,
      lengthMm: iMm >= 0 && /mm/i.test(l[iMm]) ? numero(l[iMm]) : null,
      priceJpy: iPreco >= 0 ? numero(l[iPreco]) : null,
    }));
  }));
  const todos = sizes.map(s => s.weightG);

  const itens = [...h.matchAll(/<div class="photoBox"><img[^>]+src="([^"]+)"[\s\S]*?<span class="name[^"]*">([\s\S]*?)<\/span>/g)].map(m => {
    let nome = limpar(m[2]);
    // "(7gの規格無し)" = não existe em 7 g
    const sem = [...nome.matchAll(/[(（]([^)）]*?)の?規格無し[)）]/g)].flatMap(x => pesos(x[1]));
    nome = nome.replace(/[(（][^)）]*規格無し[)）]/g, '').trim();
    const cod = (nome.match(/^([A-Z0-9]{2,6})\s+/) || [])[1];
    return {
      code: cod,
      nameJa: cod ? nome.slice(cod.length).trim() : nome,
      weightsG: sem.length ? todos.filter(w => !sem.includes(w)) : [],
      image: m[1],
      isNew: /NEW/i.test(nome),
    };
  });
  const colors = montarCores(itens, todos);

  const iAbout = h.indexOf('製品紹介'), iLineup = h.indexOf('製品ラインナップ');
  const description = iAbout >= 0 ? limpar(h.slice(iAbout + 4, iLineup > iAbout ? iLineup : undefined)).replace(/\s*Lineup\s*$/i, '') : '';

  return { nameJa, discontinued: false, sizes, colors, features: [], description, videos: videos(h) };
}
