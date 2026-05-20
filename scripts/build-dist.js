/**
 * Build a distribution-ready zip of the YoinkIt Chrome Extension.
 * Excludes: node_modules, test files, scripts, .kiro, .git, etc.
 * Output: relay-extension.zip in the project root
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT, 'dist');
const ZIP_NAME = 'relay-extension.zip';

// Files and folders to include in the distribution
const INCLUDE = [
  'manifest.json',
  'background/service-worker.js',
  'content/chatgpt.js',
  'content/claude.js',
  'extractor/extractor.js',
  'handoff/injector.js',
  'handoff/prompt-builder.js',
  'popup/popup.html',
  'popup/popup.css',
  'popup/popup.js',
  'config/selectors.json',
  'icons/icon16.png',
  'icons/icon48.png',
  'icons/icon128.png',
  'icons/chatgpt.svg',
  'icons/claude.svg',
  'icons/gemini.svg',
  'icons/grok.svg',
];

// Clean dist directory
if (fs.existsSync(DIST_DIR)) {
  fs.rmSync(DIST_DIR, { recursive: true });
}
fs.mkdirSync(DIST_DIR, { recursive: true });

// Copy files to dist
for (const file of INCLUDE) {
  const src = path.join(ROOT, file);
  const dest = path.join(DIST_DIR, file);
  
  if (!fs.existsSync(src)) {
    console.warn(`WARNING: ${file} not found, skipping`);
    continue;
  }
  
  // Create directory structure
  const destDir = path.dirname(dest);
  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }
  
  fs.copyFileSync(src, dest);
  console.log(`  ✓ ${file}`);
}

console.log(`\nDistribution files copied to: ${DIST_DIR}`);
console.log(`\nTo create a zip, run:`);
console.log(`  cd dist && tar -cf ../relay-extension.zip *`);
console.log(`\nOr share the 'dist' folder directly — users load it as unpacked extension.`);
console.log(`\nFiles included: ${INCLUDE.length}`);
