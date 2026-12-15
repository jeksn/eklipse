# Eklipse Documentation

Reference notes for maintaining Eklipse. Keep this folder updated whenever YouTube's DOM
or the extension's feature set changes.

## Index

- [STATUS.md](./STATUS.md) — Current implementation status, known limitations, and manual verification checklist
- [YOUTUBE-AUDIT.md](./YOUTUBE-AUDIT.md) — Latest audit of YouTube DOM/feature changes (2026-12-15)
- [ARCHITECTURE.md](./ARCHITECTURE.md) — How the extension is structured and how to add a feature
- [ROADMAP.md](./ROADMAP.md) — Planned work and intentionally removed ideas

## Quick orientation

- Framework: [WXT](https://wxt.dev/) + React 19 + Tailwind CSS v4
- Manifest: MV3 (Chrome) / Firefox MV3 (Firefox 128+)
- Settings storage: `browser.storage.sync` via `utils/storage.ts`
- Feature UI: `entrypoints/popup/App.tsx`
- YouTube CSS/DOM logic: `entrypoints/youtube.content/index.ts`
- MAIN-world hooks (thumbnail autoplay): `entrypoints/youtube-main.content.ts`

## Building

```bash
pnpm install
pnpm compile      # TypeScript check
pnpm dev          # Chrome dev build
pnpm build        # Chrome production build
pnpm build:firefox
pnpm zip          # Chrome zip for release
```
