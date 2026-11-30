// Worker do Jigpedia no Cloudflare:
// - /api/garimpo: busca anúncios e fotos ao vivo nos marketplaces japoneses para a página oculta /app/garimpo/
// - demais rotas: servidas diretamente pelos arquivos estáticos gerados pelo Astro em ./dist (via env.ASSETS)
import { executarBuscaGarimpo } from './lib/garimpo-core.js';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/garimpo' || url.pathname === '/api/garimpo/') {
      if (request.method === 'OPTIONS') {
        return new Response(null, {
          status: 204,
          headers: { 'Access-Control-Allow-Methods': 'GET, OPTIONS' },
        });
      }
      try {
        const dados = await executarBuscaGarimpo(url.searchParams);
        return new Response(JSON.stringify(dados), {
          status: 200,
          headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Cache-Control': 'public, max-age=120',
            'X-Robots-Tag': 'noindex',
          },
        });
      } catch (err) {
        return new Response(
          JSON.stringify({ erro: err?.message || 'Erro ao consultar sites japoneses', itens: [], total: 0 }),
          {
            status: 500,
            headers: { 'Content-Type': 'application/json; charset=utf-8', 'X-Robots-Tag': 'noindex' },
          },
        );
      }
    }

    return env.ASSETS.fetch(request);
  },
};
