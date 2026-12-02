// Fotos novas no R2 (bucket jigpedia-fotos, servido em https://fotos.jigpedia.com). Decisão de 28/11/2026:
// o plano gratuito do Cloudflare aceita 20.000 arquivos por versão do site e o site já tinha ~19.800; as fotos que
// já estavam em public/images ficam onde estão, as das importações novas vão para o R2 e não contam no limite.
// O envio usa a API do Cloudflare; o token (R2 Admin Read & Write) fica guardado no ambiente e é injetado pelo
// proxy da sessão em api.cloudflare.com. Rodar os importadores com NODE_USE_ENV_PROXY=1 (o fetch do Node usa o proxy).
const CONTA = '3a992688e9cbeb2bdbb7068a2a1d5bbf';
const BUCKET = 'jigpedia-fotos';
export const R2_URL = 'https://fotos.jigpedia.com';

/** Envia um arquivo (Buffer) para a chave dada e devolve o endereço público. Não reenvia se já existir. */
export async function enviarR2(chave, buf, tipo = 'image/webp') {
  const publico = `${R2_URL}/${chave}`;
  const ja = await fetch(publico, { method: 'HEAD' }).catch(() => null);
  if (ja?.ok) return publico;
  const token = process.env.CLOUDFLARE_R2_TOKEN || 'proxy-injected';
  const r = await fetch(`https://api.cloudflare.com/client/v4/accounts/${CONTA}/r2/buckets/${BUCKET}/objects/${chave}`, {
    method: 'PUT', body: buf, headers: { 'Content-Type': tipo, Authorization: `Bearer ${token}` } });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.success) throw new Error(`R2 ${chave}: HTTP ${r.status} ${JSON.stringify(j.errors || '')}`);
  return publico;
}
