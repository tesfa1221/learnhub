// @vitest-environment node
import { beforeAll, describe, expect, it } from 'vitest';
import request from 'supertest';
import type { Express } from 'express';
import { testApp, seedTokens, auth, registerStudent } from './test-helpers';

let app: Express;
let tokens: { student: string; instructor: string; admin: string };

beforeAll(async () => {
  app = await testApp();
  tokens = await seedTokens(app);
});

describe('POST /api/auth/register', () => {
  it('creates a student account and returns a token plus sanitized user', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'New Learner',
      email: 'new.learner@example.com',
      password: 'password123',
      role: 'student',
      interests: ['Data Science', 'Business'],
    });
    expect(res.status).toBe(201);
    expect(res.body.token).toBeTruthy();
    expect(res.body.user.email).toBe('new.learner@example.com');
    expect(res.body.user.role).toBe('student');
    expect(res.body.user.interests).toEqual(['Data Science', 'Business']);
    expect(res.body.user.passwordHash ?? res.body.user.password_hash).toBeUndefined();
  });

  it('rejects duplicate emails case-insensitively with 409', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Dup',
      email: 'NEW.LEARNER@EXAMPLE.COM',
      password: 'password123',
      role: 'student',
      interests: ['Business'],
    });
    expect(res.status).toBe(409);
    expect(res.body.error).toMatch(/already exists/i);
  });

  it('rejects students without valid interests', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Cold',
      email: 'cold@example.com',
      password: 'password123',
      role: 'student',
      interests: [],
    });
    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/at least one interest/i);
  });

  it('rejects passwords shorter than 8 characters', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Short',
      email: 'short@example.com',
      password: 'short',
      role: 'student',
      interests: ['Business'],
    });
    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/at least 8/i);
  });
});

describe('POST /api/auth/login + GET /api/auth/me', () => {
  it('logs the seeded personas in and exposes sanitized profiles', async () => {
    for (const [email, password, role] of [
      ['alex@learnhub.demo', 'student123', 'student'],
      ['sarah@learnhub.demo', 'instructor123', 'instructor'],
      ['jordan@learnhub.demo', 'admin123', 'administrator'],
    ] as const) {
      const login = await request(app).post('/api/auth/login').send({ email, password });
      expect(login.status).toBe(200);
      expect(login.body.user.role).toBe(role);
      const me = await request(app).get('/api/auth/me').set(auth(login.body.token));
      expect(me.status).toBe(200);
      expect(me.body.user.email).toBe(email);
      expect(me.body.user.passwordHash ?? me.body.user.password_hash).toBeUndefined();
      expect(Array.isArray(me.body.user.interests)).toBe(true);
    }
  });

  it('accepts the email in mixed case with surrounding whitespace', async () => {
    const res = await request(app).post('/api/auth/login').send({ email: '  ALEX@learnhub.demo ', password: 'student123' });
    expect(res.status).toBe(200);
    expect(res.body.user.email).toBe('alex@learnhub.demo');
  });

  it('returns 401 with the no-account message for unknown emails', async () => {
    const res = await request(app).post('/api/auth/login').send({ email: 'ghost@example.com', password: 'password123' });
    expect(res.status).toBe(401);
    expect(res.body.error).toMatch(/no account/i);
  });

  it('returns 401 with the incorrect-password message for bad passwords', async () => {
    const res = await request(app).post('/api/auth/login').send({ email: 'alex@learnhub.demo', password: 'wrong-password' });
    expect(res.status).toBe(401);
    expect(res.body.error).toMatch(/incorrect password/i);
  });

  it('returns 403 for deactivated accounts', async () => {
    // Register a fresh user to avoid cross-test pollution on shared in-memory DB.
    const reg = await request(app).post('/api/auth/register').send({
      name: 'Deactivate Test',
      email: 'deactivate-test@example.com',
      password: 'password123',
      role: 'student',
      interests: ['Business'],
    });
    expect(reg.status).toBe(201);
    const userId = reg.body.user.id as string;

    const adminLogin = await request(app).post('/api/auth/login').send({ email: 'jordan@learnhub.demo', password: 'admin123' });
    const deactivate = await request(app).post(`/api/users/${userId}/status`).set(auth(adminLogin.body.token)).send({ active: false });
    expect(deactivate.status).toBe(200);

    const res = await request(app).post('/api/auth/login').send({ email: 'deactivate-test@example.com', password: 'password123' });
    expect(res.status).toBe(403);
    expect(res.body.error).toMatch(/deactivated/i);
  });

  it('rejects /auth/me without a bearer token', async () => {
    const res = await request(app).get('/api/auth/me');
    expect(res.status).toBe(401);
  });
});

describe('profile, password, and account lifecycle', () => {
  it('updates the profile and enforces the unique email check', async () => {
    const token = await registerStudent(app, 'profile@example.com');
    const ok = await request(app).patch('/api/auth/profile').set(auth(token)).send({ name: 'Renamed', email: 'renamed@example.com' });
    expect(ok.status).toBe(200);
    expect(ok.body.user.name).toBe('Renamed');

    const clash = await request(app).patch('/api/auth/profile').set(auth(tokens.student)).send({ name: 'Alex', email: 'renamed@example.com' });
    expect(clash.status).toBe(400);
    expect(clash.body.error).toMatch(/already exists/i);
  });

  it('requires the current password to change it', async () => {
    const token = await registerStudent(app, 'pwchange@example.com');
    const bad = await request(app).patch('/api/auth/password').set(auth(token)).send({ currentPassword: 'not-the-password', newPassword: 'password456' });
    expect(bad.status).toBe(401);
    expect(bad.body.error).toMatch(/incorrect password/i);

    const good = await request(app).patch('/api/auth/password').set(auth(token)).send({ currentPassword: 'password123', newPassword: 'password456' });
    expect(good.status).toBe(200);

    const relogin = await request(app).post('/api/auth/login').send({ email: 'pwchange@example.com', password: 'password456' });
    expect(relogin.status).toBe(200);
  });

  it('deletes the account and invalidates its token usage', async () => {
    const token = await registerStudent(app, 'bye@example.com');
    const res = await request(app).delete('/api/auth/account').set(auth(token));
    expect(res.status).toBe(200);
    const me = await request(app).get('/api/auth/me').set(auth(token));
    expect(me.status).toBe(401);
  });
});
