// Configuração do Astro: gera um site 100% estático na pasta "dist".
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import { defineHastPlugin } from 'satteri';

// Links para fora do Jigpedia (http/https, exceto o próprio site) abrem em nova aba nos textos em Markdown (Aprenda: guias e glossário).
// O Astro 7 usa o Sätteri como processador de Markdown; o plugin mexe nos <a> do HTML gerado.
const proprio = /^https?:\/\/(www\.)?jigpedia\.com(\/|$)/i;
const linksExternosEmNovaAba = defineHastPlugin({
  name: 'links-externos-em-nova-aba',
  element: {
    filter: ['a'],
    visit(no, ctx) {
      const href = no.properties?.href;
      if (typeof href === 'string' && /^https?:\/\//i.test(href) && !proprio.test(href)) {
        ctx.setProperty(no, 'target', '_blank');
        ctx.setProperty(no, 'rel', 'noopener noreferrer');
      }
    },
  },
});

import { executarBuscaGarimpo } from './src/lib/garimpo-core.js';
import { executarBuscaEquipamentos } from './src/lib/equipamentos-core.js';

const apiGarimpoLocal = {
  name: 'api-garimpo-local',
  configureServer(server) {
    const registrar = (rota, fn) => {
      server.middlewares.use(rota, async (req, res) => {
        try {
          const u = new URL(req.url || '', 'http://localhost');
          const dados = await fn(u.searchParams);
          res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify(dados));
        } catch (err) {
          res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({ erro: err?.message || 'Erro local', itens: [], total: 0 }));
        }
      });
    };
    registrar('/api/garimpo', executarBuscaGarimpo);
    registrar('/api/equipamentos', executarBuscaEquipamentos);
  },
};

export default defineConfig({
  markdown: { processor: satteri({ hastPlugins: [linksExternosEmNovaAba] }) },
  vite: { plugins: [apiGarimpoLocal] },
  site: 'https://jigpedia.com',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
