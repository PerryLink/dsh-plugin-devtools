<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-plugin-devtools-hero-en-dark.webp">
  <img src="docs/assets/dsh-plugin-devtools-hero-en-light.webp" width="100%" alt="dsh-plugin-devtools: quatro CLI para um mesmo percurso de plugin — dsh-start gera um esqueleto de seis arquivos, dsh-ready informa 16 pass / 1 warn no preflight estático com host not-run, dsh-dev despacha e executa uma instalação real no host — com as versões dos pacotes e 23/23 testes à direita">
</picture>

# dsh-plugin-devtools

**Uma mesma família de comandos para o percurso do desenvolvedor de plugins.**

*Índice / arquivo — o desenvolvimento ativo mudou para [start](https://github.com/PerryLink/dsh-plugin-start) · [ready](https://github.com/PerryLink/dsh-plugin-ready) · [tools](https://github.com/PerryLink/dsh-plugin-tools) · [dev](https://github.com/PerryLink/dsh-plugin-dev). Este repositório preserva a história, o design e o arquivo dos quatro pacotes.*

[English](README.md) · [简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D24.9.0-brightgreen.svg)](package.json)

</div>

---

Quatro CLI pequenos para o percurso do desenvolvedor de plugins do DeepSeek Harness. Uma mesma família de comandos, sem plugin de runtime, sem `dsh-plugin-kit`, sem pontuação, ranking ou certificação.

| Pacote | Comando | Pergunta | Papel |
|---|---|---|---|
| [`dsh-plugin-start`](packages/start) | `dsh-start` | Como começo? | criar um esqueleto de plugin mínimo e correto |
| [`dsh-plugin-ready`](packages/ready) | `dsh-ready` | A superfície estática está pronta? | preflight estático (subconjunto ENTRY) |
| [`dsh-plugin-tools`](packages/tools) | `dsh-tools` | Quais ferramentas eu tenho? | orientação de list/doctor/install |
| [`dsh-plugin-dev`](packages/dev) | `dsh-dev` | Qual é o fluxo completo? | dispatcher fino |

```sh
npx dsh-plugin-dev new my-plugin
cd my-plugin
npx dsh-plugin-dev check .
npx dsh-plugin-dev test .
```

`dsh-dev` é a porta de entrada anunciada; os outros três funcionam de forma independente.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-plugin-devtools-flow-v5-dark.svg">
  <img src="docs/assets/dsh-plugin-devtools-flow-v5-light.svg" width="100%" alt="Estrutura do dsh-plugin-devtools: dsh-start gera package.json, um patch do cordis e uma entrada; dsh-ready roda o preflight estático R1–R18 e informa pass/warn/fail com host not-run; dsh-dev despacha check, test e submit; um passe estático não é uma instalação no host">
</picture>

*Estrutura: scaffolding → preflight estático → prova no host. `dsh-start` grava o esqueleto de seis arquivos; `dsh-ready` informa `R1–R18` e mantém `host: not-run`; `dsh-dev test` executa plugin add / `--dump-config` / plugin remove num perfil de host temporário. `dsh-tools` gerencia a cadeia de ferramentas e nunca instala por conta própria.*

## Espelhos

- GitHub é canônico: issues, pull requests, releases.
- Gitee e GitCode são espelhos de código somente leitura; não há issues nem pull requests lá.
- `node scripts/sync-mirrors.mjs` sincroniza apenas código; o workflow manual `sync-mirrors` usa os segredos `GITEE_TOKEN` / `GITCODE_TOKEN`. Nunca toca issues/PRs.

## Posição sob ENTRY / FLOW / BOOST

- `start`: cria a forma ENTRY C1/C2/C6/C7, um esqueleto FLOW J1 instalável e uma semente de `ctx.effect` amigável a B1. O repositório público e o topic continuam sendo tarefa do autor.
- `ready`: subconjunto ENTRY estático; C3 é **not-run**, nunca falsificado; preflight estático de J3/J7; BOOST é **not-measured**.
- `tools`: suporte a versões da cadeia de ferramentas; não é um portão de padrão.
- `dev`: despacha start/ready/tools e aponta para test-drive/submit/upgrade.

Um passe estático não é uma instalação no host, nem uma auditoria, nem um resultado de desempenho, nem uma certificação. Use `dsh-test-drive` para C3 e `entry-validate --host-evidence` para evidência voltada ao mercado.

## Desenvolvimento

```sh
npm install --ignore-scripts
npm test
```

![dsh-plugin-devtools: uma execução real a partir de um checkout limpo — dsh-dev new demo-plugin cria o esqueleto de seis arquivos, dsh-dev check informa 16 pass / 1 warn com host not-run, e dsh-dev test passa plugin add, --dump-config e plugin remove no host](docs/assets/dsh-plugin-devtools-demo.gif)

*Animação: a saída real da CLI (executada numa cópia limpa deste checkout em 2026-11-21; o esqueleto gerado e o perfil de host são descartáveis). `npm test` dá 23/23 na mesma árvore.*

## Não objetivos

- sem exigência de `dsh-plugin-kit`;
- sem pontuação, nota, ranking, certificação ou alegação oficial;
- sem instalação no host dentro de `dsh-ready`;
- sem instalação/atualização automática em `dsh-tools`.

Apache-2.0. Veja [`DESIGN.md`](DESIGN.md).
