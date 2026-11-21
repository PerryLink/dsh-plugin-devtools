<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-plugin-devtools-hero-zh-dark.webp">
  <img src="docs/assets/dsh-plugin-devtools-hero-zh-light.webp" width="100%" alt="dsh-plugin-devtools 配图：四个 CLI 各答一个问题——dsh-start 生成六文件骨架，dsh-ready 静态预检给出 16 通过 / 1 警告、host 记为 not-run，dsh-dev 调度并实测真实宿主安装；右侧是四个包版本与 23/23 测试">
</picture>

# dsh-plugin-devtools

**一套命令，走完 DSH 插件开发全流程。**

*索引 / 归档 —— 活跃开发已迁往 [start](https://github.com/PerryLink/dsh-plugin-start) · [ready](https://github.com/PerryLink/dsh-plugin-ready) · [tools](https://github.com/PerryLink/dsh-plugin-tools) · [dev](https://github.com/PerryLink/dsh-plugin-dev)。本仓保留历史、设计文档与四包归档。*

[English](README.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D24.9.0-brightgreen.svg)](package.json)

</div>

---

四个小 CLI，覆盖 DeepSeek Harness 插件开发旅程。同一套命令家族，没有运行时插件，不依赖 `dsh-plugin-kit`，不打分/不排名/不认证。

| 包 | 命令 | 回答的问题 | 角色 |
|---|---|---|---|
| [`dsh-plugin-start`](packages/start) | `dsh-start` | 怎么开始？ | 生成最小且正确的插件骨架 |
| [`dsh-plugin-ready`](packages/ready) | `dsh-ready` | 静态面就绪了吗？ | 静态预检（ENTRY 子集） |
| [`dsh-plugin-tools`](packages/tools) | `dsh-tools` | 我有哪些工具？ | list/doctor/install 指引 |
| [`dsh-plugin-dev`](packages/dev) | `dsh-dev` | 整个流程是什么？ | 薄调度器 |

```sh
npx dsh-plugin-dev new my-plugin
cd my-plugin
npx dsh-plugin-dev check .
npx dsh-plugin-dev test .
```

`dsh-dev` 是对外前门；另外三个可独立使用。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-plugin-devtools-flow-v5-dark.svg">
  <img src="docs/assets/dsh-plugin-devtools-flow-v5-light.svg" width="100%" alt="dsh-plugin-devtools 结构图：dsh-start 生成 package.json、cordis 补丁与入口，dsh-ready 跑 R1–R18 静态预检并给出 pass/warn/fail（host 记为 not-run），dsh-dev 调度 check、test 与 submit；静态通过不等于装进宿主">
</picture>

*结构：脚手架 → 静态预检 → 宿主证据。`dsh-start` 写出六文件骨架；`dsh-ready` 报告 `R1–R18` 并始终保留 `host: not-run`；`dsh-dev test` 在临时宿主 profile 里依次驱动 plugin add / `--dump-config` / plugin remove。`dsh-tools` 只管理工具链，自己不安装任何东西。*

## 镜像

- GitHub 是规范源：issue、pull request、release 都在那里。
- Gitee 与 GitCode 是只读代码镜像；不接受 issue 或 pull request。
- `node scripts/sync-mirrors.mjs` 只同步代码；手动的 `sync-mirrors` 工作流用 `GITEE_TOKEN` / `GITCODE_TOKEN` 两个 secret，且从不碰 issue/PR。

## 在 ENTRY / FLOW / BOOST 中的位置

- `start`：生成 ENTRY C1/C2/C6/C7 形态、可安装的 FLOW J1 骨架，以及 B1 友好的 `ctx.effect` 种子。公开仓库与 topic 仍需作者自己处理。
- `ready`：静态 ENTRY 子集；C3 一律 **not-run**，绝不伪造；J3/J7 静态预检；BOOST **not-measured**。
- `tools`：工具链/版本支持；不是标准门禁。
- `dev`：调度 start/ready/tools，并指向 test-drive/submit/upgrade。

静态通过不是宿主安装、不是审计、不是性能结果、也不是认证。C3 请用 `dsh-test-drive`，面向市场的证据请用 `entry-validate --host-evidence`。

## 开发

```sh
npm install --ignore-scripts
npm test
```

![dsh-plugin-devtools 动图：从干净检出真实运行——dsh-dev new demo-plugin 生成六文件骨架，dsh-dev check 给出 16 通过 / 1 警告且 host 为 not-run，dsh-dev test 在宿主上依次通过 plugin add、--dump-config 与 plugin remove](docs/assets/dsh-plugin-devtools-demo.gif)

*动图是 CLI 的真实 stdout（2026-11-21 在本仓检出的干净副本中运行；生成的骨架与宿主 profile 都是一次性的）。同一棵树上 `npm test` 为 23/23。*

## 非目标

- 不要求 `dsh-plugin-kit`；
- 不打分、不分级、不排名、不认证，也不做官方声明；
- `dsh-ready` 不在宿主内安装任何东西；
- `dsh-tools` 不自动安装/更新。

Apache-2.0。见 [`DESIGN.md`](DESIGN.md)。
