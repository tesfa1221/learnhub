/* Standalone idempotent seed entry. Safe to run repeatedly. */
import { closeClient, db } from './src/db';

async function main() {
  const cl = await db();
  const users = await cl.execute('SELECT COUNT(*) AS n FROM users;');
  const courses = await cl.execute('SELECT COUNT(*) AS n FROM courses;');
  console.log(`[learnhub] seed complete — users: ${Number(users.rows[0]?.n ?? 0)}, courses: ${Number(courses.rows[0]?.n ?? 0)}`);
  await closeClient();
}

void main();
