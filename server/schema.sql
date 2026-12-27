/* LearnHub backend schema — SQLite dialect, executed by @libsql/client.
   Comment style: block comments only, so statement splitting on ";\n" is safe. */

PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  id            TEXT PRIMARY KEY,
  name          TEXT NOT NULL,
  email         TEXT NOT NULL UNIQUE COLLATE NOCASE,
  password_hash TEXT NOT NULL,
  role          TEXT NOT NULL CHECK(role IN ('student','instructor','administrator')),
  active        INTEGER NOT NULL DEFAULT 1,
  created_at    TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS categories (
  id   INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS courses (
  id            TEXT PRIMARY KEY,
  title         TEXT NOT NULL,
  description   TEXT NOT NULL,
  category_id   INTEGER NOT NULL REFERENCES categories(id),
  difficulty    TEXT NOT NULL,
  instructor_id TEXT NOT NULL REFERENCES users(id),
  image         TEXT NOT NULL DEFAULT '',
  rating        REAL NOT NULL DEFAULT 0,
  rating_count  INTEGER NOT NULL DEFAULT 0,
  students      INTEGER NOT NULL DEFAULT 0,
  duration      INTEGER NOT NULL,
  status        TEXT NOT NULL CHECK(status IN ('draft','pending','approved','rejected')) DEFAULT 'draft',
  rejection     TEXT NOT NULL DEFAULT '',
  passing       INTEGER NOT NULL DEFAULT 80,
  tags          TEXT NOT NULL DEFAULT '',
  created_at    TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS lessons (
  id        TEXT PRIMARY KEY,
  course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  position  INTEGER NOT NULL,
  title     TEXT NOT NULL,
  content   TEXT NOT NULL DEFAULT '',
  video     TEXT NOT NULL DEFAULT '',
  image     TEXT NOT NULL DEFAULT '',
  duration  INTEGER NOT NULL DEFAULT 10,
  UNIQUE(course_id, position)
);

CREATE TABLE IF NOT EXISTS lesson_completions (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id      TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lesson_id    TEXT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  completed_at TEXT DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, lesson_id)
);

CREATE TABLE IF NOT EXISTS enrollments (
  user_id     TEXT REFERENCES users(id) ON DELETE CASCADE,
  course_id   TEXT REFERENCES courses(id) ON DELETE CASCADE,
  enrolled_at TEXT DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(user_id, course_id)
);

CREATE TABLE IF NOT EXISTS ratings (
  user_id   TEXT REFERENCES users(id) ON DELETE CASCADE,
  course_id TEXT REFERENCES courses(id) ON DELETE CASCADE,
  rating    INTEGER NOT NULL CHECK(rating BETWEEN 1 AND 5),
  PRIMARY KEY(user_id, course_id)
);

CREATE TABLE IF NOT EXISTS favorites (
  user_id   TEXT REFERENCES users(id) ON DELETE CASCADE,
  course_id TEXT REFERENCES courses(id) ON DELETE CASCADE,
  PRIMARY KEY(user_id, course_id)
);

CREATE TABLE IF NOT EXISTS interactions (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id    TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_id  TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  weight     REAL NOT NULL,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS student_interests (
  user_id     TEXT REFERENCES users(id) ON DELETE CASCADE,
  category_id INTEGER REFERENCES categories(id),
  PRIMARY KEY(user_id, category_id)
);

CREATE TABLE IF NOT EXISTS quizzes (
  id        INTEGER PRIMARY KEY AUTOINCREMENT,
  course_id TEXT NOT NULL UNIQUE REFERENCES courses(id) ON DELETE CASCADE,
  passing   INTEGER NOT NULL DEFAULT 80
);

CREATE TABLE IF NOT EXISTS quiz_questions (
  id       INTEGER PRIMARY KEY AUTOINCREMENT,
  quiz_id  INTEGER NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
  position INTEGER NOT NULL,
  prompt   TEXT NOT NULL,
  options  TEXT NOT NULL,
  correct  INTEGER NOT NULL,
  UNIQUE(quiz_id, position)
);

CREATE TABLE IF NOT EXISTS quiz_attempts (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id      TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  quiz_id      INTEGER NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
  answers      TEXT NOT NULL,
  score        INTEGER NOT NULL,
  passed       INTEGER NOT NULL,
  attempted_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS student_notes (
  user_id    TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lesson_id  TEXT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  note       TEXT NOT NULL DEFAULT '',
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(user_id, lesson_id)
);

CREATE TABLE IF NOT EXISTS certificates (
  id         TEXT UNIQUE NOT NULL,
  user_id    TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_id  TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  score      INTEGER NOT NULL,
  issued_at  TEXT DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(user_id, course_id)
);

CREATE TABLE IF NOT EXISTS recommendation_logs (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id    TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_id  TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  score      REAL NOT NULL,
  method     TEXT NOT NULL,
  reason     TEXT NOT NULL,
  cf_score   REAL NOT NULL,
  cbf_score  REAL NOT NULL,
  created_at  TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS algorithm_settings (
  id         INTEGER PRIMARY KEY CHECK(id=1),
  cf_weight  REAL NOT NULL DEFAULT 0.6,
  cbf_weight REAL NOT NULL DEFAULT 0.4,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS ab_test_logs (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  variant         TEXT NOT NULL,
  precision_at_k  REAL NOT NULL,
  recall_at_k     REAL NOT NULL,
  f1              REAL NOT NULL,
  samples         INTEGER NOT NULL,
  run_at          TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_interactions_user   ON interactions(user_id);
CREATE INDEX IF NOT EXISTS idx_interactions_course ON interactions(course_id);
CREATE INDEX IF NOT EXISTS idx_completions_user    ON lesson_completions(user_id);
CREATE INDEX IF NOT EXISTS idx_enrollments_user    ON enrollments(user_id);
CREATE INDEX IF NOT EXISTS idx_favorites_user      ON favorites(user_id);
CREATE INDEX IF NOT EXISTS idx_ratings_user        ON ratings(user_id);
