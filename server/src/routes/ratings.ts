import { Router } from 'express';
import { z } from 'zod';
import { db, recordInteraction } from '../db';
import { requireStudent } from '../auth';
import { badRequest, notFound } from '../errors';
import { recomputeRating } from '../repo';
import { param } from '../param';

export const ratingsRouter = Router();

ratingsRouter.post('/:courseId', ...requireStudent, async (req, res, next) => {
  try {
    const schema = z.object({ rating: z.number().int().min(1).max(5) });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) throw badRequest('Ratings must be between 1 and 5.');
    const cl = await db();
    const viewer = req.user!;
    const courseId = param(req.params['courseId']);
    const course = await cl.execute({ sql: 'SELECT id FROM courses WHERE id = ?', args: [courseId] });
    const row = course.rows[0];
    if (!row) throw notFound('Course not found.');
    const resolvedId = String(row['id']);
    const enrolled = await cl.execute({
      sql: 'SELECT 1 AS ok FROM enrollments WHERE user_id = ? AND course_id = ?',
      args: [viewer.id, resolvedId],
    });
    if (enrolled.rows.length === 0) throw badRequest('Enroll first; ratings must be 1–5.');
    await cl.execute({
      sql: `INSERT INTO ratings (user_id, course_id, rating) VALUES (?, ?, ?)
            ON CONFLICT(user_id, course_id) DO UPDATE SET rating = excluded.rating`,
      args: [viewer.id, resolvedId, parsed.data.rating],
    });
    await recordInteraction(cl, viewer.id, resolvedId, parsed.data.rating);
    const { rating, ratingCount } = await recomputeRating(cl, resolvedId);
    res.json({ ok: true, rating, ratingCount });
  } catch (error) {
    next(error);
  }
});
