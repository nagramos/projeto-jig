# Exemplo de integração dos espaços reservados no Astro

O arquivo `JigMediaSlot.astro` é um **modelo de componente**, não uma mudança já aplicada ao site. O Claude deverá verificar a estrutura real do repositório e adaptar o import.

```astro
---
import JigMediaSlot from '../components/JigMediaSlot.astro';
---

<JigMediaSlot
  id="HEAT-LSJ-GIF-ONE-PITCH"
  title="One-pitch jerk — movimento ilustrado pela Hayabusa HEAT"
  kind="gif"
  width={480}
  height={297}
  credit="Hayabusa HEAT; animação original; republicação não autorizada"
  publicationAuthorized={false}
/>

<JigMediaSlot
  id="COASTAL-YT-SEIS-TIPOS"
  title="Seis tipos de metal jig — Coastal Fishing Tackle TV"
  kind="youtube"
  sourceUrl="https://www.youtube.com/watch?v=lU2OC_MJzME"
  allowYouTubeEmbed={false}
/>
```

Assim a página mantém a **dimensão visual exata** onde o GIF/player aparecerá futuramente, mas não incorpora arquivos protegidos nem ativa o player sem decisão explícita. Quando uma licença para a mídia estiver regularizada, o Claude poderá ativar `publicationAuthorized` com `mediaSrc` autorizado (imagem/GIF). Para vídeo YouTube, se incorporação for permitida, ativar `allowYouTubeEmbed` ou usar solução de consentimento/carregamento ao clicar. Os IDs devem corresponder a `espacos-midia.json`.
