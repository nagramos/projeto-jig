// Leitor da Xesta (xesta.jp/<modelo>/)
//  - tabela de cores: "カラー | 90g | 110g | ..." com "162 SBLT シルバーブルーグローテイル" e um código por peso
//  - fotos das cores depois de "カラーバリエーション"; o nome do arquivo traz o número da cor
//    ("ag_162sblt.jpg", "1_179.LHS_.jpg", "sb_slj_116_ks.jpg")
//  - sem tabela: as cores saem só das fotos (número + sigla)
import { limpar, semScripts, numero, pesos, tabelas, videos, montarTamanhos, montarCores } from '../lib/html.js';

const numerosDoArquivo = src => {
  const arq = decodeURIComponent(src.split('?')[0].split('/').pop()).replace(/\.(jpe?g|png|webp|gif)$/i, '').replace(/-\d+x\d+$/, '');
  return { arq, nums: [...arq.matchAll(/(?<![a-z])(\d{1,3})(?=[a-z._\-・ ]|$)/gi)].map(m => m[1].replace(/^0+(?=\d)/, '')) };
};

export function lerPagina(html) {
  const h = semScripts(html);
  const nameJa = null;
  const texto = limpar(h);

  // ---- Tabela de cores
  // (algumas páginas têm mais de uma tabela, uma por faixa de peso)
  const tabs = tabelas(h).filter(t => /カラー|COLOR/i.test(t.cab[0] || '') && t.cab.slice(1).some(c => pesos(c).length));
  const pesosTab = [...new Set(tabs.flatMap(t => t.cab.slice(1).map(c => pesos(c)[0]).filter(w => w != null)))].sort((a, b) => a - b);
  const linhas = tabs.flatMap(tab => {
    const pt = tab.cab.slice(1).map(c => pesos(c)[0] ?? null);
    return tab.linhas.map(l => {
      const m = (l[0] || '').match(/^#?(\d{1,3}[A-Z]?)[.\s]+([A-Z0-9・/&+_-]+)?\s*(.*)$/i);
      if (!m) return null;
      const ws = pt.filter((w, i) => w != null && l[i + 1] && !/^[-ー－‐]$/.test(l[i + 1]));
      return { code: m[1].replace(/^0+(?=\d)/, ''), sigla: m[2] || '', nome: (m[3] || '').trim(), weightsG: ws };
    }).filter(Boolean);
  });

  // ---- Pesos e medidas
  let listaPesos = pesosTab;
  if (!listaPesos.length) {
    const iCor = h.search(/カラーバリエーション|COLOR VARIATION|カラーラインナップ/);
    listaPesos = [...new Set(pesos(limpar(iCor > 0 ? h.slice(0, iCor) : h)))].filter(w => w <= 1000).sort((a, b) => a - b);
  }
  const medidas = new Map();
  for (const m of texto.matchAll(/(\d+(?:\.\d+)?)\s*g\s*[:：\/=・ ]\s*(\d+(?:\.\d+)?)\s*mm/gi)) medidas.set(parseFloat(m[1]), parseFloat(m[2]));
  const sizes = montarTamanhos(listaPesos.map(w => ({ weightG: w, lengthMm: medidas.get(w) ?? null })));

  // ---- Fotos das cores
  const iCor = h.search(/カラーバリエーション|COLOR VARIATION|カラーラインナップ/);
  const fim = iCor >= 0 ? h.slice(iCor).search(/ONLINE SHOP|オンラインショップ|<footer/i) : -1;
  const blocoCor = iCor >= 0 ? h.slice(iCor, fim > 0 ? iCor + fim : undefined) : '';
  const fotos = [...new Set([...blocoCor.matchAll(/<img[^>]+src="([^"]+)"/g)].map(m => m[1]))]
    .filter(src => !/logo|under|_img\d|banner|10thanni|map/i.test(src))
    .map(src => ({ src, ...numerosDoArquivo(src) }));

  let itens;
  if (linhas.length) {
    // fotos sem número no nome ("flare1.jpg"): usa a ordem, se a quantidade bater
    const codigos = [...new Set(linhas.map(l => l.code))];
    const porOrdem = fotos.length === codigos.length && !fotos.some(f => codigos.some(c => f.nums.includes(c.replace(/[A-Z]$/i, ''))));
    itens = linhas.map(l => {
      const foto = porOrdem ? fotos[codigos.indexOf(l.code)] : fotos.find(f => f.nums.includes(l.code.replace(/[A-Z]$/i, '')));
      return { code: l.code, nameJa: [l.sigla, l.nome].filter(Boolean).join(' ') || l.code, weightsG: l.weightsG, image: foto?.src || null };
    });
  } else {
    itens = fotos.filter(f => f.nums.length).map(f => {
      const code = f.nums.at(-1);
      const sigla = (f.arq.split(new RegExp(`(?<!\\d)${code}(?!\\d)`)).pop() || '').replace(/^[._\-\s]+|[._\-\s]+$/g, '').toUpperCase();
      return { code, nameJa: [code, sigla].filter(Boolean).join(' '), image: f.src };
    });
  }
  const colors = montarCores(itens, sizes.map(s => s.weightG));

  // ---- Textos
  const description = [...h.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)].map(m => limpar(m[1]))
    .filter(t => t.length > 50 && /[ぁ-んァ-ヶ一-龠]/.test(t) && !/静岡県|COPYRIGHT|お問い合/i.test(t)).slice(0, 4).join('\n\n');

  return { nameJa, discontinued: false, sizes, colors, features: [], description, videos: videos(h) };
}
