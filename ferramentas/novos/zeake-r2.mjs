// Zeake, 28/11/2026: envia ao R2 as fotos de cor do S-GRAVITYYHEAD (modelo novo; fotos novas não entram em public/).
// Antes: recortar os originais com ferramentas/novos/zeake-fotos-cards.py (função recortar) numa pasta.
// Uso: NODE_USE_ENV_PROXY=1 node ferramentas/novos/zeake-r2.mjs PASTA_COM_SGH001.webp...
import fs from 'node:fs';
import path from 'node:path';
import { enviarR2 } from '../lib/r2.js';
const pasta = process.argv[2];
for (const f of fs.readdirSync(pasta).filter(f => /^SGH\d+\.webp$/.test(f)).sort())
  console.log(await enviarR2(`jigs/zeake/s-gravityyhead/${f}`, fs.readFileSync(path.join(pasta, f))));
