// Worker do Jigpedia no Cloudflare:
// - /api/garimpo: busca anúncios de metal jigs para /jigs-a-venda/
// - /api/equipamentos: busca anúncios de molinetes, carretilhas e caniços para /app/equipamentos/
//   (resultado guardado no cache do Cloudflare por 10 minutos por busca, para não consultar os sites japoneses a cada visita)
// - demais rotas: servidas diretamente pelos arquivos estáticos gerados pelo Astro em ./dist (via env.ASSETS)
import { executarBuscaGarimpo } from './lib/garimpo-core.js';
import { executarBuscaEquipamentos } from './lib/equipamentos-core.js';
import { JIGS_A_VENDA, EQUIPAMENTOS_A_VENDA } from './lib/recursos.js';

const TTL_CACHE = 600; // segundos
const JSON_HEADERS = { 'Content-Type': 'application/json; charset=utf-8', 'X-Robots-Tag': 'noindex' };

const ROTAS_API = {};
if (JIGS_A_VENDA) { ROTAS_API['/api/garimpo'] = ROTAS_API['/api/garimpo/'] = executarBuscaGarimpo; }
if (EQUIPAMENTOS_A_VENDA) { ROTAS_API['/api/equipamentos'] = ROTAS_API['/api/equipamentos/'] = executarBuscaEquipamentos; }

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const handlerApi = ROTAS_API[url.pathname];

    if (handlerApi) {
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
      const baseRota = url.pathname.replace(/\/$/, '');
      const params = [...url.searchParams.entries()].filter(([, v]) => v !== '').sort(([a], [b]) => a.localeCompare(b));
      const chave = new Request(`${url.origin}${baseRota}?${new URLSearchParams(params).toString()}`, { method: 'GET' });
      const cache = caches.default;
      const guardado = await cache.match(chave);
      if (guardado) return guardado;
      try {
        const dados = await handlerApi(url.searchParams);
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
