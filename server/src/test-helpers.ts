// @vitest-environment node
/* Shared harness for server suites: in-memory libSQL database + supertest app. */
import request from 'supertest';
import type { Express } from 'express';

export type Agent = ReturnType<typeof request>;

let appPromise: Promise<Express> | null = null;

export async function testApp(): Promise<Express> {
  if (!appPromise) {
    appPromise = (async () => {
      const { createClient } = await import('@libsql/client');
      const { useClient } = await import('./db');
      const { createApp } = await import('./index');
      await useClient(createClient({ url: ':memory:' }));
      return createApp();
    })();
  }
  return appPromise;
}

export async function loginAs(app: Express, email: string, password: string): Promise<string> {
  const res = await request(app).post('/api/auth/login').send({ email, password });
  if (res.status !== 200 || !res.body?.token) {
    throw new Error(`login failed for ${email}: ${res.status} ${JSON.stringify(res.body)}`);
  }
  return res.body.token as string;
}

export async function seedTokens(app: Express): Promise<{ student: string; instructor: string; admin: string }> {
  const [student, instructor, admin] = await Promise.all([
    loginAs(app, 'alex@learnhub.demo', 'student123'),
    loginAs(app, 'sarah@learnhub.demo', 'instructor123'),
    loginAs(app, 'jordan@learnhub.demo', 'admin123'),
  ]);
  return { student, instructor, admin };
}

export function auth(token: string): Record<string, string> {
  return { Authorization: `Bearer ${token}` };
}

/** Registers a fresh student and returns its bearer token. */
export async function registerStudent(app: Express, email: string): Promise<string> {
  const res = await request(app).post('/api/auth/register').send({
    name: 'Second Learner',
    email,
    password: 'password123',
    role: 'student',
    interests: ['Web Development', 'Business'],
  });
  if (res.status !== 201 || !res.body?.token) {
    throw new Error(`register failed: ${res.status} ${JSON.stringify(res.body)}`);
  }
  return res.body.token as string;
}

/** Creates a two-question instructor course and returns its id. */
export async function createMiniCourse(app: Express, token: string, id: string): Promise<string> {
  const res = await request(app).post('/api/courses').set(auth(token)).send({
    id,
    title: 'Mini Course',
    description: 'Two lessons, two questions.',
    category: 'Web Development',
    difficulty: 'Beginner',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80',
    duration: 2,
    passing: 80,
    tags: ['Web Development', 'Beginner'],
    status: 'draft',
    lessons: [
      { id: `${id}-0`, title: 'First', content: 'c', video: '', image: '', duration: 10 },
      { id: `${id}-1`, title: 'Second', content: 'c', video: '', image: '', duration: 10 },
    ],
    questions: [
      { prompt: 'Pick one', options: ['a', 'b'], correct: 1 },
      { prompt: 'Pick two', options: ['a', 'b'], correct: 0 },
    ],
  });
  if (res.status !== 201) throw new Error(`course create failed: ${res.status} ${JSON.stringify(res.body)}`);
  return res.body.course.id as string;
}
