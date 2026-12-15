export const hideHomeFeed = storage.defineItem<boolean>('sync:hideHomeFeed', {
  fallback: false,
});

export const hideComments = storage.defineItem<boolean>('sync:hideComments', {
  fallback: false,
});

export const disableShorts = storage.defineItem<boolean>('sync:disableShorts', {
  fallback: false,
});

export const playShortsInNativePlayer = storage.defineItem<boolean>('sync:playShortsInNativePlayer', {
  fallback: false,
});

export const disableThumbnailAutoplay = storage.defineItem<boolean>('sync:disableThumbnailAutoplay', {
  fallback: false,
});

export const hideRelatedSidebar = storage.defineItem<boolean>('sync:hideRelatedSidebar', {
  fallback: false,
});

export const redirectChannelToVideos = storage.defineItem<boolean>('sync:redirectChannelToVideos', {
  fallback: false,
});

export const removeSubscriptions = storage.defineItem<boolean>('sync:removeSubscriptions', {
  fallback: false,
});

export const hideEndScreenCards = storage.defineItem<boolean>('sync:hideEndScreenCards', {
  fallback: false,
});

export const hideCreatorElements = storage.defineItem<boolean>('sync:hideCreatorElements', {
  fallback: false,
});

export const hideLikeDislike = storage.defineItem<boolean>('sync:hideLikeDislike', {
  fallback: false,
});

export const hideSubscribeButton = storage.defineItem<boolean>('sync:hideSubscribeButton', {
  fallback: false,
});

export const hideShareButton = storage.defineItem<boolean>('sync:hideShareButton', {
  fallback: false,
});

export const hideDownloadButton = storage.defineItem<boolean>('sync:hideDownloadButton', {
  fallback: false,
});

export const hideClipButton = storage.defineItem<boolean>('sync:hideClipButton', {
  fallback: false,
});

export const hideSaveButton = storage.defineItem<boolean>('sync:hideSaveButton', {
  fallback: false,
});

export const hideThanksButton = storage.defineItem<boolean>('sync:hideThanksButton', {
  fallback: false,
});

export const hideMembershipButton = storage.defineItem<boolean>('sync:hideMembershipButton', {
  fallback: false,
});

export const hideInfoCards = storage.defineItem<boolean>('sync:hideInfoCards', {
  fallback: false,
});

export const hideDescription = storage.defineItem<boolean>('sync:hideDescription', {
  fallback: false,
});

export const hideAISummary = storage.defineItem<boolean>('sync:hideAISummary', {
  fallback: false,
});

export const hideAIQuestions = storage.defineItem<boolean>('sync:hideAIQuestions', {
  fallback: false,
});

export const hideAISearch = storage.defineItem<boolean>('sync:hideAISearch', {
  fallback: false,
});

export const homeFeedLimit = storage.defineItem<number>('sync:homeFeedLimit', {
  fallback: 0,
});

export const hideMixes = storage.defineItem<boolean>('sync:hideMixes', {
  fallback: false,
});

export const hideRecommendedCategories = storage.defineItem<boolean>('sync:hideRecommendedCategories', {
  fallback: false,
});

export const hideMembersOnly = storage.defineItem<boolean>('sync:hideMembersOnly', {
  fallback: false,
});

export interface FeatureToggle {
  key: string;
  label: string;
  description?: string;
  storageItem: typeof hideHomeFeed;
}

export interface NumericFeatureToggle {
  key: string;
  label: string;
  description?: string;
  storageItem: typeof homeFeedLimit;
  options: number[];
}

export interface FeatureSubgroup {
  label: string;
  features: FeatureToggle[];
}

export interface FeatureGroup {
  key: string;
  label: string;
  features: FeatureToggle[];
  numericFeatures?: NumericFeatureToggle[];
  subgroups?: FeatureSubgroup[];
}

export const featureGroups: FeatureGroup[] = [
  {
    key: 'home',
    label: 'Home',
    features: [
      { key: 'hideHomeFeed', label: 'Hide Home Feed', description: 'Remove the algorithmic feed from the homepage', storageItem: hideHomeFeed },
      { key: 'hideRecommendedCategories', label: 'Hide Recommended Categories', description: 'Hide topic shelves, filter chips, and other non-video sections', storageItem: hideRecommendedCategories },
      { key: 'hideMixes', label: 'Hide Mixes', description: 'Hide auto-generated mixes and radio playlists', storageItem: hideMixes },
      { key: 'hideMembersOnly', label: 'Hide Members-Only Videos', description: 'Hide videos with a Members-only badge across feeds', storageItem: hideMembersOnly },
    ],
    numericFeatures: [
      { key: 'homeFeedLimit', label: 'Home Feed Limit', description: 'Cap how many recommendations are shown on the home feed', storageItem: homeFeedLimit, options: [0, 8, 12, 16, 24] },
    ],
  },
  {
    key: 'shorts',
    label: 'Shorts',
    features: [
      { key: 'disableShorts', label: 'Disable Shorts', description: 'Remove Shorts everywhere and redirect Shorts URLs', storageItem: disableShorts },
      { key: 'playShortsInNativePlayer', label: 'Play Shorts in Native Player', description: 'Open Shorts in the standard video player instead', storageItem: playShortsInNativePlayer },
    ],
  },
  {
    key: 'global',
    label: 'General',
    features: [
      { key: 'disableThumbnailAutoplay', label: 'Disable Thumbnail Autoplay', description: 'Stop video previews when hovering thumbnails', storageItem: disableThumbnailAutoplay },
      { key: 'redirectChannelToVideos', label: 'Redirect Channel Home to Videos', description: 'Open a channel\'s Videos tab by default', storageItem: redirectChannelToVideos },
      { key: 'removeSubscriptions', label: 'Remove Subscriptions', description: 'Hide the Subscriptions sidebar entry and redirect its feed', storageItem: removeSubscriptions },
    ],
  },
  {
    key: 'ai',
    label: 'AI',
    features: [
      { key: 'hideAISummary', label: 'Hide AI Summary', description: 'Hide AI-generated summaries on videos and search', storageItem: hideAISummary },
      { key: 'hideAIQuestions', label: 'Hide AI Questions / Ask', description: 'Hide the Ask button, questions section, and AI panel', storageItem: hideAIQuestions },
      { key: 'hideAISearch', label: 'Hide AI Search / Ask YouTube', description: 'Hide AI Mode / Ask YouTube in search', storageItem: hideAISearch },
    ],
  },
  {
    key: 'video',
    label: 'Watch',
    features: [],
    subgroups: [
      {
        label: 'Buttons',
        features: [
          { key: 'hideLikeDislike', label: 'Like / Dislike', storageItem: hideLikeDislike },
          { key: 'hideSubscribeButton', label: 'Subscribe', storageItem: hideSubscribeButton },
          { key: 'hideShareButton', label: 'Share', storageItem: hideShareButton },
          { key: 'hideDownloadButton', label: 'Download', storageItem: hideDownloadButton },
          { key: 'hideClipButton', label: 'Clip', storageItem: hideClipButton },
          { key: 'hideSaveButton', label: 'Save', storageItem: hideSaveButton },
          { key: 'hideThanksButton', label: 'Thanks', storageItem: hideThanksButton },
          { key: 'hideMembershipButton', label: 'Join / Membership', storageItem: hideMembershipButton },
        ],
      },
      {
        label: 'Content',
        features: [
          { key: 'hideDescription', label: 'Description', storageItem: hideDescription },
          { key: 'hideComments', label: 'Comments', storageItem: hideComments },
          { key: 'hideRelatedSidebar', label: 'Related Sidebar', storageItem: hideRelatedSidebar },
        ],
      },
      {
        label: 'Player',
        features: [
          { key: 'hideInfoCards', label: 'Info Cards', storageItem: hideInfoCards },
          { key: 'hideEndScreenCards', label: 'End Screen Cards', storageItem: hideEndScreenCards },
          { key: 'hideCreatorElements', label: 'Creator Endscreen', storageItem: hideCreatorElements },
        ],
      },
    ],
  },
];

