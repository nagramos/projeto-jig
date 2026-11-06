// Leitor genérico, para sites que seguem o padrão mais comum:
//  - tabelas de especificação (peso, comprimento, preço) em qualquer orientação;
//  - fotos das cores com o nome no alt/title da imagem, no link em volta (title, data-caption)
//    ou numa legenda logo depois (figcaption, strong, p, span);
//  - opcional: tabela "cor x peso" (1ª coluna = cor, demais = pesos) para saber os pesos de cada cor.
// Cada leitor de fabricante chama lerGenerico(html, opções) e ajusta o que precisar.
import { limpar, semScripts, numero, pesos, tabelas, videos, montarTamanhos, montarCores } from './html.js';

const ePeso = c => /重さ|重量|自重|ウエイト|ウェイト|weig|サイズ|size/i.test(c);
const temPeso = c => pesos(c).length > 0 && !/mm|cm/i.test(c.replace(/\d+(?:\.\d+)?\s*g/gi, ''));
const mmDe = c => { const m = String(c).match(/(\d+(?:\.\d+)?)\s*(mm|cm)/i); return m ? parseFloat(m[1]) * (m[2].toLowerCase() === 'cm' ? 10 : 1) : null; };
const precoDe = c => { const m = String(c).replace(/,/g, '').match(/[¥￥]\s*(\d+)|(\d+)\s*円/); return m ? parseInt(m[1] || m[2], 10) : null; };

/** Tamanhos a partir de todas as tabelas da página. */
export function tamanhosDasTabelas(h) {
  const out = [];
  for (const t of tabelas(h)) {
    const linhas = [t.cab, ...t.linhas];
    const celulas = linhas.flat();
    const ws = [...new Set(celulas.filter(temPeso).flatMap(c => pesos(c)))];
    if (!ws.length) continue;
    // tabela de 1 peso só ("全長 12.7cm 自重 100g / 価格 1,300円")
    if (ws.length === 1) {
      // só conta se a tabela também tiver medida ou preço (evita "#1 5g" de tabelas de anzol etc.)
      if (!celulas.some(c => mmDe(c) != null || precoDe(c) != null)) continue;
      out.push({ weightG: ws[0], lengthMm: celulas.map(mmDe).find(x => x != null) ?? null, priceJpy: celulas.map(precoDe).find(x => x != null) ?? null });
      continue;
    }
    // "deitada": 1ª célula é o rótulo do peso e o resto da linha são pesos
    const lPeso = linhas.find(l => ePeso(l[0] || '') && l.slice(1).filter(temPeso).length >= 2);
    if (lPeso) {
      const lMm = linhas.find(l => /全長|長さ|length|寸法/i.test(l[0] || ''));
      const lPreco = linhas.find(l => /価格|price/i.test(l[0] || ''));
      lPeso.slice(1).forEach((c, i) => {
        const w = pesos(c)[0]; if (w == null) return;
        out.push({ weightG: w, lengthMm: lMm ? (mmDe(lMm[i + 1]) ?? numero(lMm[i + 1])) : null, priceJpy: lPreco ? (precoDe(lPreco[i + 1]) ?? numero(lPreco[i + 1])) : null });
      });
      continue;
    }
    // "em pé": 1 linha por peso
    const iMm = t.cab.findIndex(c => /全長|長さ|length|寸法|mm/i.test(c));
    const iPreco = t.cab.findIndex(c => /価格|price/i.test(c));
    for (const l of linhas) {
      const cel = l.find(temPeso); if (!cel) continue;
      const lenCel = iMm >= 0 ? l[iMm] : l.find(c => mmDe(c) != null);
      out.push({
        weightG: pesos(cel)[0],
        lengthMm: lenCel != null ? (mmDe(lenCel) ?? (iMm >= 0 ? numero(lenCel) : null)) : null,
        priceJpy: iPreco >= 0 ? (precoDe(l[iPreco]) ?? numero(l[iPreco])) : l.map(precoDe).find(x => x != null) ?? null,
      });
    }
  }
  return montarTamanhos(out);
}

/** "#001 グローシラス NEW" / "CP01 シルバーピンク" / "01ピンク" -> { code, nome, novo } */
export function separarCodigo(txt) {
  let t = limpar(txt);
  const novo = /\bNEW\b|新色/i.test(t);
  t = t.replace(/\bNEW\b|新色|NEW!?/gi, '').trim();
  const m = t.match(/^#?\s*(No\.?\s*)?([A-Z]{0,4}-?\d{1,4}[A-Z]{0,2})[\s.:：、)）]+(.+)$/i) || t.match(/^#?(\d{1,3})([^\d\s].*)$/);
  if (m) return { code: (m[2] || m[1]).replace(/^0+(?=\d)/, '').trim(), nome: (m[3] || m[2]).trim(), novo };
  return { code: undefined, nome: t, novo };
}

const IGNORAR = /logo|icon|ico_|banner|btn|button|arrow|spacer|blank|loading|sns|twitter|facebook|insta|youtube|line_|pagetop|(?<![a-z])map[._-]/i;
// legendas que não são nome de cor (títulos de artigo, chamadas)
const NAO_E_COR = s => s.length > 30 || /[!！?？]|\bby\b|[、。]|https?:/i.test(s);

/** Fotos com nome a partir de um trecho de HTML. */
export function fotosComNome(trecho) {
  const out = [];
  const re = /(<a\b[^>]*>\s*)?<img\b([^>]*)>(?=([\s\S]{0,400}))/gi;
  for (const m of trecho.matchAll(re)) {
    const a = m[1] || '', attrs = m[2], depois = m[3];
    const src = (attrs.match(/\b(?:data-src|data-lazy-src|src)="([^"]+)"/i) || [])[1];
    if (!src || src.startsWith('data:') || IGNORAR.test(src)) continue;
    const href = (a.match(/href="([^"]+\.(?:jpe?g|png|webp|gif)[^"]*)"/i) || [])[1];
    const nomes = [
      (a.match(/data-caption="([^"]+)"/i) || [])[1],
      (a.match(/title="([^"]+)"/i) || [])[1],
      (attrs.match(/\balt="([^"]+)"/i) || [])[1],
      (attrs.match(/\btitle="([^"]+)"/i) || [])[1],
      (depois.match(/^(?:\s*<\/?(?:a|p|div|span|td|tr|table|br)\b[^>]*>)*\s*<(?:figcaption|strong|span|p|div)\b[^>]*>([^<]{2,60})</i) || [])[1],
      (depois.match(/^(?:\s*<\/?[a-z][^>]*>)*\s*([^<]{2,60})</i) || [])[1],
    ].map(limpar).filter(x => x && x.length >= 2 && !/^(image|photo|画像|img)\d*$/i.test(x));
    if (!nomes.length || NAO_E_COR(nomes[0])) continue;
    out.push({ src: href && !/resize|php/i.test(href) ? href : src, nome: nomes[0] });
  }
  return out;
}

/**
 * opções:
 *  inicioCores: regex do título da seção de cores (padrão: COLOR / カラー)
 *  fimCores: regex de onde a seção termina
 *  filtroFoto: (src, nome) => boolean
 */
export function lerGenerico(html, opc = {}) {
  const h = semScripts(html);
  let sizes = opc.sizes || tamanhosDasTabelas(h);
  // sem tabela: "20g ¥860(¥946) 30g ¥880" no texto
  if (!sizes.length && opc.pesosNoTexto) {
    sizes = montarTamanhos([...limpar(h).matchAll(/(\d+(?:\.\d+)?)\s*g\s*[¥￥]\s*([\d,]+)/g)].map(m => ({ weightG: parseFloat(m[1]), priceJpy: parseInt(m[2].replace(/,/g, ''), 10) })));
  }
  const todos = sizes.map(s => s.weightG);

  const reIni = opc.inicioCores || /COLOR\s*(?:CHART|LINE ?UP|VARIATION)|カラー(?:チャート|ラインナップ|バリエーション|ラインアップ)|>\s*(?:COLOR|カラー)\s*</i;
  const iCor = h.search(reIni);
  let bloco = iCor >= 0 ? h.slice(iCor) : '';
  if (bloco && opc.fimCores) { const f = bloco.slice(30).search(opc.fimCores); if (f > 0) bloco = bloco.slice(0, f + 30); }
  else if (bloco) { const f = bloco.slice(30).search(/<footer|<aside|関連商品|関連製品|RELATED|related-products|おすすめ|お問い合わせ/i); if (f > 0) bloco = bloco.slice(0, f + 30); }

  // tabela cor x peso: 1ª coluna com nomes, cabeçalho com pesos
  const pesosPorCor = new Map();
  for (const t of tabelas(h)) {
    const pc = t.cab.slice(1).map(c => pesos(c)[0] ?? null);
    if (pc.filter(x => x != null).length < 1 || /重さ|重量|サイズ|weight/i.test(t.cab[0] || '')) continue;
    for (const l of t.linhas) {
      const { code, nome } = separarCodigo(l[0] || '');
      if (!nome || temPeso(nome)) continue;
      const ws = pc.filter((w, i) => w != null && l[i + 1] && !/^[-ー－‐×✕]$/.test(l[i + 1].trim()));
      pesosPorCor.set((code || '') + '|' + nome, ws);
    }
  }

  // fotos com nome: pelos atributos/legendas, ou pela sequência "nome [foto]" do texto
  let fotos = fotosComNome(bloco);
  if (opc.sequencia === 'nome-foto') {
    const seq = limpar(bloco.replace(/<img\b[^>]*\b(?:data-src|data-lazy-src|src)="([^"]+)"[^>]*>/gi, (m, u) => u.startsWith('data:') ? ' ' : ` [IMG ${u}] `));
    fotos = [...seq.matchAll(/(?<=^|\])\s*([^\[\]]{2,40}?)\s*\[IMG (\S+)\]/g)].map(m => ({
      // tira títulos grudados antes do nome ("LINEUP カラーラインナップ マイワシ", "UVカラー #15 ...")
      nome: m[1].replace(/^.*?(?=#\s*\d)/, '').replace(/^(?:[>»\s]|LINEUP|COLOR|カラー\S*)+/i, '').trim(),
      src: m[2],
    })).filter(f => f.nome);
  }
  if (opc.sequencia === 'foto-nome') {
    const seq = limpar(bloco.replace(/<img\b[^>]*\b(?:data-src|data-lazy-src|src)="([^"]+)"[^>]*>/gi, (m, u) => u.startsWith('data:') ? ' ' : ` [IMG ${u}] `));
    fotos = [...seq.matchAll(/\[IMG (\S+)\](?:\s*\[IMG \S+\])*\s*(?:NEW\s*)?([^\[\]]{2,40}?)\s*(?=\[IMG|$)/g)]
      .map(m => ({ src: m[1], nome: m[2].trim() })).filter(f => f.nome && !IGNORAR.test(f.src));
  }
  if (opc.fotoGrande) fotos = fotos.map(f => ({ ...f, src: f.src.replace(/-\d+x\d+(\.\w+)(\?.*)?$/, '$1') }));

  const vistos = new Set();
  const itens = [];
  for (const f of fotos) {
    if (opc.filtroFoto && !opc.filtroFoto(f.src, f.nome)) continue;
    let { code, nome, novo } = separarCodigo(f.nome);
    if (/^(weight|size|spec|color|colour|カラー|サイズ|ウエイト)$/i.test(nome)) continue;
    // "リアルイワシ (20g, 30g, 40g)" / "(80g/100gのみ)": pesos da cor escritos no nome
    const pesosNome = [...nome.matchAll(/[(（]([^)）]*\d\s*g[^)）]*)[)）]/gi)].flatMap(x => pesos(x[1]));
    if (pesosNome.length) nome = nome.replace(/[(（][^)）]*\d\s*g[^)）]*[)）]/gi, '').trim();
    const chave = (code || '') + '|' + nome;
    if (vistos.has(chave) || vistos.has(f.src)) continue;
    vistos.add(chave); vistos.add(f.src);
    const ws = pesosPorCor.get(chave) || [...pesosPorCor.entries()].find(([k]) => k.endsWith('|' + nome))?.[1] || [];
    itens.push({ code, nameJa: nome, isNew: novo, weightsG: pesosNome.length ? pesosNome : ws, image: f.src });
  }
  const colors = montarCores(itens, todos);

  const corpo = iCor > 0 ? h.slice(0, iCor) : h;
  const description = [...corpo.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)].map(m => limpar(m[1]))
    .filter(t => t.length > 40 && /[ぁ-んァ-ヶ一-龠]/.test(t) && !/cookie|copyright|〒|TEL/i.test(t)).slice(0, 4).join('\n\n');

  return { nameJa: null, discontinued: false, sizes, colors, features: [], description, videos: videos(h) };
}
