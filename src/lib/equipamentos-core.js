// Motor de busca ao vivo de Molinetes, Carretilhas e Caniços nos marketplaces japoneses.
// Roda tanto no Cloudflare Worker (/api/equipamentos) quanto no servidor local do Astro (npm run dev).
import { normalizarJp, obterCambioJpy } from './garimpo-core.js';

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

// Exclusões enviadas ao Yahoo! Auctions (ve=) para barrar peças soltas, caixas vazias e sucata na origem
const EXCLUIR_YAHOO = [
  'スプールのみ', '替スプール', '替えスプール', 'ハンドルのみ', 'ノブのみ',
  '空箱', '箱のみ', '竿袋のみ', '袋のみ', 'ケースのみ', 'ロッドクランプ',
  'パーツのみ', '部品取り', 'ステッカーのみ',
];

const EXCLUIR_JUNK_YAHOO = ['ジャンク', '穂先折れ', '折れ竿'];

// Marcas frequentemente empilhadas no fim do título como isca de busca
const MARCAS_SPAM = [
  'シマノ', 'ダイワ', 'アブガルシア', 'メジャークラフト', 'ヤマガブランクス', 'ゼナック',
  'リップルフィッシャー', 'MCワークス', 'パームス', 'テンリュウ', 'オリムピック', 'がまかつ',
  'エバーグリーン', 'ゼスタ', 'ツララ', 'フィッシュマン', 'テイルウォーク', 'メガバス',
];

const CONFIG_TIPO = {
  molinetes: {
    yahooCat: '2084007564', // フィッシング > リール > スピニングリール
    berryCat: '1227',       // スピニングリール
    berryFallback: 'スピニング',
    yfCollections: ['spinning-reel-3000', 'spinning-reel-3500-throw-reel'],
    termoGeral: 'スピニングリール',
    minMenorDefault: 2000,
  },
  carretilhas: {
    yahooCat: '25182',      // フィッシング > リール (cobre ベイトリール + 船用両軸 como Ocea Jigger / Saltiga IC)
    yahooExcluirExtra: ['スピニングリール', 'スピニング'],
    berryCat: '1211',       // ベイトリール (inclui jigging / SW no BerryNet)
    berryFallback: 'ベイト',
    yfCollections: ['bait-reel', 'salt-water-bait-reel-electric-reel'],
    termoGeral: 'ベイトリール',
    minMenorDefault: 2000,
  },
  canicos: {
    yahooCat: '2084005512', // フィッシング > ロッド
    berryCat: '1',          // ロッド
    berryEmptyCat: '1225',  // ソルトウォーターロッドオフショア
    berryFallback: 'ジギング',
    yfCollections: ['jigging-casting-fishing', 'sea-bass-shore-jigging-fishing', 'bass-fishing'],
    termoGeral: 'ルアーロッド',
    minMenorDefault: 2500,
  },
};

const TERMOS_TRAVEL = ['パックロッド', 'マルチピース', 'モバイル', 'エアポータブル', '4ピース', '5ピース', '3ピース'];

/** Detecta peças avulsas (carretel, manivela, knob, engrenagem, capa, caixa vazia), cópias ou sucata no título. */
export function parecePecaOuSucata(titulo = '', incluirSucata = false) {
  const t = normalizarJp(titulo);
  // Peças avulsas, engrenagens internas, capas, caixas e acessórios que não são o equipamento completo
  if (/(?:スプール|ハンドル|ノブ|ドラグノブ|箱|外箱|空箱|竿袋|リール袋|ケース|カバー|クランプ|パーツ|付属品|保証書|説明書|ベルト|バンド)\s*(?:のみ|単品|だけ)/.test(t)) return true;
  if (/替え?スプール|カスタムスプール|夢屋.*スプール|SLP.*スプール|純正スプール|ハンドルノブ単体|リールスタンド|ロッドクランプ|スプールバンド|ティップカバー|ロッドベルト|ドライブギア|ピニオンギア|メインギア|ウォームシャフト|ボディ用.*ギア|純正パーツ|部品取り|空箱|ステッカーのみ|ワッシャー|ベアリングセット/.test(t)) return true;
  // Quando o título termina em "スプール" ou "ハンドル" sem citar corpo/conjunto, quase sempre é peça avulsa
  if (/(?:スプール|ハンドル|ハンドルノブ)\s*(?:美品|新品|未使用|中古)?\s*$/.test(t) && !/セット|カスタム付/.test(t)) return true;
  // Cópias explícitas
  if (/互換品|類似品|ノーブランド/.test(t)) return true;
  if (!incluirSucata && /ジャンク|穂先折れ|折れ竿|破損品|不動品/.test(t)) return true;
  return false;
}

function pareceSpamDeMarcas(titulo = '', termosAlvo = []) {
  if (!termosAlvo.length) return false;
  const norm = normalizarJp(titulo).toUpperCase();
  const alvos = termosAlvo.map(x => normalizarJp(x).toUpperCase()).filter(Boolean);
  const inicio = norm.slice(0, 20);
  if (alvos.some(a => inicio.includes(a))) return false;
  let citadas = 0;
  for (const m of MARCAS_SPAM) {
    if (norm.includes(normalizarJp(m).toUpperCase())) citadas++;
  }
  return citadas >= 4;
}

/** Extrai destaques úteis do título japonês (mão da carretilha, divisão travel/partes do caniço, conservação). */
export function extrairDestaquesEquipamento(titulo = '', tipo = 'molinetes', condicao = '') {
  const t = normalizarJp(titulo);
  let mao = null;
  if (tipo === 'carretilhas') {
    const dir = /(?:右巻き|右ハンドル|\bRIGHT\b|[\s(（/・]右[\s)）/・]|右$|\b(?:100|150|200|300|400|1000|1500|2000|3000)(?:PG|HG|XG|MG|NRPG|NRHG|NRXG|H|P)?\b)/i.test(t);
    const esq = /(?:左巻き|左ハンドル|\bLEFT\b|[\s(（/・]左[\s)）/・]|左$|\b(?:101|151|201|301|401|1001|1501|2001|3001)(?:PG|HG|XG|MG|NRPG|NRHG|NRXG|H|P|L)?\b)/i.test(t);
    if (dir && !esq) mao = 'dir';
    else if (esq && !dir) mao = 'esq';
  }

  let partes = null;
  if (tipo === 'canicos') {
    if (/パックロッド|マルチピース|モバイル|エアポータブル|フリーゲーム|[3-6]\s*(?:ピース|本継)|\b[3-6]\s*pcs?\b/i.test(t)) partes = 'travel';
    else if (/2\s*(?:ピース|本継)|センターカット|\b2\s*pcs?\b/i.test(t)) partes = '2pcs';
    else if (/1\s*ピース|ワンピース/i.test(t)) partes = '1pc';
  }

  let estadoTop = null;
  const c = String(condicao || '').toUpperCase();
  if (c === 'NOVO' || c === 'RANK N' || c === 'RANK S' || /新品未使用|新品同様|未使用品/.test(t)) estadoTop = 'novo';
  else if (c === 'RANK A' || /極美品|超美品/.test(t)) estadoTop = 'otimo';

  return { mao, partes, estadoTop };
}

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

async function fetchComCache(url, ttlSegundos = 180) {
  const cacheDisp = typeof caches !== 'undefined' && caches?.default;
  const cacheReq = cacheDisp ? new Request(url, { method: 'GET' }) : null;
  if (cacheDisp) {
    try {
      const hit = await caches.default.match(cacheReq);
      if (hit) return hit.text();
    } catch { /* segue sem cache */ }
  }
  const resp = await fetch(url, {
    headers: { 'User-Agent': UA, 'Accept-Language': 'ja-JP,ja;q=0.9,en;q=0.5' },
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
    } catch { /* ignora falha de cache */ }
  }
  return texto;
}

/** Traduz os filtros específicos de cada equipamento em termos de busca (AND / OR) e regex de conferência. */
function montarFiltrosEspecificos(tipo, f1, f2, modo) {
  const obrigatorias = [];
  const opcionais = [];
  let rxFiltro1 = null;
  let rxFiltro2 = null;

  if (tipo === 'molinetes') {
    // f1: faixa de tamanho; f2: recolhimento (PG, HG, XG)
    const mapaTam = {
      '1000-2000': { or: ['1000', '2000', 'C2000'], rx: /(?:^|[^0-9])(?:C?2000|1000)[A-Z0-9-]*/i },
      '2500-3000': { or: ['2500', 'C3000', '3000'], rx: /(?:^|[^0-9])(?:2500|C?3000)[A-Z0-9-]*/i },
      '4000-5000': { or: ['4000', 'C5000', '5000'], rx: /(?:^|[^0-9])(?:4000|C?5000)[A-Z0-9-]*/i },
      '6000': { or: ['6000'], rx: /(?:^|[^0-9])6000[A-Z0-9-]*/i },
      '8000-10000': { or: ['8000', '10000'], rx: /(?:^|[^0-9])(?:8000|10000)[A-Z0-9-]*/i },
      '14000-20000': { or: ['14000', '18000', '20000'], rx: /(?:^|[^0-9])(?:14000|18000|20000|30000)[A-Z0-9-]*/i },
    };
    if (f1 && mapaTam[f1]) {
      opcionais.push(...mapaTam[f1].or);
      rxFiltro1 = mapaTam[f1].rx;
    }
    if (f2 && /^(PG|HG|XG)$/i.test(f2)) {
      const g = f2.toUpperCase();
      obrigatorias.push(g);
      rxFiltro2 = new RegExp(g, 'i');
    }
  } else if (tipo === 'carretilhas') {
    // f1: mão (direita / esquerda); f2: perfil / porte
    if (f1 === 'direita') {
      opcionais.push('右', 'RIGHT', '右巻き');
      rxFiltro1 = /(?!.*(?:左|LEFT))(?:右|RIGHT|\b(?:100|150|200|300|400|1000|1500|2000|3000)(?:PG|HG|XG|MG|NRPG|NRHG|NRXG|H|P)?\b)/i;
    } else if (f1 === 'esquerda') {
      opcionais.push('左', 'LEFT', '左巻き');
      rxFiltro1 = /(?!.*(?:右|RIGHT))(?:左|LEFT|\b(?:101|151|201|301|401|1001|1501|2001|3001)[A-Z]*\b|\b\d{2,4}[A-Z]*L\b)/i;
    }
    const mapaPorte = {
      jigging: { or: ['ジギング', '両軸', '1500', '2000', '300'], rx: /ジギング|両軸|オシアジガー|ソルティガ|ブルーヘブン|キャタリナ|グラップラー|トリウム|タリカ|(?:1000|1500|1501|2000|2001|3000|300|301|400|401)/i },
      baixo: { or: ['ベイト', 'DC', 'BFS'], rx: /ベイト|アンタレス|メタニウム|スティーズ|ジリオン|タトゥーラ|アルファス|スコーピオン|アルデバラン|バンタム|レボ|ゼノン/i },
      ic: { or: ['IC', 'CT', 'カウンター'], rx: /(?:^|[^A-Z])(?:IC|CT|DLC)(?:[^A-Z]|$)|カウンター|バルケッタ|ティエラ|スパルタン|紅牙IC/i },
      eletrica: { or: ['電動', 'シーボーグ', 'フォースマスター', 'レオブリッツ'], rx: /電動|シーボーグ|フォースマスター|レオブリッツ|プレイズ|ビーストマスター/i },
    };
    if (f2 && mapaPorte[f2]) {
      opcionais.push(...mapaPorte[f2].or);
      rxFiltro2 = mapaPorte[f2].rx;
    }
  } else if (tipo === 'canicos') {
    // f1: modalidade; f2: partes / tipo de carretel
    const mapaMod = {
      jigging: { and: 'ジギング', rx: /ジギング|JIGGING|SJ|ジグ/i },
      slow: { and: 'スロー', rx: /スロー|SLOW|SJ/i },
      shore: { and: 'ショア', rx: /ショア|SHORE|コルトスナイパー|ミュートス|ブルースナイパー|ランナーエクシード|ドラッガー|オーバーゼア/i },
      casting: { and: 'キャスティング', rx: /キャスティング|プラッガー|ブルーチェイサー|エクスプロージョン|スローハンド|トビゾー|ウルティモ/i },
      bass: { and: 'バス', rx: /バス|ポイズン|スティーズ|ブラックレーベル|デストロイヤー|ハートランド|ゾディアス|バンタム|カレイド|ヘラクレス/i },
      light: { or: ['アジング', 'メバリング', 'ライトゲーム', 'ブルーカレント', 'ソアレ', '月下美人', 'コルト', 'スラム'], rx: /アジング|メバル|メバリング|ライト|ソアレ|月下美人|ブルーカレント|コルト|スラム|宵姫/i },
    };
    if (f1 && mapaMod[f1]) {
      if (mapaMod[f1].and) obrigatorias.push(mapaMod[f1].and);
      if (mapaMod[f1].or) opcionais.push(...mapaMod[f1].or);
      rxFiltro1 = mapaMod[f1].rx;
    }
    if (modo === 'travel' || f2 === 'travel') {
      opcionais.push(...TERMOS_TRAVEL);
      rxFiltro2 = /パックロッド|マルチピース|モバイル|エアポータブル|フリーゲーム|[3-6]\s*(?:ピース|本継)|\b[3-6]\s*pcs?\b/i;
    } else if (f2 === '2pcs') {
      opcionais.push('2ピース', '2本継', 'センターカット');
      rxFiltro2 = /2\s*(?:ピース|本継)|センターカット|\b2\s*pcs?\b/i;
    } else if (f2 === 'spinning') {
      obrigatorias.push('スピニング');
      rxFiltro2 = /スピニング/i;
    } else if (f2 === 'bait') {
      obrigatorias.push('ベイト');
      rxFiltro2 = /ベイト/i;
    }
  }

  return { obrigatorias, opcionais, rxFiltro1, rxFiltro2 };
}

/** 1. Yahoo! Auctions + Yahoo! Flea Market */
async function buscarYahoo({ cfg, tipo, termosMarca, modelo, filtros, modo, minYen, maxYen, tipoVenda, incluirSucata }) {
  const u = new URL('https://auctions.yahoo.co.jp/search/search');
  u.searchParams.set('auccat', cfg.yahooCat);
  u.searchParams.set('n', '50');

  const va = [];
  const vo = [];

  const termoYahoo = t => (/^(ブルーブルー|一誠)$/i.test(t) ? `"${t}"` : t);
  if (termosMarca.length === 1) va.push(termoYahoo(termosMarca[0]));
  else if (termosMarca.length > 1) vo.push(...termosMarca.map(termoYahoo));

  if (modelo) va.push(modelo);
  va.push(...filtros.obrigatorias);

  // Yahoo aceita apenas um grupo vo= (OR): se já houver termos OR, consolidamos o mais restritivo em va= quando necessário
  if (filtros.opcionais.length) {
    if (!vo.length) vo.push(...filtros.opcionais);
    else va.push(filtros.opcionais[0]);
  } else if (modo === 'conservacao' && !vo.length) {
    vo.push('未使用', '新品', '極美品', '美品');
  }

  const excluir = [...EXCLUIR_YAHOO, ...(cfg.yahooExcluirExtra || [])];
  if (!incluirSucata) excluir.push(...EXCLUIR_JUNK_YAHOO);
  // Se não pediu carretilha elétrica nem modelo elétrico, evita cabos/baterias de carretilha elétrica
  if (tipo === 'carretilhas' && !/電動|フォースマスター|シーボーグ|レオブリッツ/.test(`${modelo} ${va.join(' ')} ${vo.join(' ')}`)) {
    excluir.push('コードのみ', 'バッテリーのみ');
  }

  if (va.length) u.searchParams.set('va', va.join(' '));
  if (vo.length) u.searchParams.set('vo', vo.join(' '));
  u.searchParams.set('ve', excluir.join(' '));

  const minEfetivo = minYen > 0 ? minYen : (modo === 'menor' ? cfg.minMenorDefault : 1000);
  if (minEfetivo > 0) u.searchParams.set('aucminprice', String(minEfetivo));
  if (maxYen > 0) u.searchParams.set('aucmaxprice', String(maxYen));

  if (tipoVenda === 'fixo') u.searchParams.set('fixed', '1');
  else if (tipoVenda === 'leilao') u.searchParams.set('fixed', '2');

  if (modo === 'menor') { u.searchParams.set('s1', 'cbids'); u.searchParams.set('o1', 'a'); }
  else if (modo === 'encerrando') { u.searchParams.set('s1', 'end'); u.searchParams.set('o1', 'a'); }
  else { u.searchParams.set('s1', 'new'); u.searchParams.set('o1', 'd'); }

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
    const cond = it.itemCondition === 'NEW' ? 'Novo' : 'Usado';
    const urlItem = ehFlea
      ? `https://paypayfleamarket.yahoo.co.jp/item/${id}`
      : `https://auctions.yahoo.co.jp/jp/auction/${id}`;
    const dest = extrairDestaquesEquipamento(titulo, tipo, cond);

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
      condition: cond,
      isFixedPrice: !!it.isFixedPrice || ehFlea,
      mao: dest.mao,
      partes: dest.partes,
      estadoTop: dest.estadoTop,
      spamSuspect: pareceSpamDeMarcas(titulo, termosMarca) || parecePecaOuSucata(titulo, incluirSucata),
      url: urlItem,
    };
  }).filter(x => x.image && x.priceYen > 0);
}

/** 2. Tackle Berry (@BerryNet) */
async function buscarBerryNet({ cfg, tipo, termosMarca, modelo, filtros, modo, minYen, maxYen, incluirSucata }) {
  if (modo === 'encerrando') return [];

  const partes = [];
  if (termosMarca[0]) partes.push(termosMarca[0]);
  if (modelo) partes.push(modelo);
  for (const ob of filtros.obrigatorias) partes.push(ob);
  if (!partes.length && filtros.opcionais[0]) partes.push(filtros.opcionais[0]);

  const u = new URL('https://b-net.tackleberry.co.jp/products/list');
  if (!partes.length) {
    // No BerryNet, categorias grandes sem palavra-chave varrem dezenas de milhares de itens e demoram;
    // enviamos o termo-base da categoria para acionar o índice textual (~3s).
    u.searchParams.set('category_id', cfg.berryEmptyCat || cfg.berryCat);
    u.searchParams.set('name', cfg.berryFallback);
  } else {
    u.searchParams.set('category_id', cfg.berryCat);
    u.searchParams.set('name', partes.join(' '));
  }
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
    if (modo === 'conservacao' && rankCodigo && !['N', 'S', 'A', 'AB', 'B+'].includes(rankCodigo)) continue;

    const cond = rankCodigo ? `Rank ${rankCodigo}` : 'Usado';
    const dest = extrairDestaquesEquipamento(titulo, tipo, cond);
    const ehSpam = parecePecaOuSucata(titulo, incluirSucata);

    // Conferência pós-busca dos filtros específicos (tamanho / mão / partes)
    if (filtros.rxFiltro1 && !filtros.rxFiltro1.test(normalizarJp(titulo))) continue;
    if (filtros.rxFiltro2 && !filtros.rxFiltro2.test(normalizarJp(titulo))) continue;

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
      condition: cond,
      isFixedPrice: true,
      mao: dest.mao,
      partes: dest.partes,
      estadoTop: dest.estadoTop,
      spamSuspect: ehSpam,
      url: linkM[1],
    });
  }
  return itens;
}

/** 3. Yellowfish (coleções Shopify de molinetes, carretilhas e caniços usados com frete doméstico japonês grátis) */
const cacheYfColecoes = new Map();
async function carregarColecaoYf(handle) {
  const hit = cacheYfColecoes.get(handle);
  if (hit && Date.now() < hit.expira) return hit.itens;
  const txt = await fetchComCache(`https://yellowfish.jp/collections/${handle}/products.json?limit=250`, 900);
  const j = JSON.parse(txt);
  const prods = Array.isArray(j?.products) ? j.products : [];
  cacheYfColecoes.set(handle, { itens: prods, expira: Date.now() + 600_000 });
  return prods;
}

function colecoesYfPara(tipo, f1) {
  if (tipo === 'molinetes') return ['spinning-reel-3000', 'spinning-reel-3500-throw-reel'];
  if (tipo === 'carretilhas') return ['bait-reel', 'salt-water-bait-reel-electric-reel'];
  // canicos: escolhe as coleções correspondentes à modalidade para cobrir mais itens sem baixar o site inteiro
  if (f1 === 'shore') return ['sea-bass-shore-jigging-fishing'];
  if (f1 === 'bass') return ['bass-fishing'];
  if (f1 === 'light') return ['small-fishing', 'squid-fishing'];
  if (f1 === 'jigging' || f1 === 'slow' || f1 === 'casting') return ['jigging-casting-fishing', 'boat-fishing'];
  return ['jigging-casting-fishing', 'sea-bass-shore-jigging-fishing', 'bass-fishing'];
}

async function buscarYellowfish({ tipo, f1, termosMarca, nomesAlt, modelo, filtros, modo, minYen, maxYen, incluirSucata }) {
  if (modo === 'encerrando') return [];
  const handles = colecoesYfPara(tipo, f1);
  const listas = await Promise.all(handles.map(h => carregarColecaoYf(h).catch(() => [])));
  const vistos = new Set();
  const prods = [];
  for (const l of listas) {
    for (const p of l) {
      if (p?.id && !vistos.has(p.id)) { vistos.add(p.id); prods.push(p); }
    }
  }

  const alvosMarca = [...termosMarca, ...nomesAlt].map(x => normalizarJp(x).toLowerCase()).filter(Boolean);
  const palavrasModelo = modelo ? normalizarJp(modelo).toLowerCase().split(/\s+/).filter(Boolean) : [];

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
    if (palavrasModelo.length && !palavrasModelo.every(pm => textoBusca.includes(pm))) continue;
    if (filtros.rxFiltro1 && !filtros.rxFiltro1.test(textoBusca)) continue;
    if (filtros.rxFiltro2 && !filtros.rxFiltro2.test(textoBusca)) continue;
    if (modo === 'conservacao' && !/新品|未使用|極美|美品/.test(textoBusca)) continue;

    const tituloCompleto = vendor && !vendor.includes('Yellowfish') ? `${vendor} · ${tituloLimpo}` : tituloLimpo;
    const dest = extrairDestaquesEquipamento(tituloCompleto, tipo, 'Usado');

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
      mao: dest.mao,
      partes: dest.partes,
      estadoTop: dest.estadoTop,
      spamSuspect: parecePecaOuSucata(tituloCompleto, incluirSucata),
      url: `https://yellowfish.jp/products/${p.handle}`,
    });
  }
  return resultado;
}

export async function executarBuscaEquipamentos(searchParams) {
  const tipoBruto = searchParams.get('tipo') || 'molinetes';
  const tipo = CONFIG_TIPO[tipoBruto] ? tipoBruto : 'molinetes';
  const cfg = CONFIG_TIPO[tipo];

  const marcaJa = normalizarJp(searchParams.get('marcaJa') || '');
  const marcaEn = normalizarJp(searchParams.get('marcaEn') || '');
  const modelo = normalizarJp(searchParams.get('modelo') || '');
  const f1 = normalizarJp(searchParams.get('f1') || '');
  const f2 = normalizarJp(searchParams.get('f2') || '');
  const extra = normalizarJp(searchParams.get('extra') || '');
  const modo = searchParams.get('modo') || 'novidades'; // novidades | menor | conservacao | encerrando | travel
  const tipoVenda = searchParams.get('venda') || 'todos';
  const ocultarSpam = searchParams.get('semSpam') !== '0';
  const incluirSucata = !ocultarSpam;
  const minYen = Math.max(0, parseInt(searchParams.get('minYen') || '0', 10) || 0);
  const maxYen = Math.max(0, parseInt(searchParams.get('maxYen') || '0', 10) || 0);

  const termosMarca = marcaJa
    ? marcaJa.split(/[／/・|]/).map(s => s.trim()).filter(Boolean)
    : (marcaEn ? [marcaEn] : []);
  const nomesAlt = marcaEn
    ? marcaEn.split(/[／/・|]/).map(s => s.replace(/\(.*?\)/g, '').trim()).filter(Boolean)
    : [];

  const modeloFinal = [modelo, extra].filter(Boolean).join(' ').trim();
  const filtros = montarFiltrosEspecificos(tipo, f1, f2, modo);
  const params = { cfg, tipo, f1, termosMarca, nomesAlt, modelo: modeloFinal, filtros, modo, minYen, maxYen, tipoVenda, incluirSucata };

  const [cambio, resYahoo, resBerry, resYellow] = await Promise.all([
    obterCambioJpy(),
    buscarYahoo(params).then(itens => ({ ok: true, itens })).catch(e => ({ ok: false, erro: e.message, itens: [] })),
    tipoVenda !== 'leilao'
      ? buscarBerryNet(params).then(itens => ({ ok: true, itens })).catch(e => ({ ok: false, erro: e.message, itens: [] }))
      : Promise.resolve({ ok: true, itens: [] }),
    tipoVenda !== 'leilao'
      ? buscarYellowfish(params).then(itens => ({ ok: true, itens })).catch(e => ({ ok: false, erro: e.message, itens: [] }))
      : Promise.resolve({ ok: true, itens: [] }),
  ]);

  let itens = [
    ...resYahoo.itens,
    ...resBerry.itens,
    ...resYellow.itens,
  ];

  // Confirma que a marca ou modelo buscado consta de fato no título (evita falsos positivos de descrição longa no Yahoo)
  if (termosMarca.length > 0) {
    const alvos = [...termosMarca, ...nomesAlt]
      .flatMap(x => {
        const n = normalizarJp(x).toUpperCase();
        if (n === 'MC WORKS\'') return ['MC WORKS', 'MCワークス', 'エムシーワークス'];
        if (n === 'OLYMPIC') return ['OLYMPIC', 'GRAPHITELEADER', 'オリムピック', 'グラファイトリーダー'];
        if (n === 'GAMAKATSU') return ['GAMAKATSU', 'LUXXE', 'がまかつ', 'ラグゼ'];
        return [n];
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

  if (modo === 'menor') {
    itens.sort((a, b) => a.priceYen - b.priceYen);
  } else if (modo === 'encerrando') {
    itens.sort((a, b) => (a.leftSeconds ?? 9e9) - (b.leftSeconds ?? 9e9));
  } else if (modo === 'conservacao') {
    const pesoEst = x => (x.estadoTop === 'novo' ? 0 : x.estadoTop === 'otimo' ? 1 : 2);
    itens.sort((a, b) => pesoEst(a) - pesoEst(b) || a.priceYen - b.priceYen);
  } else if (modo === 'travel') {
    itens.sort((a, b) => (a.partes === 'travel' ? 0 : 1) - (b.partes === 'travel' ? 0 : 1) || a.priceYen - b.priceYen);
  }

  return {
    atualizadoEm: new Date().toISOString(),
    cambioJpyBrl: cambio.brl,
    cambioJpyUsd: cambio.usd,
    consulta: { tipo, termosMarca, modelo: modeloFinal, f1, f2, modo, minYen, maxYen },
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
