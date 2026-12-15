# Eklipse

A browser extension that strips away distractions and puts you back in control of your YouTube experience.

## Features

### Home
- **Hide Home Feed** — Remove the algorithmic feed entirely so you only watch what you came for
- **Home Feed Limit** — Limit the number of recommendations on the home page (8, 12, 16, or 24 items). Also hides the "Show more" button when a limit is set.
- **Disable Thumbnail Autoplay** — Stop thumbnails from autoplaying video previews on hover
- **Hide Mixes** — Remove auto-generated mix/radio playlists from the home feed
- **Hide Recommended Categories** — Remove "Explore more topics" sections, filter chips, and other non-video recommended sections
- **Hide Members-Only Videos** — Hide videos with "Members only" badges from all feeds

### Shorts
- **Disable Shorts** — Completely remove all Shorts UI and redirect `/shorts/` URLs to the homepage
  - Uses scoped `:has()` selectors that only hide containers actually containing Shorts content, so YouTube's virtual scroller and search rendering stay intact (no reload loops)
  - Targets modern YouTube elements including `grid-shelf-view-model`, `ytd-rich-grid-group`, `yt-lockup-view-model`, and `ytm-shorts-lockup-view-model`
- **Play Shorts in Native Player** — Automatically redirect Shorts to the standard video player

### AI
- **Hide AI Summary** — Remove YouTube's AI-generated video summaries
- **Hide AI Questions / Ask** — Remove the "Ask" / "Questions about this video" AI Q&A button, the YouChat side panel, and AI companion elements
- **Hide AI Search / Ask YouTube** — Remove the AI Mode / Ask YouTube button from the search bar and AI search suggestions/results

### Global
- **Redirect Channel Home to Videos** — Skip the channel homepage and go straight to their videos tab
- **Remove Subscriptions** — Hide the subscriptions feed entry from the sidebar

### Video Page
- **Buttons** — Hide Like / Dislike, Subscribe, Share, Download, Clip, Save, Thanks, or Join / Membership
- **Content** — Hide Description, Comments, or Related Sidebar
- **Player** — Hide Info Cards, End Screen Cards, or Creator Endscreen elements

## Development

```bash
# Install dependencies
pnpm install

# Start development
pnpm dev

# Type-check
pnpm compile

# Build for production
pnpm build

# Build for Firefox
pnpm build:firefox
```

## Installation

1. Build the extension: `pnpm build`
2. Load the unpacked extension in your browser:
   - Chrome: Go to `chrome://extensions/` → Enable "Developer mode" → "Load unpacked"
   - Firefox: Go to `about:debugging` → "This Firefox" → "Load Temporary Add-on"

## Documentation

Project notes, YouTube DOM audits, current status, and roadmap live in [`docs/`](./docs/README.md).
