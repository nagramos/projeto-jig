// Player da página Aprenda: o YouTube só é carregado quando a pessoa toca na capa (nada toca ao abrir a página).
// Embed oficial sem cookies: https://www.youtube-nocookie.com/embed/<ID>?start=<s>  (+ autoplay=1, só depois do clique).
export function iniciarPlayers(raiz = document) {
  raiz.addEventListener('click', e => {
    const capa = e.target.closest('.facade');
    if (!capa || !capa.dataset.id) return;
    const inicio = parseInt(capa.dataset.inicio || '0', 10);
    const q = new URLSearchParams();
    if (inicio > 0) q.set('start', String(inicio));
    q.set('autoplay', '1');
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(capa.dataset.id)}?${q}`;
    f.title = capa.getAttribute('aria-label') || 'Vídeo';
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.setAttribute('allowfullscreen', '');
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    capa.parentElement.replaceChildren(f);
  });
}
