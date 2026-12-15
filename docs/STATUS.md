# Status

Last updated: 2026-12-15
Source version: 0.4.0

## Summary

All toggles exposed in the popup are implemented in the content script. The placeholder
"Extension Password (Coming Soon)" setting and its empty Settings tab were removed on
2026-12-15 because the feature was never implemented.

New in this update:
- `hideAIQuestions` — "Hide AI Questions / Ask"
- `hideAISearch` — "Hide AI Search / Ask YouTube"
- Updated selectors for YouTube's 2025+ `yt-lockup-view-model` and `yt-thumbnail-view-model` DOM
- Safer AI summary hiding (`video-summary-content-view-model`, expandable metadata container)
- Updated README and added `docs/`
- Popup UI refresh: 420px wide, icon tab bar (Home / Shorts / Watch / AI / General),
  grouped cards, descriptions, full-row toggle clicks, keyboard arrow navigation
- Regrouped options: thumbnail autoplay moved to General; AI options in AI tab;
  watch-page options in Watch tab

## Feature status

| Group | Feature | Status | Notes |
| --- | --- | --- | --- |
| Home | Hide Home Feed | Implemented | CSS hides home grid/primary |
| Home | Home Feed Limit | Implemented | CSS + MutationObserver DOM removal |
| Home | Disable Thumbnail Autoplay | Implemented | CSS + MAIN-world play/mouseover hook |
| Home | Hide Mixes | Implemented | Legacy + `yt-lockup-view-model` selectors |
| Home | Hide Recommended Categories | Implemented | Hides rich sections/chips on home |
| Home | Hide Members-Only Videos | Implemented | `.badge-style-type-members-only`, includes new lockups |
| Shorts | Disable Shorts | Implemented | Scoped CSS + `/shorts/` redirect |
| Shorts | Play Shorts in Native Player | Implemented | Redirects `/shorts/<id>` to `/watch?v=<id>` |
| Global | Redirect Channel Home to Videos | Implemented | Channel URL redirect |
| Global | Remove Subscriptions | Implemented | Hides sidebar entry + redirects feed |
| AI | Hide AI Summary | Implemented | Updated for new summary view model |
| AI | Hide AI Questions / Ask | Implemented (new) | Ask button, YouChat panel, description questions, AI companion |
| AI | Hide AI Search / Ask YouTube | Implemented (new) | Search-box AI button + AI suggestions/results |
| Video Page | Like / Dislike, Subscribe, Share, Download, Clip, Save, Thanks, Join | Implemented | CSS button selectors |
| Video Page | Description, Comments, Related Sidebar | Implemented | CSS selectors |
| Video Page | Info Cards, End Screen Cards, Creator Endscreen | Implemented | CSS selectors |

Removed:
- Settings tab / Extension Password placeholder (never implemented)

## Known limitations and risks

- Selectors depend on YouTube's internal custom elements and class names. YouTube changes
  these frequently; re-run the audit in `YOUTUBE-AUDIT.md` when a feature stops working.
- `hideAIQuestions` matches localised Ask-button labels with a list of common translations
  and case-insensitive `aria-label` substrings. Unlisted locales may show the button until
  their label is added to `askLabels` in `entrypoints/youtube.content/index.ts`.
- The new AI Questions and AI Search selectors were derived from YouTube's shipped JS/CSS
  bundles and public pages, not from a logged-in account with AI experiments enabled.
  Verify against a live account before release.
- `hideMembersOnly` relies on `.badge-style-type-members-only` still being emitted by the
  current badge view model. The class exists in the current YouTube CSS bundle, but live
  verification on new lockup cards is recommended.
- No automated tests exist. Use the manual checklist below after changes.
- MV3 only; Firefox requires 128+. There is no password/lock feature (intentionally removed).

## Manual verification checklist

1. `pnpm compile` and `pnpm build` succeed.
2. Load `.output/chrome-mv3` unpacked and open the popup on:
   - `/` (Home)
   - `/shorts/<id>` (Shorts)
   - `/watch?v=<id>` (Video page)
   - a channel page
   - a search results page
3. Toggle each feature and confirm the popup state persists after reopening.
4. On a watch page with AI features available, verify:
   - AI summary is hidden when `Hide AI Summary` is on
   - "Ask" / "Questions about this video" button, section, and panel are hidden when
     `Hide AI Questions / Ask` is on
   - AI Mode / Ask YouTube search button and AI suggestions are hidden when
     `Hide AI Search / Ask YouTube` is on
5. Confirm Shorts redirect does not cause a reload loop on search results.
6. Confirm Home Feed Limit survives navigating away from home and back (SPA navigation).
