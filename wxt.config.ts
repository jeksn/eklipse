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
