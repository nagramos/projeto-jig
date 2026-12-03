# CLAUDE.md — Jigpedia

Este repositório é o Jigpedia (jigpedia.com). Faz parte de um ecossistema de projetos independentes; leia docs/ECOSSISTEMA.md antes de qualquer mudança de domínio, rota, DNS, Worker ou arquivos novos.

Regras permanentes:
- Nunca criar rota *.jigpedia.com/* ou jigpedia.com/* para outro Worker, nem Custom domain no apex jigpedia.com.
- Limite de 20.000 arquivos por versão: fotos novas vão para o R2 (fotos.jigpedia.com); ver docs/guia-de-trabalho.md.
- Push em main publica o site: trabalhar em branch e abrir PR.
- Bora (bora.jigpedia.com) e Ajing Lab (ajinglab.jigpedia.com) são projetos e repositórios separados.
