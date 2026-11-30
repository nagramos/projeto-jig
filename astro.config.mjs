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

export default defineConfig({
  markdown: { processor: satteri({ hastPlugins: [linksExternosEmNovaAba] }) },
  site: 'https://jigpedia.com',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
