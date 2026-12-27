import { Router } from 'express';
import { db, recordInteraction } from '../db';
import { requireStudent } from '../auth';
import { badRequest, notFound } from '../errors';
import { loadCourseById, maybeIssueCertificate } from '../repo';
import { param } from '../param';

export const enrollmentsRouter = Router();

enrollmentsRouter.post('/:courseId', ...requireStudent, async (req, res, next) => {
  try {
    const cl = await db();
    const viewer = req.user!;
    const course = await loadCourseById(cl, param(req.params['courseId']));
    if (!course || course.status !== 'approved') throw badRequest('This course is not available.');
    await cl.execute({
      sql: 'INSERT OR IGNORE INTO enrollments (user_id, course_id) VALUES (?, ?)',
      args: [viewer.id, course.id],
    });
    await recordInteraction(cl, viewer.id, course.id, 5);
    res.status(201).json({ ok: true, courseId: course.id });
  } catch (error) {
    next(error);
  }
});

enrollmentsRouter.get('/me', ...requireStudent, async (req, res, next) => {
  try {
    const cl = await db();
    const viewer = req.user!;
    const enrolledRows = await cl.execute({
      sql: `SELECT e.course_id AS course_id FROM enrollments e JOIN courses c ON c.id = e.course_id
            WHERE e.user_id = ? ORDER BY e.enrolled_at, c.rowid`,
      args: [viewer.id],
    });
    const scoresRows = await cl.execute({
      sql: `SELECT q.course_id AS course_id, MAX(a.score) AS best
            FROM quiz_attempts a JOIN quizzes q ON q.id = a.quiz_id
            WHERE a.user_id = ? GROUP BY q.course_id`,
      args: [viewer.id],
    });
    const ratingRows = await cl.execute({
      sql: 'SELECT course_id, rating FROM ratings WHERE user_id = ?',
      args: [viewer.id],
    });
    const certRows = await cl.execute({
      sql: 'SELECT id, course_id, score, issued_at FROM certificates WHERE user_id = ?',
      args: [viewer.id],
    });
    const enrolled = enrolledRows.rows.map(row => String(row.course_id));
    const scores: Record<string, number> = {};
    scoresRows.rows.forEach(row => { scores[String(row.course_id)] = Number(row.best); });
    const ratings: Record<string, number> = {};
    ratingRows.rows.forEach(row => { ratings[String(row.course_id)] = Number(row.rating); });
    const certificates = certRows.rows.map(row => ({
      code: String(row.id),
      courseId: String(row.course_id),
      score: Number(row.score),
      issuedAt: String(row.issued_at ?? ''),
    }));
    res.json({ enrolled, scores, ratings, certificates });
  } catch (error) {
    next(error);
  }
});

enrollmentsRouter.get('/me/:courseId/progress', ...requireStudent, async (req, res, next) => {
  try {
    const cl = await db();
    const viewer = req.user!;
    const course = await loadCourseById(cl, param(req.params['courseId']));
    if (!course) throw notFound('Course not found.');
    const enrolled = await cl.execute({
      sql: 'SELECT 1 AS ok FROM enrollments WHERE user_id = ? AND course_id = ?',
      args: [viewer.id, course.id],
    });
    if (enrolled.rows.length === 0) throw badRequest('Enroll before tracking progress.');
    const completions = await cl.execute({
      sql: `SELECT lesson_id FROM lesson_completions WHERE user_id = ? AND lesson_id IN (${course.lessons.map(() => '?').join(',') || 'NULL'})`,
      args: [viewer.id, ...course.lessons.map(l => l.id)],
    });
    const completed = completions.rows.map(row => String(row.lesson_id));
    const lessons = course.lessons.map(l => ({ lessonId: l.id, title: l.title, completed: completed.includes(l.id) }));
    const percent = lessons.length ? Math.round((lessons.filter(l => l.completed).length / lessons.length) * 100) : 0;
    res.json({ courseId: course.id, lessons, percent });
  } catch (error) {
    next(error);
  }
});
