/**
 * Composable for getting static image paths in Nuxt 3
 * Usage: const imagePath = useImagePath('/images/logo.webp')
 */
export const useImagePath = (path) => {
  // In Nuxt 3, static files are served from the static directory
  // Return the path as-is since it's already correct
  return path;
};

/**
 * Helper function for image paths (can be used in templates)
 * Usage: :src="getImagePath('/images/logo.webp')"
 */
export const getImagePath = (path) => {
  return path;
};

