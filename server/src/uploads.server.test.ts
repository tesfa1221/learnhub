// @vitest-environment node
import { beforeAll, describe, expect, it } from 'vitest';
import request from 'supertest';
import type { Express } from 'express';
import { testApp, seedTokens, auth } from './test-helpers';

let app: Express;
let tokens: { student: string; instructor: string; admin: string };

beforeAll(async () => {
  delete process.env['S3_BUCKET'];
  delete process.env['S3_REGION'];
  delete process.env['S3_ENDPOINT'];
  delete process.env['S3_ACCESS_KEY_ID'];
  delete process.env['S3_SECRET_ACCESS_KEY'];
  app = await testApp();
  tokens = await seedTokens(app);
});

describe('POST /api/uploads', () => {
  it('returns 501 with storage-not-configured when S3 env is missing', async () => {
    const res = await request(app)
      .post('/api/uploads')
      .set(auth(tokens.instructor))
      .attach('file', Buffer.from('pretend-png-bytes'), { filename: 'cover.png', contentType: 'image/png' });
    expect(res.status).toBe(501);
    expect(res.body.error).toBe('storage-not-configured');
  });

  it('requires authentication', async () => {
    const res = await request(app)
      .post('/api/uploads')
      .attach('file', Buffer.from('x'), { filename: 'cover.png', contentType: 'image/png' });
    expect(res.status).toBe(401);
  });
});
