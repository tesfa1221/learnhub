import { Router } from 'express';
import type { InStatement } from '@libsql/client';
import { z } from 'zod';
import { db, categoryIdByName, sqlString } from '../db';
import { requireStudent } from '../auth';
import { badRequest } from '../errors';

export const interestsRouter = Router();

interestsRouter.put('/me', ...requireStudent, async (req, res, next) => {
  try {
    const schema = z.object({ interests: z.array(z.string().min(1)).min(1) });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) throw badRequest('Select at least one interest.');
    const cl = await db();
    const viewer = req.user!;
    const categoryIds = await categoryIdByName(cl);
    const resolved = parsed.data.interests.filter(name => categoryIds.has(name));
    if (resolved.length === 0) throw badRequest('Select at least one valid interest.');
    const stmts: InStatement[] = [
      `DELETE FROM student_interests WHERE user_id = ${sqlString(viewer.id)};`,
      ...resolved.map(name =>
        `INSERT OR IGNORE INTO student_interests (user_id, category_id) VALUES (${sqlString(viewer.id)}, ${categoryIds.get(name)});`),
    ];
    await cl.batch(stmts, 'write');
    res.json({ interests: resolved });
  } catch (error) {
    next(error);
  }
});
