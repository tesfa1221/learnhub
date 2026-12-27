import { Router } from 'express';
import type { Client } from '@libsql/client';
import { db, recordInteraction } from '../db';
import { requireStudent } from '../auth';
import { notFound } from '../errors';
import { param } from '../param';

export const favoritesRouter = Router();

async function currentFavorites(client: Client, userId: string): Promise<string[]> {
  const rows = await client.execute({
    sql: `SELECT f.course_id AS course_id FROM favorites f JOIN courses c ON c.id = f.course_id
          WHERE f.user_id = ? ORDER BY c.rowid`,
    args: [userId],
  });
  return rows.rows.map(row => String(row['course_id']));
}

favoritesRouter.get('/me', ...requireStudent, async (req, res, next) => {
  try {
    const cl = await db();
    res.json({ favorites: await currentFavorites(cl, req.user!.id) });
  } catch (error) {
    next(error);
  }
});

favoritesRouter.post('/:courseId', ...requireStudent, async (req, res, next) => {
  try {
    const cl = await db();
    const viewer = req.user!;
    const courseId = param(req.params['courseId']);
    const course = await cl.execute({ sql: 'SELECT id, status FROM courses WHERE id = ?', args: [courseId] });
    const row = course.rows[0];
    if (!row) throw notFound('Course not found.');
    const existing = await cl.execute({
      sql: 'SELECT 1 AS ok FROM favorites WHERE user_id = ? AND course_id = ?',
      args: [viewer.id, String(row['id'])],
    });
    const added = existing.rows.length === 0;
    if (added) {
      await cl.execute({
        sql: 'INSERT OR IGNORE INTO favorites (user_id, course_id) VALUES (?, ?)',
        args: [viewer.id, String(row['id'])],
      });
      await recordInteraction(cl, viewer.id, String(row['id']), 2);
    } else {
      await cl.execute({
        sql: 'DELETE FROM favorites WHERE user_id = ? AND course_id = ?',
        args: [viewer.id, String(row['id'])],
      });
    }
    res.json({ favorites: await currentFavorites(cl, viewer.id), added });
  } catch (error) {
    next(error);
  }
});
