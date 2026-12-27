import { Router } from 'express';
import { param } from '../param';
import type { InStatement } from '@libsql/client';
import { z } from 'zod';
import { db, sqlString } from '../db';
import { requireAuth, requireRole, requireActive, requireStudent } from '../auth';
import { badRequest } from '../errors';
import {
  loadApprovedCourses, publicCourse, readWeights, writeWeights, engineDataset, type ApiCourse,
} from '../repo';
import { recommend, validateWeights } from '../recommendations';
import { evaluate } from '../evaluate';

export const recommendationsRouter = Router();

/** Personal recommendations for the signed-in student; each row is logged. */
recommendationsRouter.get('/me', ...requireStudent, async (req, res, next) => {
  try {
    const cl = await db();
    const viewer = req.user!;
    const [{ users, courses, interactions }, weights, enrolledRows, catalog] = await Promise.all([
      engineDataset(cl),
      readWeights(cl),
      cl.execute({ sql: 'SELECT course_id FROM enrollments WHERE user_id = ?', args: [viewer.id] }),
      loadApprovedCourses(cl),
    ]);
    const target = users.find(u => u.id === viewer.id);
    if (!target) throw badRequest('Student profile not found.');
    const enrolled = enrolledRows.rows.map(row => String(row.course_id));
    const recs = recommend(target, courses, interactions, enrolled, weights.cf, weights.cbf, 6);
    const byId = new Map(catalog.map(c => [c.id, c]));
    const fallback = (id: string): ApiCourse => ({
      id, title: id, description: '', category: '', tags: [], difficulty: '', instructor: '', instructorId: '',
      image: '', rating: 0, ratingCount: 0, students: 0, duration: 0, status: 'approved', rejection: '',
      lessons: [], questions: [], passing: 80,
    });
    const logStmts: InStatement[] = recs.map(r =>
      `INSERT INTO recommendation_logs (user_id, course_id, score, method, reason, cf_score, cbf_score) VALUES (` +
      `${sqlString(viewer.id)}, ${sqlString(r.course.id)}, ${r.score}, ${sqlString(r.method)}, ${sqlString(r.reason)}, ${r.cf}, ${r.cbf});`);
    if (logStmts.length > 0) await cl.batch(logStmts, 'write');
    res.json({
      items: recs.map(r => ({
        course: publicCourse(byId.get(r.course.id) ?? fallback(r.course.id), false),
        score: r.score,
        method: r.method,
        reason: r.reason,
        cf: r.cf,
        cbf: r.cbf,
      })),
    });
  } catch (error) {
    next(error);
  }
});

/** Interaction snapshot so the bundled client engine keeps working in API mode. */
recommendationsRouter.get('/interactions', requireAuth, requireActive, async (_req, res, next) => {
  try {
    const cl = await db();
    const rows = await cl.execute('SELECT user_id, course_id, weight FROM interactions;');
    res.json({
      interactions: rows.rows.map(row => ({
        userId: String(row.user_id),
        courseId: String(row.course_id),
        weight: Number(row.weight),
      })),
    });
  } catch (error) {
    next(error);
  }
});

export const adminRecommendationsRouter = Router();

adminRecommendationsRouter.get('/weights', requireAuth, requireRole('administrator'), requireActive, async (_req, res, next) => {
  try {
    res.json(await readWeights(await db()));
  } catch (error) {
    next(error);
  }
});

adminRecommendationsRouter.put('/weights', requireAuth, requireRole('administrator'), requireActive, async (req, res, next) => {
  try {
    const schema = z.object({ cfWeight: z.number().min(0).max(1), cbfWeight: z.number().min(0).max(1).optional() });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) throw badRequest(parsed.error.issues[0]?.message ?? 'Invalid weights.');
    const cf = parsed.data.cfWeight;
    const cbf = parsed.data.cbfWeight ?? 1 - cf;
    if (!validateWeights(cf, cbf)) throw badRequest('Recommendation weights must total 100%.');
    const cl = await db();
    await writeWeights(cl, cf, cbf);
    res.json({ cf, cbf });
  } catch (error) {
    next(error);
  }
});

adminRecommendationsRouter.get('/evaluate', requireAuth, requireRole('administrator'), requireActive, async (_req, res, next) => {
  try {
    const cl = await db();
    const { users, courses, interactions } = await engineDataset(cl);
    const results = evaluate(users, courses, interactions);
    const stmts: InStatement[] = results.map(r =>
      `INSERT INTO ab_test_logs (variant, precision_at_k, recall_at_k, f1, samples) VALUES (` +
      `${sqlString(r.name)}, ${r.precision}, ${r.recall}, ${r.f1}, ${r.samples});`);
    if (stmts.length > 0) await cl.batch(stmts, 'write');
    res.json({ results });
  } catch (error) {
    next(error);
  }
});
