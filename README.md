# `@askkim/pedigree-admin`

Admin, Prompts Directory, Suggestions Backlog, Hide Module Helper, Workflows, and Storage Stress plugin bundle for The Free Pedigree Project.

- **Version:** `0.1.0-alpha.5` (Alpha V1)
- **Module ID:** `admin`
- **Kind:** `route-cluster`
- **Default status:** `hidden`
- **License:** `AGPL-3.0-or-later` (dual-licensed with `Apache-2.0`; see `NOTICE`)

## Build & Verify

```bash
npm install
npm run verify
npm pack
```

## Named Subpath Exports

- `AcceptDefaultButton` — the Getting Started accept-default button (markup and label text owned by the plugin).

## Extracted Source Files

Extracted verbatim under `src/plugin/` (33 file(s)). The compiled package entrypoint (`dist/index.js` / `dist/index.d.ts`) exposes `PLUGIN_MANIFEST`.

## Host-Supplied Dependencies (Not Yet Extracted)

- `@domain/syncAndExports`
- `@utils/lazyRoute`
- `@utils/timingConstants`
- `FactoryResetPanel`
- `HumanAttentionRegisterPage`
- `LostAndFoundPage`
- `MarkdownLite`
- `RunPage`
- `SimulateErrorsPage`
- `TeamworkViewerPage`
- `virtual:prompts-prose`

## Workflows

Workflows are thin, non-hardcoded callers over `AskKim/offline-pwa-engine/.github/workflows/reusable-*.yml@main`:

- `ci.yml` — generic `npm run verify` gate on push, PR, and manual dispatch
- `npm-publish.yml` — calls `reusable-npm-publish.yml` (defaults to dry-run)
- `license-check.yml` — calls `reusable-license-check.yml` (dual-license check)
- `actionlint.yml` — calls `reusable-actionlint.yml`
- `dco.yml` — calls `reusable-dco.yml`
