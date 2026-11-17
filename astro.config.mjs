// Configuração do Astro: gera um site 100% estático na pasta "dist".
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://jigpedia.com',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
