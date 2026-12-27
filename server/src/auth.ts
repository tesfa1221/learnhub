import type { NextFunction, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { forbidden, unauthorized } from './errors';
import { db, findUserById } from './db';

export const BCRYPT_ROUNDS = 10;

export function jwtSecret(): string {
  const secret = process.env['JWT_SECRET'] ?? '';
  if (!secret) {
    if (process.env['NODE_ENV'] === 'production') {
      console.warn('[learnhub] JWT_SECRET is not set — falling back to the insecure dev secret. Set JWT_SECRET before deploying.');
    }
    return 'dev-only-insecure-secret';
  }
  return secret;
}

export function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, BCRYPT_ROUNDS);
}

export function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}

export interface JwtPayload {
  sub: string;
  role: string;
}

export function signToken(payload: JwtPayload): string {
  return jwt.sign(payload, jwtSecret(), { expiresIn: '7d' });
}

export function verifyToken(token: string): JwtPayload | null {
  try {
    const decoded = jwt.verify(token, jwtSecret());
    if (typeof decoded === 'object' && decoded !== null && typeof (decoded as JwtPayload).sub === 'string') {
      return { sub: (decoded as JwtPayload).sub, role: (decoded as JwtPayload).role };
    }
    return null;
  } catch {
    return null;
  }
}

export interface AuthedUser {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'instructor' | 'administrator';
  active: boolean;
}

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      user?: AuthedUser;
    }
  }
}

function readToken(req: Request): string | null {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) return null;
  return header.slice('Bearer '.length).trim() || null;
}

/** Verifies the bearer token and loads a fresh user row onto req.user. */
export async function requireAuth(req: Request, _res: Response, next: NextFunction): Promise<void> {
  try {
    const token = readToken(req);
    if (!token) throw unauthorized('Sign in to continue.');
    const payload = verifyToken(token);
    if (!payload) throw unauthorized('Your session is invalid or expired. Sign in again.');
    const row = await db().then(client => findUserById(client, payload.sub));
    if (!row) throw unauthorized('Your session is invalid or expired. Sign in again.');
    req.user = {
      id: row.id,
      name: row.name,
      email: row.email,
      role: row.role as AuthedUser['role'],
      active: Number(row.active) === 1,
    };
    next();
  } catch (error) {
    next(error);
  }
}

export function requireRole(...roles: Array<AuthedUser['role']>) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) { next(unauthorized('Sign in to continue.')); return; }
    if (!roles.includes(req.user.role)) { next(forbidden('You do not have permission to do that.')); return; }
    next();
  };
}

export function requireActive(req: Request, _res: Response, next: NextFunction): void {
  if (!req.user) { next(unauthorized('Sign in to continue.')); return; }
  if (!req.user.active) { next(forbidden('This account has been deactivated.')); return; }
  next();
}

export const requireStudent = [requireAuth, requireRole('student'), requireActive] as const;

/** Attaches req.user when a valid bearer token is present; never rejects. */
export async function optionalAuth(req: Request, _res: Response, next: NextFunction): Promise<void> {
  try {
    const token = readToken(req);
    if (token) {
      const payload = verifyToken(token);
      if (payload) {
        const row = await db().then(client => findUserById(client, payload.sub));
        if (row) {
          req.user = {
            id: row.id,
            name: row.name,
            email: row.email,
            role: row.role as AuthedUser['role'],
            active: Number(row.active) === 1,
          };
        }
      }
    }
    next();
  } catch (error) {
    next(error);
  }
}
