/**
 * Vercel Serverless Function — handles ALL /api/* routes.
 *
 * The Express app is pre-bundled into api/_server.cjs by `npm run build`
 * (via scripts/bundle-api.mjs) so Vercel doesn't need to resolve the full
 * server/ directory tree at runtime.
 */
import type { VercelRequest, VercelResponse } from '@vercel/node';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const { app } = require('./_server.cjs') as { app: (req: unknown, res: unknown) => void };

export default function handler(req: VercelRequest, res: VercelResponse) {
  app(req, res);
}
