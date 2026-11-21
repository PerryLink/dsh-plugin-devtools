<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-plugin-devtools-hero-en-dark.webp">
  <img src="docs/assets/dsh-plugin-devtools-hero-en-light.webp" width="100%" alt="dsh-plugin-devtools: cuatro CLI para un mismo recorrido de plugin — dsh-start genera un esqueleto de seis archivos, dsh-ready informa 16 pass / 1 warn en el preflight estático con host not-run, dsh-dev despacha y ejecuta una instalación real en el host — con las versiones de los paquetes y 23/23 pruebas a la derecha">
</picture>

# dsh-plugin-devtools

**Una misma familia de comandos para el recorrido del desarrollador de plugins.**

*Índice / archivo — el desarrollo activo se trasladó a [start](https://github.com/PerryLink/dsh-plugin-start) · [ready](https://github.com/PerryLink/dsh-plugin-ready) · [tools](https://github.com/PerryLink/dsh-plugin-tools) · [dev](https://github.com/PerryLink/dsh-plugin-dev). Este repositorio conserva la historia, el diseño y el archivo de los cuatro paquetes.*

[English](README.md) · [简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D24.9.0-brightgreen.svg)](package.json)

</div>

---

Cuatro CLI pequeños para el recorrido del desarrollador de plugins de DeepSeek Harness. Una misma familia de comandos, sin plugin de runtime, sin `dsh-plugin-kit`, sin puntuación, ranking ni certificación.

| Paquete | Comando | Pregunta | Rol |
|---|---|---|---|
| [`dsh-plugin-start`](packages/start) | `dsh-start` | ¿Cómo empiezo? | crear un esqueleto de plugin mínimo y correcto |
| [`dsh-plugin-ready`](packages/ready) | `dsh-ready` | ¿Está lista la superficie estática? | preflight estático (subconjunto ENTRY) |
| [`dsh-plugin-tools`](packages/tools) | `dsh-tools` | ¿Qué herramientas tengo? | guía de list/doctor/install |
| [`dsh-plugin-dev`](packages/dev) | `dsh-dev` | ¿Cuál es el flujo completo? | dispatcher fino |

```sh
npx dsh-plugin-dev new my-plugin
cd my-plugin
npx dsh-plugin-dev check .
npx dsh-plugin-dev test .
```

`dsh-dev` es la puerta de entrada anunciada; los otros tres funcionan de forma independiente.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-plugin-devtools-flow-v5-dark.svg">
  <img src="docs/assets/dsh-plugin-devtools-flow-v5-light.svg" width="100%" alt="Estructura de dsh-plugin-devtools: dsh-start genera package.json, un parche de cordis y una entrada; dsh-ready ejecuta el preflight estático R1–R18 e informa pass/warn/fail con host not-run; dsh-dev despacha check, test y submit; un pase estático no es una instalación en el host">
</picture>

*Estructura: andamiaje → preflight estático → prueba en el host. `dsh-start` escribe el esqueleto de seis archivos; `dsh-ready` informa `R1–R18` y mantiene `host: not-run`; `dsh-dev test` ejecuta plugin add / `--dump-config` / plugin remove en un perfil de host temporal. `dsh-tools` gestiona la cadena de herramientas y nunca instala por sí mismo.*

## Espejos

- GitHub es canónico: issues, pull requests, releases.
- Gitee y GitCode son espejos de código de solo lectura; allí no hay issues ni pull requests.
- `node scripts/sync-mirrors.mjs` sincroniza solo código; el workflow manual `sync-mirrors` usa los secretos `GITEE_TOKEN` / `GITCODE_TOKEN`. Nunca toca issues/PRs.

## Posición bajo ENTRY / FLOW / BOOST

- `start`: crea la forma ENTRY C1/C2/C6/C7, un esqueleto FLOW J1 instalable y una semilla de `ctx.effect` apta para B1. El repositorio público y el topic siguen siendo tarea del autor.
- `ready`: subconjunto ENTRY estático; C3 es **not-run**, nunca se falsifica; preflight estático de J3/J7; BOOST es **not-measured**.
- `tools`: soporte de versiones de la cadena de herramientas; no es una puerta de estándar.
- `dev`: despacha start/ready/tools y apunta a test-drive/submit/upgrade.

Un pase estático no es una instalación en el host, ni una auditoría, ni un resultado de rendimiento, ni una certificación. Usa `dsh-test-drive` para C3 y `entry-validate --host-evidence` para la evidencia de cara al mercado.

## Desarrollo

```sh
npm install --ignore-scripts
npm test
```

![dsh-plugin-devtools: una ejecución real desde un checkout limpio — dsh-dev new demo-plugin crea el esqueleto de seis archivos, dsh-dev check informa 16 pass / 1 warn con host not-run, y dsh-dev test pasa plugin add, --dump-config y plugin remove en el host](docs/assets/dsh-plugin-devtools-demo.gif)

*Animación: la salida real de la CLI (ejecutada en una copia limpia de este checkout el 2026-11-21; el esqueleto generado y el perfil de host son desechables). `npm test` da 23/23 en el mismo árbol.*

## No objetivos

- sin requisito de `dsh-plugin-kit`;
- sin puntuación, nota, ranking, certificación ni afirmación oficial;
- sin instalación en el host dentro de `dsh-ready`;
- sin instalación/actualización automática en `dsh-tools`.

Apache-2.0. Ver [`DESIGN.md`](DESIGN.md).
