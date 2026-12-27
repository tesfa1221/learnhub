import express, { type Express, type NextFunction, type Request, type Response } from 'express';
import cors from 'cors';
import type { ZodError } from 'zod';
import { HttpError } from './errors';
import { authRouter } from './routes/auth';
import { coursesRouter, adminCoursesRouter, lessonsRouter } from './routes/courses';
import { enrollmentsRouter } from './routes/enrollments';
import { completionsRouter } from './routes/completions';
import { favoritesRouter } from './routes/favorites';
import { ratingsRouter } from './routes/ratings';
import { notesRouter } from './routes/notes';
import { quizzesRouter } from './routes/quizzes';
import { certificatesRouter } from './routes/certificates';
import { interestsRouter } from './routes/interests';
import { usersRouter } from './routes/users';
import { recommendationsRouter, adminRecommendationsRouter } from './routes/recommendations';
import { uploadsRouter } from './routes/uploads';
import { healthRouter } from './health';

export function createApp(): Express {
  const app = express();
  app.use(cors());
  app.use(express.json({ limit: '21mb' }));

  app.use('/api/health', healthRouter);
  app.use('/api/auth', authRouter);
  app.use('/api/courses', coursesRouter);
  app.use('/api/courses', lessonsRouter);
  app.use('/api/admin/courses', adminCoursesRouter);
  app.use('/api/enrollments', enrollmentsRouter);
  app.use('/api/completions', completionsRouter);
  app.use('/api/favorites', favoritesRouter);
  app.use('/api/ratings', ratingsRouter);
  app.use('/api/notes', notesRouter);
  app.use('/api/courses', quizzesRouter);
  app.use('/api/certificates', certificatesRouter);
  app.use('/api/interests', interestsRouter);
  app.use('/api/users', usersRouter);
  app.use('/api/recommendations', recommendationsRouter);
  app.use('/api/admin/recommendations', adminRecommendationsRouter);
  app.use('/api/uploads', uploadsRouter);

  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'Not found.' });
  });

  // Central error handler: zod → 400, domain errors → their status, everything else → 500.
  app.use((error: unknown, _req: Request, res: Response, _next: NextFunction) => {
    if (error instanceof HttpError) {
      res.status(error.status).json({ error: error.message });
      return;
    }
    const maybeZod = error as ZodError | null;
    if (maybeZod && typeof maybeZod === 'object' && Array.isArray((maybeZod as ZodError).issues)) {
      res.status(400).json({ error: (maybeZod as ZodError).issues[0]?.message ?? 'Invalid request.' });
      return;
    }
    const message = error instanceof Error ? error.message : 'Unexpected server error.';
    console.error('[learnhub] unhandled error:', error);
    res.status(500).json({ error: message });
  });

  return app;
}

export const app = createApp();
export default app;
