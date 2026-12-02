// Cartão de compartilhamento do jig (1080×1920, formato de Stories), desenhado no próprio aparelho. Só roda no navegador.
// Carregado por import() dinâmico a partir do botão Compartilhar da ficha, só nos aparelhos que aceitam compartilhar imagem.
// Dados: { nome, marca, pesos, cores, foto, amostras: [url...], lang }
const L = 1080, A = 1920;
const IND = '#0f1f3d', VERM = '#d4432a', SERIF = '"Noto Serif JP", "Noto Serif CJK JP", serif', SANS = '"Noto Sans JP", system-ui, sans-serif';

const carrega = src => new Promise((ok, erro) => { const i = new Image(); if (/^https?:/.test(src)) i.crossOrigin = 'anonymous'; i.onload = () => ok(i); i.onerror = () => erro(new Error('imagem não carregou: ' + src)); i.src = src; });
function retRedondo(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }

// papel branco com fibras bem leves (sorteio com semente fixa: o cartão sai igual toda vez)
function sorteio(seed) { return () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function papel(c) {
  c.fillStyle = '#fdfcf8'; c.fillRect(0, 0, L, A);
  const r = sorteio(11);
  for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(110,90,60,${0.025 + r() * 0.05})`; const t = 1 + r() * 1.6; c.fillRect(r() * L, r() * A, t, t); }
  c.lineWidth = 1;
  for (let i = 0; i < 700; i++) { const x = r() * L, y = r() * A, a = r() * Math.PI, n = 14 + r() * 44; c.strokeStyle = r() < .5 ? 'rgba(120,100,70,.05)' : 'rgba(150,130,100,.035)'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * n, y + Math.sin(a) * n); c.stroke(); }
}
// Jigpedia grande ("Jig" vermelhão e "pedia" índigo) e o subtítulo, abaixo da faixa que o Instagram cobre no topo
function marca(c, subtitulo) {
  c.font = `700 205px ${SERIF}`; c.textBaseline = 'alphabetic'; c.textAlign = 'left';
  const w1 = c.measureText('Jig').width, w2 = c.measureText('pedia').width, x = (L - w1 - w2) / 2;
  c.fillStyle = VERM; c.fillText('Jig', x, 468); c.fillStyle = IND; c.fillText('pedia', x + w1, 468);
  c.font = `500 52px ${SANS}`; c.textAlign = 'center'; c.fillStyle = '#3c4a66'; c.fillText(subtitulo, L / 2, 592);
}
// ondas do rodapé (arte do site), rente à borda de baixo
function ondasPe(c, img) { const sx = 1040, sw = 840, sh = img.height, dh = Math.round(L * sh / sw); c.drawImage(img, sx, 0, sw, sh, 0, A - dh, L, dh); }
// título do jig: reduz o tamanho sozinho até caber na largura
function tituloJig(c, t, y, larg) { let tam = 88; do { c.font = `700 ${tam}px ${SERIF}`; if (c.measureText(t).width <= larg) break; tam -= 2; } while (tam > 44); c.fillStyle = IND; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillText(t, L / 2, y); }
// foto na horizontal: fotos altas (jig em pé) giram 90° para usar a largura; as demais ficam como o fabricante fotografou
function fotoH(c, f, x, y, w, h, pad) {
  const alta = f.height > f.width * 1.25;
  c.save(); c.translate(x + w / 2, y + h / 2); if (alta) c.rotate(-Math.PI / 2);
  const aw = alta ? f.height : f.width, ah = alta ? f.width : f.height, k = Math.min((w - pad * 2) / aw, (h - pad * 2) / ah);
  c.drawImage(f, -f.width * k / 2, -f.height * k / 2, f.width * k, f.height * k); c.restore();
}
// fabricante em destaque; embaixo, pesos e cores separados por um filete
function dadosJig(c, d, y) {
  c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillStyle = IND; c.font = `700 56px ${SANS}`; c.fillText(d.marca, L / 2, y);
  const en = d.lang === 'en', ja = d.lang === 'ja';
  const rotCores = ja ? 'カラー' : d.cores === 1 ? (en ? 'color' : 'cor') : (en ? 'colors' : 'cores');
  const partes = [d.pesos, d.cores ? `${d.cores}${ja ? '' : ' '}${rotCores}` : ''].filter(Boolean); c.font = `500 46px ${SANS}`;
  const gap = 36, ws = partes.map(t => c.measureText(t).width), tot = ws.reduce((m, n) => m + n, 0) + gap * 2 * (partes.length - 1) + (partes.length > 1 ? 3 * (partes.length - 1) : 0);
  let x = (L - tot) / 2; c.textAlign = 'left'; c.fillStyle = '#3c4a66';
  partes.forEach((t, i) => { c.fillText(t, x, y + 66); x += ws[i]; if (i < partes.length - 1) { x += gap; c.fillStyle = '#9aa6bd'; c.fillRect(x, y + 66 - 40, 3, 52); c.fillStyle = '#3c4a66'; x += 3 + gap; } });
}
function pilula(c, y) { c.fillStyle = VERM; retRedondo(c, 270, y, 540, 96, 48); c.fill(); c.fillStyle = '#fff'; c.font = `700 52px ${SANS}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('jigpedia.com', L / 2, y + 50); c.textBaseline = 'alphabetic'; }

/** Gera o cartão e devolve um Blob JPEG. */
export async function gerarCartao(d) {
  const [foto, ondasImg, ...extras] = await Promise.all([carrega(d.foto), carrega('/images/ondas-rodape.webp'), ...(d.amostras || []).map(u => carrega(u).catch(() => null))]);
  try { await Promise.all([document.fonts.load('700 100px "Noto Serif JP"'), document.fonts.load('500 40px "Noto Sans JP"'), document.fonts.load('700 40px "Noto Sans JP"')]); } catch (e) { /* segue com a fonte reserva */ }
  const amostras = extras.filter(Boolean);
  const cv = document.createElement('canvas'); cv.width = L; cv.height = A; const c = cv.getContext('2d');
  papel(c); marca(c, d.lang === 'ja' ? 'メタルジグ図鑑' : d.lang === 'en' ? 'jigs for the curious' : 'jigs para curiosos');
  c.save(); c.translate(0, 26);
  tituloJig(c, d.nome, 712, 900);
  c.save(); c.globalCompositeOperation = 'multiply'; fotoH(c, foto, 70, 740, 940, 430, 20); c.restore(); // multiplicar: o fundo claro da foto some no papel
  if (amostras.length) {
    const t = 150, gap = 18, tot = amostras.length * t + gap * (amostras.length - 1); let x = (L - tot) / 2;
    amostras.forEach(im => { c.fillStyle = '#fff'; c.strokeStyle = IND; c.lineWidth = 3; retRedondo(c, x, 1190, t, t, 16); c.fill(); c.stroke(); c.save(); retRedondo(c, x, 1190, t, t, 16); c.clip(); fotoH(c, im, x, 1190, t, t, 10); c.restore(); x += t + gap; });
  }
  dadosJig(c, d, amostras.length ? 1432 : 1350);
  pilula(c, amostras.length ? 1548 : 1480);
  c.restore();
  ondasPe(c, ondasImg);
  return await new Promise((ok, erro) => cv.toBlob(b => (b ? ok(b) : erro(new Error('não foi possível gerar a imagem'))), 'image/jpeg', 0.9));
}
