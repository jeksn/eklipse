export default defineBackground(() => {
  // Eklipse background service worker — intentionally minimal.
  // All feature logic lives in the content scripts; storage sync keeps
  // settings in sync across the popup and content scripts.
});
