import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { createClient, type Client, type InStatement } from '@libsql/client';
import { hashPassword } from './auth';
import {
  portCategories, portCourses, portUsers, portInteractions,
  portEnrolled, portCompleted, portFavorites,
} from './port-seed';

const here = path.dirname(fileURLToPath(import.meta.url));
const SCHEMA_PATH = path.resolve(here, '../schema.sql');

let client: Client | null = null;
let initPromise: Promise<void> | null = null;

export function defaultClient(): Client {
  const url = process.env['TURSO_DATABASE_URL'] ?? 'file:./learnhub.db';
  const authToken = process.env['TURSO_AUTH_TOKEN'];
  return authToken
    ? createClient({ url, authToken })
    : createClient({ url });
}

export function sqlString(value: string | number | null): string {
  if (value === null) return 'NULL';
  return `'${String(value).replace(/'/g, "''")}'`;
}

/** Executes schema.sql (idempotent DDL) and enables FK enforcement. */
export async function initSchema(cl: Client): Promise<void> {
  const raw = readFileSync(SCHEMA_PATH, 'utf8');
  const statements = raw
    .split(/;\s*\n/)
    .map(chunk => chunk.replace(/\/\*[^]*?\*\//g, '').trim())
    .filter(chunk => chunk.length > 0)
    .map(chunk => `${chunk};`) as InStatement[];
  await cl.batch(statements, 'write');
  try {
    await cl.execute('PRAGMA foreign_keys = ON;');
  } catch {
    // Remote Turso may reject client PRAGMAs; enforcement stays server-side there.
  }
}

async function categoryIdMap(cl: Client): Promise<Map<string, number>> {
  const result = await cl.execute('SELECT id, name FROM categories;');
  const map = new Map<string, number>();
  for (const row of result.rows) map.set(String(row.name), Number(row.id));
  return map;
}

/** Mirrors the frontend seeds. Safe to run repeatedly: it is a no-op once users exist. */
export async function runSeed(cl: Client): Promise<void> {
  const existing = await cl.execute('SELECT COUNT(*) AS n FROM users;');
  if (Number(existing.rows[0]?.n ?? 0) > 0) return;

  const passwordCache = new Map<string, string>();
  async function hashFor(plain: string): Promise<string> {
    const cached = passwordCache.get(plain);
    if (cached) return cached;
    const hashed = await hashPassword(plain);
    passwordCache.set(plain, hashed);
    return hashed;
  }

  const stmts: InStatement[] = [];

  portCategories.forEach((name, index) => {
    stmts.push(`INSERT INTO categories (id, name) VALUES (${index + 1}, ${sqlString(name)});`);
  });
  const categoryIds = new Map<string, number>(portCategories.map((name, i) => [name, i + 1]));

  for (const u of portUsers) {
    const hash = await hashFor(u.passwordKey);
    stmts.push(
      `INSERT INTO users (id, name, email, password_hash, role, active) VALUES (` +
      `${sqlString(u.id)}, ${sqlString(u.name)}, ${sqlString(u.email)}, ${sqlString(hash)}, ` +
      `${sqlString(u.role)}, ${u.active ? 1 : 0});`,
    );
    u.interests.forEach(interest => {
      const categoryId = categoryIds.get(interest);
      if (categoryId) {
        stmts.push(
          `INSERT OR IGNORE INTO student_interests (user_id, category_id) VALUES (${sqlString(u.id)}, ${categoryId});`,
        );
      }
    });
  }

  portCourses.forEach(c => {
    const categoryId = categoryIds.get(c.category) ?? 1;
    stmts.push(
      `INSERT INTO courses (id, title, description, category_id, difficulty, instructor_id, image, rating, rating_count, students, duration, status, rejection, passing, tags) VALUES (` +
      `${sqlString(c.id)}, ${sqlString(c.title)}, ${sqlString(c.description)}, ${categoryId}, ${sqlString(c.difficulty)}, ` +
      `${sqlString(c.instructorId)}, ${sqlString(c.image)}, ${c.rating}, 0, ${c.students}, ${c.duration}, 'approved', '', ${c.passing}, ` +
      `${sqlString(c.tags.join(','))});`,
    );
    c.lessons.forEach((lesson, position) => {
      stmts.push(
        `INSERT INTO lessons (id, course_id, position, title, content, video, image, duration) VALUES (` +
        `${sqlString(lesson.id)}, ${sqlString(c.id)}, ${position}, ${sqlString(lesson.title)}, ${sqlString(lesson.content)}, ` +
        `${sqlString(lesson.video)}, ${sqlString(lesson.image)}, ${lesson.duration});`,
      );
    });
    stmts.push(`INSERT INTO quizzes (course_id, passing) VALUES (${sqlString(c.id)}, ${c.passing});`);
    c.questions.forEach((question, position) => {
      stmts.push(
        `INSERT INTO quiz_questions (quiz_id, position, prompt, options, correct) VALUES (` +
        `(SELECT id FROM quizzes WHERE course_id = ${sqlString(c.id)}), ${position}, ${sqlString(question.prompt)}, ` +
        `${sqlString(JSON.stringify(question.options))}, ${question.correct});`,
      );
    });
    stmts.push(`UPDATE courses SET created_at = CURRENT_TIMESTAMP WHERE id = ${sqlString(c.id)};`);
  });

  portInteractions.forEach(x => {
    stmts.push(
      `INSERT INTO interactions (user_id, course_id, weight) VALUES (${sqlString(x.userId)}, ${sqlString(x.courseId)}, ${x.weight});`,
    );
  });

  portEnrolled.forEach(courseId => {
    stmts.push(`INSERT OR IGNORE INTO enrollments (user_id, course_id) VALUES ('student', ${sqlString(courseId)});`);
  });
  portCompleted.forEach(lessonId => {
    stmts.push(`INSERT OR IGNORE INTO lesson_completions (user_id, lesson_id) VALUES ('student', ${sqlString(lessonId)});`);
  });
  portFavorites.forEach(courseId => {
    stmts.push(`INSERT OR IGNORE INTO favorites (user_id, course_id) VALUES ('student', ${sqlString(courseId)});`);
  });

  stmts.push('INSERT OR IGNORE INTO algorithm_settings (id, cf_weight, cbf_weight) VALUES (1, 0.6, 0.4);');

  for (let i = 0; i < stmts.length; i += 200) {
    await cl.batch(stmts.slice(i, i + 200), 'write');
  }
}

/** Resolves the active client, creating + initializing the default one lazily. */
export async function db(): Promise<Client> {
  if (!client) client = defaultClient();
  if (!initPromise) initPromise = initSchema(client).then(() => runSeed(client!));
  await initPromise;
  return client;
}

/** Swaps in a preconfigured client (tests use an in-memory database). */
export async function useClient(cl: Client): Promise<Client> {
  client = cl;
  initPromise = initSchema(cl).then(() => runSeed(cl));
  await initPromise;
  return cl;
}

export async function closeClient(): Promise<void> {
  if (client) {
    try { await client.close(); } catch { /* ignore */ }
  }
  client = null;
  initPromise = null;
}

// ─── Shared row helpers ────────────────────────────────────────────────────────
export interface UserRow {
  id: string; name: string; email: string; password_hash: string;
  role: string; active: number;
}

export async function findUserById(cl: Client, id: string): Promise<UserRow | null> {
  const result = await cl.execute({ sql: 'SELECT id, name, email, password_hash, role, active FROM users WHERE id = ?', args: [id] });
  return (result.rows[0] as unknown as UserRow | undefined) ?? null;
}

export async function findUserByEmail(cl: Client, email: string): Promise<UserRow | null> {
  const result = await cl.execute({ sql: 'SELECT id, name, email, password_hash, role, active FROM users WHERE email = ? COLLATE NOCASE', args: [email.trim()] });
  return (result.rows[0] as unknown as UserRow | undefined) ?? null;
}

export async function userInterests(cl: Client, userId: string): Promise<string[]> {
  const result = await cl.execute({
    sql: 'SELECT c.name AS name FROM student_interests si JOIN categories c ON c.id = si.category_id WHERE si.user_id = ? ORDER BY c.id',
    args: [userId],
  });
  return result.rows.map(row => String(row.name));
}

export async function categoryIdByName(cl: Client): Promise<Map<string, number>> {
  return categoryIdMap(cl);
}

export async function categoryNameById(cl: Client): Promise<Map<number, string>> {
  const map = await categoryIdMap(cl);
  const inverted = new Map<number, string>();
  map.forEach((id, name) => inverted.set(id, name));
  return inverted;
}

export async function recordInteraction(cl: Client, userId: string, courseId: string, weight: number): Promise<void> {
  await cl.execute({ sql: 'INSERT INTO interactions (user_id, course_id, weight) VALUES (?, ?, ?)', args: [userId, courseId, weight] });
}
