import { Router } from 'express';
import { z } from 'zod';
import { db } from '../db';
import { requireAuth } from '../auth';
import { badRequest, notFound } from '../errors';
import { param } from '../param';

export const notesRouter = Router();

notesRouter.get('/me/:lessonId', requireAuth, async (req, res, next) => {
  try {
    const cl = await db();
    const lessonId = param(req.params['lessonId']);
    const row = await cl.execute({
      sql: 'SELECT note FROM student_notes WHERE user_id = ? AND lesson_id = ?',
      args: [req.user!.id, lessonId],
    });
    res.json({ note: String(row.rows[0]?.['note'] ?? '') });
  } catch (error) {
    next(error);
  }
});

notesRouter.put('/me/:lessonId', requireAuth, async (req, res, next) => {
  try {
    const schema = z.object({ note: z.string().max(20000) });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) throw badRequest(parsed.error.issues[0]?.message ?? 'Invalid note.');
    const cl = await db();
    const lessonId = param(req.params['lessonId']);
    const lesson = await cl.execute({ sql: 'SELECT id FROM lessons WHERE id = ?', args: [lessonId] });
    if (!lesson.rows[0]) throw notFound('Lesson not found.');
    await cl.execute({
      sql: `INSERT INTO student_notes (user_id, lesson_id, note, updated_at) VALUES (?, ?, ?, CURRENT_TIMESTAMP)
            ON CONFLICT(user_id, lesson_id) DO UPDATE SET note = excluded.note, updated_at = CURRENT_TIMESTAMP`,
      args: [req.user!.id, String(lesson.rows[0]?.['id']), parsed.data.note],
    });
    res.json({ ok: true });
  } catch (error) {
    next(error);
  }
});
