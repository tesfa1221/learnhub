import type { InStatement } from '@libsql/client';
import { Router } from 'express';
import { param } from '../param';
import { z } from 'zod';
import { db, categoryIdByName, sqlString } from '../db';
import { requireAuth, requireRole, requireActive, optionalAuth } from '../auth';
import { badRequest, forbidden, notFound } from '../errors';
import {
  loadAllCourses, loadApprovedCourses, loadCourseById, loadCoursesByInstructor,
  publicCourse, writeCourseTree, deleteCourseTree, type ApiCourse, type ApiLesson, type ApiQuestion,
} from '../repo';

export const coursesRouter = Router();

function canSeeCourse(course: ApiCourse, viewer: { id: string; role: string } | null): boolean {
  if (course.status === 'approved') return true;
  if (!viewer) return false;
  if (viewer.role === 'administrator') return true;
  return viewer.role === 'instructor' && course.instructorId === viewer.id;
}

function revealCorrect(course: ApiCourse, viewer: { id: string; role: string } | null): boolean {
  if (!viewer) return false;
  if (viewer.role === 'administrator') return true;
  return viewer.role === 'instructor' && course.instructorId === viewer.id;
}

/** Mirrors the frontend catalogue filter/sort semantics exactly. */
export function applyCatalogueFilters(courses: ApiCourse[], params: Record<string, string | undefined>) {
  const q = (params.q ?? '').trim().toLowerCase();
  const category = params.category && params.category !== 'All courses' ? params.category : '';
  const difficulty = params.difficulty && params.difficulty !== 'All levels' ? params.difficulty : '';
  const minRating = Number(params.rating ?? 0) || 0;
  const sort = params.sort ?? 'Most popular';

  let filtered = courses.filter(c =>
    c.status === 'approved' &&
    (!q || `${c.title} ${c.description} ${c.instructor}`.toLowerCase().includes(q)) &&
    (!category || c.category === category) &&
    (!difficulty || c.difficulty === difficulty) &&
    c.rating >= minRating,
  );
  filtered = [...filtered].sort((a, b) =>
    sort === 'Highest rated'  ? b.rating - a.rating :
    sort === 'Title A–Z'      ? a.title.localeCompare(b.title) :
    sort === 'Shortest first' ? a.duration - b.duration :
    b.students - a.students,
  );
  return filtered;
}

coursesRouter.get('/', optionalAuth, async (req, res, next) => {
  try {
    const cl = await db();
    const viewer = req.user ?? null;
    const mine = viewer !== null && req.query.mine === '1' && viewer.role === 'instructor';
    const all = viewer !== null && req.query.all === '1' && viewer.role === 'administrator';
    const base = all ? await loadAllCourses(cl) : mine ? await loadCoursesByInstructor(cl, viewer!.id) : await loadApprovedCourses(cl);

    const params: Record<string, string | undefined> = {};
    for (const key of ['q', 'category', 'difficulty', 'sort', 'rating']) {
      const value = req.query[key];
      params[key] = typeof value === 'string' ? value : undefined;
    }
    const filtered = (all || mine) ? base : applyCatalogueFilters(base, params);

    const pageSize = Number(req.query.page_size ?? 0) || 0;
    const page = Math.max(1, Number(req.query.page ?? 1) || 1);
    const total = filtered.length;
    const pages = pageSize > 0 ? Math.max(1, Math.ceil(total / pageSize)) : 1;
    const items = pageSize > 0 ? filtered.slice((page - 1) * pageSize, page * pageSize) : filtered;

    res.json({
      items: items.map(c => publicCourse(c, revealCorrect(c, viewer))),
      total,
      page,
      pages,
    });
  } catch (error) {
    next(error);
  }
});

// Public catalogue listing (no auth) — approved courses only.
coursesRouter.get('/public', async (_req, res, next) => {
  try {
    const cl = await db();
    res.json({ items: (await loadApprovedCourses(cl)).map(c => publicCourse(c, false)), total: 0, page: 1, pages: 1 });
  } catch (error) {
    next(error);
  }
});

coursesRouter.get('/:id', optionalAuth, async (req, res, next) => {
  try {
    const cl = await db();
    const course = await loadCourseById(cl, param(req.params['id']));
    if (!course || !canSeeCourse(course, req.user ?? null)) throw notFound('This course is not available.');
    res.json({ course: publicCourse(course, revealCorrect(course, req.user ?? null)) });
  } catch (error) {
    next(error);
  }
});

const lessonSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  content: z.string().default(''),
  video: z.string().default(''),
  image: z.string().default(''),
  duration: z.number().int().min(1).max(300).default(10),
});

const questionSchema = z.object({
  prompt: z.string().min(1),
  options: z.array(z.string().min(1)).min(2),
  correct: z.number().int().min(0),
});

const courseSchema = z.object({
  id: z.string().min(1).optional(),
  title: z.string().trim().min(1),
  description: z.string().trim().min(1),
  category: z.string().min(1),
  difficulty: z.string().min(1),
  image: z.string().default(''),
  duration: z.number().int().min(1).max(99),
  passing: z.number().int().min(1).max(100).default(80),
  tags: z.array(z.string()).default([]),
  status: z.enum(['draft', 'pending']).optional(),
  lessons: z.array(lessonSchema).min(1),
  questions: z.array(questionSchema).min(1),
});

function normalizeCourse(input: z.infer<typeof courseSchema>, id: string, fallbackImage: string): ApiCourse {
  const lessons: ApiLesson[] = input.lessons.map((l, i) => ({
    id: l.id || `${id}-${i}`,
    title: l.title,
    content: l.content,
    video: l.video,
    image: l.image,
    duration: l.duration,
  }));
  const questions: ApiQuestion[] = input.questions.map(q => ({
    prompt: q.prompt,
    options: q.options,
    correct: Math.max(0, Math.min(q.correct, q.options.length - 1)),
  }));
  return {
    id,
    title: input.title,
    description: input.description,
    category: input.category,
    tags: input.tags.length ? input.tags : [input.category, input.difficulty],
    difficulty: input.difficulty,
    instructor: '',
    instructorId: '',
    image: input.image || fallbackImage,
    rating: 0,
    ratingCount: 0,
    students: 0,
    duration: input.duration,
    status: input.status ?? 'draft',
    rejection: '',
    lessons,
    questions,
    passing: input.passing,
  };
}

coursesRouter.post('/', requireAuth, requireRole('instructor'), requireActive, async (req, res, next) => {
  try {
    const parsed = courseSchema.safeParse(req.body);
    if (!parsed.success) throw badRequest(parsed.error.issues[0]?.message ?? 'Invalid course data.');
    const cl = await db();
    const viewer = req.user!;
    const categoryIds = await categoryIdByName(cl);
    const categoryId = categoryIds.get(parsed.data.category);
    if (!categoryId) throw badRequest('Unknown category.');
    const id = parsed.data.id ?? `course-${Date.now()}`;
    const course = normalizeCourse(parsed.data, id, '');
    await writeCourseTree(cl, course, viewer.id, categoryId);
    const saved = await loadCourseById(cl, id);
    res.status(201).json({ course: publicCourse(saved!, true) });
  } catch (error) {
    next(error);
  }
});

coursesRouter.patch('/:id', requireAuth, requireRole('instructor'), requireActive, async (req, res, next) => {
  try {
    const cl = await db();
    const viewer = req.user!;
    const existing = await loadCourseById(cl, param(req.params['id']));
    if (!existing) throw notFound('Course not found.');
    if (existing.instructorId !== viewer.id) throw forbidden('Only the course owner can edit it.');

    const parsed = courseSchema.partial().safeParse(req.body);
    if (!parsed.success) throw badRequest(parsed.error.issues[0]?.message ?? 'Invalid course data.');
    const categoryIds = await categoryIdByName(cl);
    const categoryId = categoryIds.get(parsed.data.category ?? existing.category);
    if (!categoryId) throw badRequest('Unknown category.');
    const merged = { ...existing, ...parsed.data } as ApiCourse;
    const course: ApiCourse = {
      ...merged,
      id: existing.id,
      instructor: existing.instructor,
      instructorId: existing.instructorId,
      rating: existing.rating,
      ratingCount: existing.ratingCount,
      students: existing.students,
      rejection: '',
      status: parsed.data.status === 'draft' || parsed.data.status === 'pending' ? parsed.data.status : existing.status,
      lessons: parsed.data.lessons
        ? parsed.data.lessons.map((l, i) => ({ id: l.id || `${existing.id}-${i}`, title: l.title, content: l.content, video: l.video, image: l.image, duration: l.duration }))
        : existing.lessons,
      questions: parsed.data.questions ?? existing.questions,
      tags: parsed.data.tags && parsed.data.tags.length ? parsed.data.tags : existing.tags,
    };
    await writeCourseTree(cl, course, viewer.id, categoryId);
    const saved = await loadCourseById(cl, existing.id);
    res.json({ course: publicCourse(saved!, true) });
  } catch (error) {
    next(error);
  }
});

coursesRouter.delete('/:id', requireAuth, requireRole('instructor'), requireActive, async (req, res, next) => {
  try {
    const cl = await db();
    const viewer = req.user!;
    const existing = await loadCourseById(cl, param(req.params['id']));
    if (!existing) throw notFound('Course not found.');
    if (existing.instructorId !== viewer.id) throw forbidden('Only the course owner can delete it.');
    await deleteCourseTree(cl, existing.id);
    res.json({ ok: true });
  } catch (error) {
    next(error);
  }
});

coursesRouter.post('/:id/submit', requireAuth, requireRole('instructor'), requireActive, async (req, res, next) => {
  try {
    const cl = await db();
    const viewer = req.user!;
    const existing = await loadCourseById(cl, param(req.params['id']));
    if (!existing) throw notFound('Course not found.');
    if (existing.instructorId !== viewer.id) throw forbidden('Only the course owner can submit it.');
    await cl.execute({ sql: "UPDATE courses SET status = 'pending', rejection = '' WHERE id = ?", args: [existing.id] });
    const saved = await loadCourseById(cl, existing.id);
    res.json({ course: publicCourse(saved!, true) });
  } catch (error) {
    next(error);
  }
});

export const adminCoursesRouter = Router();

adminCoursesRouter.post('/:id/approve', requireAuth, requireRole('administrator'), requireActive, async (req, res, next) => {
  try {
    const cl = await db();
    const existing = await loadCourseById(cl, param(req.params['id']));
    if (!existing) throw notFound('Course not found.');
    await cl.execute({ sql: "UPDATE courses SET status = 'approved', rejection = '' WHERE id = ?", args: [existing.id] });
    const saved = await loadCourseById(cl, existing.id);
    res.json({ course: publicCourse(saved!, true) });
  } catch (error) {
    next(error);
  }
});

adminCoursesRouter.post('/:id/reject', requireAuth, requireRole('administrator'), requireActive, async (req, res, next) => {
  try {
    const cl = await db();
    const existing = await loadCourseById(cl, param(req.params['id']));
    if (!existing) throw notFound('Course not found.');
    const reason = typeof req.body?.reason === 'string' ? req.body.reason.trim() : '';
    if (!reason) throw badRequest('A rejection reason is required.');
    await cl.execute({ sql: "UPDATE courses SET status = 'rejected', rejection = ? WHERE id = ?", args: [reason, existing.id] });
    const saved = await loadCourseById(cl, existing.id);
    res.json({ course: publicCourse(saved!, true) });
  } catch (error) {
    next(error);
  }
});

export const lessonsRouter = Router();

lessonsRouter.patch('/:id/lessons/reorder', requireAuth, requireRole('instructor'), requireActive, async (req, res, next) => {
  try {
    const schema = z.object({ lessonIds: z.array(z.string().min(1)).min(1) });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) throw badRequest(parsed.error.issues[0]?.message ?? 'Invalid reorder payload.');
    const cl = await db();
    const viewer = req.user!;
    const existing = await loadCourseById(cl, param(req.params['id']));
    if (!existing) throw notFound('Course not found.');
    if (existing.instructorId !== viewer.id) throw forbidden('Only the course owner can reorder lessons.');
    const current = existing.lessons.map(l => l.id).sort().join(',');
    const requested = [...parsed.data.lessonIds].sort().join(',');
    if (current !== requested) throw badRequest('Lesson ids must match the course curriculum exactly.');
    // Two-pass update to avoid UNIQUE(course_id, position) violations when
    // swapping positions (e.g. 0↔2 would momentarily create duplicates).
    // Pass 1: shift all positions to a large safe range (n + 10000).
    const shiftUp: InStatement[] = parsed.data.lessonIds.map((lessonId, position) =>
      `UPDATE lessons SET position = ${position + 10000} WHERE id = ${sqlString(lessonId)} AND course_id = ${sqlString(existing.id)};`);
    // Pass 2: assign the final positions.
    const setFinal: InStatement[] = parsed.data.lessonIds.map((lessonId, position) =>
      `UPDATE lessons SET position = ${position} WHERE id = ${sqlString(lessonId)} AND course_id = ${sqlString(existing.id)};`);
    await cl.batch([...shiftUp, ...setFinal], 'write');
    const saved = await loadCourseById(cl, existing.id);
    res.json({ course: publicCourse(saved!, true) });
  } catch (error) {
    next(error);
  }
});
