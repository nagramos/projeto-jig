// Leitor da Daiwa (www.daiwa.com/jp/product/<codigo>)
// Recebe o HTML de uma página de produto e devolve os dados estruturados.
//
// Como a página da Daiwa é organizada:
//  - uma tabela de especificações com 1 linha por cor e peso
//    ("アンバージグ 60g ブルーグロー" | medida | peso | preço | código JAN);
//  - uma galeria de fotos (<li><div class="img"><img></div><p class="caption">cor</p></li>);
//    nas páginas novas o nome do arquivo traz o código JAN e o nome da cor em inglês;
//  - texto de apresentação (div.d1) e destaques (div.cap).
import { traduzirCor } from '../lib/cores.js';

const limpar = t => String(t || '')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .normalize('NFKC')
  .replace(/\s+/g, ' ').trim();

// para comparar nomes de cor: sem espaços, sem "(80g)" / "(夜光)" no final
// e com as abreviações da Daiwa unificadas (CH = クラッシュホロ, PH = パラレルホロ, 赤金 = アカキン...)
const ABREV = [
  ['クラッシュホロ', 'CH'], ['パラレルホロ', 'PH'], ['アデルフラッシュ', 'AF'], ['グローヘッド', 'GH'], ['グローベリー', 'GB'],
  ['赤金', 'アカキン'], ['夜光', 'グロー'], ['ゴールド', 'G'],
];
const chave = s => {
  let k = limpar(s).replace(/[（(][^）)]*[)）]/g, '').replace(/^\d+(?:\.\d+)?g?\s+/i, '');
  for (const [a, b] of ABREV) k = k.split(a).join(b);
  return k.replace(/[\s・ー\-]/g, '').toUpperCase();
};
const numero = s => { const m = String(s).replace(/,/g, '').match(/\d+(?:\.\d+)?/); return m ? parseFloat(m[0]) : null; };

function tabelas(html) {
  return [...html.matchAll(/<table[\s\S]*?<\/table>/g)].map(t => {
    const linhas = [...t[0].matchAll(/<tr[\s\S]*?<\/tr>/g)]
      .map(r => [...r[0].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g)].map(c => limpar(c[1])));
    return { cab: linhas[0] || [], linhas: linhas.slice(1).filter(l => l.length) };
  });
}

/** "TG_BAIT_60_FH_GLOW_EDGE_SILVER_4550133408632.jpg" -> { jan, nome: "FH Glow Edge Silver" } */
function lerArquivo(url) {
  const arq = decodeURIComponent(url.split('?')[0].split('/').pop()).replace(/\.\w+$/, '').replace(/_\d+px$/i, '');
  const jan = (arq.match(/_(\d{13})$/) || [])[1] || null;
  if (!jan) return { jan: null, nome: null };
  const partes = arq.replace(/_\d{13}$/, '').split('_');
  const iPeso = partes.findLastIndex(p => /^\d+(?:\.\d+)?G?$/i.test(p));
  const resto = iPeso >= 0 ? partes.slice(iPeso + 1) : [];
  const nome = resto.map(p => p.length <= 2 ? p.toUpperCase() : p[0] + p.slice(1).toLowerCase()).join(' ');
  return { jan, nome: nome || null };
}

export function lerPagina(html) {
  const titulo = limpar((html.match(/<title>([^<]*)/) || [])[1]);
  const nameJa = titulo.split(/[｜|]/)[0].replace(/\((ルアー|メタルジグ)[^)]*\)$/, '').trim() || null;

  // ---- Tabela principal (a que tem código JAN; senão, a maior com "アイテム")
  const todas = tabelas(html).filter(t => t.cab[0] === 'アイテム');
  const comJan = todas.filter(t => t.cab.includes('JAN'));
  const usar = comJan.length ? comJan : todas.sort((a, b) => b.linhas.length - a.linhas.length).slice(0, 1);

  const tamanhos = new Map();
  const cores = new Map();
  for (const t of usar) {
    const col = re => t.cab.findIndex(h => re.test(h));
    const cPeso = col(/標準自重\(g\)/), cMm = col(/サイズ\(mm\)/), cPreco = col(/価格/), cJan = col(/^JAN$/);
    for (const l of t.linhas) {
      const item = l[0] || '';
      const partes = item.split(' ');
      // peso: coluna "標準自重(g)" ou no nome do item ("60g", "80G", "TGベイト30", "ベーシック-QH100", "RF 100")
      let peso = cPeso >= 0 ? numero(l[cPeso]) : null;
      const pesoDe = p => { const m = p.match(/(\d+(?:\.\d+)?)g?$/i); return m ? parseFloat(m[1]) : null; };
      let iPeso = peso != null ? partes.findIndex(p => pesoDe(p) === peso) : -1;
      if (iPeso < 0) iPeso = partes.findIndex(p => /\d+(?:\.\d+)?g$/i.test(p));
      if (iPeso < 0) iPeso = partes.findIndex(p => /\d$/.test(p));
      if (peso == null && iPeso >= 0) peso = pesoDe(partes[iPeso]);
      if (iPeso < 0) iPeso = 0;
      const nomeCor = partes.slice(iPeso + 1).join(' ').trim();
      if (peso == null || !nomeCor) continue;

      const tam = tamanhos.get(peso) || { weightG: peso, lengthMm: null, widthMm: null, priceJpy: null };
      if (cMm >= 0 && tam.lengthMm == null) tam.lengthMm = numero(l[cMm]);
      if (cPreco >= 0 && tam.priceJpy == null) tam.priceJpy = numero(l[cPreco]);
      tamanhos.set(peso, tam);

      const k = chave(nomeCor);
      const cor = cores.get(k) || { nameJa: nomeCor, weightsG: [], jans: [] };
      if (!cor.weightsG.includes(peso)) cor.weightsG.push(peso);
      if (cJan >= 0 && l[cJan]) cor.jans.push(l[cJan]);
      cores.set(k, cor);
    }
  }

  // medidas que só aparecem no texto: "60g=123mm（アイ含む133mm）"
  const texto = limpar(html);
  for (const m of texto.matchAll(/(\d+(?:\.\d+)?)g\s*[=:：]\s*(\d+(?:\.\d+)?)mm/gi)) {
    const t = tamanhos.get(parseFloat(m[1]));
    if (t && t.lengthMm == null) t.lengthMm = parseFloat(m[2]);
  }
  const sizes = [...tamanhos.values()].sort((a, b) => a.weightG - b.weightG);

  // ---- Galeria de fotos das cores
  const fotos = [...html.matchAll(/<li>\s*<div class="img">\s*<img src="?([^"\s>]+)"?[^>]*>\s*<\/div>\s*<p class="caption">([\s\S]*?)<\/p>/g)]
    .map(m => ({ url: m[1].replace(/&amp;/g, '&'), legenda: limpar(m[2]), ...lerArquivo(m[1]) }));

  const lista = [...cores.values()];
  const acharCor = f => {
    if (f.jan) { const c = lista.find(c => c.jans.includes(f.jan)); if (c) return c; }
    const k = chave(f.legenda);
    if (!k) return null;
    return lista.find(c => chave(c.nameJa) === k)
      || lista.find(c => chave(c.nameJa).endsWith(k) || k.endsWith(chave(c.nameJa)))
      || null;
  };
  const sobra = [];
  for (const f of fotos) {
    const c = acharCor(f);
    if (c && !c.foto) { c.foto = f.url; if (f.nome) c.nomeEn = f.nome; }
    else if (!c) sobra.push(f);
  }

  const colors = lista.map((c, i) => ({
    code: String(i + 1).padStart(2, '0'),
    nameJa: c.nameJa,
    name: c.nomeEn || traduzirCor(c.nameJa),
    nameReviewed: false,
    family: null,
    familyJa: null,
    isNew: false,
    weightsG: c.weightsG.sort((a, b) => a - b),
    jan: c.jans,
    image: null,
    sourceImage: c.foto || null,
  }));

  // ---- Textos
  // apresentação: div.d1; se não houver, os div.text antes do primeiro destaque (div.cap)
  const textos = (re, h) => [...h.matchAll(re)].map(m => limpar(m[1])).filter(t => t && !t.startsWith('※'));
  let description = textos(/<div class="d1">([\s\S]*?)<\/div>/g, html).join('\n\n');
  if (!description) {
    const iCap = html.search(/<div class="cap">/);
    const reTexto = /<div class="text">([\s\S]*?)<\/div>/g;
    description = (iCap > 0 && textos(reTexto, html.slice(0, iCap)).join('\n\n')) || textos(reTexto, html).slice(0, 2).join('\n\n');
  }
  const features = [...html.matchAll(/<div class="cap">([\s\S]*?)<\/div>/g)].map(m => limpar(m[1]))
    .filter(Boolean).map(ja => ({ ja, pt: '' }));

  const videos = [...new Set([...html.matchAll(/(?:youtube\.com\/embed\/|youtu\.be\/|youtube\.com\/watch\?v=)([\w-]{11})/g)].map(m => m[1]))]
    .map(id => ({ provider: 'youtube', youtubeId: id, title: '', scope: 'model', lang: 'ja' }));

  return {
    nameJa,
    discontinued: false,
    sizes,
    colors,
    features,
    description,
    videos,
    fotosSemCor: sobra.map(f => ({ url: f.url, legenda: f.legenda })),
  };
}
