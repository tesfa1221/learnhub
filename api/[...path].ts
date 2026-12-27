/**
 * Vercel Serverless Function — handles ALL /api/* routes.
 *
 * File must be `api/[...path].ts` so Vercel routes any request whose path
 * starts with /api/ here.  The Express app (server/src/index.ts) is imported
 * dynamically on the first request so the libSQL client and seed run once
 * per cold start, not on every invocation.
 *
 * Environment variables required (set in Vercel project settings):
 *   TURSO_DATABASE_URL   — libsql://your-db.turso.io
 *   TURSO_AUTH_TOKEN     — your Turso auth token
 *   JWT_SECRET           — a long random string
 *
 * Optional (file uploads):
 *   S3_BUCKET, S3_REGION, S3_ENDPOINT, S3_ACCESS_KEY_ID, S3_SECRET_ACCESS_KEY
 */
import type { VercelRequest, VercelResponse } from '@vercel/node';
import type { Express } from 'express';

let expressApp: Express | null = null;

async function getApp(): Promise<Express> {
  if (expressApp) return expressApp;
  // Dynamic import — module-level side effects (db init, seed) run here on first cold start.
  const { app } = await import('../server/src/index.js');
  expressApp = app as Express;
  return expressApp;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const app = await getApp();
  // Express request handler is fully compatible with Node's IncomingMessage / ServerResponse
  // which VercelRequest / VercelResponse extend.
  app(req as never, res as never);
}
