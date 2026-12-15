# Roadmap

Last updated: 2026-12-15

## Next up

- Verify the new AI selectors (`hideAIQuestions`, `hideAISearch`, updated `hideAISummary`
  and `yt-lockup-view-model` rules) on a logged-in YouTube account with AI features enabled.
- Tighten the Ask-button selector using the real live DOM if the localised `aria-label`
  approach misses any locale.
- Add a manual smoke-test checklist (already in `STATUS.md`) and consider a lightweight
  DOM fixture test for `buildCSS` output.
- Move YouTube selector strings out of the large `buildCSS` function into a dedicated
  selectors module for easier maintenance.

## Later / ideas

- Export/import settings so users can back up their toggle configuration.
- Additional language coverage for button-label selectors.
- More fine-grained AI controls if YouTube splits AI features further (e.g. separate AI
  companion vs AI Q&A panel toggles).
- Investigate hiding AI-generated elements in additional surfaces (e.g. channel/search
  shelves) once their DOM is stable.
- Improve popup UI (search/filter, descriptions/tooltips for ambiguous toggles).

## Intentionally removed / not planned

- **Extension password / lock screen** — A disabled "Coming Soon" password field lived in a
  Settings tab but was never implemented. Removed on 2026-12-15 along with the empty
  Settings tab. Not planned unless there is a concrete requirement.
- **Hide Recommended Shorts** — Listed in an older README but never had a storage item or
  implementation; removed from the docs rather than left as a stale promise. Shorts shelf
  hiding is covered by the existing `disableShorts` option.
