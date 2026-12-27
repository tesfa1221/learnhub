/**
 * Post-build script: patches .vercel/output/config.json to route /api/* to
 * the Express API function BEFORE the SSR catch-all, and injects the API
 * function's .vc-config.json.
 *
 * Run after `npm run build` via `npm run build:api`.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT = '.vercel/output';
const CONFIG = join(OUTPUT, 'config.json');

// 1. Patch config.json — insert /api/* route before the SSR catch-all.
const config = JSON.parse(readFileSync(CONFIG, 'utf8'));
const apiRoute = { src: '/api/(.*)', dest: '/api/[...path]' };
// Insert before any catch-all (src: /(.*))
const catchAllIdx = config.routes.findIndex(r => r.src === '/(.*)');
if (catchAllIdx === -1) {
  config.routes.push(apiRoute);
} else {
  config.routes.splice(catchAllIdx, 0, apiRoute);
}
writeFileSync(CONFIG, JSON.stringify(config, null, 2), 'utf8');
console.log('✓ Patched .vercel/output/config.json — added /api/* → api/[...path]');

// 2. Create the API function directory and its .vc-config.json.
const funcDir = join(OUTPUT, 'functions', 'api', '[...path].func');
if (!existsSync(funcDir)) mkdirSync(funcDir, { recursive: true });

const vcConfig = {
  runtime: 'nodejs20.x',
  handler: 'index.js',
  maxDuration: 30,
  launcherType: 'Nodejs',
  shouldAddHelpers: true,
};
writeFileSync(join(funcDir, '.vc-config.json'), JSON.stringify(vcConfig, null, 2), 'utf8');

// 3. Write the function entry point.
const entryContent = `
// Vercel API function entry point — wraps the Express app.
// Built alongside the Nitro SSR output by scripts/patch-vercel-output.mjs.
const path = require('path');
// Resolve server/src/index from project root (Vercel bundles node_modules).
let app;
function getApp() {
  if (!app) {
    // The server/ directory is copied alongside this function during build.
    app = require('../../../server/src/index.js').app;
  }
  return app;
}
module.exports = (req, res) => getApp()(req, res);
`.trim() + '\n';

writeFileSync(join(funcDir, 'index.js'), entryContent, 'utf8');
console.log('✓ Created .vercel/output/functions/api/[...path].func/');
console.log('');
console.log('Note: For the API function to run on Vercel, the server/ code must be');
console.log('bundled. Use the separate esbuild step in npm run build:api to bundle it');
console.log('into .vercel/output/functions/api/[...path].func/index.js.');
