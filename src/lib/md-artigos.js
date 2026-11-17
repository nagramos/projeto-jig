// Deixa o Markdown dos artigos simples para quem edita (sem HTML):
//   ![descrição](/images/foto.jpg "legenda")      → foto com legenda
//   duas ou mais fotos juntas, uma por linha       → galeria de miniaturas
//   [Título do vídeo](https://youtu.be/CODIGO)    → vídeo do YouTube (sozinho numa linha)
// Roda em ferramentas/preparar-artigos.js, que copia src/artigos/ para
// src/artigos-gerado/ já com esses trechos convertidos (antes do build e do dev).
// Não depende de nenhum pacote extra.
const YT = /^https?:\/\/(?:www\.)?(?:youtube\.com\/watch\?(?:[^#\s]*&)?v=|youtu\.be\/|youtube(?:-nocookie)?\.com\/embed\/)([\w-]{11})\S*$/;
const IMG = /^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)\s*$/;
const LINK = /^\[([^\]]*)\]\(([^)\s]+)\)\s*$/;
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function bloco(linhas) {
  const ls = linhas.map(l => l.trim()).filter(Boolean);
  if (!ls.length) return null;
  const imgs = ls.map(l => IMG.exec(l));
  if (imgs.every(Boolean)) {
    if (imgs.length === 1) {
      const [, alt, src, leg] = imgs[0];
      const f = leg ? `<figcaption>${esc(leg)}</figcaption>` : '';
      return `<figure class="art-fig"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async">${f}</figure>`;
    }
    const it = imgs.map(([, alt, src]) => `<a href="${esc(src)}"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async"></a>`).join('');
    return `<div class="art-galeria"><div>${it}</div></div>`;
  }
  if (ls.length === 1) {
    const l = LINK.exec(ls[0]);
    const url = l ? l[2] : ls[0];
    const m = YT.exec(url);
    if (m) {
      const t = l ? l[1].trim() : '';
      return `<div class="art-video"><iframe src="https://www.youtube-nocookie.com/embed/${m[1]}" title="${esc(t || 'Vídeo do YouTube')}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe></div>`;
    }
  }
  return null;
}

export function transformaMarkdown(src) {
  const m = /^---\r?\n[\s\S]*?\r?\n---\r?\n/.exec(src);
  const cab = m ? m[0] : '';
  const linhas = src.slice(cab.length).split(/\r?\n/);
  const out = [];
  let atual = [];
  let cerca = false;
  const fecha = () => {
    const h = bloco(atual);
    if (h) out.push(h); else out.push(...atual);
    atual = [];
  };
  for (const l of linhas) {
    if (/^\s*(```|~~~)/.test(l)) { fecha(); cerca = !cerca; out.push(l); continue; }
    if (cerca) { out.push(l); continue; }
    if (!l.trim()) { fecha(); out.push(l); continue; }
    atual.push(l);
  }
  fecha();
  return cab + out.join('\n');
}
