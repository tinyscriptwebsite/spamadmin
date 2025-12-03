/**
 * Plugin to provide image path helper for Vue 3/Nuxt 3
 * This prevents Vite from trying to resolve image paths as imports
 */
export default defineNuxtPlugin((nuxtApp) => {
  // Helper function to get image path
  const getImagePath = (path) => {
    // In Nuxt 3, static files are served from the static directory
    // Return the path as-is
    return path;
  };

  // Make it available globally
  nuxtApp.vueApp.config.globalProperties.$imagePath = getImagePath;
  nuxtApp.provide("imagePath", getImagePath);
});

