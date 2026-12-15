# Architecture / Development Notes

## File map

```
entrypoints/
  background.ts                Minimal MV3 service worker
  popup/
    App.tsx                    Popup UI; tabs backed by featureGroups
    App.css                    Popup styles
  youtube.content/index.ts     ISOLATED-world content script: CSS injection, redirects,
                               home-feed limit, storage watchers
  youtube-main.content.ts      MAIN-world script: thumbnail autoplay hooks
utils/storage.ts               WXT storage items + popup feature group definitions
components/ui/switch.tsx       Radix switch wrapper (Tailwind)
lib/utils.ts                   cn() helper
docs/                          Project documentation
```

## Settings flow

1. `utils/storage.ts` defines one `storage.defineItem` per setting (`sync:` keys,
   fallback `false` or `0`).
2. `featureGroups` drives the popup tabs and toggles. Add a feature there to get UI for free.
3. `entrypoints/youtube.content/index.ts`:
   - imports each storage item
   - reads all values in parallel in `applySettings()`
   - passes a settings object into `buildCSS()`, which returns CSS rules injected into a
     `<style id="eklipse-styles">` element at `document_start`
   - watches every item and re-applies on storage change and `yt-navigate-finish`
4. Redirects (`runRedirects`) and home-feed DOM muting run alongside CSS application.

## Conventions

- CSS-only hiding is preferred. Use `:has()` scoped to leaf/content elements; never hide
  structural virtual-scroller containers (that causes infinite reload loops, e.g. Shorts on
  search).
- Language-independent selectors (element names, IDs, URL patterns) are preferred over
  localised `aria-label` text. When labels must be matched, include common translations and
  use `[attr*="..." i]` case-insensitive substring matching.
- Guard storage calls after extension reloads with the `guarded()` helper to avoid
  "Extension context invalidated" unhandled rejections.
- MAIN-world DOM access is needed only for thumbnail autoplay (play/mouseover interception).
  Settings are sent from the isolated world via `window.postMessage({ type: 'eklipse-settings', ... })`.

## Adding a new feature checklist

1. Add a storage item in `utils/storage.ts`.
2. Add it to the relevant `featureGroups` entry (gives popup UI automatically).
3. Import it in `entrypoints/youtube.content/index.ts`, add to the settings type, the
   parallel read in `applySettings`, the settings object, and the `watch` array.
4. Add CSS rules in `buildCSS` (or logic in `applySettings` for redirects/DOM removal).
5. If needed, update `entrypoints/youtube-main.content.ts` and the postMessage payload.
6. Run `pnpm compile` and `pnpm build`; manually verify on YouTube.
7. Update `docs/STATUS.md` and `README.md`.

## Storage keys

All keys are prefixed `sync:`. Existing keys must not be renamed without a migration;
`hideHomeFeed`, `homeFeedLimit`, etc. are already stored under `sync:<key>`.
