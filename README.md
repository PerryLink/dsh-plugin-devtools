<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-plugin-devtools-hero-en-dark.webp">
  <img src="docs/assets/dsh-plugin-devtools-hero-en-light.webp" width="100%" alt="dsh-plugin-devtools: four CLIs for one plugin journey — dsh-start scaffolds a six-file skeleton, dsh-ready reports 16 pass / 1 warn on the static preflight with host not-run, dsh-dev dispatches and drives a real host install — with package versions and 23/23 tests on the right">
</picture>

# dsh-plugin-devtools

**One command family for the plugin developer journey.**

*Index / archive — active development has moved to [start](https://github.com/PerryLink/dsh-plugin-start) · [ready](https://github.com/PerryLink/dsh-plugin-ready) · [tools](https://github.com/PerryLink/dsh-plugin-tools) · [dev](https://github.com/PerryLink/dsh-plugin-dev). This repository keeps the history, the design, and the four-package archive.*

[简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D24.9.0-brightgreen.svg)](package.json)

</div>

---

Four small CLIs for the DeepSeek Harness plugin developer journey. One command
family, no runtime plugin, no `dsh-plugin-kit`, no score/ranking/certification.

| Package | Command | Question | Role |
|---|---|---|---|
| [`dsh-plugin-start`](packages/start) | `dsh-start` | How do I begin? | create a minimal, correct plugin skeleton |
| [`dsh-plugin-ready`](packages/ready) | `dsh-ready` | Is the static surface ready? | static preflight (ENTRY subset) |
| [`dsh-plugin-tools`](packages/tools) | `dsh-tools` | Which tools do I have? | list/doctor/install guidance |
| [`dsh-plugin-dev`](packages/dev) | `dsh-dev` | What is the whole workflow? | thin dispatcher |

```sh
npx dsh-plugin-dev new my-plugin
cd my-plugin
npx dsh-plugin-dev check .
npx dsh-plugin-dev test .
```

`dsh-dev` is the advertised front door; the other three work standalone.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-plugin-devtools-flow-v5-dark.svg">
  <img src="docs/assets/dsh-plugin-devtools-flow-v5-light.svg" width="100%" alt="dsh-plugin-devtools structure: dsh-start scaffolds package.json, a cordis patch and an entry, dsh-ready runs the R1–R18 static preflight and reports pass/warn/fail with host not-run, and dsh-dev dispatches check, test and submit; a static pass is not a host install">
</picture>

*Structure: scaffold → static preflight → host proof. `dsh-start` writes the six-file skeleton; `dsh-ready` reports `R1–R18` and keeps `host: not-run`; `dsh-dev test` drives plugin add / `--dump-config` / plugin remove in a temporary host profile. `dsh-tools` manages the toolchain and never installs by itself.*

## Mirrors

- GitHub is canonical: issues, pull requests, releases.
- Gitee and GitCode are read-only code mirrors; no issues or pull requests there.
- `node scripts/sync-mirrors.mjs` syncs code only; the manual `sync-mirrors` workflow uses `GITEE_TOKEN` / `GITCODE_TOKEN` secrets. It never touches issues/PRs.

## Position under ENTRY / FLOW / BOOST

- `start`: creates the ENTRY C1/C2/C6/C7 shape, an installable FLOW J1 skeleton,
  and a B1-friendly `ctx.effect` seed. The public repo/topic is still the author's job.
- `ready`: static ENTRY subset; C3 is **not-run**, never faked; J3/J7 static
  preflight; BOOST is **not-measured**.
- `tools`: toolchain/version support; no standard gate.
- `dev`: dispatches start/ready/tools and points at test-drive/submit/upgrade.

A static pass is not a host install, an audit, a performance result, or a
certification. Use `dsh-test-drive` for C3 and `entry-validate --host-evidence`
for market-facing evidence.

## Develop

```sh
npm install --ignore-scripts
npm test
```

![dsh-plugin-devtools: a real run from a clean checkout — dsh-dev new demo-plugin creates the six-file skeleton, dsh-dev check reports 16 pass / 1 warn with host not-run, and dsh-dev test passes plugin add, --dump-config and plugin remove on the host](docs/assets/dsh-plugin-devtools-demo.gif)

*Animated: the CLI's real stdout (run from a clean copy of this checkout on 2026-11-21; the generated skeleton and the host profile are disposable). `npm test` is 23/23 on the same tree.*

## Non-goals

- no `dsh-plugin-kit` requirement;
- no score, grade, rank, certification, or official claim;
- no host install inside `dsh-ready`;
- no automatic install/update in `dsh-tools`.

Apache-2.0. See [`DESIGN.md`](DESIGN.md).
