import { defineConfig } from 'wxt';

export default defineConfig({
  modules: ['@wxt-dev/module-react'],
  // Firefox MV2 is being phased out by Mozilla; build MV3 everywhere.
  // Firefox MV3 requires Firefox 128+ (content script world: MAIN).
  manifestVersion: 3,
  vite: () => ({
    css: {
      transformer: 'postcss',
    },
    build: {
      cssMinify: false,
    },
  }),
  manifest: ({ browser }) => ({
    name: 'Eklipse - YouTube Enhancements',
    short_name: 'Eklipse',
    description: 'A web extension that removes distractions and enhances your YouTube experience.',
    permissions: ['storage'],
    host_permissions: ['*://*.youtube.com/*'],
    action: {
      default_title: 'Eklipse',
      // Chrome shows a generic placeholder icon in the toolbar without this —
      // the top-level "icons" key only covers chrome://extensions and the store.
      default_icon: {
        16: 'icon/16.png',
        32: 'icon/32.png',
        48: 'icon/48.png',
        96: 'icon/96.png',
        128: 'icon/128.png',
      },
    },
    // Icons are generated per-size from public/icon/ by WXT.
    ...(browser === 'firefox' && {
      browser_specific_settings: {
        gecko: {
          id: 'eklipse@jeksn.dev',
          strict_min_version: '128.0',
        },
      },
    }),
  }),
});
