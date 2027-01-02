import { createClient, type Client, type InStatement } from '@libsql/client/http';
import { hashPassword } from './auth';
import {
  portCategories, portCourses, portUsers, portInteractions,
  portEnrolled, portCompleted, portFavorites,
} from './port-seed';

// Schema embedded as a constant so the bundle works without file I/O
// (Vercel serverless functions can't read files relative to __dirname at runtime).
const SCHEMA_SQL = `
PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE COLLATE NOCASE, password_hash TEXT NOT NULL, role TEXT NOT NULL CHECK(role IN ('student','instructor','administrator')), active INTEGER NOT NULL DEFAULT 1, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS categories (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL UNIQUE);
CREATE TABLE IF NOT EXISTS courses (id TEXT PRIMARY KEY, title TEXT NOT NULL, description TEXT NOT NULL, category_id INTEGER NOT NULL REFERENCES categories(id), difficulty TEXT NOT NULL, instructor_id TEXT NOT NULL REFERENCES users(id), image TEXT NOT NULL DEFAULT '', rating REAL NOT NULL DEFAULT 0, rating_count INTEGER NOT NULL DEFAULT 0, students INTEGER NOT NULL DEFAULT 0, duration INTEGER NOT NULL, status TEXT NOT NULL CHECK(status IN ('draft','pending','approved','rejected')) DEFAULT 'draft', rejection TEXT NOT NULL DEFAULT '', passing INTEGER NOT NULL DEFAULT 80, tags TEXT NOT NULL DEFAULT '', created_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS lessons (id TEXT PRIMARY KEY, course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE, position INTEGER NOT NULL, title TEXT NOT NULL, content TEXT NOT NULL DEFAULT '', video TEXT NOT NULL DEFAULT '', image TEXT NOT NULL DEFAULT '', duration INTEGER NOT NULL DEFAULT 10, UNIQUE(course_id, position));
CREATE TABLE IF NOT EXISTS lesson_completions (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, lesson_id TEXT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE, completed_at TEXT DEFAULT CURRENT_TIMESTAMP, UNIQUE(user_id, lesson_id));
CREATE TABLE IF NOT EXISTS enrollments (user_id TEXT REFERENCES users(id) ON DELETE CASCADE, course_id TEXT REFERENCES courses(id) ON DELETE CASCADE, enrolled_at TEXT DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY(user_id, course_id));
CREATE TABLE IF NOT EXISTS ratings (user_id TEXT REFERENCES users(id) ON DELETE CASCADE, course_id TEXT REFERENCES courses(id) ON DELETE CASCADE, rating INTEGER NOT NULL CHECK(rating BETWEEN 1 AND 5), PRIMARY KEY(user_id, course_id));
CREATE TABLE IF NOT EXISTS favorites (user_id TEXT REFERENCES users(id) ON DELETE CASCADE, course_id TEXT REFERENCES courses(id) ON DELETE CASCADE, PRIMARY KEY(user_id, course_id));
CREATE TABLE IF NOT EXISTS interactions (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE, weight REAL NOT NULL, created_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS student_interests (user_id TEXT REFERENCES users(id) ON DELETE CASCADE, category_id INTEGER REFERENCES categories(id), PRIMARY KEY(user_id, category_id));
CREATE TABLE IF NOT EXISTS quizzes (id INTEGER PRIMARY KEY AUTOINCREMENT, course_id TEXT NOT NULL UNIQUE REFERENCES courses(id) ON DELETE CASCADE, passing INTEGER NOT NULL DEFAULT 80);
CREATE TABLE IF NOT EXISTS quiz_questions (id INTEGER PRIMARY KEY AUTOINCREMENT, quiz_id INTEGER NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE, position INTEGER NOT NULL, prompt TEXT NOT NULL, options TEXT NOT NULL, correct INTEGER NOT NULL, UNIQUE(quiz_id, position));
CREATE TABLE IF NOT EXISTS quiz_attempts (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, quiz_id INTEGER NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE, answers TEXT NOT NULL, score INTEGER NOT NULL, passed INTEGER NOT NULL, attempted_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS student_notes (user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, lesson_id TEXT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE, note TEXT NOT NULL DEFAULT '', updated_at TEXT DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY(user_id, lesson_id));
CREATE TABLE IF NOT EXISTS certificates (id TEXT UNIQUE NOT NULL, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE, score INTEGER NOT NULL, issued_at TEXT DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY(user_id, course_id));
CREATE TABLE IF NOT EXISTS recommendation_logs (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE, score REAL NOT NULL, method TEXT NOT NULL, reason TEXT NOT NULL, cf_score REAL NOT NULL, cbf_score REAL NOT NULL, created_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS algorithm_settings (id INTEGER PRIMARY KEY CHECK(id=1), cf_weight REAL NOT NULL DEFAULT 0.6, cbf_weight REAL NOT NULL DEFAULT 0.4, updated_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS ab_test_logs (id INTEGER PRIMARY KEY AUTOINCREMENT, variant TEXT NOT NULL, precision_at_k REAL NOT NULL, recall_at_k REAL NOT NULL, f1 REAL NOT NULL, samples INTEGER NOT NULL, run_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_interactions_user   ON interactions(user_id);
CREATE INDEX IF NOT EXISTS idx_interactions_course ON interactions(course_id);
CREATE INDEX IF NOT EXISTS idx_completions_user    ON lesson_completions(user_id);
CREATE INDEX IF NOT EXISTS idx_enrollments_user    ON enrollments(user_id);
CREATE INDEX IF NOT EXISTS idx_favorites_user      ON favorites(user_id);
CREATE INDEX IF NOT EXISTS idx_ratings_user        ON ratings(user_id);
`.trim();

let client: Client | null = null;
let initPromise: Promise<void> | null = null;

export function defaultClient(): Client {
  const url = process.env['TURSO_DATABASE_URL'] ?? 'file:./learnhub.db';
  const authToken = process.env['TURSO_AUTH_TOKEN'];
  // The HTTP transport works without native binaries — required on Vercel serverless.
  // For local dev with a file: URL, authToken will be undefined and the HTTP client
  // gracefully falls back to the embedded libsql engine.
  return createClient({ url, authToken });
}

export function sqlString(value: string | number | null): string {
  if (value === null) return 'NULL';
  return `'${String(value).replace(/'/g, "''")}'`;
}

/** Executes the schema DDL (idempotent) and enables FK enforcement. */
export async function initSchema(cl: Client): Promise<void> {
  const statements = SCHEMA_SQL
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
