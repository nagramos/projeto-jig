// Leitor da Major Craft (majorcraft.co.jp/lure/<codigo>/)
// Recebe o HTML de uma página de produto e devolve os dados estruturados.

const limpar = t => String(t || '')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&#8211;/g, '–').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&#\d+;/g, '')
  .replace(/\s+/g, ' ').trim();

const FAMILIAS = {
  'タチウオスペシャル': 'tachiuo-special',
  'イワシスペシャル': 'iwashi-special',
  'グロー系': 'glow',
  'ライブベイトカラー': 'live-bait',
  'ライブベイトカラー ダメージ鱗': 'live-bait-damage',
};

// Tradução automática dos nomes das cores (sempre conferir no painel)
const DICIONARIO = [
  ['2TONE', '2-Tone '], ['ライブ', 'Live '], ['ダメージ', 'Damage '], ['ケイムラ', 'Keimura (UV) '], ['腹グロー', 'Belly-Glow '],
  ['セグロイワシ', 'Black-Back Sardine'], ['キャンディイワシ', 'Candy Sardine'], ['イワシ', 'Sardine '], ['カタクチ', 'Anchovy'],
  ['キビナゴ', 'Silver-Stripe Herring'], ['アジ', 'Horse Mackerel'], ['サバ', 'Mackerel'], ['タチウオ', 'Hairtail '], ['イカナゴ', 'Sand Lance '],
  ['ゼブラ', 'Zebra '], ['グロー', 'Glow '], ['ピンク', 'Pink '], ['レッド', 'Red '], ['ゴールド', 'Gold '], ['ブルー', 'Blue '],
  ['グリーン', 'Green '], ['シルバー', 'Silver '], ['パープル', 'Purple '], ['ディープ', 'Deep '], ['チャート', 'Chartreuse '],
  ['キャンディ', 'Candy '], ['ダークナイト', 'Dark Knight'], ['エッジ', 'Edge '], ['ブラック', 'Black '], ['オレンジ', 'Orange '],
  ['ホワイト', 'White '], ['イエロー', 'Yellow '], ['オリーブ', 'Olive '], ['ブラウン', 'Brown '], ['クリア', 'Clear '],
  ['ホロ', 'Holo '], ['マット', 'Matte '], ['フラッシュ', 'Flash '], ['ベイト', 'Bait '], ['ナチュラル', 'Natural '],
  ['レインボー', 'Rainbow '], ['ミラー', 'Mirror '], ['金', 'Gold '], ['銀', 'Silver '], ['赤', 'Red '], ['黒', 'Black '],
  ['夜光', 'Glow '], ['蛍光', 'Fluorescent '],
];
export function traduzirCor(ja) {
  let s = ja;
  for (const [a, b] of DICIONARIO) s = s.split(a).join(b);
  return s.replace(/\s+/g, ' ').trim();
}

/** "20・30・40g" -> [20,30,40]   "1.5・3g" -> [1.5,3] */
function pesosDoGrupo(g) {
  return g.replace(/g/gi, '').split(/[・,、\/]/).map(x => parseFloat(x)).filter(x => !isNaN(x));
}

export function lerPagina(html) {
  const titulo = limpar((html.match(/<title>([^<]*)/) || [])[1]);
  const nomeBruto = titulo.split(/\s+[–-]\s+/)[0].trim();
  // 【生産終了】 = "produção encerrada" (fora de linha)
  const discontinued = /生産終了/.test(nomeBruto);
  const nameJa = nomeBruto.replace(/【[^】]*】/g, '').trim() || null;

  // Tabela SPEC: pesos, comprimento e preço
  const tamanhos = new Map();
  for (const tabela of html.matchAll(/<table class="products_sec__spec_table">([\s\S]*?)<\/table>/g)) {
    const cab = [...tabela[1].matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map(m => limpar(m[1]).toUpperCase());
    for (const tr of tabela[1].matchAll(/<tr>([\s\S]*?)<\/tr>/g)) {
      const cel = [...tr[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map(m => limpar(m[1]));
      if (!cel.length) continue;
      // célula de peso: "20g" ou uma lista "0.6g / 0.8g / 1.0g"
      const celPeso = cel.find(c => /^\s*\d+(?:\.\d+)?\s*g(\s*[\/・,、]?\s*\d+(?:\.\d+)?\s*g)*\s*$/i.test(c));
      if (!celPeso) continue;
      const lista = [...celPeso.matchAll(/(\d+(?:\.\d+)?)\s*g/gi)].map(m => parseFloat(m[1]));
      for (const w of lista) {
        const item = tamanhos.get(w) || { weightG: w, lengthMm: null, widthMm: null, priceJpy: null };
        cel.forEach((c, i) => {
          const h = cab[i] || '';
          const mm = c.match(/(\d+(?:\.\d+)?)\s*mm/i);
          if (lista.length === 1 && mm && /LENGTH|全長|SIZE|長さ/.test(h + ' LENGTH') && item.lengthMm == null) item.lengthMm = parseFloat(mm[1]);
          const yen = c.match(/¥\s*([\d,]+)/);
          if (yen && item.priceJpy == null) item.priceJpy = parseInt(yen[1].replace(/,/g, ''), 10);
        });
        tamanhos.set(w, item);
      }
    }
  }
  const sizes = [...tamanhos.values()].sort((a, b) => a.weightG - b.weightG);
  const todosPesos = sizes.map(s => s.weightG);

  // Cores (LINEUP) com os pesos de cada uma
  const colors = [];
  for (const m of html.matchAll(/color_list_item js-toggle_block[^"]*" data-size="([^"]*)">([\s\S]*?)<\/li>/g)) {
    const corpo = m[2];
    const imagem = (corpo.match(/<a href="([^"]+)"/) || [])[1] || null;
    const spans = [...corpo.matchAll(/<span[^>]*>([\s\S]*?)<\/span>/g)].map(x => limpar(x[1]));
    const legenda = spans[0] || '';
    const code = (legenda.match(/^#?\s*([0-9A-Za-z-]+)/) || [])[1] || String(colors.length + 1);
    const nomeJa = legenda.replace(/^#?\s*[0-9A-Za-z-]+\s*/, '').trim() || legenda;
    const tags = [...corpo.matchAll(/tag_text">([^<]*)/g)].map(x => x[1].trim());
    const extra = spans.slice(1).filter(x => x && !tags.includes(x));
    const grupos = m[1].split(',').map(s => s.trim()).filter(Boolean);
    const pesos = grupos.length ? [...new Set(grupos.flatMap(pesosDoGrupo))].sort((a, b) => a - b) : todosPesos;
    colors.push({
      code,
      nameJa: nomeJa,
      name: traduzirCor(nomeJa),
      nameReviewed: false,
      family: extra[0] ? (FAMILIAS[extra[0]] || null) : null,
      familyJa: extra[0] || null,
      isNew: tags.some(t => /NEW/i.test(t)),
      weightsG: pesos.length ? pesos : todosPesos,
      image: null,
      sourceImage: imagem,
    });
  }

  // Características (linhas com ●) e texto principal
  const features = [...html.matchAll(/●([^<\n]+)/g)].map(m => ({ ja: limpar(m[1]), pt: '' })).filter(f => f.ja);
  const blocoTexto = html.split('products_sec__spec_block')[0];
  const paragrafos = [...blocoTexto.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)].map(m => limpar(m[1])).filter(t => t.length > 60);
  const description = paragrafos.sort((a, b) => b.length - a.length)[0] || '';

  // Vídeos do YouTube no bloco de vídeo
  const blocoVideo = (html.match(/products_sec__movie_block">([\s\S]*?)<\/div>\s*<\/div>/) || [])[1] || '';
  const videos = [...new Set([...blocoVideo.matchAll(/(?:youtube\.com\/embed\/|youtu\.be\/|youtube\.com\/watch\?v=)([\w-]{11})/g)].map(m => m[1]))]
    .map(id => ({ provider: 'youtube', youtubeId: id, title: '', scope: 'model', lang: 'ja' }));

  const janPdf = (html.match(/href="([^"]+\.pdf)"[^>]*class="products_sec__spec_jan_link"/) || [])[1] || null;

  return { nameJa, discontinued, sizes, colors, features, description, videos, janPdf };
}
