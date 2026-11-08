// TIEMCO Ocean Dominator. O site oficial do fabricante não lista os jigs de forma legível por script, então os dados
// vêm de páginas de lojas (cada uma descreve 1 SKU). Só entra o que a página afirma; o resto fica em branco.
//   Tail Heavy 60 g (point-official), Center Balance 120 g (BackLash), Falling Special 55 g (point-official),
//   Slow 110 g (Lure Haven), Metal Pencil 50 g (Yahoo!/Matsumoto). Long, Semi Long e Classic: lojas com bloqueio anti-robô.
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import sharp from 'sharp';
import { gravarModelo, gravarFabricante } from './montar.js';
import { baixar } from '../lib/comum.js';
const OFICIAL = 'https://www.tiemco.co.jp/';
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'tiemco-'));
gravarFabricante({ id: 'tiemco', name: 'TIEMCO', nameJa: 'ティムコ', website: OFICIAL });
const corte = async (url, nome, left, top, width, height) => {
  const buf = await baixar(url, { binario: true }); const f = path.join(TMP, nome + '.png');
  await sharp(buf).extract({ left, top, width, height }).png().toFile(f); return f;
};
const M = { fab: 'tiemco', url: OFICIAL };

await gravarModelo({ ...M, slug: 'ocean-dominator-tail-heavy', name: 'Ocean Dominator Tail Heavy', nameJa: 'オーシャンドミネーター テールヘビー',
  urls: ['https://www.point-official.shop/shop/g/g4930843740084/'],
  sizes: [{ weightG: 60, lengthMm: 94 }], colors: [{ code: '20', nameJa: 'ブルーピンク', name: 'Blue Pink', image: 'https://www.point-official.shop/img/goods/L/4930843740084_1.jpg' }],
  description: '東京湾ルアー船との共同開発。シーバス、タチウオ、イナダなどオフショアのソルトルアー向けメタルジグ。', features: [],
  galeria: ['https://www.point-official.shop/img/goods/1/4930843740084_2.jpg'] });

const CB = 'https://www.backlash.co.jp/images/item/original/4930843776182-sp2.jpg';
// a foto 'sp2' traz os 3 jigs em faixas; recorto uma faixa por cor
const cbCores = await Promise.all([['08', 'レッドベリーマイワシ', 'Red Belly Sardine', 24], ['13', 'レッドバックゴールド', 'Red Back Gold', 171], ['26', 'タチウオ', 'Tachiuo (Hairtail)', 313]]
  .map(async ([code, nameJa, name, y]) => ({ code, nameJa, name, image: await corte(CB, 'cb' + code, 8, Math.max(y - 12, 0), 430, 90), weightsG: [120] })));
await gravarModelo({ ...M, slug: 'ocean-dominator-center-balance', name: 'Ocean Dominator Center Balance', nameJa: 'オーシャンドミネーター センターバランス',
  urls: ['https://www.backlash.co.jp/item/4930843776182/'],
  sizes: [{ weightG: 60 }, { weightG: 80 }, { weightG: 120, priceJpy: 1300 }],
  colors: cbCores,
  description: '潮流に強い深場用センターバランス。60g、80gに続く追加サイズ（120g）。東京湾では主に秋～冬の深場タチウオ用として開発されました。重量の割にコンパクトなため、潮流に強くサミングでフォール姿勢をコントロールでき、潮の速い深場でも速いフォールスピードを維持。ショートジャークでボディのセンターを中心に細かく動き、フラッシング効果が高いのが特徴。駿河湾の船宿カラーが新登場。',
  features: [], galeria: ['https://www.backlash.co.jp/images/item/original/4930843776182-sp1.jpg'] });

await gravarModelo({ ...M, slug: 'ocean-dominator-falling-special', name: 'Ocean Dominator Falling Special', nameJa: 'オーシャンドミネーター フォーリングスペシャル',
  urls: ['https://www.point-official.shop/shop/g/g4930843760488/'],
  sizes: [{ weightG: 55, lengthMm: 82 }], colors: [{ code: '23', nameJa: 'ピンクパープル', name: 'Pink Purple', image: 'https://www.point-official.shop/img/goods/L/4930843760488_1.jpg' }],
  description: 'フォールで喰わせる薄く平たいボディー形状。シーバス、タチウオ、イナダなどオフショアのソルトルアー向けメタルジグ。', features: [],
  galeria: ['https://www.point-official.shop/img/goods/1/4930843760488_2.jpg'] });

await gravarModelo({ ...M, slug: 'ocean-dominator-slow', name: 'Ocean Dominator Slow', nameJa: 'オーシャンドミネーター スロー',
  urls: ['https://lurehaven.com.sg/products/sale-tiemco-metal-jig-ocean-dominator-slow-110-grams-51-5597'],
  sizes: [{ weightG: 110, lengthMm: 115 }], colors: [], description: '', features: [],
  galeria: ['https://lurehaven.com.sg/cdn/shop/files/4930843855597.jpg'] });

const PEN = 'https://item-shopping.c.yimg.jp/i/n/matsumoto_timco-odmp';
await gravarModelo({ ...M, slug: 'ocean-dominator-metal-pencil', name: 'Ocean Dominator Metal Pencil', nameJa: 'オーシャンドミネーター メタルペンシル',
  urls: ['https://store.shopping.yahoo.co.jp/matsumoto/timco-odmp.html'],
  sizes: [{ weightG: 50 }],
  colors: [{ code: '1', nameJa: 'ウルメイワシ', name: 'Urume Sardine', image: await corte(PEN, 'pen1', 40, 112, 210, 58) }, { code: '2', nameJa: 'シルバー', name: 'Silver', image: await corte(PEN, 'pen2', 40, 180, 210, 58) }],
  description: '', features: [], galeria: [] });
