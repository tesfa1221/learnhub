/**
 * Vercel Serverless Function — handles ALL /api/* routes.
 */
import type { VercelRequest, VercelResponse } from '@vercel/node';

type AppFn = (req: unknown, res: unknown) => void;
let app: AppFn | null = null;
let loadError: unknown = null;

// Load the bundle once. Any crash here is caught and reported as JSON.
try {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const mod = require('./_server.cjs') as { app: AppFn };
  app = mod.app;
} catch (err) {
  loadError = err;
  console.error('[learnhub] FATAL: failed to load _server.cjs', err);
}

export default function handler(req: VercelRequest, res: VercelResponse) {
  if (loadError || !app) {
    const msg = loadError instanceof Error
      ? `${loadError.message}\n${loadError.stack ?? ''}`
      : String(loadError);
    res.status(500).json({ error: 'Server failed to load', detail: msg });
    return;
  }
  app(req, res);
}
