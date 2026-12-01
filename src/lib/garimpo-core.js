// Motor de busca ao vivo nos marketplaces japoneses (roda tanto no Cloudflare Worker quanto no servidor local do Astro).
// Busca em paralelo: Yahoo! Auctions (+ Yahoo! Flea Market), Tackle Berry (@BerryNet) e Yellowfish,
// extraindo 1 foto real de cada anúncio, título, preço em ienes, conversão BRL e cálculo de preço por unidade em lotes.

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

// Termos para identificar ofertas em lote nos títulos japoneses
const TERMOS_LOTE = ['まとめ売り', 'セット', '引退', '大量', 'まとめ'];
// Termos excluídos para evitar estojos vazios, anzóis avulsos e caixas vazias
const EXCLUIR_PADRAO = ['ケースのみ', 'フックのみ', '空箱', 'ステッカーのみ', 'ボックスのみ'];

/** Detecta cópias/imitações explícitas no título (ex.: "TGベイト風", "互換品", "ノーブランド"). */
function pareceImitacao(titulo = '') {
  const t = normalizarJp(titulo);
  return /(?:ベイト|ジグ|ソルティガ|オシア|ビンビン|ウロコ)風|互換品|類似品|ノーブランド|海外製/.test(t);
}

// Marcas grandes usadas por vendedores japoneses como "isca de busca" no fim do título
const MARCAS_SPAM = [
  'ダイワ', 'シマノ', 'ジャッカル', 'メジャークラフト', 'ウロコ', 'パームス', 'ゼスタ',
  'シーフロアコントロール', 'シーフロア', 'シャウト', 'ジャクソン', 'ビート', 'ブルーブルー',
  'ハヤブサ', 'メガバス', 'シービーワン', 'CBONE', 'CB ONE', 'ディープライナー', 'ボーズレス', 'スミス',
];

/** Normaliza texto japonês (converte números e letras de largura total como ２個／ＴＧ para 2個/TG). */
export function normalizarJp(str = '') {
  return String(str).normalize('NFKC').trim();
}

/** Extrai quantos jigs vêm num lote a partir do título japonês (ex.: "10個セット", "計8本", "5点まとめ"). */
export function detectarQuantidadeLote(titulo = '') {
  const t = normalizarJp(titulo)
    // Remove pesos, medidas e numeração de anzol para não confundir "60g" ou "#2" com quantidade
    .replace(/\d+(?:\.\d+)?\s*(?:g|kg|mm|cm|m|lb|pe|号)\b/gi, ' ')
    .replace(/#\s*\d+/g, ' ');

  const padroes = [
    /(\d{1,3})\s*(?:個セット|本セット|点セット|枚セット|ヶセット|コセット|個まとめ|本まとめ|点まとめ)/i,
    /(?:計|合計|全|全部で)\s*(\d{1,3})\s*(?:個|本|点|枚|ヶ|コ)/i,
    /(\d{1,3})\s*(?:個|本|点|枚|ヶ|コ)\s*(?:セット|まとめ|入り)/i,
    /ルアー\s*(\d{1,3})\s*(?:個|本|点)/i,
    /ジグ\s*(\d{1,3})\s*(?:個|本|点)/i,
  ];
  for (const rx of padroes) {
    const m = t.match(rx);
    if (m) {
      const n = parseInt(m[1], 10);
      if (n >= 2 && n <= 250) return n;
    }
  }
  return null;
}

/** Detecta se o anúncio parece "spam de palavras-chave" (começa com outra marca e lista 4+ marcas rivais no fim). */
function pareceSpamDeMarcas(titulo = '', termosAlvo = []) {
  if (!termosAlvo.length) return false;
  const norm = normalizarJp(titulo).toUpperCase();
  const alvos = termosAlvo.map(x => normalizarJp(x).toUpperCase()).filter(Boolean);
  // Se o título já começa nos primeiros 16 caracteres com a marca buscada, é legítimo
  const inicio = norm.slice(0, 18);
  if (alvos.some(a => inicio.includes(a))) return false;
  // Se cita 5 ou mais marcas diferentes da lista, quase sempre é listagem de palavras-chave no rodapé do título
  let citadas = 0;
  for (const m of MARCAS_SPAM) {
    if (norm.includes(normalizarJp(m).toUpperCase())) citadas++;
  }
  return citadas >= 5;
}

/** Decodifica entidades HTML básicas vindas do BerryNet. */
function decodificarHtml(s = '') {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#039;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&yen;/gi, '¥')
    .trim();
}

/** Lê com cache opcional da borda do Cloudflare (quando disponível). */
async function fetchComCache(url, ttlSegundos = 180, headersExtras = {}) {
  const cacheDisp = typeof caches !== 'undefined' && caches?.default;
  const cacheReq = cacheDisp ? new Request(url, { method: 'GET' }) : null;
  if (cacheDisp) {
    try {
      const hit = await caches.default.match(cacheReq);
      if (hit) return hit.text();
    } catch { /* segue sem cache */ }
  }
  const resp = await fetch(url, {
    headers: {
      'User-Agent': UA,
      'Accept-Language': 'ja-JP,ja;q=0.9,en;q=0.5',
      ...headersExtras,
    },
    signal: AbortSignal.timeout(9000),
  });
  if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
  const texto = await resp.text();
  if (cacheDisp && texto.length > 50) {
    try {
      const guardar = new Response(texto, {
        headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': `public, max-age=${ttlSegundos}` },
      });
      await caches.default.put(cacheReq, guardar);
    } catch { /* ignora falha de escrita no cache */ }
  }
  return texto;
}

/** Obtém cotação atualizada de JPY -> BRL e USD (com fallback seguro se a API externa oscilar). */
let cacheCambioMem = { brl: 0.035, usd: 0.0065, expira: 0 };
export async function obterCambioJpy() {
  if (Date.now() < cacheCambioMem.expira) return cacheCambioMem;
  try {
    const txt = await fetchComCache('https://api.frankfurter.app/latest?from=JPY&to=BRL,USD', 21600);
    const j = JSON.parse(txt);
    const brl = Number(j?.rates?.BRL);
    const usd = Number(j?.rates?.USD);
    if (brl > 0.01 && brl < 0.2) {
      cacheCambioMem = {
        brl,
        usd: (usd > 0.002 && usd < 0.02) ? usd : cacheCambioMem.usd,
        expira: Date.now() + 3600_000,
      };
      return cacheCambioMem;
    }
  } catch { /* usa fallback */ }
  return cacheCambioMem;
}
export async function obterCambioJpyBrl() {
  return (await obterCambioJpy()).brl;
}

/** 1. Busca no Yahoo! Auctions + Yahoo! Flea Market (categoria 2084005229: 海水 > ハードルアー > メタルジグ). */
async function buscarYahooAuctions({ termosMarca, modelo, peso, modo, minYen, maxYen, tipoVenda }) {
  const u = new URL('https://auctions.yahoo.co.jp/search/search');
  u.searchParams.set('auccat', '2084005229'); // Categoria: Metal Jigs de água salgada
  u.searchParams.set('n', '50');

  const obrigatorias = [];
  const opcionais = [];

  // Marcas cujo nome em katakana repete um nome de cor (ex.: ブルーブルー) precisam de aspas no Yahoo! Auctions para não casar com "ブルー" (azul)
  const termoYahoo = t => (/^(ブルーブルー|レッド|ピンク|ゴールド|シルバー)$/i.test(t) ? `"${t}"` : t);
  if (termosMarca.length === 1) obrigatorias.push(termoYahoo(termosMarca[0]));
  else if (termosMarca.length > 1) opcionais.push(...termosMarca.map(termoYahoo));

  if (modelo) obrigatorias.push(modelo);
  if (peso) obrigatorias.push(peso);
  if (modo === 'tg') obrigatorias.push('TG');

  if (modo === 'lotes') {
    // Se a marca já ocupou o campo OR, coloca セット/まとめ売り junto; caso contrário usa vo= para pegar qualquer termo de lote
    if (opcionais.length) obrigatorias.push('セット');
    else opcionais.push(...TERMOS_LOTE);
  }

  if (obrigatorias.length) u.searchParams.set('va', obrigatorias.join(' '));
  if (opcionais.length) u.searchParams.set('vo', opcionais.join(' '));
  u.searchParams.set('ve', EXCLUIR_PADRAO.join(' '));

  // Filtro de preço mínimo: em "menor preço", evita leilões falsos de ¥1 se o usuário não pediu explicitamente
  const minEfetivo = minYen > 0 ? minYen : (modo === 'menor' ? 200 : 0);
  if (minEfetivo > 0) u.searchParams.set('aucminprice', String(minEfetivo));
  if (maxYen > 0) u.searchParams.set('aucmaxprice', String(maxYen));

  // fixed: 1 = preço fixo / compre já; 2 = leilão; 0 = todos
  if (tipoVenda === 'fixo') u.searchParams.set('fixed', '1');
  else if (tipoVenda === 'leilao') u.searchParams.set('fixed', '2');

  // Ordenação nativa do Yahoo
  if (modo === 'menor') { u.searchParams.set('s1', 'cbids'); u.searchParams.set('o1', 'a'); }
  else if (modo === 'encerrando') { u.searchParams.set('s1', 'end'); u.searchParams.set('o1', 'a'); }
  else if (modo === 'novidades') { u.searchParams.set('s1', 'new'); u.searchParams.set('o1', 'd'); }

  const html = await fetchComCache(u.toString(), 150);
  const m = html.match(/<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/);
  if (!m) return [];

  const json = JSON.parse(m[1]);
  const lista = json?.props?.pageProps?.initialState?.search?.items?.listing?.items || [];

  return lista.map(it => {
    const id = it.auctionId;
    const ehFlea = !!it.isFleamarketItem;
    const titulo = String(it.title || '').trim();
    const preco = Number(it.price) || 0;
    const compreJa = Number(it.buyNowPrice) > 0 ? Number(it.buyNowPrice) : null;
    const qtdLote = detectarQuantidadeLote(titulo);
    const urlItem = ehFlea
      ? `https://paypayfleamarket.yahoo.co.jp/item/${id}`
      : `https://auctions.yahoo.co.jp/jp/auction/${id}`;

    return {
      id: `ya-${id}`,
      rawId: id,
      source: ehFlea ? 'yahoo-flea' : 'yahoo-auctions',
      sourceLabel: ehFlea ? 'Yahoo!フリマ' : 'Yahoo! Auctions',
      title: titulo,
      image: it.imageUrl || '',
      priceYen: preco,
      buyNowYen: compreJa,
      bids: Number(it.bidCount) || 0,
      watchers: Number(it.watchCount) || 0,
      leftSeconds: typeof it.leftTime === 'number' ? Math.max(0, Math.round(it.leftTime)) : null,
      freeShipping: !!it.isFreeShipping,
      shippingYen: it.isFreeShipping ? 0 : (Number(it.currentPriceShippingFee) > 0 ? Number(it.currentPriceShippingFee) : null),
      condition: it.itemCondition === 'NEW' ? 'Novo' : 'Usado',
      isFixedPrice: !!it.isFixedPrice || ehFlea,
      lotCount: qtdLote,
      unitPriceYen: qtdLote && preco > 0 ? Math.round(preco / qtdLote) : null,
      spamSuspect: pareceSpamDeMarcas(titulo, termosMarca) || pareceImitacao(titulo),
      url: urlItem,
    };
  }).filter(x => x.image && x.priceYen > 0);
}

/** 2. Busca no Tackle Berry / @BerryNet (categoria 1305: メタルジグ・スプーン). */
async function buscarBerryNet({ termosMarca, modelo, peso, modo, minYen, maxYen }) {
  // No BerryNet os itens são majoritariamente unitários; em "encerrando" (exclusivo de leilão) não há leilões
  if (modo === 'encerrando') return [];

  const partes = [];
  if (termosMarca[0]) partes.push(termosMarca[0]);
  if (modelo) partes.push(modelo);
  if (peso) partes.push(peso);
  if (modo === 'tg') partes.push('TG');
  if (modo === 'lotes') partes.push('セット');

  const u = new URL('https://b-net.tackleberry.co.jp/products/list');
  u.searchParams.set('category_id', '1305');
  if (partes.length) u.searchParams.set('name', partes.join(' '));
  // orderby: 4 = mais recentes, 5 = menor preço
  u.searchParams.set('orderby', modo === 'menor' ? '5' : '4');

  const html = await fetchComCache(u.toString(), 240);
  const blocos = html.split('<div class="prod__main__list__item">').slice(1);
  const itens = [];

  for (const b of blocos) {
    const linkM = b.match(/href="(https:\/\/b-net\.tackleberry\.co\.jp\/products\/detail\/(\d+))"/);
    const imgM = b.match(/<img\s+src="(https:\/\/img-cache\.tackleberry\.co\.jp\/[^"]+)"/);
    const titM = b.match(/prod__main__list__item__link__title">([\s\S]*?)<\/div>/);
    const prcM = b.match(/price02-default">[￥¥]([\d,]+)<\/span>/);
    const rnkM = b.match(/com-rank-([a-z0-9-]+)-square\.svg/i);
    if (!linkM || !imgM || !titM || !prcM) continue;

    const preco = parseInt(prcM[1].replace(/,/g, ''), 10) || 0;
    if (minYen > 0 && preco < minYen) continue;
    if (maxYen > 0 && preco > maxYen) continue;

    const titulo = decodificarHtml(titM[1].replace(/<[^>]+>/g, ''));
    const rankCodigo = (rnkM?.[1] || '').toUpperCase().replace('PLUS', '+');
    const qtdLote = detectarQuantidadeLote(titulo);

    itens.push({
      id: `bn-${linkM[2]}`,
      rawId: linkM[2],
      source: 'berrynet',
      sourceLabel: 'Tackle Berry',
      title: titulo,
      image: imgM[1],
      priceYen: preco,
      buyNowYen: preco,
      bids: 0,
      watchers: 0,
      leftSeconds: null,
      freeShipping: false,
      shippingYen: null,
      condition: rankCodigo ? `Rank ${rankCodigo}` : 'Usado',
      isFixedPrice: true,
      lotCount: qtdLote,
      unitPriceYen: qtdLote && preco > 0 ? Math.round(preco / qtdLote) : null,
      spamSuspect: false,
      url: linkM[1],
    });
  }
  return itens;
}

/** 3. Busca no Yellowfish (catálogo JSON da coleção メタルジグ・鯛ラバ, com frete doméstico grátis incluso). */
let cacheYfMem = { itens: null, expira: 0 };
async function carregarCatalogoYellowfish() {
  if (cacheYfMem.itens && Date.now() < cacheYfMem.expira) return cacheYfMem.itens;
  const txt = await fetchComCache('https://yellowfish.jp/collections/metal-sea-bream-lure/products.json?limit=250', 900);
  const j = JSON.parse(txt);
  const prods = Array.isArray(j?.products) ? j.products : [];
  cacheYfMem = { itens: prods, expira: Date.now() + 600_000 };
  return prods;
}

async function buscarYellowfish({ termosMarca, nomesAlt, modelo, peso, modo, minYen, maxYen }) {
  if (modo === 'encerrando') return [];
  const prods = await carregarCatalogoYellowfish();

  const alvosMarca = [...termosMarca, ...nomesAlt]
    .map(x => normalizarJp(x).toLowerCase())
    .filter(Boolean);
  const alvoModelo = modelo ? normalizarJp(modelo).toLowerCase() : '';
  const alvoPeso = peso ? normalizarJp(peso).toLowerCase().replace(/g$/, '') : '';

  const resultado = [];
  for (const p of prods) {
    const variante = (p.variants || []).find(v => v.available) || p.variants?.[0];
    if (!variante || !variante.available) continue;
    const preco = Math.round(Number(variante.price) || 0);
    if (!preco) continue;
    if (minYen > 0 && preco < minYen) continue;
    if (maxYen > 0 && preco > maxYen) continue;

    const img = p.images?.[0]?.src || '';
    if (!img) continue;

    const vendor = String(p.vendor || '').trim();
    const tituloLimpo = String(p.title || '').trim();
    const textoBusca = normalizarJp(`${vendor} ${tituloLimpo} ${(p.tags || []).join(' ')}`).toLowerCase();

    if (alvosMarca.length && !alvosMarca.some(a => textoBusca.includes(a))) continue;
    if (alvoModelo && !textoBusca.includes(alvoModelo)) continue;
    if (alvoPeso) {
      const rxPeso = new RegExp(`(^|[^0-9])${alvoPeso.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*(g|グラム|$|[^0-9])`, 'i');
      if (!rxPeso.test(textoBusca)) continue;
    }
    if (modo === 'tg' && !textoBusca.includes('tg') && !textoBusca.includes('タングステン')) continue;

    const tituloCompleto = vendor && !vendor.includes('Yellowfish')
      ? `${vendor} · ${tituloLimpo}`
      : tituloLimpo;
    const qtdLote = detectarQuantidadeLote(tituloCompleto);
    if (modo === 'lotes' && !qtdLote && !TERMOS_LOTE.some(tl => textoBusca.includes(tl))) continue;

    resultado.push({
      id: `yf-${p.id}`,
      rawId: String(p.id),
      source: 'yellowfish',
      sourceLabel: 'Yellowfish',
      title: tituloCompleto,
      image: img.startsWith('//') ? `https:${img}` : img,
      priceYen: preco,
      buyNowYen: preco,
      bids: 0,
      watchers: 0,
      leftSeconds: null,
      freeShipping: true,
      shippingYen: 0,
      condition: 'Usado',
      isFixedPrice: true,
      lotCount: qtdLote,
      unitPriceYen: qtdLote && preco > 0 ? Math.round(preco / qtdLote) : null,
      spamSuspect: false,
      url: `https://yellowfish.jp/products/${p.handle}`,
    });
  }
  return resultado;
}

/** Executa a consulta agregada e retorna JSON pronto para a interface de Garimpo. */
export async function executarBuscaGarimpo(searchParams) {
  const marcaJa = normalizarJp(searchParams.get('marcaJa') || '');
  const marcaEn = normalizarJp(searchParams.get('marcaEn') || '');
  const modelo = normalizarJp(searchParams.get('modelo') || '');
  const peso = normalizarJp(searchParams.get('peso') || '');
  const extra = normalizarJp(searchParams.get('extra') || '');
  const modo = searchParams.get('modo') || 'lotes'; // lotes | menor | encerrando | novidades | tg
  const tipoVenda = searchParams.get('venda') || 'todos'; // todos | fixo | leilao
  const ocultarSpam = searchParams.get('semSpam') !== '0';
  const minYen = Math.max(0, parseInt(searchParams.get('minYen') || '0', 10) || 0);
  const maxYen = Math.max(0, parseInt(searchParams.get('maxYen') || '0', 10) || 0);
  const fontesParam = (searchParams.get('fontes') || 'yahoo,berrynet,yellowfish').split(',').map(s => s.trim());

  // Divide nomes compostos como "シーファルコン／ブルーニングハーツ" em termos separados
  const termosMarca = marcaJa
    ? marcaJa.split(/[／/・|]/).map(s => s.trim()).filter(Boolean)
    : (marcaEn ? [marcaEn] : []);
  const nomesAlt = marcaEn
    ? marcaEn.split(/[／/・|]/).map(s => s.trim()).filter(Boolean)
    : [];

  const modeloFinal = [modelo, extra].filter(Boolean).join(' ').trim();
  const params = { termosMarca, nomesAlt, modelo: modeloFinal, peso, modo, minYen, maxYen, tipoVenda };

  const promessas = [
    obterCambioJpy(),
    fontesParam.includes('yahoo')
      ? buscarYahooAuctions(params).then(itens => ({ ok: true, itens })).catch(e => ({ ok: false, erro: e.message, itens: [] }))
      : Promise.resolve({ ok: true, itens: [] }),
    fontesParam.includes('berrynet') && tipoVenda !== 'leilao'
      ? buscarBerryNet(params).then(itens => ({ ok: true, itens })).catch(e => ({ ok: false, erro: e.message, itens: [] }))
      : Promise.resolve({ ok: true, itens: [] }),
    fontesParam.includes('yellowfish') && tipoVenda !== 'leilao'
      ? buscarYellowfish(params).then(itens => ({ ok: true, itens })).catch(e => ({ ok: false, erro: e.message, itens: [] }))
      : Promise.resolve({ ok: true, itens: [] }),
  ];

  const [cambio, resYahoo, resBerry, resYellow] = await Promise.all(promessas);
  const cambioBrl = cambio.brl;
  const cambioUsd = cambio.usd;

  let itens = [
    ...resYahoo.itens,
    ...resBerry.itens,
    ...resYellow.itens,
  ];

  // Garante que buscas por marca (ex.: BLUEBLUE / ブルーブルー) não tragam anúncios genéricos só com a cor "azul" (ブルー) ou spam de descrição
  const ehBuscaMarca = termosMarca.length > 0 && !(termosMarca.length === 1 && termosMarca[0] === 'メタルジグ');
  if (ehBuscaMarca) {
    const alvos = [...termosMarca, ...nomesAlt]
      .flatMap(x => {
        const n = normalizarJp(x).toUpperCase();
        // Aceita também variação com espaço para nomes compostos como BLUEBLUE -> BLUE BLUE
        return n === 'BLUEBLUE' ? [n, 'BLUE BLUE'] : [n];
      })
      .filter(Boolean);
    const modNorm = modelo ? normalizarJp(modelo).toUpperCase() : '';
    itens = itens.filter(it => {
      const tit = normalizarJp(it.title || '').toUpperCase();
      if (alvos.some(a => tit.includes(a))) return true;
      if (modNorm && tit.includes(modNorm)) return true;
      return false;
    });
  }

  const removidosSpam = ocultarSpam ? itens.filter(i => i.spamSuspect).length : 0;
  if (ocultarSpam) itens = itens.filter(i => !i.spamSuspect);

  // Ordenação padrão inteligente conforme o modo escolhido
  if (modo === 'menor') {
    itens.sort((a, b) => a.priceYen - b.priceYen);
  } else if (modo === 'encerrando') {
    itens.sort((a, b) => (a.leftSeconds ?? 9e9) - (b.leftSeconds ?? 9e9));
  } else if (modo === 'lotes') {
    // Prioriza anúncios onde identificamos quantidade de itens e menor preço por unidade
    itens.sort((a, b) => {
      const aTem = a.unitPriceYen ? 0 : 1;
      const bTem = b.unitPriceYen ? 0 : 1;
      if (aTem !== bTem) return aTem - bTem;
      if (a.unitPriceYen && b.unitPriceYen) return a.unitPriceYen - b.unitPriceYen;
      return a.priceYen - b.priceYen;
    });
  }

  return {
    atualizadoEm: new Date().toISOString(),
    cambioJpyBrl: cambioBrl,
    cambioJpyUsd: cambioUsd,
    consulta: { termosMarca, modelo: modeloFinal, peso, modo, minYen, maxYen },
    statusFontes: {
      yahoo: { ok: resYahoo.ok, total: resYahoo.itens.length, erro: resYahoo.erro || null },
      berrynet: { ok: resBerry.ok, total: resBerry.itens.length, erro: resBerry.erro || null },
      yellowfish: { ok: resYellow.ok, total: resYellow.itens.length, erro: resYellow.erro || null },
    },
    removidosSpam,
    total: itens.length,
    itens,
  };
}
