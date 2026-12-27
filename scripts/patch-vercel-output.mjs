/**
 * Post-build: injects the /api/* → API function route into
 * .vercel/output/config.json BEFORE the Nitro SSR catch-all.
 *
 * Without this, Nitro's "src":"/(.*)" catches /api/* first and the
 * Express serverless function never receives requests.
 */
import { readFileSync, writeFileSync } from 'node:fs';

const CONFIG = '.vercel/output/config.json';
const config = JSON.parse(readFileSync(CONFIG, 'utf8'));

const apiRoute = { src: '/api/(.*)', dest: '/api/[...path]' };

// Only add if not already present
const alreadyPatched = config.routes.some(r => r.dest === '/api/[...path]');
if (!alreadyPatched) {
  // Insert before the first catch-all (src matches everything)
  const catchAllIdx = config.routes.findIndex(r => r.src === '/(.*)' || r.src === '/(.*)$');
  if (catchAllIdx === -1) {
    config.routes.push(apiRoute);
  } else {
    config.routes.splice(catchAllIdx, 0, apiRoute);
  }
  writeFileSync(CONFIG, JSON.stringify(config, null, 2), 'utf8');
  console.log('✓ Patched .vercel/output/config.json — /api/* → api/[...path]');
} else {
  console.log('✓ config.json already patched — skipping');
}

// Log final routes for verification
console.log('Routes:', JSON.stringify(config.routes, null, 2));
