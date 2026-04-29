#!/usr/bin/env node
/**
 * Copies team-owned React Native assets (fonts, SVGs, raster images used by chips)
 * from Universal Client Mobile into this SDK RNCore tree.
 *
 * Override source with SEI_UCM_ASSETS=/path/to/UniversalClientMobile/assets
 */
'use strict';

const { execSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const sdkRoot = path.resolve(__dirname, '..');
const dest = path.join(sdkRoot, 'assets');

const defaultSource = path.join(
  os.homedir(),
  'Documents/sei_RN/sei-et-seichat-mobile/UniversalClientMobile/assets'
);
const source = process.env.SEI_UCM_ASSETS || defaultSource;

if (!fs.existsSync(source)) {
  console.error(`[sync:assets] Source not found:\n  ${source}`);
  console.error(
    '[sync:assets] Set SEI_UCM_ASSETS to your UniversalClientMobile/assets folder.'
  );
  process.exit(1);
}

fs.mkdirSync(dest, { recursive: true });

// rsync preserves timestamps; omit --delete so extra files in RNCore/assets are retained.
execSync(`rsync -a "${path.join(source, '/')}" "${path.join(dest, '/')}"`, {
  stdio: 'inherit',
});

console.log(`[sync:assets] ${source}`);
console.log(`[sync:assets] -> ${dest}`);
