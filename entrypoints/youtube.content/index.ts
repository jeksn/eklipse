import {
  hideHomeFeed,
  hideComments,
  disableShorts,
  playShortsInNativePlayer,
  disableThumbnailAutoplay,
  hideRelatedSidebar,
  redirectChannelToVideos,
  removeSubscriptions,
  hideEndScreenCards,
  hideCreatorElements,
  hideAISummary,
  hideAIQuestions,
  hideAISearch,
  homeFeedLimit,
  hideMixes,
  hideRecommendedCategories,
  hideMembersOnly,
  hideLikeDislike,
  hideSubscribeButton,
  hideShareButton,
  hideDownloadButton,
  hideClipButton,
  hideSaveButton,
  hideThanksButton,
  hideMembershipButton,
  hideInfoCards,
  hideDescription,
} from '@/utils/storage';

export default defineContentScript({
  matches: ['*://*.youtube.com/*'],
  runAt: 'document_start',

  async main(ctx) {
    const styleEl = document.createElement('style');
    styleEl.id = 'eklipse-styles';
    document.documentElement.append(styleEl);

    function buildCSS(settings: {
      hideHomeFeed: boolean;
      hideComments: boolean;
      disableShorts: boolean;
      playShortsInNativePlayer: boolean;
      disableThumbnailAutoplay: boolean;
      hideRelatedSidebar: boolean;
      redirectChannelToVideos: boolean;
      removeSubscriptions: boolean;
      hideEndScreenCards: boolean;
      hideCreatorElements: boolean;
      hideAISummary: boolean;
      hideAIQuestions: boolean;
      hideAISearch: boolean;
      homeFeedLimit: number;
      hideMixes: boolean;
      hideRecommendedCategories: boolean;
      hideMembersOnly: boolean;
      hideLikeDislike: boolean;
      hideSubscribeButton: boolean;
      hideShareButton: boolean;
      hideDownloadButton: boolean;
      hideClipButton: boolean;
      hideSaveButton: boolean;
      hideThanksButton: boolean;
      hideMembershipButton: boolean;
      hideInfoCards: boolean;
      hideDescription: boolean;
    }): string {
      const rules: string[] = [];

      if (settings.hideHomeFeed) {
        rules.push(`
          ytd-browse[page-subtype="home"] #primary,
          ytd-browse[page-subtype="home"] .ytd-browse-primary-contents,
          ytd-browse[page-subtype="home"] ytd-rich-grid-renderer {
            display: none !important;
          }
        `);
      }

      if (settings.hideComments) {
        rules.push(`
          #comments,
          ytd-comments,
          ytd-item-section-renderer#sections #comments {
            display: none !important;
          }
        `);
      }

      if (settings.disableShorts) {
        // CRITICAL: Only hide leaf-level content and shelf-level elements.
        // NEVER hide structural containers like ytd-rich-section-renderer or
        // ytd-item-section-renderer — these are used by YouTube's virtual
        // scroller on the search page. Hiding them causes an infinite reload
        // loop because YouTube keeps trying to re-render the "missing" nodes.
        // The empty parent containers will collapse naturally once their
        // Shorts content children are hidden.
        rules.push(`
          /* Navigation entries */
          ytd-mini-guide-entry-renderer[aria-label="Shorts"],
          ytd-guide-entry-renderer:has(a[title="Shorts"]),
          ytd-guide-entry-renderer a[title="Shorts"],
          ytd-mini-guide-entry-renderer a[title="Shorts"],
          a[title="Shorts"][href="/shorts"],
          ytd-tab-shape-renderer[tab-title="Shorts"],
          /* Reel shelves and items (always Shorts, safe to hide directly) */
          ytd-reel-shelf-renderer,
          ytd-reel-item-renderer,
          ytm-reel-shelf-renderer,
          ytm-reel-item-renderer,
          ytm-shorts-lockup-view-model,
          /* Rich shelves explicitly marked as Shorts or containing Shorts links */
          ytd-rich-shelf-renderer[is-shorts],
          ytd-rich-shelf-renderer:has(a[href^="/shorts/"]),
          ytd-shelf-renderer[is-shorts],
          /* Generic shelves wrapping reel content */
          ytd-shelf-renderer:has(ytd-reel-shelf-renderer),
          ytd-shelf-renderer:has(ytd-reel-item-renderer),
          /* Modern grid-based shelves (2024+ search results) */
          grid-shelf-view-model:has(a[href^="/shorts/"]),
          ytd-rich-grid-group:has(a[href^="/shorts/"]),
          /* 2025+ lockup view models (home, search, watch-next sidebar) */
          yt-lockup-view-model:has(a[href^="/shorts/"]),
          yt-shorts-lockup-view-model,
          yt-guide-entry-renderer:has(a[href="/shorts"]),
          /* Individual Shorts videos — matched by href, not title, to avoid
             false positives on normal videos about "shorts" */
          ytd-video-renderer:has(a[href^="/shorts/"]),
          ytd-compact-video-renderer:has(a[href^="/shorts/"]),
          ytd-grid-video-renderer:has(a[href^="/shorts/"]),
          ytd-rich-item-renderer:has(a[href^="/shorts/"]),
          ytm-rich-item-renderer:has(a[href^="/shorts/"]),
          ytm-video-with-context-renderer:has(a[href^="/shorts/"]),
          ytm-grid-video-renderer:has(a[href^="/shorts/"]),
          ytd-notification-renderer:has(a[href^="/shorts/"]),
          /* Horizontal lists containing Shorts */
          ytd-horizontal-card-list-renderer:has(a[href^="/shorts/"]),
          ytd-horizontal-card-list-renderer:has(ytd-reel-item-renderer),
          /* Filter chips pointing at Shorts */
          ytd-chip-cloud-chip-renderer:has(a[href*="shorts"]),
          /* Video renderers explicitly flagged as Shorts by YouTube */
          ytd-video-renderer[is-short],
          ytd-video-renderer[data-is-short="true"] {
            display: none !important;
          }
        `);
      }

      if (settings.disableThumbnailAutoplay) {
        rules.push(`
          ytd-thumbnail video,
          ytd-thumbnail iframe,
          ytd-thumbnail ytd-thumbnail-overlay-hover-renderer,
          ytd-thumbnail #mouseover-overlay,
          yt-thumbnail-view-model video,
          yt-thumbnail-view-model iframe,
          yt-thumbnail-view-model ytd-thumbnail-overlay-hover-renderer,
          yt-thumbnail-view-model #mouseover-overlay {
            display: none !important;
          }
        `);
      }

      if (settings.hideRelatedSidebar) {
        rules.push(`
          #related,
          ytd-watch-flexy #secondary,
          ytd-watch-flexy #secondary-inner {
            display: none !important;
          }
          ytd-watch-flexy #primary {
            max-width: 75% !important;
            width: 75% !important;
            margin: 0 auto !important;
          }
          ytd-watch-flexy #columns {
            justify-content: center !important;
          }
        `);
      }

      if (settings.removeSubscriptions) {
        rules.push(`
          a[href="/feed/subscriptions"],
          ytd-guide-entry-renderer a[href="/feed/subscriptions"],
          ytd-mini-guide-entry-renderer a[href="/feed/subscriptions"],
          yt-guide-entry-renderer a[href="/feed/subscriptions"],
          ytd-guide-entry-renderer:has(a[href="/feed/subscriptions"]),
          ytd-mini-guide-entry-renderer:has(a[href="/feed/subscriptions"]),
          yt-guide-entry-renderer:has(a[href="/feed/subscriptions"]) {
            display: none !important;
          }
        `);
      }

      if (settings.hideEndScreenCards) {
        rules.push(`
          .ytp-suggestion-set {
            display: none !important;
          }
        `);
      }

      if (settings.hideCreatorElements) {
        rules.push(`
          .ytp-ce-element,
          .ytp-ce-element-show {
            display: none !important;
          }
        `);
      }

      if (settings.hideAISummary) {
        // Covers the inline/structured description summary ("#video-summary") as
        // well as the standalone summary view model used in search and newer
        // watch-page layouts.
        rules.push(`
          #video-summary,
          video-summary-content-view-model,
          ytd-expandable-metadata-renderer:has(video-summary-content-view-model) {
            display: none !important;
          }
        `);
      }

      if (settings.hideAIQuestions) {
        // YouTube's AI Q&A feature is internally named "YouChat" / "Ask" and
        // appears in several places:
        //   - an "Ask" button in the watch action row or fixed side menu
        //   - a "Questions about this video" section in the description
        //   - the PAyouchat / engagement-panel-youchat side panel
        //   - AI companion elements injected around the watch page
        // The Ask button label is localised, so match common translations and
        // use case-insensitive substring matches within action containers only.
        const askLabels = `
          [aria-label*="Ask" i],
          [aria-label*="Fråga" i],
          [aria-label*="Fragen" i],
          [aria-label*="Frage" i],
          [aria-label*="Pregunta" i],
          [aria-label*="Preguntar" i],
          [aria-label*="Demander" i],
          [aria-label*="Chiedi" i],
          [aria-label*="Vraag" i],
          [aria-label*="Pergunt" i],
          [aria-label*="Spørg" i],
          [aria-label*="Spør" i],
          [aria-label*="Kysy" i],
          [aria-label*="Zapytaj" i],
          [aria-label*="Спросить" i],
          [aria-label*="Вопрос" i],
          [aria-label*="質問" i],
          [aria-label*="提问" i],
          [aria-label*="询问" i],
          [aria-label*="질문" i],
          [aria-label*="Tanya" i],
          [aria-label*="Hỏi" i],
          [aria-label*="ถาม" i],
          [aria-label*="Ptej" i],
          [aria-label*="Întreabă" i],
          [aria-label*="שאל" i],
          [aria-label*="اسأل" i]
        `;
        rules.push(`
          yt-video-description-youchat-section-view-model,
          yt-ai-companion-attachment-view-model,
          ytd-ai-companion-shelf-view-model,
          ytd-ai-companion-video-segment-description-view-model,
          yt-gen-ai-feedback-form-view-model,
          ytd-engagement-panel-section-list-renderer[target-id="PAyouchat"],
          ytd-engagement-panel-section-list-renderer[target-id="engagement-panel-youchat"],
          ytm-engagement-panel-section-list-renderer[target-id="PAyouchat"],
          ytm-engagement-panel-section-list-renderer[target-id="engagement-panel-youchat"],
          ytd-section-list-renderer[panel-target-id="engagement-panel-youchat"],
          ytd-engagement-panel-section-list-renderer[target-id="PAai_companion"],
          #flexible-item-buttons :is(yt-button-view-model, ytd-button-renderer, button-view-model, yt-button-shape):has(button:is(${askLabels})),
          #top-level-buttons-computed :is(yt-button-view-model, ytd-button-renderer, button-view-model, yt-button-shape):has(button:is(${askLabels})),
          #fixed-side-menu :is(yt-button-view-model, ytd-button-renderer, button-view-model, yt-button-shape):has(button:is(${askLabels})),
          #flexible-item-buttons button:is(${askLabels}),
          #top-level-buttons-computed button:is(${askLabels}),
          #fixed-side-menu button:is(${askLabels}) {
            display: none !important;
          }
        `);
      }

      if (settings.hideAISearch) {
        // AI Mode / Ask YouTube button in the masthead search box, plus AI
        // search suggestions and response surfaces.
        rules.push(`
          yt-searchbox .ytSearchboxComponentActionsButton[client-ve-type="307188"],
          yt-searchbox .ytSearchboxComponentActionsButton:has([aria-label*="Ask" i]),
          yt-searchbox .ytSearchboxComponentActionsButton:has([aria-label*="AI Mode" i]),
          yt-searchbox .ytSearchboxComponentActionsButton:has([aria-label*="AI-läge" i]),
          yt-searchbox .ytSearchboxComponentActionsButton:has([aria-label*="Fråga" i]),
          yt-searchbox .ytSearchboxComponentAiSuggestionsContainer,
          yt-searchbox .ytSearchboxComponentAiSuggestionChipsContainer,
          yt-ai-search-ghost-card-view-model,
          yt-ai-search-input-view-model,
          yt-ai-search-result-section-renderer,
          ytd-ai-response-box-view-model {
            display: none !important;
          }
        `);
      }

      if (settings.homeFeedLimit > 0) {
        // CSS hiding for immediate effect (will be removed by JS)
        // Also hide the "Show more" / reload button since we're capping the feed
        rules.push(`
          ytd-browse[page-subtype="home"] ytd-rich-grid-renderer ytd-rich-item-renderer:nth-child(n+${settings.homeFeedLimit + 1}) {
            display: none !important;
          }
          ytd-browse[page-subtype="home"] ytd-rich-grid-renderer #reload-content {
            display: none !important;
          }
        `);
      }

      if (settings.hideMixes) {
        rules.push(`
          ytd-browse[page-subtype="home"] ytd-rich-item-renderer:has(a[href*="list=RD"]),
          ytd-browse[page-subtype="home"] ytd-rich-item-renderer:has(a[href*="list=WL"]),
          ytd-browse[page-subtype="home"] ytd-rich-item-renderer:has(ytd-thumbnail-overlay-side-panel-renderer),
          ytd-browse[page-subtype="home"] ytd-compact-video-renderer:has(a[href*="list=RD"]),
          ytd-browse[page-subtype="home"] ytd-compact-video-renderer:has(a[href*="list=WL"]),
          ytd-browse[page-subtype="home"] yt-lockup-view-model:has(a[href*="list=RD"]),
          ytd-browse[page-subtype="home"] yt-lockup-view-model:has(a[href*="list=WL"]) {
            display: none !important;
          }
        `);
      }

      if (settings.hideRecommendedCategories) {
        // Hide all non-essential recommended sections on the home feed.
        // ytd-rich-section-renderer elements on the home feed are sections
        // like "Explore more topics", "Breaking news", Shorts shelves, etc.
        // The main video grid items (ytd-rich-item-renderer) are direct
        // children of ytd-rich-grid-renderer, not inside rich sections,
        // so hiding rich sections does not affect the main feed.
        rules.push(`
          ytd-browse[page-subtype="home"] ytd-feed-nudge-renderer,
          ytd-browse[page-subtype="home"] ytd-rich-shelf-renderer:has(ytd-rich-chip-cloud-renderer),
          ytd-browse[page-subtype="home"] ytd-rich-section-renderer,
          ytd-browse[page-subtype="home"] ytd-chip-cloud-renderer,
          ytd-browse[page-subtype="home"] #chips-wrapper {
            display: none !important;
          }
        `);
      }

      if (settings.hideMembersOnly) {
        // Hide videos with "Members only" badges across all contexts.
        // The badge class is language-independent.
        rules.push(`
          ytd-rich-item-renderer:has(.badge-style-type-members-only),
          ytd-compact-video-renderer:has(.badge-style-type-members-only),
          ytd-grid-video-renderer:has(.badge-style-type-members-only),
          ytd-video-renderer:has(.badge-style-type-members-only),
          ytd-rich-grid-media:has(.badge-style-type-members-only),
          yt-lockup-view-model:has(.badge-style-type-members-only) {
            display: none !important;
          }
        `);
      }

      if (settings.hideDescription) {
        rules.push(`
          ytd-watch-flexy #description,
          ytd-watch-flexy ytd-text-inline-expander,
          ytd-watch-flexy #description-inline-expander,
          ytd-watch-flexy #structured-description,
          ytd-watch-flexy ytd-video-description-header-renderer,
          ytd-watch-flexy #bottom-row,
          ytd-engagement-panel-section-list-renderer[target-id="engagement-panel-structured-description"] {
            display: none !important;
          }
        `);
      }

      if (settings.hideLikeDislike) {
        // Targets the segmented like/dislike button in #top-row
        rules.push(`
          #top-row segmented-like-dislike-button-view-model,
          #top-row ytd-segmented-like-dislike-button-renderer {
            display: none !important;
          }
        `);
      }

      if (settings.hideSubscribeButton) {
        // #subscribe-button and the notification bell sit outside #top-row
        rules.push(`
          #subscribe-button,
          yt-subscribe-button-view-model,
          ytd-subscription-notification-toggle-button-renderer-next,
          #notification-preference-button {
            display: none !important;
          }
        `);
      }

      if (settings.hideShareButton) {
        // YouTube has two layouts for the share button:
        //   Old: ytd-button-renderer wrapping yt-button-shape > button[aria-label=Share/Dela]
        //   New: yt-button-view-model wrapping button-view-model > button[aria-label=Share/Dela]
        // Both are inside #top-level-buttons-computed in the watch page action row.
        // We also keep the legacy #share-button ID as a fallback.
        // "Dela" is Swedish for "Share".
        rules.push(`
          ytd-watch-metadata #share-button,
          #top-level-buttons-computed ytd-button-renderer:has(yt-button-shape > button[aria-label="Share"]),
          #top-level-buttons-computed ytd-button-renderer:has(yt-button-shape > button[aria-label="Dela"]),
          #top-level-buttons-computed yt-button-view-model:has(button-view-model > button[aria-label="Share"]),
          #top-level-buttons-computed yt-button-view-model:has(button-view-model > button[aria-label="Dela"]) {
            display: none !important;
          }
        `);
      }

      if (settings.hideDownloadButton) {
        // Download has its own dedicated element type — language-independent.
        rules.push(`
          #top-row ytd-download-button-renderer {
            display: none !important;
          }
        `);
      }

      if (settings.hideClipButton) {
        // Clip, Save, and Thanks are all yt-button-view-model inside #flexible-item-buttons.
        // Clip appears to be the 3rd child; use aria-label with a wildcard to catch localisations.
        // "Clip" in Swedish is "Klipp"; Thanks is "Tack"; Save is "Spara i spellista"
        rules.push(`
          #flexible-item-buttons yt-button-view-model:has(button[aria-label*="Clip"]),
          #flexible-item-buttons yt-button-view-model:has(button[aria-label*="Klipp"]) {
            display: none !important;
          }
        `);
      }

      if (settings.hideSaveButton) {
        // Save to playlist — Swedish: "Spara i spellista"
        rules.push(`
          #flexible-item-buttons yt-button-view-model:has(button[aria-label*="playlist"]),
          #flexible-item-buttons yt-button-view-model:has(button[aria-label*="spellista"]) {
            display: none !important;
          }
        `);
      }

      if (settings.hideThanksButton) {
        // Thanks — Swedish: "Tack"
        rules.push(`
          #flexible-item-buttons yt-button-view-model:has(button[aria-label*="Thanks"]),
          #flexible-item-buttons yt-button-view-model:has(button[aria-label*="Tack"]) {
            display: none !important;
          }
        `);
      }

      if (settings.hideMembershipButton) {
        // #sponsor-button covers the video page; the aria-label selector covers
        // cases where the element is rendered without the id (e.g. some channel layouts)
        rules.push(`
          #sponsor-button,
          ytd-sponsor-button-renderer,
          button[aria-label="Join this channel"],
          yt-button-view-model:has(button[aria-label="Join this channel"]),
          #top-row yt-button-view-model:has(button[aria-label*="Join"]) {
            display: none !important;
          }
        `);
      }

      if (settings.hideInfoCards) {
        rules.push(`
          .iv-card,
          .iv-branding,
          .ytp-cards-teaser,
          .ytp-cards-button,
          .iv-drawer,
          .iv-card-content,
          .ytp-ce-channel,
          .ytp-ce-video,
          .ytp-ce-playlist,
          .ytp-cards-teaser-text {
            display: none !important;
          }
        `);
      }

      return rules.join('\n');
    }

    async function applySettings() {
      // Read all values in parallel — applySettings runs on every SPA
      // navigation and setting change, and sequential awaits add up.
      const [
        hideHomeFeedVal,
        hideCommentsVal,
        disableShortsVal,
        playShortsInNativePlayerVal,
        disableThumbnailAutoplayVal,
        hideRelatedSidebarVal,
        redirectChannelToVideosVal,
        removeSubscriptionsVal,
        hideEndScreenCardsVal,
        hideCreatorElementsVal,
        hideAISummaryVal,
        hideAIQuestionsVal,
        hideAISearchVal,
        homeFeedLimitVal,
        hideMixesVal,
        hideRecommendedCategoriesVal,
        hideMembersOnlyVal,
        hideLikeDislikeVal,
        hideSubscribeButtonVal,
        hideShareButtonVal,
        hideDownloadButtonVal,
        hideClipButtonVal,
        hideSaveButtonVal,
        hideThanksButtonVal,
        hideMembershipButtonVal,
        hideInfoCardsVal,
        hideDescriptionVal,
      ] = await Promise.all([
        hideHomeFeed.getValue(),
        hideComments.getValue(),
        disableShorts.getValue(),
        playShortsInNativePlayer.getValue(),
        disableThumbnailAutoplay.getValue(),
        hideRelatedSidebar.getValue(),
        redirectChannelToVideos.getValue(),
        removeSubscriptions.getValue(),
        hideEndScreenCards.getValue(),
        hideCreatorElements.getValue(),
        hideAISummary.getValue(),
        hideAIQuestions.getValue(),
        hideAISearch.getValue(),
        homeFeedLimit.getValue(),
        hideMixes.getValue(),
        hideRecommendedCategories.getValue(),
        hideMembersOnly.getValue(),
        hideLikeDislike.getValue(),
        hideSubscribeButton.getValue(),
        hideShareButton.getValue(),
        hideDownloadButton.getValue(),
        hideClipButton.getValue(),
        hideSaveButton.getValue(),
        hideThanksButton.getValue(),
        hideMembershipButton.getValue(),
        hideInfoCards.getValue(),
        hideDescription.getValue(),
      ]);

      const settings = {
        hideHomeFeed: hideHomeFeedVal,
        hideComments: hideCommentsVal,
        disableShorts: disableShortsVal,
        playShortsInNativePlayer: playShortsInNativePlayerVal,
        disableThumbnailAutoplay: disableThumbnailAutoplayVal,
        hideRelatedSidebar: hideRelatedSidebarVal,
        redirectChannelToVideos: redirectChannelToVideosVal,
        removeSubscriptions: removeSubscriptionsVal,
        hideEndScreenCards: hideEndScreenCardsVal,
        hideCreatorElements: hideCreatorElementsVal,
        hideAISummary: hideAISummaryVal,
        hideAIQuestions: hideAIQuestionsVal,
        hideAISearch: hideAISearchVal,
        homeFeedLimit: homeFeedLimitVal,
        hideMixes: hideMixesVal,
        hideRecommendedCategories: hideRecommendedCategoriesVal,
        hideMembersOnly: hideMembersOnlyVal,
        hideLikeDislike: hideLikeDislikeVal,
        hideSubscribeButton: hideSubscribeButtonVal,
        hideShareButton: hideShareButtonVal,
        hideDownloadButton: hideDownloadButtonVal,
        hideClipButton: hideClipButtonVal,
        hideSaveButton: hideSaveButtonVal,
        hideThanksButton: hideThanksButtonVal,
        hideMembershipButton: hideMembershipButtonVal,
        hideInfoCards: hideInfoCardsVal,
        hideDescription: hideDescriptionVal,
      };

      styleEl.textContent = buildCSS(settings);

      // Apply home feed limit via DOM removal
      if (settings.homeFeedLimit > 0) {
        applyHomeFeedLimit(settings.homeFeedLimit);
      } else {
        stopHomeFeedLimitObserver();
      }

      window.postMessage(
        {
          type: 'eklipse-settings',
          disableThumbnailAutoplay: settings.disableThumbnailAutoplay,
        },
        '*',
      );
    }

    // DOM-based home feed limit - removes elements instead of just hiding
    let homeFeedLimitObserver: MutationObserver | null = null;
    let currentHomeFeedLimit = 0;

    function applyHomeFeedLimit(limit: number) {
      currentHomeFeedLimit = limit;

      // Remove excess items immediately
      removeExcessHomeFeedItems(limit);

      // Set up observer to catch dynamically loaded items
      setupHomeFeedLimitObserver(limit);
    }

    function removeExcessHomeFeedItems(limit: number) {
      const grid = document.querySelector('ytd-browse[page-subtype="home"] ytd-rich-grid-renderer');
      if (!grid) return;

      const items = grid.querySelectorAll(':scope > ytd-rich-item-renderer');
      if (items.length > limit) {
        for (let i = limit; i < items.length; i++) {
          items[i].remove();
        }
      }
    }

    function setupHomeFeedLimitObserver(limit: number) {
      // The rich grid element is recreated on SPA navigation, so always
      // detach any previous observer before attaching to the current grid.
      // Without this, the observer stays bound to a detached grid and the
      // limit silently stops working after navigating away from home and back.
      stopHomeFeedLimitObserver();

      const attach = (grid: Element) => {
        const observer = new MutationObserver((mutations) => {
          const hasNewItems = mutations.some((m) =>
            Array.from(m.addedNodes).some(
              (node) => node instanceof HTMLElement && node.tagName === 'YTD-RICH-ITEM-RENDERER'
            )
          );
          if (hasNewItems) removeExcessHomeFeedItems(limit);
        });
        observer.observe(grid, { childList: true });
        homeFeedLimitObserver = observer;
      };

      const grid = document.querySelector('ytd-browse[page-subtype="home"] ytd-rich-grid-renderer');
      if (grid) {
        attach(grid);
        return;
      }

      // Grid not present yet (e.g. we're navigating back to home and the
      // grid hasn't been inserted). Watch the document for it to appear,
      // then attach the item observer.
      const waiting = new MutationObserver((_m, obs) => {
        const g = document.querySelector('ytd-browse[page-subtype="home"] ytd-rich-grid-renderer');
        if (g) {
          obs.disconnect();
          attach(g);
        }
      });
      homeFeedLimitObserver = waiting;
      // Observe documentElement, not document.body: this runs at
      // document_start where body does not exist yet, and observing null
      // throws — which would abort the rest of main() including redirects.
      waiting.observe(document.documentElement, { childList: true, subtree: true });
    }

    function stopHomeFeedLimitObserver() {
      if (homeFeedLimitObserver) {
        homeFeedLimitObserver.disconnect();
        homeFeedLimitObserver = null;
      }
    }

    function handleChannelRedirect() {
      const url = new URL(window.location.href);
      const pathMatch = url.pathname.match(/^\/(@[^\/]+|channel\/[^\/]+|c\/[^\/]+|user\/[^\/]+)\/?$/);
      if (pathMatch) {
        const channelPath = pathMatch[1];
        if (!url.pathname.endsWith('/videos')) {
          url.pathname = `/${channelPath}/videos`;
          window.location.replace(url.toString());
        }
      }
    }

    function handleDisableShortsRedirect() {
      const url = new URL(window.location.href);
      const shortsMatch = url.pathname.match(/^\/shorts\/(.+)$/);
      if (shortsMatch) {
        window.location.replace('https://www.youtube.com/');
      }
    }

    function handleShortsToNativePlayer() {
      const url = new URL(window.location.href);
      const shortsMatch = url.pathname.match(/^\/shorts\/(.+)$/);
      if (shortsMatch) {
        const videoId = shortsMatch[1];
        url.pathname = '/watch';
        url.searchParams.set('v', videoId);
        window.location.replace(url.toString());
      }
    }

    function handleSubscriptionsRedirect() {
      const url = new URL(window.location.href);
      if (url.pathname === '/feed/subscriptions') {
        url.pathname = '/';
        window.location.replace(url.toString());
      }
    }

    // Re-evaluate redirects based on the current URL and active settings.
    // disableShorts takes precedence over playShortsInNativePlayer.
    async function runRedirects() {
      const [disableShortsVal, playShortsInNativePlayerVal, redirectChannelVal, removeSubsVal] =
        await Promise.all([
          disableShorts.getValue(),
          playShortsInNativePlayer.getValue(),
          redirectChannelToVideos.getValue(),
          removeSubscriptions.getValue(),
        ]);

      if (disableShortsVal) {
        handleDisableShortsRedirect();
      } else if (playShortsInNativePlayerVal) {
        handleShortsToNativePlayer();
      }
      if (redirectChannelVal) handleChannelRedirect();
      if (removeSubsVal) handleSubscriptionsRedirect();
    }

    // After the extension is reloaded or updated, this script keeps running
    // in already-open tabs with an invalidated context: every storage call
    // then throws "Extension context invalidated" and surfaces as an
    // unhandled rejection. Guard every storage entry point through here.
    async function guarded(fn: () => Promise<void>): Promise<void> {
      if (!ctx.isValid) return;
      try {
        await fn();
      } catch (err) {
        // Swallow errors from an invalidated context; surface real ones.
        if (ctx.isValid) console.error('Eklipse:', err);
      }
    }

    // Re-apply settings and redirects after SPA navigations and on storage
    // changes. yt-navigate-finish is the event YouTube dispatches when an
    // in-app navigation completes; without it these only fire on first load.
    function refresh() {
      void guarded(applySettings);
      void guarded(runRedirects);
    }

    document.addEventListener('yt-navigate-finish', refresh);

    for (const item of [
      hideHomeFeed,
      hideComments,
      disableShorts,
      playShortsInNativePlayer,
      disableThumbnailAutoplay,
      hideRelatedSidebar,
      redirectChannelToVideos,
      removeSubscriptions,
      hideEndScreenCards,
      hideCreatorElements,
      hideAISummary,
      hideAIQuestions,
      hideAISearch,
      homeFeedLimit,
      hideMixes,
      hideRecommendedCategories,
      hideMembersOnly,
      hideLikeDislike,
      hideSubscribeButton,
      hideShareButton,
      hideDownloadButton,
      hideClipButton,
      hideSaveButton,
      hideThanksButton,
      hideMembershipButton,
      hideInfoCards,
      hideDescription,
    ]) {
      item.watch(() => refresh());
    }

    await guarded(applySettings);

    await guarded(runRedirects);
  },
});
