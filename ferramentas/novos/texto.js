// HTML -> texto com quebras de linha (e, se pedido, marcadores [IMG url]).
export function texto(h, { img = false } = {}) {
  let s = h.replace(/<(script|style|svg|noscript)\b[\s\S]*?<\/\1>/gi, '').replace(/<!--[\s\S]*?-->/g, '');
  if (img) s = s.replace(/<img\b[^>]*?\b(?:data-src|src)="([^"]+)"[^>]*>/gi, (m, u) => ` [IMG ${u.replace(/&amp;/g, '&')}] `);
  return s.replace(/<br\s*\/?>|<\/(p|div|li|tr|h\d|dd|dt|figcaption)>/gi, '\n').replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0?39;|&rsquo;/g, "'").replace(/&nbsp;/g, ' ').replace(/&yen;/g, '¥')
    .replace(/&#(\d+);/g, (m, n) => String.fromCodePoint(+n)).replace(/[ \t　]+/g, ' ').replace(/ *\n */g, '\n');
}
