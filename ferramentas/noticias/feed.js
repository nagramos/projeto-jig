// Leitura de feeds RSS/Atom (sem dependências). Usado por coletar.js.
export const decodificar = s => s
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&')
  .replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
export const tag = (bloco, nome) => { const m = bloco.match(new RegExp(`<${nome}(?:\\s[^>]*)?>([\\s\\S]*?)</${nome}>`, 'i')); return m ? decodificar(m[1]) : ''; };

export function lerFeed(xml) {
  const itens = [];
  for (const m of xml.matchAll(/<(item|entry)[\s>][\s\S]*?<\/\1>/gi)) {
    const b = m[0];
    const titulo = tag(b, 'title');
    let link = (b.match(/<link[^>]*rel=["']alternate["'][^>]*href=["']([^"']+)["']/i) || b.match(/<link[^>]*href=["']([^"']+)["'][^>]*\/?>/i) || [])[1] || tag(b, 'link');
    link = decodificar(link || '');
    const dataTxt = tag(b, 'pubDate') || tag(b, 'published') || tag(b, 'updated') || tag(b, 'dc:date');
    const t = Date.parse(dataTxt);
    const videoId = tag(b, 'yt:videoId') || null;
    // imagem de destaque (só o endereço; a página do site mostra direto da fonte): enclosure, media:content/thumbnail ou 1ª <img> do conteúdo
    const bruto = b.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
    const im = (bruto.match(/<enclosure[^>]+type=["']image[^>]*url=["']([^"']+)["']/i) || bruto.match(/<enclosure[^>]+url=["']([^"']+\.(?:jpe?g|png|webp))["']/i)
      || bruto.match(/<media:(?:content|thumbnail)[^>]+url=["']([^"']+)["']/i) || bruto.match(/<img[^>]+src=["'](https?:[^"']+)["']/i) || [])[1];
    const imagem = !videoId && im && /^https:/.test(im) ? im : null;
    if (titulo && link && !Number.isNaN(t)) itens.push({ titulo, url: link, t, videoId, imagem });
  }
  return itens;
}

