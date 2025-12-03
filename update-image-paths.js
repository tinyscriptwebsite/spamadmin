/**
 * Script to update all image paths from src="/images/..." to :src="$imagePath('/images/...')"
 * 
 * Run this with Node.js:
 * node update-image-paths.js
 * 
 * Or use find/replace in your IDE:
 * Find: src="/images/([^"]+)"
 * Replace: :src="$imagePath('/images/$1')"
 */

const fs = require('fs');
const path = require('path');
const { glob } = require('glob');

async function updateImagePaths() {
  // Find all .vue files
  const files = await glob('**/*.vue', {
    ignore: ['node_modules/**', '.nuxt/**', 'dist/**']
  });

  let totalReplacements = 0;

  files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let replacements = 0;

    // Replace src="/images/..." with :src="$imagePath('/images/...')"
    const regex = /src="(\/images\/[^"]+)"/g;
    const newContent = content.replace(regex, (match, imagePath) => {
      replacements++;
      return `:src="$imagePath('${imagePath}')"`;
    });

    if (replacements > 0) {
      fs.writeFileSync(file, newContent, 'utf8');
      console.log(`Updated ${file}: ${replacements} image paths`);
      totalReplacements += replacements;
    }
  });

  console.log(`\nTotal: ${totalReplacements} image paths updated across ${files.length} files`);
}

// Note: This script requires the 'glob' package
// Install it with: npm install --save-dev glob
// Or use find/replace in your IDE instead

if (require.main === module) {
  updateImagePaths().catch(console.error);
}

module.exports = { updateImagePaths };

