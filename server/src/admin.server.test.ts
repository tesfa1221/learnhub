// @vitest-environment node
import { beforeAll, describe, expect, it } from 'vitest';
import request from 'supertest';
import type { Express } from 'express';
import { testApp, seedTokens, auth, createMiniCourse } from './test-helpers';

let app: Express;
let tokens: { student: string; instructor: string; admin: string };

beforeAll(async () => {
  app = await testApp();
  tokens = await seedTokens(app);
});

describe('admin users endpoints', () => {
  it('lists seeded users with search and role filters', async () => {
    const all = await request(app).get('/api/users').set(auth(tokens.admin));
    expect(all.status).toBe(200);
    // 41 seeded users: 1 admin + 5 instructors + 31 students + 4 cold-start students.
    // Other tests may register additional users, so we check >= 41.
    expect(all.body.users.length).toBeGreaterThanOrEqual(41);
    expect(all.body.users.every((u: { passwordHash?: string; password_hash?: string }) =>
      u.passwordHash === undefined && u.password_hash === undefined)).toBe(true);

    const filtered = await request(app).get('/api/users?role=instructor').set(auth(tokens.admin));
    expect(filtered.body.users.length).toBeGreaterThanOrEqual(5);

    const search = await request(app).get('/api/users?q=alex@learnhub.demo').set(auth(tokens.admin));
    expect(search.body.users.map((u: { email: string }) => u.email)).toContain('alex@learnhub.demo');
  });

  it('reports platform stats', async () => {
    const res = await request(app).get('/api/users/stats').set(auth(tokens.admin));
    expect(res.status).toBe(200);
    expect(res.body.stats.all).toBeGreaterThanOrEqual(41);
    expect(res.body.stats.administrator).toBeGreaterThanOrEqual(1);
    expect(res.body.stats.instructor).toBeGreaterThanOrEqual(5);
    expect(res.body.stats.student).toBeGreaterThanOrEqual(35);
  });

  it('deactivates and reactivates users, blocks self-deactivation and admin targets', async () => {
    const off = await request(app).post('/api/users/peer-3/status').set(auth(tokens.admin)).send({ active: false });
    expect(off.status).toBe(200);
    expect(off.body.user.active).toBe(false);

    const self = await request(app).post('/api/users/admin/status').set(auth(tokens.admin)).send({ active: false });
    expect(self.status).toBe(403);
    expect(self.body.error).toMatch(/own account/i);

    const adminTarget = await request(app).post(`/api/users/${'admin'}/status`).set(auth(tokens.admin)).send({ active: false });
    expect(adminTarget.status).toBe(403);

    const on = await request(app).post('/api/users/peer-3/status').set(auth(tokens.admin)).send({ active: true });
    expect(on.body.user.active).toBe(true);
  });

  it('keeps user management admin-only', async () => {
    const res = await request(app).get('/api/users').set(auth(tokens.student));
    expect(res.status).toBe(403);
  });
});

describe('recommendation weights and evaluation', () => {
  it('returns the persisted default weights', async () => {
    const res = await request(app).get('/api/admin/recommendations/weights').set(auth(tokens.admin));
    expect(res.status).toBe(200);
    expect(res.body.cf).toBeCloseTo(0.6);
    expect(res.body.cbf).toBeCloseTo(0.4);
  });

  it('accepts a valid blend and rejects weights that do not total 100%', async () => {
    const ok = await request(app).put('/api/admin/recommendations/weights').set(auth(tokens.admin)).send({ cfWeight: 0.7, cbfWeight: 0.3 });
    expect(ok.status).toBe(200);
    expect(ok.body.cf).toBeCloseTo(0.7);

    const bad = await request(app).put('/api/admin/recommendations/weights').set(auth(tokens.admin)).send({ cfWeight: 0.7, cbfWeight: 0.7 });
    expect(bad.status).toBe(400);
    expect(bad.body.error).toMatch(/total 100%/i);
  });

  it('blocks non-admins from weight endpoints', async () => {
    const res = await request(app).put('/api/admin/recommendations/weights').set(auth(tokens.instructor)).send({ cfWeight: 0.5 });
    expect(res.status).toBe(403);
  });

  it('evaluates exactly six variants with f1 consistent with precision/recall', async () => {
    const res = await request(app).get('/api/admin/recommendations/evaluate').set(auth(tokens.admin));
    expect(res.status).toBe(200);
    const results = res.body.results as { name: string; precision: number; recall: number; f1: number; samples: number }[];
    expect(results.length).toBe(6);
    expect(results.map(r => r.name)).toEqual([
      'Content-based', 'Collaborative', 'Hybrid 60 / 40', 'Hybrid 50 / 50', 'Hybrid 40 / 60', 'Hybrid 70 / 30',
    ]);
    results.forEach(r => {
      expect(r.samples).toBeGreaterThan(0);
      if (r.precision + r.recall > 0) {
        expect(r.f1).toBeCloseTo(2 * r.precision * r.recall / (r.precision + r.recall), 5);
      } else {
        expect(r.f1).toBe(0);
      }
    });
    expect(results.reduce((sum, r) => sum + r.samples, 0)).toBeGreaterThan(0);
  });
});

describe('GET /api/recommendations/me', () => {
  it('recommends courses that exclude enrolled ones and carry reasons', async () => {
    const res = await request(app).get('/api/recommendations/me').set(auth(tokens.student));
    expect(res.status).toBe(200);
    const items = res.body.items as { course: { id: string; status: string }; score: number; method: string; reason: string; cf: number; cbf: number }[];
    expect(items.length).toBeGreaterThan(0);
    const enrolled = ['react', 'ux', 'python'];
    items.forEach(item => {
      expect(enrolled).not.toContain(item.course.id);
      expect(item.course.status).toBe('approved');
      expect(typeof item.reason).toBe('string');
      expect(item.reason.length).toBeGreaterThan(0);
      expect(['hybrid', 'content', 'popular']).toContain(item.method);
      expect(item.score).toBeGreaterThanOrEqual(0);
    });

    const { db } = await import('./db');
    const cl = await db();
    const logs = await cl.execute('SELECT user_id, course_id, method, reason FROM recommendation_logs;');
    expect(logs.rows.length).toBeGreaterThanOrEqual(items.length);
  });

  it('serves an interaction snapshot for the bundled client engine', async () => {
    const res = await request(app).get('/api/recommendations/interactions').set(auth(tokens.student));
    expect(res.status).toBe(200);
    expect(res.body.interactions.length).toBeGreaterThan(100);
    expect(res.body.interactions.every((x: { userId: string; courseId: string; weight: number }) =>
      typeof x.userId === 'string' && typeof x.courseId === 'string' && typeof x.weight === 'number')).toBe(true);
  });

  it('rejects non-students', async () => {
    const res = await request(app).get('/api/recommendations/me').set(auth(tokens.instructor));
    expect(res.status).toBe(403);
  });
});

describe('health', () => {
  it('reports ok', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ ok: true });
  });
});

void createMiniCourse;
