// Configuração do Astro: gera um site 100% estático na pasta "dist".
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://projeto-jig.nikollas-ramos.workers.dev',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
