# YouTube Audit — 2026-12-15

## Method

Inspected live YouTube pages without login (`youtube.com`, `/watch?v=...`, `/feed/subscriptions`,
search) and the shipped web app JS/CSS bundles referenced by those pages
(`ytmainappweb` app bundle + main CSS). Selectors in this document come from that
inspection and should be re-verified against a logged-in account with AI experiments enabled.

## What changed / was found

### 1. AI "Questions" / "Ask" — internally "YouChat"

YouTube's AI Q&A feature appears in several places on the watch page:

| Surface | DOM / identifier |
| --- | --- |
| "Ask" button in action row | `#flexible-item-buttons` / `#top-level-buttons-computed`, label from server (`ASK_BUTTON_LABEL` = "Ask", localised) |
| "Ask" button in new fixed side rail | `#fixed-side-menu` (`yt-side-rail-view-model`), `TOGGLE_BUTTON_ENTITY_SELECTOR_TYPE_ASK_PANEL` |
| "Questions about this video" section | `yt-video-description-youchat-section-view-model` |
| Side panel | `ytd-engagement-panel-section-list-renderer[target-id="PAyouchat"]`, `[target-id="engagement-panel-youchat"]`, panel identifier `PAyouchat` |
| AI companion elements | `ytd-ai-companion-shelf-view-model`, `ytd-ai-companion-video-segment-description-view-model`, `yt-ai-companion-attachment-view-model`, `yt-gen-ai-feedback-form-view-model`, `[target-id="PAai_companion"]` |

Note: `#ask-question-button` in the bundle is live-chat Q&A, **not** the AI questions button.

Implementation: `hideAIQuestions` hides all of the above. The Ask button is hidden within
the three action/side-rail containers using a localised `aria-label` selector list.

### 2. AI summary changes

`#video-summary` still exists inside `ytd-structured-description-content-renderer`
(`videoSummary` mapping to `ytd-expandable-metadata-renderer`). Newer/search surfaces use
`video-summary-content-view-model` directly. `hideAISummary` now hides:
- `#video-summary`
- `video-summary-content-view-model`
- `ytd-expandable-metadata-renderer:has(video-summary-content-view-model)`

### 3. AI Mode / Ask YouTube in the search box

The masthead search box (`yt-searchbox`) can show an AI action button:
- Class `.ytSearchboxComponentActionsButton`, `client-ve-type="307188"` wrapper for the AI action
- Icon `search_spark` / `SEARCH_SPARK`; label `ASK_BUTTON_LABEL` ("Ask") or
  `ASK_YOUTUBE_SUGGEST_TEXT` ("Ask YouTube") / `AI_SUGGEST_TEXT` ("AI Mode"), localised
- AI suggestions container `.ytSearchboxComponentAiSuggestionsContainer`,
  `.ytSearchboxComponentAiSuggestionChipsContainer`
- AI search result surfaces: `yt-ai-search-ghost-card-view-model`,
  `yt-ai-search-input-view-model`, `yt-ai-search-result-section-renderer`,
  `ytd-ai-response-box-view-model`

Implementation: `hideAISearch` hides the AI action button, AI suggestions, and those result
surfaces.

### 4. New `yt-lockup-view-model` layout

Watch-next recommendations and search results now use `lockupViewModel` rendered as
`yt-lockup-view-model` rather than only legacy renderers (`ytd-compact-video-renderer`,
`ytd-grid-video-renderer`, `ytd-video-renderer`). Added `yt-lockup-view-model` coverage for:
- Shorts cards (`:has(a[href^="/shorts/"])`)
- Mixes (`:has(a[href*="list=RD"])`, `:has(a[href*="list=WL"])` on home)
- Members-only badges (`:has(.badge-style-type-members-only)`)

`shortsLockupViewModel` still maps to `ytm-shorts-lockup-view-model`; added
`yt-shorts-lockup-view-model` as a fallback.

### 5. New `yt-thumbnail-view-model`

New lockups render thumbnails with `yt-thumbnail-view-model` instead of `ytd-thumbnail`.
Updated:
- CSS hiding for `yt-thumbnail-view-model video/iframe/#mouseover-overlay`
- MAIN-world autoplay hook now checks `closest('ytd-thumbnail, yt-thumbnail-view-model')`

### 6. Members-only badge

YouTube still ships `.badge-style-type-members-only` in the main CSS bundle, now produced
by the badge view model (visibility/label can differ by layout). Kept the existing class
selector and added `yt-lockup-view-model:has(.badge-style-type-members-only)`.

### 7. Sidebar guide entries

`ytd-guide-entry-renderer` and `ytd-mini-guide-entry-renderer` still exist. Added
`yt-guide-entry-renderer` fallback selectors for Shorts and Subscriptions entries.

### 8. Verified still current

- Watch page containers: `ytd-watch-flexy`, `ytd-watch-metadata`, `#top-row`,
  `#top-level-buttons-computed`, `#flexible-item-buttons`, `#secondary`, `#related`
- Button elements: `segmented-like-dislike-button-view-model`,
  `yt-subscribe-button-view-model`, `ytd-download-button-renderer`,
  `yt-button-view-model`, `button-view-model`
- Comments: `#comments`, `ytd-comments`
- Shorts shelves: `ytd-reel-shelf-renderer`, `grid-shelf-view-model`,
  `ytd-rich-grid-group`, `ytm-shorts-lockup-view-model`
- Description/panel ids: `#video-summary`, `engagement-panel-structured-description`,
  `engagement-panel-comments-section`, `engagement-panel-searchable-transcript`

## Suggested follow-ups

- Verify `hideAIQuestions` and `hideAISearch` on a logged-in account with AI features on.
- Capture the actual DOM of the Ask button on a live watch page and tighten its selector if
  the localised `aria-label` list is not reliable.
- Consider moving selector strings into a shared config module so future audits touch one
  file instead of the big `buildCSS` function.
