// Funções compartilhadas pelas ferramentas da Jigpedia.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { unzipSync, strFromU8 } from 'fflate';

export const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const DATA = path.join(RAIZ, 'data');
export const PUBLIC = path.join(RAIZ, 'public');

/** "Jigpara Short" -> "jigpara-short" */
export function slug(s) {
  return String(s)
    .normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[’'"]/g, '')
    .replace(/&/g, 'and-')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'item';
}

const decodificar = s => s
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'")
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/&amp;/g, '&');

/**
 * Lê uma planilha .xlsx sem Excel: devolve { nomeDaAba: [ {A:..., B:...}, ... ] }.
 * A primeira linha (cabeçalho) também vem na lista.
 */
export function lerXlsx(arquivo) {
  const zip = unzipSync(fs.readFileSync(arquivo));
  const txt = n => (zip[n] ? strFromU8(zip[n]) : '');
  const shared = [...txt('xl/sharedStrings.xml').matchAll(/<si>([\s\S]*?)<\/si>/g)]
    .map(m => [...m[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map(x => decodificar(x[1])).join(''));
  const rels = Object.fromEntries([...txt('xl/_rels/workbook.xml.rels').matchAll(/<Relationship [^>]*Id="([^"]+)"[^>]*Target="([^"]+)"/g)]
    .map(m => [m[1], m[2].replace(/^\/?xl\//, '')]));
  const abas = {};
  for (const m of txt('xl/workbook.xml').matchAll(/<sheet [^>]*name="([^"]+)"[^>]*r:id="([^"]+)"/g)) {
    const xml = txt('xl/' + rels[m[2]]);
    abas[decodificar(m[1])] = [...xml.matchAll(/<row[^>]*>([\s\S]*?)<\/row>/g)].map(r => {
      const linha = {};
      for (const c of r[1].matchAll(/<c r="([A-Z]+)\d+"([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
        const tipo = (c[2].match(/t="(\w+)"/) || [])[1];
        const corpo = c[3] || '';
        let v = (corpo.match(/<v>([\s\S]*?)<\/v>/) || [])[1];
        if (v == null) v = (corpo.match(/<t[^>]*>([\s\S]*?)<\/t>/) || [])[1];
        if (v == null) continue;
        linha[c[1]] = tipo === 's' ? shared[+v] : decodificar(v);
      }
      return linha;
    });
  }
  return abas;
}

export function lerJson(arquivo, padrao = null) {
  try { return JSON.parse(fs.readFileSync(arquivo, 'utf8')); } catch { return padrao; }
}

export function gravarJson(arquivo, dados) {
  fs.mkdirSync(path.dirname(arquivo), { recursive: true });
  fs.writeFileSync(arquivo, JSON.stringify(dados, null, 2) + '\n');
}

export const hoje = () => new Date().toISOString().slice(0, 10);

/** "1,5 g" / "20g" -> 1.5 / 20 ; outra coisa -> null */
export function lerPeso(txt) {
  const m = String(txt).trim().match(/^(\d+(?:[.,]\d+)?)\s*g$/i);
  return m ? parseFloat(m[1].replace(',', '.')) : null;
}

/** Lê o HTML na codificação certa (UTF-8, Shift_JIS, EUC-JP), pelo cabeçalho ou pela tag <meta>. */
export function decodificarHtml(buf, contentType = '') {
  const cabeca = Buffer.from(buf).subarray(0, 4096).toString('latin1');
  const cs = ((contentType.match(/charset=([\w-]+)/i) || cabeca.match(/charset=["']?([\w-]+)/i) || [])[1] || 'utf-8').toLowerCase();
  const nome = /shift.?jis|sjis|x-sjis|windows-31j|cp932/.test(cs) ? 'shift_jis' : /euc.?jp/.test(cs) ? 'euc-jp' : 'utf-8';
  return new TextDecoder(nome).decode(buf);
}

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36';
export async function baixar(url, { binario = false, tentativas = 2 } = {}) {
  for (let i = 0; ; i++) {
    try {
      const r = await fetch(url, { headers: { 'user-agent': UA }, signal: AbortSignal.timeout(30000) });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const buf = Buffer.from(await r.arrayBuffer());
      return binario ? buf : decodificarHtml(buf, r.headers.get('content-type') || '');
    } catch (e) {
      if (i + 1 >= tentativas) throw e;
      await new Promise(res => setTimeout(res, 1500));
    }
  }
}

export const pausa = ms => new Promise(r => setTimeout(r, ms));
