// Configuração do Astro: gera um site 100% estático na pasta "dist".
import { defineConfig } from 'astro/config';
import remarkArtigos from './src/lib/remark-artigos.js';

export default defineConfig({
  site: 'https://jigpedia.com',
  output: 'static',
  trailingSlash: 'ignore',
  markdown: { remarkPlugins: [remarkArtigos] },
  build: { format: 'directory' },
});
