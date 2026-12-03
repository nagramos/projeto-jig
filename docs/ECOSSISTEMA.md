# Ecossistema do autor (Jigpedia, Bora, Ajing Lab)

Projetos independentes, cada um com repositório e Worker próprios, na mesma conta Cloudflare (plano gratuito).

| Projeto | Repositório | Worker | Endereço |
|---|---|---|---|
| Jigpedia | nagramos/projeto-jig | projeto-jig | jigpedia.com |
| Bora | a confirmar | bora-v2 | bora.jigpedia.com |
| Ajing Lab (jogo de pesca de ajing) | nagramos/ajing-lab (privado) | ajing-lab | ajinglab.jigpedia.com |

## Regras
- Cada subdomínio é um Custom domain EXATO, configurado no wrangler.jsonc do próprio Worker. NUNCA criar rota *.jigpedia.com/* ou jigpedia.com/* para outro Worker, nem Custom domain no apex jigpedia.com: isso tira o Jigpedia do ar.
- Não comprar domínio nem usar "Onboard domain" para subdomínios de jigpedia.com: a zona já está na conta.
- O limite de 20.000 arquivos e a regra do R2 (fotos novas em fotos.jigpedia.com) valem só para o Jigpedia. O Ajing Lab e o Bora são projetos separados e não entram nessa conta.
- O repositório do Ajing Lab tem pastas somente leitura (original/, referencias/); não mexer.
- Um push em main de cada projeto publica sozinho (Workers Builds, npx wrangler deploy).
- Antes de mexer em um projeto, a conversa deve começar dizendo qual projeto está em jogo.

## Histórico
- 2026-12-03: Ajing Lab publicado; Custom domain ajinglab.jigpedia.com criado via routes + custom_domain: true no wrangler.jsonc do ajing-lab. A pré-visualização de link usa esse endereço.
