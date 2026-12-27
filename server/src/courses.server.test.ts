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

describe('GET /api/courses (catalogue semantics)', () => {
  it('lists every approved course for guests', async () => {
    const res = await request(app).get('/api/courses');
    expect(res.status).toBe(200);
    expect(res.body.items.length).toBe(50);
    expect(res.body.items.every((c: { status: string }) => c.status === 'approved')).toBe(true);
  });

  it('mirrors category, difficulty, rating, and sort filters', async () => {
    const category = await request(app).get('/api/courses?category=Web%20Development&page_size=100');
    expect(category.body.items.length).toBe(8);
    expect(category.body.items.every((c: { category: string }) => c.category === 'Web Development')).toBe(true);

    const difficulty = await request(app).get('/api/courses?difficulty=Advanced&page_size=100');
    expect(difficulty.body.items.every((c: { difficulty: string }) => c.difficulty === 'Advanced')).toBe(true);

    const rated = await request(app).get('/api/courses?rating=4.8&page_size=100');
    expect(rated.body.items.every((c: { rating: number }) => c.rating >= 4.8)).toBe(true);
    expect(rated.body.items.length).toBeGreaterThan(0);

    const sorted = await request(app).get('/api/courses?sort=Title%20A%E2%80%93Z&page_size=100');
    const titles = sorted.body.items.map((c: { title: string }) => c.title);
    expect([...titles].sort((a: string, b: string) => a.localeCompare(b))).toEqual(titles);
  });

  it('paginates with page and page_size', async () => {
    const res = await request(app).get('/api/courses?page=2&page_size=9');
    expect(res.status).toBe(200);
    expect(res.body.total).toBe(50);
    expect(res.body.pages).toBe(6);
    expect(res.body.items.length).toBe(9);
  });
});

describe('GET /api/courses/:id visibility', () => {
  it('serves approved courses publicly with lessons and hidden correct indices', async () => {
    const res = await request(app).get('/api/courses/react');
    expect(res.status).toBe(200);
    expect(res.body.course.title).toBe('React: From Zero to Hero');
    expect(res.body.course.lessons.length).toBe(6);
    expect(res.body.course.lessons[0].id).toBe('react-0');
    expect(res.body.course.questions.length).toBe(5);
    expect(res.body.course.questions.every((q: { correct: number }) => q.correct === 0)).toBe(true);
  });

  it('hides drafts from guests and other instructors but shows the owner', async () => {
    const id = await createMiniCourse(app, tokens.instructor, 'mini-visibility');
    const guest = await request(app).get(`/api/courses/${id}`);
    expect(guest.status).toBe(404);

    const owner = await request(app).get(`/api/courses/${id}`).set(auth(tokens.instructor));
    expect(owner.status).toBe(200);
    expect(owner.body.course.status).toBe('draft');
    expect(owner.body.course.questions.every((q: { correct: number }) => q.correct === 1 || q.correct === 0)).toBe(true);

    const admin = await request(app).get(`/api/courses/${id}`).set(auth(tokens.admin));
    expect(admin.status).toBe(200);
  });
});

describe('instructor course lifecycle', () => {
  it('creates, patches, reorders, submits, and deletes courses atomically', async () => {
    const id = await createMiniCourse(app, tokens.instructor, 'mini-lifecycle');
    expect(id).toBe('mini-lifecycle');

    const patch = await request(app).patch('/api/courses/mini-lifecycle').set(auth(tokens.instructor)).send({
      title: 'Mini Course v2',
      lessons: [
        { id: 'mini-lifecycle-0', title: 'First', content: 'c', video: '', image: '', duration: 12 },
        { id: 'mini-lifecycle-1', title: 'Second', content: 'c', video: '', image: '', duration: 12 },
        { id: 'mini-lifecycle-2', title: 'Third', content: 'c', video: '', image: '', duration: 12 },
      ],
      questions: [
        { prompt: 'Pick one', options: ['a', 'b'], correct: 1 },
        { prompt: 'Pick two', options: ['a', 'b'], correct: 0 },
      ],
    });
    expect(patch.status).toBe(200);
    expect(patch.body.course.title).toBe('Mini Course v2');
    expect(patch.body.course.lessons.length).toBe(3);

    const reorder = await request(app).patch('/api/courses/mini-lifecycle/lessons/reorder').set(auth(tokens.instructor)).send({
      lessonIds: ['mini-lifecycle-2', 'mini-lifecycle-1', 'mini-lifecycle-0'],
    });
    expect(reorder.status).toBe(200);
    expect(reorder.body.course.lessons.map((l: { id: string }) => l.id)).toEqual([
      'mini-lifecycle-2', 'mini-lifecycle-1', 'mini-lifecycle-0',
    ]);

    const submit = await request(app).post('/api/courses/mini-lifecycle/submit').set(auth(tokens.instructor));
    expect(submit.status).toBe(200);
    expect(submit.body.course.status).toBe('pending');

    const approve = await request(app).post('/api/admin/courses/mini-lifecycle/approve').set(auth(tokens.admin));
    expect(approve.status).toBe(200);
    expect(approve.body.course.status).toBe('approved');

    const del = await request(app).delete('/api/courses/mini-lifecycle').set(auth(tokens.instructor));
    expect(del.status).toBe(200);
    const gone = await request(app).get('/api/courses/mini-lifecycle');
    expect(gone.status).toBe(404);
  });

  it('keeps ownership rules: another instructor cannot edit or delete', async () => {
    const id = await createMiniCourse(app, tokens.instructor, 'mini-owned');
    const other = await loginAsInstructor(app);
    const patch = await request(app).patch(`/api/courses/${id}`).set(auth(other)).send({ title: 'Hijacked' });
    expect(patch.status).toBe(403);
    const del = await request(app).delete(`/api/courses/${id}`).set(auth(other));
    expect(del.status).toBe(403);
  });

  it('blocks students from creating courses', async () => {
    const res = await request(app).post('/api/courses').set(auth(tokens.student)).send({});
    expect(res.status).toBe(403);
  });
});

describe('admin approvals', () => {
  it('requires a non-empty rejection reason', async () => {
    const id = await createMiniCourse(app, tokens.instructor, 'mini-reject');
    await request(app).post(`/api/courses/${id}/submit`).set(auth(tokens.instructor));

    const missing = await request(app).post(`/api/admin/courses/${id}/reject`).set(auth(tokens.admin)).send({ reason: '   ' });
    expect(missing.status).toBe(400);
    expect(missing.body.error).toMatch(/rejection reason/i);

    const withReason = await request(app).post(`/api/admin/courses/${id}/reject`).set(auth(tokens.admin)).send({ reason: 'Add more depth to lesson two.' });
    expect(withReason.status).toBe(200);
    expect(withReason.body.course.status).toBe('rejected');
    expect(withReason.body.course.rejection).toBe('Add more depth to lesson two.');
  });

  it('blocks non-admins from approval endpoints', async () => {
    const res = await request(app).post('/api/admin/courses/react/approve').set(auth(tokens.instructor));
    expect(res.status).toBe(403);
  });
});

async function loginAsInstructor(expressApp: Express): Promise<string> {
  const res = await request(expressApp).post('/api/auth/login').send({ email: 'alex.m@learnhub.demo', password: 'instructor123' });
  return res.body.token as string;
}
