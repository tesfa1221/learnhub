/**
 * Bundles the Express server into a single CJS file at api/_server.cjs
 * so the Vercel serverless function can import it without resolving
 * the entire server/ directory tree at runtime.
 *
 * Run via: npm run build:api
 */
import { build } from 'esbuild';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outfile = 'api/_server.cjs';

await build({
  entryPoints: ['server/src/index.ts'],
  bundle: true,
  platform: 'node',
  target: 'node20',
  format: 'cjs',
  outfile,
  // These are native modules or packages that must stay external on Vercel.
  // @libsql/client ships pre-built WASM — do not try to bundle it.
  external: [
    '@libsql/client',
    '@aws-sdk/client-s3',
    'bcryptjs',
    'jsonwebtoken',
    'multer',
    'express',
    'cors',
    'zod',
  ],
  // Silence the "node_modules" warning — we intentionally bundle some deps.
  logLevel: 'info',
});

console.log(`✓ Bundled Express server → ${outfile}`);

// Write a small package.json alongside so esbuild output is treated as CJS
// even when the project root has "type":"module".
writeFileSync('api/package.json', JSON.stringify({ type: 'commonjs' }));
console.log('✓ Wrote api/package.json (type: commonjs)');
