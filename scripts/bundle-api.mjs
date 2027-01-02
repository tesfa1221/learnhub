/**
 * Bundles the Express server into a single CJS file at api/_server.cjs
 * so the Vercel serverless function can import it without resolving
 * the entire server/ directory tree at runtime.
 *
 * Run via: npm run build:api
 */
import { build } from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

// Stub optional native ws performance modules so esbuild bundles them as empty
// objects. ws works fine without them — they're just C++ speed-ups.
// This prevents FUNCTION_INVOCATION_FAILED on Vercel where .node files don't exist.
for (const name of ['bufferutil', 'utf-8-validate']) {
  mkdirSync(`node_modules/${name}`, { recursive: true });
  writeFileSync(`node_modules/${name}/index.js`, 'module.exports = {};');
  writeFileSync(
    `node_modules/${name}/package.json`,
    JSON.stringify({ name, version: '0.0.0-stub', main: 'index.js' }),
  );
}

const outfile = 'api/_server.cjs';

await build({
  entryPoints: ['server/src/index.ts'],
  bundle: true,
  platform: 'node',
  target: 'node20',
  format: 'cjs',
  outfile,
  external: [
    // Large optional SDK — uploads work only when S3 env vars are set.
    '@aws-sdk/client-s3',
  ],
  // Silence the missing optional native module warnings from ws
  logLevel: 'info',
});

console.log(`✓ Bundled Express server → ${outfile}`);

// Write a small package.json alongside so esbuild output is treated as CJS
// even when the project root has "type":"module".
writeFileSync('api/package.json', JSON.stringify({ type: 'commonjs' }));
console.log('✓ Wrote api/package.json (type: commonjs)');
