import { Router } from 'express';
import { param } from '../param';
import { z } from 'zod';
import { db, userInterests } from '../db';
import { requireAuth, requireRole, requireActive } from '../auth';
import { badRequest, forbidden } from '../errors';

export const usersRouter = Router();

export interface AdminUser {
  id: string; name: string; email: string; role: string; active: boolean; interests: string[];
}

async function listUsers(cl: Awaited<ReturnType<typeof db>>, q: string, role: string): Promise<AdminUser[]> {
  const rows = await cl.execute('SELECT id, name, email, role, active FROM users ORDER BY created_at, id;');
  const interestsByUser = new Map<string, string[]>();
  const interestRows = await cl.execute(`
    SELECT si.user_id AS user_id, c.name AS name FROM student_interests si JOIN categories c ON c.id = si.category_id ORDER BY c.id`);
  for (const row of interestRows.rows) {
    const list = interestsByUser.get(String(row.user_id)) ?? [];
    list.push(String(row.name));
    interestsByUser.set(String(row.user_id), list);
  }
  const needle = q.trim().toLowerCase();
  return rows.rows
    .map(row => ({
      id: String(row.id),
      name: String(row.name),
      email: String(row.email),
      role: String(row.role),
      active: Number(row.active) === 1,
      interests: interestsByUser.get(String(row.id)) ?? [],
    }))
    .filter(u => (!role || u.role === role) && (!needle || `${u.name} ${u.email}`.toLowerCase().includes(needle)));
}

// Reads are admin-only by default; instructors may also list users (read-only)
// so their dashboard learner counts stay live without exposing any mutations.
usersRouter.get('/', requireAuth, requireRole('administrator', 'instructor'), requireActive, async (req, res, next) => {
  try {
    const cl = await db();
    const q = typeof req.query.q === 'string' ? req.query.q : '';
    const role = typeof req.query.role === 'string' ? req.query.role : '';
    res.json({ users: await listUsers(cl, q, role) });
  } catch (error) {
    next(error);
  }
});

usersRouter.get('/stats', requireAuth, requireRole('administrator', 'instructor'), requireActive, async (_req, res, next) => {
  try {
    const cl = await db();
    const rows = await cl.execute('SELECT role, active, COUNT(*) AS n FROM users GROUP BY role, active;');
    const stats: Record<string, number> = { all: 0, student: 0, instructor: 0, administrator: 0, active: 0, inactive: 0 };
    rows.rows.forEach(row => {
      const role = String(row.role);
      const n = Number(row.n);
      stats.all += n;
      stats[role] = (stats[role] ?? 0) + n;
      stats[Number(row.active) === 1 ? 'active' : 'inactive'] += n;
    });
    res.json({ stats });
  } catch (error) {
    next(error);
  }
});

usersRouter.post('/:id/status', requireAuth, requireRole('administrator'), requireActive, async (req, res, next) => {
  try {
    const schema = z.object({ active: z.boolean() });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) throw badRequest('Provide an active flag.');
    const cl = await db();
    const viewer = req.user!;
    const target = await cl.execute({ sql: 'SELECT id, role, active FROM users WHERE id = ?', args: [param(req.params['id'])] });
    const row = target.rows[0];
    if (!row) throw badRequest('User not found.');
    if (String(row.id) === viewer.id) throw forbidden('You cannot deactivate your own account.');
    if (String(row.role) === 'administrator') throw forbidden('Administrator accounts cannot be deactivated.');
    await cl.execute({ sql: 'UPDATE users SET active = ? WHERE id = ?', args: [parsed.data.active ? 1 : 0, String(row.id)] });
    const updated = await cl.execute({ sql: 'SELECT id, name, email, role, active FROM users WHERE id = ?', args: [String(row.id)] });
    const u = updated.rows[0]!;
    res.json({
      user: {
        id: String(u.id),
        name: String(u.name),
        email: String(u.email),
        role: String(u.role),
        active: Number(u.active) === 1,
        interests: await userInterests(cl, String(u.id)),
      },
    });
  } catch (error) {
    next(error);
  }
});
