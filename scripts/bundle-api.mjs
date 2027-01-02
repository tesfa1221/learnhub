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
  // Only keep packages that ship native binaries or WASM external.
  // Everything else (express, cors, bcryptjs, jsonwebtoken, multer, zod)
  // gets inlined so the Vercel function needs zero extra node_modules.
  external: [
    '@libsql/client',      // ships pre-built WASM — must stay external
    '@aws-sdk/client-s3',  // large SDK, optional — stays external
  ],
  logLevel: 'info',
});

console.log(`✓ Bundled Express server → ${outfile}`);

// Write a small package.json alongside so esbuild output is treated as CJS
// even when the project root has "type":"module".
writeFileSync('api/package.json', JSON.stringify({ type: 'commonjs' }));
console.log('✓ Wrote api/package.json (type: commonjs)');
