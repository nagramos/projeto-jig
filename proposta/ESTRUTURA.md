# Jigpedia — proposta de estrutura

## Pastas do projeto (quando começarmos a construir)

```
JIGPEDIA/
├─ data/
│  ├─ manufacturers/major-craft.json      ← 1 arquivo por fabricante
│  └─ jigs/major-craft/jigpara-short.json ← 1 arquivo por jig
├─ public/images/
│  ├─ manufacturers/major-craft/logo.png
│  └─ jigs/major-craft/jigpara-short/
│     ├─ main.png                          ← capa (você escolhe no painel)
│     └─ 001.png, 002.png, 015.png …       ← 1 imagem por cor (código da cor)
├─ content/guias/como-pescar-com-jigs.md   ← textos editoriais
├─ painel/                                 ← painel local (só roda no seu PC)
│  └─ leitores/majorcraft.js               ← 1 "leitor" por fabricante
└─ src/                                    ← código do site (Astro)
```

## Jig (`data/jigs/<fabricante>/<slug>.json`)

Exemplo real completo: [dados/jigpara-short.json](dados/jigpara-short.json) (37 cores).

| Campo | Para quê |
|---|---|
| `id`, `slug`, `manufacturer` | Identidade. URL da página: `/jigs/major-craft/jigpara-short/` |
| `name` / `nameJa` | Nome em inglês (exibido) e original em japonês |
| `series`, `modelCode` | "Jigpara", "JPS" |
| `category`, `techniques`, `targetFish` | Filtros do catálogo |
| `summary`, `description`, `features` | Textos em `pt`/`en`, guardando o original `ja` |
| `sizes[]` | Um item por peso: `weightG`, `lengthMm`, `widthMm`, `priceJpy` (vazios = não informado) |
| `colors[]` | `code`, `nameJa`, `name` (inglês), `family` (glow, live-bait…), `isNew`, `weightsG` (pesos em que a cor existe), `image` (local), `sourceImage` (original) |
| `images` | `main` + `gallery` |
| `videos[]` | `youtubeId`, `title`, `scope`: `"model"` ou `"brand"` |
| `links` | `manufacturer` (Ver no fabricante), `whereToBuy[]` (vazio por enquanto), `janPdf` |
| `howToFish` | Texto específico do modelo + link para o guia geral |
| `related` | Outros jigs da série |
| `source` | Qual leitor extraiu, de onde, quando e quando você revisou |

## Fabricante (`data/manufacturers/<id>.json`)

Exemplo: [dados/major-craft.json](dados/major-craft.json) — nome, nome em japonês, país, logo, resumo, links (site, YouTube, Instagram), vídeos da marca, e qual leitor usar.

## Home (revisão 2 — ver [index.html](index.html))

A home é a porta de entrada da enciclopédia, não de um fabricante:

1. **Fabricantes A–Z**: faixa horizontal com setas, atalho por letra, logo + nome + nº de modelos.
   Lida automaticamente de `data/manufacturers/`. Cada fabricante precisa de um **logo de qualidade**
   (`logo.svg` ou `.png` com fundo transparente) — o mesmo arquivo aparece na home, na página do
   fabricante e na página de cada jig.
2. **Faixa de peso**: Até 6 g · 7–10 · até 20 · 30 · 40 · 50 · 80 · 120 · +120 g.
3. **Últimos jigs cadastrados**: os mais recentes pelo campo `addedAt` de cada jig (data em que você salvou).
4. **Fabricante da semana**: história + modelos + séries. Escolhido por você em `data/home.json`.
5. **Jigs em ação**: vídeo principal + lista, também em `data/home.json`. Vira página própria no menu.

Campos novos:

- Fabricante: `history` (texto em `pt`), `founded`, `headquarters`, `series[]`.
- Jig: `addedAt` (data do cadastro).
- `data/home.json`:

```json
{
  "week": "2026-W45",
  "featuredManufacturer": "major-craft",
  "featuredModels": ["jigpara-short", "jigpara-jet", "jigpara-tg", "jigpara-ender-tg"],
  "videos": [{ "youtubeId": "", "title": "", "jig": "major-craft/jigpara-short" }]
}
```

Atualizar a semana = editar esse arquivo no painel e publicar (Git → Cloudflare Pages).
