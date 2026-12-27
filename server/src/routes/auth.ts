import { Router } from 'express';
import { z } from 'zod';
import { db, findUserByEmail, findUserById, userInterests, categoryIdByName, sqlString } from '../db';
import { hashPassword, requireAuth, signToken, verifyPassword, type AuthedUser } from '../auth';
import { badRequest, forbidden, HttpError, notFound, unauthorized } from '../errors';
import type { Client, InStatement } from '@libsql/client';
import type { UserRow } from '../db';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const registerSchema = z.object({
  name: z.string().trim().min(1).max(80),
  email: z.string().trim().regex(EMAIL_RE, 'Enter a valid email address.'),
  password: z.string().min(8, 'Password must be at least 8 characters.'),
  role: z.enum(['student', 'instructor']),
  interests: z.array(z.string()).default([]),
});

const loginSchema = z.object({
  email: z.string().trim().min(1),
  password: z.string().min(1),
});

const profileSchema = z.object({
  name: z.string().trim().min(1).max(80),
  email: z.string().trim().regex(EMAIL_RE, 'Enter a valid email address.'),
});

const passwordSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(8, 'Password must be at least 8 characters.'),
});

export interface SanitizedUser {
  id: string; name: string; email: string; role: string; active: boolean; interests: string[];
}

export async function sanitizeUser(cl: Client, row: UserRow): Promise<SanitizedUser> {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    active: Number(row.active) === 1,
    interests: await userInterests(cl, row.id),
  };
}

function newUserId(): string {
  return `user-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export const authRouter = Router();

authRouter.post('/register', async (req, res, next) => {
  try {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) throw badRequest(parsed.error.issues[0]?.message ?? 'Invalid registration data.');
    const { name, email, password, role, interests } = parsed.data;

    const cl = await db();
    const categoryIds = await categoryIdByName(cl);
    const validInterests = interests.filter(i => categoryIds.has(i));
    if (role === 'student' && validInterests.length === 0) {
      throw badRequest('Select at least one interest.');
    }
    if (await findUserByEmail(cl, email)) throw new HttpError(409, 'An account with this email already exists.');

    const id = newUserId();
    const hash = await hashPassword(password);
    const stmts: InStatement[] = [
      `INSERT INTO users (id, name, email, password_hash, role, active) VALUES (${sqlString(id)}, ${sqlString(name)}, ${sqlString(email.toLowerCase())}, ${sqlString(hash)}, ${sqlString(role)}, 1);`,
      ...validInterests.map(interest =>
        `INSERT OR IGNORE INTO student_interests (user_id, category_id) VALUES (${sqlString(id)}, ${categoryIds.get(interest)});`),
    ];
    await cl.batch(stmts, 'write');

    const row = await findUserById(cl, id);
    if (!row) throw new Error('Registration failed.');
    res.status(201).json({ token: signToken({ sub: id, role }), user: await sanitizeUser(cl, row) });
  } catch (error) {
    next(error);
  }
});

authRouter.post('/login', async (req, res, next) => {
  try {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) throw badRequest('Email and password are required.');
    const cl = await db();
    const row = await findUserByEmail(cl, parsed.data.email);
    if (!row) throw unauthorized('No account found with this email address.');
    if (Number(row.active) !== 1) throw forbidden('This account has been deactivated.');
    const ok = await verifyPassword(parsed.data.password, row.password_hash);
    if (!ok) throw unauthorized('Incorrect password.');
    res.json({ token: signToken({ sub: row.id, role: row.role }), user: await sanitizeUser(cl, row) });
  } catch (error) {
    next(error);
  }
});

authRouter.get('/me', requireAuth, async (req, res, next) => {
  try {
    const cl = await db();
    const row = await findUserById(cl, req.user!.id);
    if (!row) throw unauthorized('Your session is invalid or expired. Sign in again.');
    res.json({ user: await sanitizeUser(cl, row) });
  } catch (error) {
    next(error);
  }
});

authRouter.patch('/profile', requireAuth, async (req, res, next) => {
  try {
    const parsed = profileSchema.safeParse(req.body);
    if (!parsed.success) throw badRequest(parsed.error.issues[0]?.message ?? 'Invalid profile data.');
    const cl = await db();
    const me = req.user as AuthedUser;
    const existing = await findUserById(cl, me.id);
    if (!existing) throw notFound('User not found.');
    const clash = await findUserByEmail(cl, parsed.data.email);
    if (clash && clash.id !== me.id) throw badRequest('An account with this email already exists.');
    await cl.execute({
      sql: 'UPDATE users SET name = ?, email = ? WHERE id = ?',
      args: [parsed.data.name, parsed.data.email.toLowerCase(), me.id],
    });
    const row = await findUserById(cl, me.id);
    res.json({ user: await sanitizeUser(cl, row!) });
  } catch (error) {
    next(error);
  }
});

authRouter.patch('/password', requireAuth, async (req, res, next) => {
  try {
    const parsed = passwordSchema.safeParse(req.body);
    if (!parsed.success) throw badRequest(parsed.error.issues[0]?.message ?? 'Invalid password change.');
    const cl = await db();
    const me = req.user as AuthedUser;
    const row = await findUserById(cl, me.id);
    if (!row) throw notFound('User not found.');
    const ok = await verifyPassword(parsed.data.currentPassword, row.password_hash);
    if (!ok) throw unauthorized('Incorrect password.');
    const hash = await hashPassword(parsed.data.newPassword);
    await cl.execute({ sql: 'UPDATE users SET password_hash = ? WHERE id = ?', args: [hash, me.id] });
    res.json({ ok: true });
  } catch (error) {
    next(error);
  }
});

authRouter.delete('/account', requireAuth, async (req, res, next) => {
  try {
    const cl = await db();
    const me = req.user as AuthedUser;
    await cl.execute({ sql: 'DELETE FROM users WHERE id = ?', args: [me.id] });
    res.json({ ok: true });
  } catch (error) {
    next(error);
  }
});
