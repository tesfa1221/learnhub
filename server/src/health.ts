import { Router } from 'express';
import { db } from './db';

export const healthRouter = Router();

healthRouter.get('/', async (_req, res) => {
  try {
    const cl = await db();
    await cl.execute('SELECT 1');
    res.json({
      ok: true,
      db: 'connected',
      turso: process.env['TURSO_DATABASE_URL'] ? 'configured' : 'missing',
    });
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    res.status(503).json({
      ok: false,
      error: msg,
      turso: process.env['TURSO_DATABASE_URL'] ? 'configured' : 'missing — set TURSO_DATABASE_URL',
      jwt: process.env['JWT_SECRET'] ? 'configured' : 'missing — set JWT_SECRET',
    });
  }
});
