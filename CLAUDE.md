# CLAUDE.md — Jigpedia

Este repositório é o Jigpedia (jigpedia.com). Faz parte de um ecossistema de projetos independentes; leia docs/ECOSSISTEMA.md antes de qualquer mudança de domínio, rota, DNS, Worker ou arquivos novos.

Regras permanentes:
- Nunca criar rota *.jigpedia.com/* ou jigpedia.com/* para outro Worker, nem Custom domain no apex jigpedia.com.
- Limite de 20.000 arquivos por versão: fotos novas vão para o R2 (fotos.jigpedia.com); ver docs/guia-de-trabalho.md.
- Push em main publica o site: trabalhar em branch e abrir PR.
- Bora 2.0 (bora.jigpedia.com, nagramos/bora-v2), Ajing Lab (ajinglab.jigpedia.com, nagramos/ajing-lab) e Light Game (ajing.jigpedia.com, nagramos/Ajing) são projetos e repositórios separados. O Jigpedia só aponta para eles (menu, home, rodapé e as páginas /jogos/ajing-lab/ e /app/bora/); o mapa de links, os selos "Novo" e as chaves de ligar/desligar estão em docs/ECOSSISTEMA.md e src/lib/recursos.js.
- Home, menu e rodapé só mudam com prévia aprovada pelo dono (skill jigpedia-ui).
