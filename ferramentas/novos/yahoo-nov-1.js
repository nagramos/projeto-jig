// Base do GPT/Yahoo (nov/2026), lote 1: REARL (Runa Hisano) e Takamiya. Usa os CSVs do dono (imagens_oficiais_diretas e variantes_cores_JAN_confirmados).
// Rodar: node ferramentas/novos/yahoo-nov-1.js <imagens_oficiais_diretas.csv> <variantes_cores_JAN_confirmados.csv>
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, PUBLIC, RAIZ, lerJson, gravarJson, baixar } from '../lib/comum.js';
const B = path.join(RAIZ, 'ferramentas/brutos/yahoo-nov') + '/';
const [imgCsv, janCsv] = process.argv.slice(2);
function csv(f) { const t = fs.readFileSync(f, 'utf8').replace(/^﻿/, ''); const rows = []; let row = [], cur = '', q = false;
  for (let i = 0; i < t.length; i++) { const ch = t[i];
    if (q) { if (ch === '"') { if (t[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += ch; }
    else if (ch === '"') q = true; else if (ch === ';') { row.push(cur); cur = ''; } else if (ch === '\n' || ch === '\r') { if (ch === '\r' && t[i + 1] === '\n') i++; row.push(cur); if (row.some(x => x)) rows.push(row); row = []; cur = ''; } else cur += ch; }
  if (cur || row.length) { row.push(cur); rows.push(row); }
  const [h, ...r] = rows; return r.map(x => Object.fromEntries(h.map((k, i) => [k, x[i] ?? '']))); }
const imgs = csv(imgCsv), jans = csv(janCsv);
const patch = (fab, slug, fn) => { const a = path.join(DATA, 'jigs', fab, slug + '.json'); const j = lerJson(a); fn(j); gravarJson(a, j); };
const logo = async (id, arq, bg, src, w = 500) => { const dest = path.join(PUBLIC, `images/manufacturers/${id}/logo.png`); fs.mkdirSync(path.dirname(dest), { recursive: true });
  await sharp(B + arq).trim().resize({ width: w, withoutEnlargement: true }).png().toFile(dest);
  const a = path.join(DATA, 'manufacturers', id + '.json'); const d = lerJson(a); Object.assign(d, { logo: `/images/manufacturers/${id}/logo.png`, logoBg: bg, logoSource: src, countrySource: 'declarada', manufacturingCountry: null }); gravarJson(a, d); };

// ---------- fabricantes ----------
gravarFabricante({ id: 'runa-hisano', name: 'Runa Hisano', nameJa: 'ルナヒサノ', country: 'JP', website: 'https://runahisano.net/', summary: 'Empresa japonesa de artigos de pesca (varas, carretilhas, linhas, iscas e acessórios). Seus jigs e iscas metálicas saem sob a marca REARL.' });
gravarFabricante({ id: 'rearl', name: 'REARL', nameJa: null, country: 'JP', website: 'https://runahisano.net/?cat=131', summary: 'Marca de iscas e acessórios de pesca da Runa Hisano, com linha de metal jigs para shore casting (Metaiwashi, Bait-chic, Scale Jig Blade Tune, Fatty Jig +blade), a vibração metálica Bullmeta e o tairaba Tai Gomu.' });
await logo('runa-hisano', 'runahisano-logo.png', 'light', 'https://runahisano.net/wp/wp-content/uploads/2026/02/cd0199e03546ae7df176addcf5472622.png');
await logo('rearl', 'runahisano-logo.png', 'light', 'Logo da Runa Hisano (a REARL não tem logo próprio no site)');
patch0('manufacturers', 'rearl', d => { d.parent = 'runa-hisano'; });
gravarFabricante({ id: 'takamiya', name: 'Takamiya', nameJa: 'タカミヤ', country: 'JP', website: 'https://www.takamiya.co.jp/', summary: 'Grande empresa japonesa de artigos de pesca (varas, carretilhas, iscas e acessórios), marca própria da rede Takamiya. Aqui entram seus metal jigs Cosper Jig.' });
await logo('takamiya', 'takamiya-logo.png', 'light', 'https://www.takamiya.co.jp/fileadmin/bsdist/theme/img/takamiyalogo.png');
function patch0(dir, id, fn) { const a = path.join(DATA, dir, id + '.json'); const d = lerJson(a); fn(d); gravarJson(a, d); }

// ---------- REARL ----------
const RP = 'https://runahisano.net/?page_id=';
const og = async id => { const h = await baixar(RP + id); return (h.match(/og:image" content="([^"]+)"/) || [])[1] || null; };
const cor = (modelo, w) => imgs.filter(i => i.marca === 'REARL' && i.modelo === modelo).map((i, k) => ({ code: String(k + 1).padStart(2, '0'), nameJa: i.cor, name: i.cor, image: i.foto_url_direta, weightsG: w }));
const jan = (modelo, nome, pesos) => jans.filter(j => j.marca === 'REARL' && j.modelo === modelo && j.cor_japones === nome && pesos.includes(parseFloat(j.peso_g))).map(j => j.jan);
const R = [
  { id: 630, slug: 'metaiwashi', name: 'Metaiwashi', nameJa: 'メタイワシ', csv: 'METAIWASHI', w: [12, 21, 28, 40], lam: false,
    ja: 'ショアキャスティング用メタルジグ。センターバランス設計により飛距離の安定とさらに フォールはひらひらスロー系とアクションは大きめダートでハイアピール。ベイトに小イワシを模した、まさにマッチザベイトシルエット！青物から根魚、タチウオまでターゲット絞らないベストスタイル。',
    pt: 'Metal jig de shore casting com balanço no centro: voo estável, queda lenta e "flutuante" e ação de dart ampla e chamativa. Silhueta de sardinha pequena (match the bait), serve de pelágicos a peixes de pedra e tachiuo. 12, 21, 28 e 40 g, 5 cores.' },
  { id: 646, slug: 'metaiwashi-assist-hook', name: 'Metaiwashi Assist Hook Ver', nameJa: 'メタイワシ アシストフックバージョン', csv: 'METAIWASHI ASSIST HOOK Ver', w: [28, 40, 60], lam: false,
    ja: '大人気メタルジグ、メタイワシのアシストフックバージョン！センターバランス設計により飛距離の安定とさらに フォールはひらひらスロー系とアクションは大きめダートでハイアピール。ベイトに小イワシを模した、まさにマッチザベイトシルエット！青物から根魚、タチウオまでターゲット絞らないベストスタイル。',
    pt: 'Versão do Metaiwashi já equipada com assist hook. Mesmo corpo de balanço central e silhueta de sardinha. 28, 40 e 60 g, 3 cores (a linha tem ainda 80 g, fora do limite).' },
  { id: 600, slug: 'bait-chic', name: 'BAIT-chic', nameJa: 'ベイトチック', csv: 'BAIT-chic', w: [18, 30, 40], lam: false,
    ja: '本物のフィッシュベイトの模様をそのままホログラムシートにのせたリアルなベイト激似ジグ。左右非対称の形状でイレギュラーアクションも簡単に演出！ケイムラ発光のリアルカラー！',
    pt: 'Metal jig com a estampa de peixes-isca reais em adesivo holográfico, de forma assimétrica que faz ações irregulares com facilidade. Cores realistas com brilho UV (keimura): UV aji, UV iwashi e UV konoshiro. 18, 30 e 40 g.' },
  { id: 563, slug: 'scale-jig-blade-tune', name: 'Scale Jig Blade Tune', nameJa: 'スケイルジグ ブレードチューン', csv: 'SCALE JIG BLADE TUNE', w: [20, 30, 40], lam: true,
    ja: 'まるでリアルウロコ！？ウロコ模様のホログラムシートで強アピール。さらにコロラドブレードの強波動でやる気のない魚もスイッチオン！サワラやブリ、根魚まで対応のショアキャスティング用スピンテールジグ。',
    pt: 'Spin tail jig de shore casting com blade colorado pequeno na cauda, de corpo de baixo centro de gravidade e adesivo holográfico imitando escamas. Tinsel assist na frente e anzol simples firme atrás. Para sawara, buri e peixes de pedra. 20, 30 e 40 g, 5 cores. Jig com lâmina na cauda.' },
  { id: 299, slug: 'fatty-jig-blade', name: 'Fatty Jig +blade', nameJa: 'ファッティージグ プラスブレード', csv: 'FATTY JIG +blade', w: [30, 40, 60], lam: true,
    ja: 'ブレード装備・ぶっ飛び設計のキャスティングジグ。背面フラット設計で浮き上がりを抑えキッチリターゲットレンジをアクション！',
    pt: 'Jig de casting com blade e desenho "para jogar longe": o dorso plano evita que suba e mantém a ação na faixa de profundidade certa. 30, 40 e 60 g, 3 cores. Jig com lâmina.' },
];
for (const m of R) {
  const cs = cor(m.csv, m.w); for (const c of cs) c.jan = undefined;
  await gravarModelo({ fab: 'rearl', slug: m.slug, name: m.name, nameJa: m.nameJa, url: RP + m.id, sizes: m.w.map(w => ({ weightG: w })), colors: cs, galeria: [await og(m.id)].filter(Boolean), videos: [], description: m.ja, features: [] });
  patch('rearl', m.slug, j => { j.images.main = j.images.gallery[0] || j.images.main; for (const c of j.colors) { const l = jan(m.csv, c.nameJa, m.w); if (l.length) c.jan = l; } j.description.pt = m.pt; j.status = 'extracted'; });
}
// Bullmeta (VIB; 72/78/106 mm = 21/28/32 g) e Tai Gomu (tairaba; só 60 g)
await gravarModelo({ fab: 'rearl', slug: 'bullmeta', name: 'Bullmeta', nameJa: 'ブルメタ', url: RP + 1202, sizes: [{ weightG: 21, lengthMm: 72 }, { weightG: 28, lengthMm: 78 }, { weightG: 32, lengthMm: 106 }],
  colors: ['ゼブラグロー', 'ピンクキャンディー', 'ブルピンうろこいわし', 'うろこシルバー'].map((c, i) => ({ code: String(i + 1).padStart(2, '0'), nameJa: c, name: c, weightsG: [21, 28, 32] })), galeria: [B + 'bm3.jpg'], videos: [],
  description: 'シーバスから青物まで対応の投げて巻くだけ簡単メタルバイブ！樹脂バイブレーションよりも空気抵抗がなく飛距離が大幅アップ。フォールスピードも速く素早く狙いのレンジを攻略！人気２１ｇ、２８ｇ、３２ｇのどストライクサイズに人気カラー４色展開。', features: [] });
patch('rearl', 'bullmeta', j => { j.images.main = j.images.gallery[0]; j.description.pt = 'Metal vibration "é só lançar e recolher", para robalo e peixes pelágicos. Sem a resistência do ar de uma vibração de resina, voa bem mais longe; cai rápido e chega logo à profundidade. Três tamanhos: 72 mm (21 g), 78 mm (28 g) e 106 mm (32 g), com anzol #8 (#6 no 106) e 4 cores. Entrou por decisão do dono (vibração, fora do padrão de metal jig).'; j.status = 'extracted'; });
await gravarModelo({ fab: 'rearl', slug: 'tai-gomu', name: 'Tai Gomu', nameJa: '鯛GOMU', url: RP + 458, sizes: [{ weightG: 60 }],
  colors: ['蛍光オレギン', 'オレンジサファイア', 'オレンジゴールド', 'ゴールドレッド', 'レッドオレンジ'].map((c, i) => ({ code: String(i + 1).padStart(2, '0'), nameJa: c, name: c, weightsG: [60] })), galeria: [B + 'tg1.jpg'], videos: [],
  description: '喰い込み重視の遊動式。掛かりの良い小針採用。バラシの少ない内向きフックセッティング。', features: [] });
patch('rearl', 'tai-gomu', j => { j.images.main = j.images.gallery[0]; j.description.pt = 'Tairaba (tai rubber) de cabeça deslizante (yūdō-shiki), que favorece a mordida firme, com anzóis pequenos de boa fisgada em montagem voltada para dentro para perder menos peixe. A linha vai de 60 a 120 g; só o de 60 g está no catálogo. 5 cores. Entrou como exceção de tairaba (≤60 g).'; j.status = 'extracted'; });

// ---------- Takamiya Cosper Jig ----------
const T = [
  { slug: 'cosper-jig', name: 'Cosper Jig', nameJa: 'コスパージグ', csv: 'COSPER JIG', page: 'product4996774235822', w: [20, 30, 60], desc: '圧倒的な飛距離を誇るスタンダードなメタルジグ!ゆっくりとヒラ打ちしながらフォールし、ターゲットに絶妙な「食わせの間」を与えます!',
    pt: 'Metal jig padrão de grande alcance. Cai de forma lenta, com "hira-uchi" (bate de lado), dando ao alvo o instante certo para morder. Para robalo (seabass), sawara, tachiuo, kijihata (garoupa), linguado, kanpachi e hiramasa. 20, 30 e 60 g (anzol #6, #6 e #4), 3 cores: Holo Silver, Blue Pink e Red Gold.' },
  { slug: 'cosper-jig-mini', name: 'Cosper Jig Mini', nameJa: 'コスパージグ ミニ', csv: 'COSPER JIG Mini', page: 'product4996774235914', w: [5, 10], desc: 'アジ、メバル、カマス、メッキなど様々な魚種をターゲットにする小型メタルジグ。ワームでは攻略が難しい深場や沖に潜む大型を狙い撃て!',
    pt: 'Micro metal jig para aji, mebaru, kamasu, mekki e outros peixes pequenos; alcança fundos e distâncias que o worm não alcança e pega os maiores. 5 e 10 g (anzol #14 e #12), 3 cores: Holo Silver, Blue Silver e Pink Gold.' },
];
for (const m of T) {
  const vs = jans.filter(j => j.marca === 'TAKAMIYA' && j.modelo === m.csv);
  const nomes = [...new Set(vs.map(v => v.cor_japones))];
  const cs = nomes.map((n, k) => ({ code: String(k + 1).padStart(2, '0'), nameJa: n, name: n, weightsG: [...new Set(vs.filter(v => v.cor_japones === n).map(v => parseFloat(v.peso_g)))].sort((a, b) => a - b), image: `https://www.takamiya.co.jp/ebase/productimages/${vs.find(v => v.cor_japones === n).jan}_1.jpg` }));
  await gravarModelo({ fab: 'takamiya', slug: m.slug, name: m.name, nameJa: m.nameJa, url: `https://www.takamiya.co.jp/ebase/${m.page}.html`, sizes: m.w.map(w => ({ weightG: w })), colors: cs, galeria: [], videos: [], description: m.desc, features: [] });
  patch('takamiya', m.slug, j => { for (const c of j.colors) c.jan = [...new Set(vs.filter(v => v.cor_japones === c.nameJa).sort((a, b) => a.peso_g - b.peso_g).map(v => v.jan))]; j.description.pt = m.pt; j.status = 'extracted'; });
}
