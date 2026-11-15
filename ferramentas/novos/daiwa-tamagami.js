// Daiwa 紅牙ブレードブレーカーTG玉神 e 玉神ヘッド (nov/2026): cria o esqueleto; depois  npm run ler -- daiwa <modelo>  completa pesos, cores e fotos.
import path from 'node:path';
import { DATA, lerJson, gravarJson, hoje } from '../lib/comum.js';
const itens = [
  ['kohga-blade-breaker-tg-tamagami', '紅牙ブレードブレーカーTG玉神', 'KOHGA BLADE BREAKER TG TAMAGAMI', 'https://www.daiwa.com/jp/product/pj6atca'],
  ['kohga-blade-breaker-tg-tamagami-head', '紅牙ブレードブレーカーTG玉神ヘッド', 'KOHGA BLADE BREAKER TG TAMAGAMI HEAD', 'https://www.daiwa.com/jp/product/zu6b9rp'],
];
for (const [slug, ja, name, url] of itens) {
  const arq = path.join(DATA, 'jigs/daiwa', slug + '.json');
  if (lerJson(arq)) { console.log('já existe', slug); continue; }
  gravarJson(arq, { id: `daiwa/${slug}`, slug, manufacturer: 'daiwa', name, nameJa: ja, series: null, category: 'metal-jig', status: 'basic', sizes: [], variants: [], colors: [], features: [], description: { ja: '', pt: '' }, images: { main: null, gallery: [] }, videos: [], links: { manufacturer: url, additional: [], whereToBuy: [] }, howToFish: { pt: '' }, discontinued: false, addedAt: hoje(), addedTs: new Date().toISOString(), source: { reader: 'daiwa', url, fetchedAt: null, reviewedAt: null } });
  console.log('esqueleto', slug);
}

// ---- Passo 2 (depois do leitor): limita a 45 e 60 g, acrescenta as 3 cores Amadai-tune e monta a ficha do Head ----
import { gravarModelo } from './montar.js';
const AZ = 'https://390386bd-1bf0-4900-aa10-cac1793c9a23-afd-dqdkdpcqgcc6hahm.z01.azurefd.net/-/media/Project/globeride/daiwa_com_jp/resources/fishing/item/lure/salt_le/kohga_blade_breaker_tg/tsuika/';
const AZH = 'https://390386bd-1bf0-4900-aa10-cac1793c9a23-afd-dqdkdpcqgcc6hahm.z01.azurefd.net/-/media/Project/globeride/daiwa_com_jp/001_product_photo/lure/';
const amadai = [['ケイムラシルバー（アマダイチューン）', 'Keimura Silver (Amadai Tune)', 'KOHGA_BLADEBREAKER_TG_TAMAGAMI_A,-d-,t,-d-,100G_KEIMURASILVER_4550133579691.jpg', 'KOHGA_BLADEBREAKER_TG_TAMAGAMI_A,-d-,T,-d-,HEAD100G_KEIMURASILVER_4550133579936.jpg'],
  ['桜グロー（アマダイチューン）', 'Sakura Glow (Amadai Tune)', 'KOHGA_BLADEBREAKER_TG_TAMAGAMI_A,-d-,t,-d-,100G_SAKURA_GLOW_4550133579707.jpg', 'KOHGA_BLADEBREAKER_TG_TAMAGAMI_A,-d-,T,-d-,HEAD100G_SAKURA_GLOW_4550133579943.jpg'],
  ['ケイムラドチャート（アマダイチューン）', 'Keimura Do Chart (Amadai Tune)', 'KOHGA_BLADEBREAKER_TG_TAMAGAMI_A,-d-,t,-d-,100G_KEIMURACHART_4550133579714.jpg', 'KOHGA_BLADEBREAKER_TG_TAMAGAMI_A,-d-,T,-d-,HEAD100G_KEIMURADOCHART_4550133579950.jpg']];
const PT1 = 'Tai-rabá de cabeça de tungstênio da linha Kohga (Daiwa), criado a partir do conceito "Tamagami" do capitão Nakai Issei: o anzol fica perto da cabeça, para fisgar o pargo que ataca a cabeça direto, e a lâmina na cauda estabiliza a nadada e chama a atenção. O sistema β de unidade permite trocar a gravata e o anzol sem cortar o líder. Há versões "Amadai Tune", com gravata extragrossa "Padesha" para o amadai (tilefish). A linha vai de 45 a 150 g; aqui constam 45 e 60 g.';
const PT2 = 'Cabeça avulsa do Kohga Blade Breaker TG Tamagami (tai-rabá com lâmina, de tungstênio e conceito "Tamagami"), vendida sem gravata nem anzol por pedido de quem queria montar a própria. A linha vai de 45 a 250 g; aqui constam 45 e 60 g. Há três cores "Amadai Tune", escolhidas pelo capitão Nakai Issei para o amadai (tilefish).';
{ // ficha principal
  const a = path.join(DATA, 'jigs/daiwa/kohga-blade-breaker-tg-tamagami.json'); const j = lerJson(a);
  if (j.sizes.length) {
    j.sizes = j.sizes.filter(s => s.weightG <= 60); j.colors.forEach(c => { c.weightsG = (c.weightsG || []).filter(w => w <= 60); });
    for (const [ja, en, f] of amadai) if (!j.colors.some(c => c.nameJa === ja)) j.colors.push({ code: String(j.colors.length + 1).padStart(2, '0'), nameJa: ja, name: en, nameReviewed: false, tags: [], isNew: false, weightsG: [45, 60], image: null, sourceImage: AZ + f, jan: [] });
    j.description.pt = PT1; j.status = 'extracted'; gravarJson(a, j);
  }
}
{ // ficha do Head
  const a = path.join(DATA, 'jigs/daiwa/kohga-blade-breaker-tg-tamagami-head.json'); const j0 = lerJson(a);
  if (!j0.sizes.length) {
    const std = [['紅牙レッド', 'Kohga Red'], ['紅牙オレンジ', 'Kohga Orange'], ['PHアカキン', 'PH Akakin'], ['PHグリーンゴールド', 'PH Green Gold'], ['PHブルピンゴールド', 'PH Blue Pink Gold']];
    await gravarModelo({ fab: 'daiwa', slug: 'kohga-blade-breaker-tg-tamagami-head', name: 'KOHGA BLADE BREAKER TG TAMAGAMI HEAD', nameJa: '紅牙ブレードブレーカーTG玉神ヘッド', url: 'https://www.daiwa.com/jp/product/zu6b9rp',
      sizes: [{ weightG: 45, lengthMm: 34.6 }, { weightG: 60, lengthMm: 38.1 }],
      colors: [...std.map(([ja, en], i) => ({ code: String(i + 1).padStart(2, '0'), nameJa: ja, name: en, weightsG: [45, 60] })), ...amadai.map(([ja, en, , f], i) => ({ code: String(std.length + i + 1).padStart(2, '0'), nameJa: ja, name: en, weightsG: [45, 60], image: AZH + '002/xy2g6qk_KOHGA_BLADEBREAKER_TG_TAMAGAMI_A,-d-,T,-d-,HEAD/' + f }))],
      galeria: [AZH + '001/zu6b9rp_KOHGA-BRADE-BREAKER-TG-TAMAGAMI-HEAD/main/Agh-1.jpg'], description: '', features: [] });
    const j = lerJson(a); j.images.main = j.images.gallery[0]; j.images.gallery = []; j.description.pt = PT2; j.description.ja = 'タマガミコンセプト。250gまでのタングステンブレードタイラバヘッド。'; j.status = 'extracted'; gravarJson(a, j);
  }
}
