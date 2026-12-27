import { Router } from 'express';
import { db, recordInteraction } from '../db';
import { requireStudent } from '../auth';
import { badRequest, notFound } from '../errors';
import { maybeIssueCertificate } from '../repo';
import { param } from '../param';

export const completionsRouter = Router();

completionsRouter.post('/:lessonId', ...requireStudent, async (req, res, next) => {
  try {
    const cl = await db();
    const viewer = req.user!;
    const lessonId = param(req.params['lessonId']);
    const lessonRow = await cl.execute({
      sql: 'SELECT id, course_id FROM lessons WHERE id = ?',
      args: [lessonId],
    });
    const lesson = lessonRow.rows[0];
    if (!lesson) throw notFound('Lesson not found.');
    const courseId = String(lesson['course_id']);
    const enrolled = await cl.execute({
      sql: 'SELECT 1 AS ok FROM enrollments WHERE user_id = ? AND course_id = ?',
      args: [viewer.id, courseId],
    });
    if (enrolled.rows.length === 0) throw badRequest('Enroll before studying.');
    await cl.execute({
      sql: 'INSERT OR IGNORE INTO lesson_completions (user_id, lesson_id) VALUES (?, ?)',
      args: [viewer.id, String(lesson['id'])],
    });
    await recordInteraction(cl, viewer.id, courseId, 3);
    const certificate = await maybeIssueCertificate(cl, viewer.id, courseId);
    res.status(201).json({ ok: true, certificate });
  } catch (error) {
    next(error);
  }
});
