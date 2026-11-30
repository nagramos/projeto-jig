// Worker do Jigpedia no Cloudflare:
// - /api/garimpo: busca anúncios e fotos ao vivo nos marketplaces japoneses para a página pública /jigs-a-venda/
//   (resultado guardado no cache do Cloudflare por 10 minutos por busca, para não consultar os sites japoneses a cada visita)
// - demais rotas: servidas diretamente pelos arquivos estáticos gerados pelo Astro em ./dist (via env.ASSETS)
import { executarBuscaGarimpo } from './lib/garimpo-core.js';

const TTL_CACHE = 600; // segundos
const JSON_HEADERS = { 'Content-Type': 'application/json; charset=utf-8', 'X-Robots-Tag': 'noindex' };

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname === '/api/garimpo' || url.pathname === '/api/garimpo/') {
      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: { 'Access-Control-Allow-Methods': 'GET, OPTIONS' } });
      }
      if (request.method !== 'GET') {
        return new Response(JSON.stringify({ erro: 'Método não permitido', itens: [], total: 0 }), { status: 405, headers: JSON_HEADERS });
      }
      // busca fora do normal (texto enorme) não consulta ninguém
      if (url.search.length > 600) {
        return new Response(JSON.stringify({ erro: 'Busca longa demais', itens: [], total: 0 }), { status: 400, headers: JSON_HEADERS });
      }
      // a mesma busca (parâmetros na mesma ordem) usa o mesmo resultado em cache
      const params = [...url.searchParams.entries()].filter(([, v]) => v !== '').sort(([a], [b]) => a.localeCompare(b));
      const chave = new Request(`${url.origin}/api/garimpo?${new URLSearchParams(params).toString()}`, { method: 'GET' });
      const cache = caches.default;
      const guardado = await cache.match(chave);
      if (guardado) return guardado;
      try {
        const dados = await executarBuscaGarimpo(url.searchParams);
        const resposta = new Response(JSON.stringify(dados), {
          status: 200,
          headers: { ...JSON_HEADERS, 'Cache-Control': `public, max-age=${TTL_CACHE}` },
        });
        if (dados && Array.isArray(dados.itens) && dados.itens.length) ctx.waitUntil(cache.put(chave, resposta.clone()));
        return resposta;
      } catch (err) {
        return new Response(
          JSON.stringify({ erro: err?.message || 'Erro ao consultar sites japoneses', itens: [], total: 0 }),
          { status: 500, headers: JSON_HEADERS },
        );
      }
    }

    return env.ASSETS.fetch(request);
  },
};
