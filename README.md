# LearnHub

A full-stack online learning platform with a hybrid recommendation engine, role-based dashboards, and a production-ready Express/libSQL backend.

---

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React 19 · TanStack Start · TanStack Router · Tailwind CSS v4 |
| Backend | Node.js · Express 5 · libSQL (`@libsql/client`) |
| Database | SQLite (local) · Turso (production) |
| Auth | JWT (jsonwebtoken) · bcryptjs |
| Recommendations | Pure TypeScript hybrid CF + CBF engine |
| Deployment | Vercel (SSR frontend + serverless API) |
| Tests | Vitest · Supertest — 146 tests |

---

## Local development

### 1. Install dependencies

```bash
npm install
```

### 2. Start the frontend dev server (port 8080)

```bash
npm run dev
```

This runs in **client-only mode** — all data lives in `localStorage`. No backend is needed.

### 3. Start the backend API (port 4000)

```bash
npm run server:dev
```

The server creates `learnhub.db` on first run and seeds it automatically with 41 demo users, 50 courses, and all interaction data.

### 4. Connect the frontend to the backend

```bash
# .env.local
VITE_API_BASE=http://localhost:4000
```

Restart `npm run dev` after adding the env var. The frontend switches from localStorage to the real API.

### 5. Run all tests

```bash
npm test
# 146 tests: 10 test files, 0 TypeScript errors
```

---

## Demo credentials

| Role | Email | Password |
|---|---|---|
| Student | `alex@learnhub.demo` | `student123` |
| Instructor | `sarah@learnhub.demo` | `instructor123` |
| Administrator | `jordan@learnhub.demo` | `admin123` |

---

## Deploy to Vercel

### Prerequisites

1. **Turso database** — create a free database at [turso.tech](https://turso.tech):
   ```bash
   turso db create learnhub
   turso db show learnhub   # → TURSO_DATABASE_URL
   turso db tokens create learnhub  # → TURSO_AUTH_TOKEN
   ```

2. **JWT secret**:
   ```bash
   openssl rand -hex 32
   ```

3. **(Optional) S3-compatible storage** for file uploads — Cloudflare R2 is recommended.

### Deploy

```bash
# Install Vercel CLI
npm i -g vercel

# From the project root:
vercel

# Follow the prompts, then set environment variables:
vercel env add TURSO_DATABASE_URL
vercel env add TURSO_AUTH_TOKEN
vercel env add JWT_SECRET
vercel env add VITE_API_BASE   # your production URL, e.g. https://your-app.vercel.app

# Optional file uploads:
vercel env add S3_BUCKET
vercel env add S3_REGION
vercel env add S3_ENDPOINT
vercel env add S3_ACCESS_KEY_ID
vercel env add S3_SECRET_ACCESS_KEY

# Deploy to production:
vercel --prod
```

### Environment variables reference

| Variable | Required | Description |
|---|---|---|
| `TURSO_DATABASE_URL` | Yes | `libsql://your-db.turso.io` |
| `TURSO_AUTH_TOKEN` | Yes | Turso auth token |
| `JWT_SECRET` | Yes | Random 32+ char string — never commit this |
| `VITE_API_BASE` | Yes (prod) | Full URL of your Vercel deployment, e.g. `https://learnhub.vercel.app` |
| `S3_BUCKET` | No | S3 bucket name for uploads |
| `S3_REGION` | No | e.g. `auto` for Cloudflare R2 |
| `S3_ENDPOINT` | No | S3-compatible endpoint URL |
| `S3_ACCESS_KEY_ID` | No | S3 access key |
| `S3_SECRET_ACCESS_KEY` | No | S3 secret key |

> **Without `S3_*` variables** the upload endpoint returns `501 storage-not-configured`. Instructor image/video uploads fall back to session-only object URLs in the browser.

---

## Project structure

```
learnhub/
├── api/
│   └── [...path].ts          # Vercel serverless function — Express API catch-all
├── server/
│   ├── schema.sql             # 18-table SQLite schema
│   ├── seed.ts                # Idempotent data seed
│   └── src/
│       ├── index.ts           # Express app factory (exported for tests + Vercel)
│       ├── main.ts            # listen() for local dev only
│       ├── db.ts              # libSQL client + schema init + seed runner
│       ├── auth.ts            # bcryptjs + JWT + Express middleware
│       ├── repo.ts            # DB query helpers
│       ├── recommendations.ts # Ported hybrid CF+CBF engine
│       ├── evaluate.ts        # Leave-one-out evaluation (6 variants)
│       └── routes/            # One file per resource
├── src/
│   ├── components/learnhub/   # Store, shared UI, dashboard, charts
│   ├── lib/
│   │   ├── learnhub-data.ts   # Types, seed data, images
│   │   ├── learnhub-api.ts    # Typed REST client
│   │   ├── api-mode.ts        # VITE_API_BASE flag
│   │   └── recommendations.ts # Client-side engine (pure TS)
│   └── routes/                # TanStack file-based routes
├── .env.example               # All environment variables documented
├── vercel.json                # Vercel deployment config
└── vitest.config.ts           # Test config (jsdom for client, node for server)
```

---

## API endpoints

All endpoints are under `/api/`.

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/auth/register` | — | Register (student/instructor) |
| POST | `/auth/login` | — | Login, returns JWT |
| GET | `/auth/me` | Bearer | Current user + interests |
| PATCH | `/auth/profile` | Bearer | Update name/email |
| PATCH | `/auth/password` | Bearer | Change password |
| DELETE | `/auth/account` | Bearer | Delete account |
| GET | `/courses` | Optional | Catalogue (approved only by default) |
| GET | `/courses/:id` | Optional | Course detail |
| POST | `/courses` | Instructor | Create course |
| PATCH | `/courses/:id` | Instructor | Update course |
| DELETE | `/courses/:id` | Instructor | Delete course |
| POST | `/courses/:id/submit` | Instructor | Submit for review |
| POST | `/admin/courses/:id/approve` | Admin | Approve |
| POST | `/admin/courses/:id/reject` | Admin | Reject with reason |
| POST | `/enrollments/:courseId` | Student | Enroll |
| GET | `/enrollments/me` | Student | My enrollments + scores |
| GET | `/enrollments/me/:courseId/progress` | Student | Lesson progress |
| POST | `/completions/:lessonId` | Student | Mark lesson complete |
| GET | `/favorites/me` | Student | My favorites |
| POST | `/favorites/:courseId` | Student | Toggle favorite |
| POST | `/ratings/:courseId` | Student | Rate 1–5 |
| GET | `/notes/me/:lessonId` | Bearer | Get note |
| PUT | `/notes/me/:lessonId` | Bearer | Save note |
| GET | `/courses/:id/quiz` | Student | Quiz questions (no answers) |
| POST | `/courses/:id/quiz` | Student | Submit answers, get score |
| GET | `/certificates/me` | Student | My certificates |
| GET | `/certificates/verify/:code` | — | Public certificate verify |
| PUT | `/interests/me` | Student | Replace interest set |
| GET | `/users` | Admin | All users (filterable) |
| GET | `/users/stats` | Admin | Platform stats |
| POST | `/users/:id/status` | Admin | Activate/deactivate |
| GET | `/recommendations/me` | Student | Personalised recommendations |
| GET | `/admin/recommendations/weights` | Admin | Current CF/CBF weights |
| PUT | `/admin/recommendations/weights` | Admin | Update weights |
| GET | `/admin/recommendations/evaluate` | Admin | A/B test results |
| POST | `/uploads` | Bearer | Upload image/video → URL |
| GET | `/health` | — | `{"ok":true}` |

---

## Recommendation engine

Implements a **hybrid CF + CBF algorithm** in pure TypeScript with no external AI:

```
Final Score = cf_weight × CF_score + cbf_weight × CBF_score
Default:      0.6 × CF           + 0.4 × CBF
```

- **CF**: user-based collaborative filtering with cosine similarity, similarity threshold > 0.05, top-20 neighbours
- **CBF**: content profile from declared interests + interaction history, matched against course category/tags
- **Cold start**: fewer than 3 interactions → pure CBF + popular fallback
- **Evaluation**: leave-one-out cross-validation across 6 weight variants, stored in `ab_test_logs`

---

## License

MIT
