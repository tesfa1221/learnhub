import { app } from './index';
import { db } from './db';

const PORT = Number(process.env['PORT'] ?? 4000);

async function main() {
  await db(); // initialize schema + seed before accepting traffic
  app.listen(PORT, () => {
    console.log(`[learnhub] API listening on http://localhost:${PORT}`);
  });
}

void main();
