# Changelog



## 0.3.4 - 2026-12-20

### Removed

- **Retired the archived-package mirror sync.** Deleted `.github/workflows/sync-mirrors.yml` and `scripts/sync-mirrors.mjs` (and the README mirror-sync bullets). The archive's bundled packages are frozen at 0.3.1 / 0.2.2 / 0.2.1 / 0.2.2 while the four active repositories have moved on; the scheduled and tag-triggered workflow could copy those old snapshots over the active repositories' Gitee/GitCode mirrors. This archive is no longer mirrored by a repo-local workflow.

## 0.3.3 - 2026-12-20

- Add v2 modules, tests and main-entry wiring.

## 0.3.2 (2026-11-03)
- Require Node >=24.9.0 to match DeepSeek Harness 0.2.2-alpha.3.
- Verified: `npm test` 23/23.

## 0.2.4 (2026-11-02)
- Dev 0.2.4: vendored full checker; boot URL probe.
- Ready 0.2.2: C4 engines-first.
- Start 0.2.1 / tools 0.2.1.

## 0.2.0
- Split into four repositories; Gitee/GitCode mirrors.
