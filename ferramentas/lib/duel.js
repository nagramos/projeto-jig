// Leitor das fichas de produto da DUEL / YO-ZURI (duel.co.jp/products/detail.php?pid=N).
// Devolve: nomes, texto de visão geral, vídeos, fotos "hero" (produto e uso), características (título, texto, foto),
// ação, cores (código, nome, nome em japonês, texto, foto, noturno) e a tabela de tamanhos (peso, comprimento, anzol, argola, JAN por cor).
const base = 'https://www.duel.co.jp';
const abs = u => (u.startsWith('http') ? u : base + u).replace(/\?.*$/, '');
const limpa = s => s.replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#039;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/[ \t]+/g, ' ').replace(/\s*\n\s*/g, '\n').trim();

export function lerDuel(h) {
  const semScript = h.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<!--[\s\S]*?-->/g, '');
  const titulo = limpa((semScript.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '').replace(/\s*-\s*釣具の総合メーカー.*$/, '');
  const pos = id => semScript.search(new RegExp(`id="${id}"`));
  const iOver = pos('overview'), iFeat = pos('feature'), iCor = pos('color'), iSpec = pos('spec');
  const fim = (i, outros) => { const l = outros.filter(x => x > i).sort((x, y) => x - y)[0]; return l || semScript.length; };
  const secOver = iOver > 0 ? semScript.slice(iOver, fim(iOver, [iFeat, iCor, iSpec])) : '';
  // vídeos do YouTube
  const videos = [...new Set([...h.matchAll(/(?:youtube\.com\/(?:embed\/|watch\?v=)|youtu\.be\/|img\.youtube\.com\/vi\/)([\w-]{11})/g)].map(m => m[1]))];
  // fotos do topo (produto, embalagem e fotos de uso)
  const slider = secOver.split('p-slick-thumb')[0];
  const hero = [...new Set([...slider.matchAll(/<img[^>]+src="(\/storage\/product\/[^"]+)"/g)].map(m => abs(m[1])))];
  // visão geral: título e texto
  const headline = limpa((secOver.match(/p-product_ttl[^>]*>([\s\S]*?)<\/h3>/) || [])[1] || '');
  const corpo = limpa((secOver.match(/p-product_text[^>]*>([\s\S]*?)<\/p>\s*<\/div>/) || [])[1] || '').replace(/\n+/g, ' ');
  const checks = [...secOver.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map(m => limpa(m[1])).filter(x => x && !/^(発売中|新製品|限定)$/.test(x));
  const visao = [headline, corpo].filter(Boolean).join('\n');
  // características: blocos <li> com <img>, _ttl e _text
  const feats = [];
  if (iFeat > 0) {
    const bloco = semScript.slice(iFeat, fim(iFeat, [iCor, iSpec]));
    for (const m of bloco.matchAll(/<li[^>]*c-col-12[^>]*>([\s\S]*?)(?=<li[^>]*c-col-12|$)/g)) {
      const s = m[1]; const im = (s.match(/<img[^>]+src="([^"]+)"/) || [])[1]; const t = limpa((s.match(/<h2[^>]*class="_ttl"[^>]*>([\s\S]*?)<\/h2>/) || [])[1] || ''); const x = limpa((s.match(/<p[^>]*class="_text"[^>]*>([\s\S]*?)<\/p>\s*(?:<a|<\/div|<\/li|$)/) || s.match(/<p[^>]*class="_text"[^>]*>([\s\S]*?)<\/p>/) || [])[1] || '');
      if (t || x) feats.push({ titleJa: t, textJa: x, image: im ? abs(im) : null, patent: /Patent/i.test(s) });
    }
  }
  // cores
  const cores = [];
  const blocoC = iCor > 0 ? semScript.slice(iCor, fim(iCor, [iSpec])) : '';
  for (const m of blocoC.matchAll(/<li[^>]*class="c-grid-product_col[^"]*"[^>]*>([\s\S]*?)<\/li>/g)) {
    const s = m[1]; const im = (s.match(/<img[^>]+src="([^"]+)"/) || [])[1]; const ttl = limpa((s.match(/p-product-list_ttl[^>]*>([\s\S]*?)<\/h2>/) || [])[1] || ''); const ja = limpa((s.match(/p-product-list_size[^>]*>([\s\S]*?)<\/h3>/) || [])[1] || ''); const tx = limpa((s.match(/p-product-list_text[^>]*>([\s\S]*?)<\/p>/) || [])[1] || '');
    const mm = ttl.match(/^(\w+)\.(.+)$/); cores.push({ code: mm ? mm[1] : '', name: mm ? mm[2].trim() : ttl, nameJa: ja, textJa: tx, image: im ? abs(im) : null, glow: /夜光/.test(s) });
  }
  // tabela de especificações em texto
  const iRel = semScript.search(/関連商品/);
  const spec = limpa(semScript.slice(iSpec > 0 ? iSpec : 0, iRel > iSpec ? iRel : undefined)).replace(/\n+/g, ' ');
  const tam = []; const iJan = spec.indexOf('注文番号 サイズ カラー');
  const t1 = spec.slice(spec.indexOf('価格') + 2, iJan > 0 ? iJan : undefined);
  for (const linha of t1.split(/(?=F\d+-)/)) {
    const m = linha.trim().match(/^(F\d+-?)\s+(\S+)\s+(\S+)\s+(\d+(?:\.\d+)?)g\s+(\S+)\s+(\S+)\s+(.*?)\s*(?:オープン価格|[¥￥]\s*[\d,]+).*$/);
    if (!m) continue;
    const mm = (m[3].match(/^(\d+(?:\.\d+)?)mm$/) || [])[1];
    tam.push({ order: m[1], type: m[2] === '-' ? null : m[2], lengthMm: mm ? parseFloat(mm) : null, weightG: parseFloat(m[4]), ring: m[5] === '-' ? null : m[5], hook: m[6] === '-' ? null : m[6], extra: m[7] });
  }
  const jan = [];
  if (iJan > 0) for (const m of spec.slice(iJan).matchAll(/(F\d+-?)\s+(\d+(?:\.\d+)?)(g|mm)\s+(\S+)\s+(\S+)\s+(\d{8,14})/g)) jan.push({ order: m[1], size: m[2] + m[3], color: m[4], code: m[5] === '-' ? null : m[5], jan: m[6] });
  return { titulo, videos, hero, visao, checks, feats, cores, tam, jan };
}
