import type { Client, InStatement } from '@libsql/client';
import { sqlString } from './db';
import type { RecCourse, RecInteraction, RecUser } from './recommendations';

// ─── API shapes (mirrors the frontend Course/Lesson/Question types) ────────────
export type ApiLesson = { id: string; title: string; content: string; video: string; image: string; duration: number };
export type ApiQuestion = { prompt: string; options: string[]; correct: number };
export type ApiCourseStatus = 'draft' | 'pending' | 'approved' | 'rejected';
export type ApiCourse = {
  id: string; title: string; description: string; category: string; tags: string[];
  difficulty: string; instructor: string; instructorId: string; image: string;
  rating: number; ratingCount: number; students: number; duration: number;
  status: ApiCourseStatus; rejection: string; lessons: ApiLesson[]; questions: ApiQuestion[]; passing: number;
};

interface CourseRow {
  id: string; title: string; description: string; category: string; difficulty: string;
  instructor_id: string; instructor: string; image: string; rating: number; rating_count: number;
  students: number; duration: number; status: string; rejection: string; passing: number; tags: string;
}

const COURSE_SELECT = `
  SELECT c.id, c.title, c.description, cat.name AS category, c.difficulty, c.instructor_id,
         u.name AS instructor, c.image, c.rating, c.rating_count, c.students, c.duration,
         c.status, c.rejection, c.passing, c.tags
  FROM courses c
  JOIN categories cat ON cat.id = c.category_id
  JOIN users u ON u.id = c.instructor_id
`;

function toCourse(row: Record<string, unknown>): ApiCourse {
  return {
    id: String(row.id),
    title: String(row.title),
    description: String(row.description),
    category: String(row.category),
    tags: String(row.tags ?? '').split(',').map(t => t.trim()).filter(t => t.length > 0),
    difficulty: String(row.difficulty),
    instructor: String(row.instructor),
    instructorId: String(row.instructor_id),
    image: String(row.image ?? ''),
    rating: Number(row.rating),
    ratingCount: Number(row.rating_count ?? 0),
    students: Number(row.students ?? 0),
    duration: Number(row.duration ?? 0),
    status: String(row.status) as ApiCourseStatus,
    rejection: String(row.rejection ?? ''),
    passing: Number(row.passing ?? 80),
    lessons: [],
    questions: [],
  };
}

async function attachContent(cl: Client, courses: ApiCourse[]): Promise<ApiCourse[]> {
  if (courses.length === 0) return courses;
  const ids = courses.map(c => c.id);
  const placeholders = ids.map(() => '?').join(',');
  const lessons = await cl.execute({
    sql: `SELECT id, course_id, position, title, content, video, image, duration FROM lessons WHERE course_id IN (${placeholders}) ORDER BY course_id, position`,
    args: ids,
  });
  const questions = await cl.execute({
    sql: `SELECT qq.prompt, qq.options, qq.correct, q.course_id AS course_id, qq.position
          FROM quiz_questions qq JOIN quizzes q ON q.id = qq.quiz_id
          WHERE q.course_id IN (${placeholders}) ORDER BY q.course_id, qq.position`,
    args: ids,
  });
  const lessonsByCourse = new Map<string, ApiLesson[]>();
  for (const row of lessons.rows) {
    const list = lessonsByCourse.get(String(row.course_id)) ?? [];
    list.push({
      id: String(row.id),
      title: String(row.title),
      content: String(row.content ?? ''),
      video: String(row.video ?? ''),
      image: String(row.image ?? ''),
      duration: Number(row.duration ?? 10),
    });
    lessonsByCourse.set(String(row.course_id), list);
  }
  const questionsByCourse = new Map<string, ApiQuestion[]>();
  for (const row of questions.rows) {
    const list = questionsByCourse.get(String(row.course_id)) ?? [];
    let options: string[] = [];
    try { options = JSON.parse(String(row.options ?? '[]')) as string[]; } catch { options = []; }
    list.push({ prompt: String(row.prompt), options, correct: Number(row.correct ?? 0) });
    questionsByCourse.set(String(row.course_id), list);
  }
  return courses.map(c => ({
    ...c,
    lessons: lessonsByCourse.get(c.id) ?? [],
    questions: questionsByCourse.get(c.id) ?? [],
  }));
}

export async function loadApprovedCourses(cl: Client): Promise<ApiCourse[]> {
  const result = await cl.execute(`${COURSE_SELECT} WHERE c.status = 'approved' ORDER BY c.rowid`);
  return attachContent(cl, result.rows.map(row => toCourse(row as Record<string, unknown>)));
}

export async function loadAllCourses(cl: Client): Promise<ApiCourse[]> {
  const result = await cl.execute(`${COURSE_SELECT} ORDER BY c.rowid`);
  return attachContent(cl, result.rows.map(row => toCourse(row as Record<string, unknown>)));
}

export async function loadCoursesByInstructor(cl: Client, instructorId: string): Promise<ApiCourse[]> {
  const result = await cl.execute({ sql: `${COURSE_SELECT} WHERE c.instructor_id = ? ORDER BY c.rowid`, args: [instructorId] });
  return attachContent(cl, result.rows.map(row => toCourse(row as Record<string, unknown>)));
}

export async function loadCourseById(cl: Client, id: string): Promise<ApiCourse | null> {
  const result = await cl.execute({ sql: `${COURSE_SELECT} WHERE c.id = ?`, args: [id] });
  const row = result.rows[0];
  if (!row) return null;
  const [course] = await attachContent(cl, [toCourse(row as Record<string, unknown>)]);
  return course ?? null;
}

/** Client-facing course payload; hides correct-answer indices unless allowed. */
export function publicCourse(course: ApiCourse, revealCorrect: boolean): ApiCourse {
  return {
    ...course,
    questions: course.questions.map(q => ({ ...q, correct: revealCorrect ? q.correct : 0 })),
  };
}

// ─── Course writes (course + lessons + quiz atomically) ────────────────────────
export async function writeCourseTree(
  cl: Client,
  course: ApiCourse,
  instructorId: string,
  categoryId: number,
): Promise<void> {
  const stmts: InStatement[] = [
    `INSERT INTO courses (id, title, description, category_id, difficulty, instructor_id, image, rating, rating_count, students, duration, status, rejection, passing, tags) VALUES (` +
    `${sqlString(course.id)}, ${sqlString(course.title)}, ${sqlString(course.description)}, ${categoryId}, ${sqlString(course.difficulty)}, ` +
    `${sqlString(instructorId)}, ${sqlString(course.image)}, ${course.rating}, ${course.ratingCount}, ${course.students}, ${course.duration}, ` +
    `${sqlString(course.status)}, ${sqlString(course.rejection)}, ${course.passing}, ${sqlString(course.tags.join(','))}) ` +
    `ON CONFLICT(id) DO UPDATE SET title = excluded.title, description = excluded.description, category_id = excluded.category_id, ` +
    `difficulty = excluded.difficulty, instructor_id = excluded.instructor_id, image = excluded.image, rating = excluded.rating, ` +
    `rating_count = excluded.rating_count, students = excluded.students, duration = excluded.duration, status = excluded.status, ` +
    `rejection = excluded.rejection, passing = excluded.passing, tags = excluded.tags;`,
    // Delete lessons and quizzes first to avoid UNIQUE(course_id, position) conflicts during reinsert.
    `DELETE FROM quiz_questions WHERE quiz_id IN (SELECT id FROM quizzes WHERE course_id = ${sqlString(course.id)});`,
    `DELETE FROM quizzes WHERE course_id = ${sqlString(course.id)};`,
    `DELETE FROM lessons WHERE course_id = ${sqlString(course.id)};`,
  ];
  course.lessons.forEach((lesson, position) => {
    stmts.push(
      `INSERT INTO lessons (id, course_id, position, title, content, video, image, duration) VALUES (` +
      `${sqlString(lesson.id)}, ${sqlString(course.id)}, ${position}, ${sqlString(lesson.title)}, ${sqlString(lesson.content)}, ` +
      `${sqlString(lesson.video)}, ${sqlString(lesson.image)}, ${lesson.duration});`,
    );
  });
  stmts.push(`INSERT INTO quizzes (course_id, passing) VALUES (${sqlString(course.id)}, ${course.passing});`);
  course.questions.forEach((question, position) => {
    stmts.push(
      `INSERT INTO quiz_questions (quiz_id, position, prompt, options, correct) VALUES (` +
      `(SELECT id FROM quizzes WHERE course_id = ${sqlString(course.id)}), ${position}, ${sqlString(question.prompt)}, ` +
      `${sqlString(JSON.stringify(question.options))}, ${question.correct});`,
    );
  });
  await cl.batch(stmts, 'write');
}

export async function deleteCourseTree(cl: Client, courseId: string): Promise<void> {
  await cl.batch([`DELETE FROM courses WHERE id = ${sqlString(courseId)};`] as InStatement[], 'write');
}

export async function recomputeRating(cl: Client, courseId: string): Promise<{ rating: number; ratingCount: number }> {
  const result = await cl.execute({
    sql: 'SELECT COALESCE(AVG(rating), 0) AS avg, COUNT(*) AS n FROM ratings WHERE course_id = ?',
    args: [courseId],
  });
  const row = result.rows[0];
  const ratingCount = Number(row?.n ?? 0);
  const rating = ratingCount > 0 ? Number(row?.avg ?? 0) : await baseRating(cl, courseId);
  await cl.execute({ sql: 'UPDATE courses SET rating = ?, rating_count = ? WHERE id = ?', args: [rating, ratingCount, courseId] });
  return { rating, ratingCount };
}

async function baseRating(cl: Client, courseId: string): Promise<number> {
  const result = await cl.execute({ sql: 'SELECT rating FROM courses WHERE id = ?', args: [courseId] });
  return Number(result.rows[0]?.rating ?? 0);
}

// ─── Recommendation engine inputs ──────────────────────────────────────────────
export async function engineUsers(cl: Client): Promise<RecUser[]> {
  const rows = await cl.execute('SELECT id, role, active FROM users;');
  const interests = await cl.execute(`
    SELECT si.user_id AS user_id, c.name AS name FROM student_interests si JOIN categories c ON c.id = si.category_id ORDER BY c.id`);
  const byUser = new Map<string, string[]>();
  for (const row of interests.rows) {
    const list = byUser.get(String(row.user_id)) ?? [];
    list.push(String(row.name));
    byUser.set(String(row.user_id), list);
  }
  return rows.rows.map(row => ({
    id: String(row.id),
    role: String(row.role),
    active: Number(row.active) === 1,
    interests: byUser.get(String(row.id)) ?? [],
  }));
}

export async function engineCourses(cl: Client): Promise<RecCourse[]> {
  const rows = await cl.execute(`
    SELECT c.id, cat.name AS category, c.tags AS tags, c.status AS status, c.students AS students, c.rating AS rating
    FROM courses c JOIN categories cat ON cat.id = c.category_id`);
  return rows.rows.map(row => ({
    id: String(row.id),
    category: String(row.category),
    tags: String(row.tags ?? '').split(',').map(t => t.trim()).filter(t => t.length > 0),
    status: String(row.status),
    students: Number(row.students ?? 0),
    rating: Number(row.rating ?? 0),
  }));
}

export async function engineInteractions(cl: Client): Promise<RecInteraction[]> {
  const rows = await cl.execute('SELECT user_id, course_id, weight FROM interactions;');
  return rows.rows.map(row => ({
    userId: String(row.user_id),
    courseId: String(row.course_id),
    weight: Number(row.weight),
  }));
}

export async function engineDataset(cl: Client) {
  const [users, courses, interactions] = await Promise.all([engineUsers(cl), engineCourses(cl), engineInteractions(cl)]);
  return { users, courses, interactions };
}

// ─── Weights ───────────────────────────────────────────────────────────────────
export async function readWeights(cl: Client): Promise<{ cf: number; cbf: number }> {
  await cl.execute('INSERT OR IGNORE INTO algorithm_settings (id, cf_weight, cbf_weight) VALUES (1, 0.6, 0.4);');
  const result = await cl.execute('SELECT cf_weight, cbf_weight FROM algorithm_settings WHERE id = 1;');
  const row = result.rows[0];
  return { cf: Number(row?.cf_weight ?? 0.6), cbf: Number(row?.cbf_weight ?? 0.4) };
}

export async function writeWeights(cl: Client, cf: number, cbf: number): Promise<void> {
  await cl.execute({ sql: 'UPDATE algorithm_settings SET cf_weight = ?, cbf_weight = ?, updated_at = CURRENT_TIMESTAMP WHERE id = 1', args: [cf, cbf] });
}

// ─── Certificates ───────────────────────────────────────────────────────────────
export function certificateCode(userId: string, courseId: string): string {
  return `LH-${userId}-${courseId}`.toUpperCase();
}

export async function maybeIssueCertificate(cl: Client, userId: string, courseId: string): Promise<string | null> {
  const lessons = await cl.execute({
    sql: 'SELECT id FROM lessons WHERE course_id = ? ORDER BY position',
    args: [courseId],
  });
  const lessonIds = lessons.rows.map(row => String(row.id));
  if (lessonIds.length === 0) return null;
  const completions = await cl.execute({
    sql: `SELECT lesson_id FROM lesson_completions WHERE user_id = ? AND lesson_id IN (${lessonIds.map(() => '?').join(',')})`,
    args: [userId, ...lessonIds],
  });
  const completed = completions.rows.map(row => String(row.lesson_id));
  const attempt = await cl.execute({
    sql: `SELECT MAX(a.score) AS best FROM quiz_attempts a JOIN quizzes q ON q.id = a.quiz_id WHERE a.user_id = ? AND q.course_id = ?`,
    args: [userId, courseId],
  });
  const passing = await cl.execute({ sql: 'SELECT passing FROM quizzes WHERE course_id = ?', args: [courseId] });
  const coursePassing = Number(passing.rows[0]?.passing ?? 80);
  const score = Number(attempt.rows[0]?.best ?? -1);
  if (score < 0 || score < coursePassing) return null;
  if (!lessonIds.every(id => completed.includes(id))) return null;
  const code = certificateCode(userId, courseId);
  await cl.execute({
    sql: 'INSERT OR IGNORE INTO certificates (id, user_id, course_id, score) VALUES (?, ?, ?, ?)',
    args: [code, userId, courseId, score],
  });
  return code;
}
