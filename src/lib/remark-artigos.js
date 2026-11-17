// Plugin do Markdown dos artigos: deixa o texto simples para quem edita.
//   ![descrição](/images/foto.jpg "legenda")      → foto com legenda
//   duas ou mais fotos juntas, uma por linha       → galeria de miniaturas
//   [Título do vídeo](https://youtu.be/CODIGO)    → vídeo do YouTube na página (sozinho numa linha)
// O site só transforma esses trechos; nada muda no arquivo do artigo.
const YT = /^https?:\/\/(?:www\.)?(?:youtube\.com\/watch\?(?:[^#]*&)?v=|youtu\.be\/|youtube(?:-nocookie)?\.com\/embed\/)([\w-]{11})/;
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const texto = n => (n.value ?? (n.children || []).map(texto).join(''));

function troca(p) {
  const fs = p.children.filter(c => c.type !== 'break' && !(c.type === 'text' && !c.value.trim()));
  if (fs.length === 1 && fs[0].type === 'image') {
    const i = fs[0];
    const leg = i.title ? `<figcaption>${esc(i.title)}</figcaption>` : '';
    return { type: 'html', value: `<figure class="art-fig"><img src="${esc(i.url)}" alt="${esc(i.alt)}" loading="lazy" decoding="async">${leg}</figure>` };
  }
  if (fs.length >= 2 && fs.every(c => c.type === 'image')) {
    const itens = fs.map(i => `<a href="${esc(i.url)}"><img src="${esc(i.url)}" alt="${esc(i.alt)}" loading="lazy" decoding="async"></a>`).join('');
    return { type: 'html', value: `<div class="art-galeria"><div>${itens}</div></div>` };
  }
  if (fs.length === 1 && fs[0].type === 'link') {
    const m = YT.exec(fs[0].url);
    if (m) {
      const t = texto(fs[0]).trim();
      const titulo = !t || /^https?:\/\//.test(t) ? 'Vídeo do YouTube' : t;
      return { type: 'html', value: `<div class="art-video"><iframe src="https://www.youtube-nocookie.com/embed/${m[1]}" title="${esc(titulo)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe></div>` };
    }
  }
  return p;
}

function anda(no) {
  if (!no.children) return;
  no.children = no.children.map(f => (f.type === 'paragraph' ? troca(f) : f));
  no.children.forEach(anda);
}

export default function remarkArtigos() {
  return tree => anda(tree);
}
