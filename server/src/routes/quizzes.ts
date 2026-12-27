import { Router } from 'express';
import { z } from 'zod';
import { db } from '../db';
import { requireStudent } from '../auth';
import { badRequest, notFound } from '../errors';
import { loadCourseById, maybeIssueCertificate } from '../repo';
import { gradeQuiz } from '../recommendations';
import { param } from '../param';

export const quizzesRouter = Router();

async function loadQuiz(cl: Awaited<ReturnType<typeof db>>, courseId: string) {
  const quiz = await cl.execute({ sql: 'SELECT id, passing FROM quizzes WHERE course_id = ?', args: [courseId] });
  const row = quiz.rows[0];
  if (!row) throw notFound('Quiz not found.');
  const questions = await cl.execute({
    sql: 'SELECT prompt, options, correct FROM quiz_questions WHERE quiz_id = ? ORDER BY position',
    args: [Number(row['id'])],
  });
  return {
    quizId: Number(row['id']),
    passing: Number(row['passing']),
    questions: questions.rows.map(q => {
      let options: string[] = [];
      try { options = JSON.parse(String(q['options'] ?? '[]')) as string[]; } catch { options = []; }
      return { prompt: String(q['prompt']), options, correct: Number(q['correct'] ?? 0) };
    }),
  };
}

async function assertEnrolledStudent(cl: Awaited<ReturnType<typeof db>>, userId: string, courseId: string) {
  const enrolled = await cl.execute({
    sql: 'SELECT 1 AS ok FROM enrollments WHERE user_id = ? AND course_id = ?',
    args: [userId, courseId],
  });
  if (enrolled.rows.length === 0) throw badRequest('Enroll before taking this quiz.');
}

/** Returns the quiz WITHOUT correct-answer indices. */
quizzesRouter.get('/:courseId/quiz', ...requireStudent, async (req, res, next) => {
  try {
    const cl = await db();
    const viewer = req.user!;
    const course = await loadCourseById(cl, param(req.params['courseId']));
    if (!course) throw notFound('Course not found.');
    await assertEnrolledStudent(cl, viewer.id, course.id);
    const quiz = await loadQuiz(cl, course.id);
    res.json({
      courseId: course.id,
      passing: quiz.passing,
      questions: quiz.questions.map(q => ({ prompt: q.prompt, options: q.options })),
    });
  } catch (error) {
    next(error);
  }
});

/** Grades server-side, stores the attempt, and returns the review payload. */
quizzesRouter.post('/:courseId/quiz', ...requireStudent, async (req, res, next) => {
  try {
    const schema = z.object({ answers: z.array(z.number().int().min(-1)) });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) throw badRequest(parsed.error.issues[0]?.message ?? 'Invalid quiz submission.');
    const cl = await db();
    const viewer = req.user!;
    const course = await loadCourseById(cl, param(req.params['courseId']));
    if (!course) throw notFound('Course not found.');
    await assertEnrolledStudent(cl, viewer.id, course.id);
    const quiz = await loadQuiz(cl, course.id);
    const correct = quiz.questions.map(q => q.correct);
    const score = gradeQuiz(correct, parsed.data.answers);
    const passed = score >= quiz.passing;
    await cl.execute({
      sql: 'INSERT INTO quiz_attempts (user_id, quiz_id, answers, score, passed) VALUES (?, ?, ?, ?, ?)',
      args: [viewer.id, quiz.quizId, JSON.stringify(parsed.data.answers), score, passed ? 1 : 0],
    });
    const certificate = passed ? await maybeIssueCertificate(cl, viewer.id, course.id) : null;
    res.json({
      score,
      passed,
      correct,
      correctness: correct.map((value, index) => parsed.data.answers[index] === value),
      certificate,
    });
  } catch (error) {
    next(error);
  }
});
