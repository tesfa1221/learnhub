// @vitest-environment node
import { beforeAll, describe, expect, it } from 'vitest';
import request from 'supertest';
import type { Express } from 'express';
import { testApp, seedTokens, auth, registerStudent, createMiniCourse } from './test-helpers';

let app: Express;
let tokens: { student: string; instructor: string; admin: string };

beforeAll(async () => {
  app = await testApp();
  tokens = await seedTokens(app);
});

describe('enrollments', () => {
  it('enrolls idempotently and reports progress', async () => {
    const enroll = await request(app).post('/api/enrollments/figma').set(auth(tokens.student));
    expect(enroll.status).toBe(201);

    const again = await request(app).post('/api/enrollments/figma').set(auth(tokens.student));
    expect(again.status).toBe(201);

    const summary = await request(app).get('/api/enrollments/me').set(auth(tokens.student));
    expect(summary.status).toBe(200);
    expect(summary.body.enrolled).toEqual(expect.arrayContaining(['react', 'ux', 'python', 'figma']));

    const complete = await request(app).post('/api/completions/figma-0').set(auth(tokens.student));
    expect(complete.status).toBe(201);

    const progress = await request(app).get('/api/enrollments/me/figma/progress').set(auth(tokens.student));
    expect(progress.status).toBe(200);
    const lessons = progress.body.lessons as { lessonId: string; completed: boolean }[];
    expect(lessons.find(l => l.lessonId === 'figma-0')?.completed).toBe(true);
    expect(lessons.find(l => l.lessonId === 'figma-1')?.completed).toBe(false);
    expect(progress.body.percent).toBe(20);
  });

  it('refuses enrollment in non-approved courses and completions without enrollment', async () => {
    const id = await createMiniCourse(app, tokens.instructor, 'mini-enroll');
    const blocked = await request(app).post(`/api/enrollments/${id}`).set(auth(tokens.student));
    expect(blocked.status).toBe(400);
    expect(blocked.body.error).toMatch(/not available/i);

    const stranger = await request(app).post('/api/completions/webperf-0').set(auth(tokens.student));
    expect(stranger.status).toBe(400);
    expect(stranger.body.error).toMatch(/enroll before studying/i);
  });

  it('rejects student endpoints without a student token', async () => {
    const res = await request(app).get('/api/enrollments/me').set(auth(tokens.instructor));
    expect(res.status).toBe(403);
  });
});

describe('quizzes', () => {
  async function correctAnswers(courseId: string): Promise<number[]> {
    const detail = await request(app).get(`/api/courses/${courseId}`).set(auth(tokens.admin));
    return detail.body.course.questions.map((q: { correct: number }) => q.correct) as number[];
  }

  it('serves questions without correct answers to enrolled students', async () => {
    const res = await request(app).get('/api/courses/figma/quiz').set(auth(tokens.student));
    expect(res.status).toBe(200);
    expect(res.body.questions.length).toBe(5);
    expect(res.body.questions.every((q: Record<string, unknown>) => !('correct' in q))).toBe(true);
  });

  it('grades a five-question quiz server-side', async () => {
    const correct = await correctAnswers('figma');
    const perfect = await request(app).post('/api/courses/figma/quiz').set(auth(tokens.student)).send({ answers: correct });
    expect(perfect.status).toBe(200);
    expect(perfect.body.score).toBe(100);
    expect(perfect.body.passed).toBe(true);
    expect(perfect.body.correct).toEqual(correct);
    expect(perfect.body.correctness.every((c: boolean) => c)).toBe(true);

    const wrong = correct.map((value, index) => (index === 0 ? (value + 1) % 4 : (value + 2) % 4));
    const partial = await request(app).post('/api/courses/figma/quiz').set(auth(tokens.student)).send({ answers: wrong });
    expect(partial.body.score).toBe(0);
    expect(partial.body.passed).toBe(false);
  });

  it('grades a two-question quiz with 50% for one hit', async () => {
    const id = await createMiniCourse(app, tokens.instructor, 'mini-quiz');
    await request(app).post(`/api/admin/courses/${id}/approve`).set(auth(tokens.admin));
    await request(app).post(`/api/enrollments/${id}`).set(auth(tokens.student));
    const correct = await correctAnswers(id);
    const res = await request(app).post(`/api/courses/${id}/quiz`).set(auth(tokens.student)).send({
      answers: [correct[0]!, (correct[1]! + 1) % 2],
    });
    expect(res.status).toBe(200);
    expect(res.body.score).toBe(50);
    expect(res.body.passed).toBe(false);
    expect(res.body.correctness).toEqual([true, false]);
  });
});

describe('certificates', () => {
  it('issues after full completion plus a passing quiz, then verifies publicly', async () => {
    const figmaLessons = await request(app).get('/api/courses/figma').set(auth(tokens.admin));
    const lessonIds = (figmaLessons.body.course.lessons as { id: string }[]).map(l => l.id);
    for (const lessonId of lessonIds) {
      await request(app).post(`/api/completions/${lessonId}`).set(auth(tokens.student));
    }
    const detail = await request(app).get('/api/courses/figma').set(auth(tokens.admin));
    const correct = detail.body.course.questions.map((q: { correct: number }) => q.correct);
    const quiz = await request(app).post('/api/courses/figma/quiz').set(auth(tokens.student)).send({ answers: correct });
    expect(quiz.body.passed).toBe(true);
    expect(quiz.body.certificate).toBe('LH-STUDENT-FIGMA');

    const list = await request(app).get('/api/certificates/me').set(auth(tokens.student));
    expect(list.status).toBe(200);
    expect(list.body.certificates.some((c: { code: string }) => c.code === 'LH-STUDENT-FIGMA')).toBe(true);

    const verify = await request(app).get('/api/certificates/verify/LH-STUDENT-FIGMA');
    expect(verify.status).toBe(200);
    expect(verify.body.valid).toBe(true);
    expect(verify.body.courseTitle).toBe('Design Systems in Figma');
    expect(typeof verify.body.userName).toBe('string');

    const bogus = await request(app).get('/api/certificates/verify/LH-STUDENT-NOPE');
    expect(bogus.status).toBe(404);
    expect(bogus.body.error).toMatch(/not found/i);
  });
});

describe('favorites, ratings, notes, and interests', () => {
  it('toggles favorites for the current student', async () => {
    const add = await request(app).post('/api/favorites/ml').set(auth(tokens.student));
    expect(add.status).toBe(200);
    expect(add.body.added).toBe(true);
    expect(add.body.favorites).toEqual(expect.arrayContaining(['figma', 'ml']));

    const list = await request(app).get('/api/favorites/me').set(auth(tokens.student));
    expect(list.body.favorites).toEqual(expect.arrayContaining(['figma', 'ml']));

    const remove = await request(app).post('/api/favorites/ml').set(auth(tokens.student));
    expect(remove.body.added).toBe(false);
    expect(remove.body.favorites).not.toContain('ml');
  });

  it('recomputes the course average when a second rating arrives', async () => {
    const first = await request(app).post('/api/ratings/figma').set(auth(tokens.student)).send({ rating: 5 });
    expect(first.status).toBe(200);
    expect(first.body.rating).toBe(5);
    expect(first.body.ratingCount).toBe(1);

    const secondToken = await registerStudent(app, 'rater@example.com');
    await request(app).post('/api/enrollments/figma').set(auth(secondToken));
    const second = await request(app).post('/api/ratings/figma').set(auth(secondToken)).send({ rating: 3 });
    expect(second.status).toBe(200);
    expect(second.body.ratingCount).toBe(2);
    expect(second.body.rating).toBe(4);
  });

  it('refuses ratings outside 1–5 and from unenrolled students', async () => {
    const outOfRange = await request(app).post('/api/ratings/ml').set(auth(tokens.student)).send({ rating: 9 });
    expect(outOfRange.status).toBe(400);

    const unenrolled = await request(app).post('/api/ratings/ml').set(auth(tokens.student)).send({ rating: 4 });
    expect(unenrolled.status).toBe(400);
    expect(unenrolled.body.error).toMatch(/enroll first/i);
  });

  it('saves and reloads lesson notes', async () => {
    const save = await request(app).put('/api/notes/me/react-0').set(auth(tokens.student)).send({ note: 'Revise hooks.' });
    expect(save.status).toBe(200);
    const load = await request(app).get('/api/notes/me/react-0').set(auth(tokens.student));
    expect(load.status).toBe(200);
    expect(load.body.note).toBe('Revise hooks.');
  });

  it('replaces the interest set and validates category names', async () => {
    const replace = await request(app).put('/api/interests/me').set(auth(tokens.student)).send({ interests: ['Business', 'Marketing'] });
    expect(replace.status).toBe(200);
    expect(replace.body.interests).toEqual(['Business', 'Marketing']);

    const me = await request(app).get('/api/auth/me').set(auth(tokens.student));
    expect(me.body.user.interests).toEqual(['Business', 'Marketing']);

    const bogus = await request(app).put('/api/interests/me').set(auth(tokens.student)).send({ interests: ['Not a category'] });
    expect(bogus.status).toBe(400);
  });
});
