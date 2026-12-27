import { Router } from 'express';
import { param } from '../param';
import { db } from '../db';
import { requireAuth, requireRole, requireActive } from '../auth';
import { notFound } from '../errors';

export const certificatesRouter = Router();

certificatesRouter.get('/me', requireAuth, requireRole('student'), requireActive, async (req, res, next) => {
  try {
    const cl = await db();
    const rows = await cl.execute({
      sql: `SELECT cert.id AS code, cert.course_id AS course_id, cert.score AS score, cert.issued_at AS issued_at
            FROM certificates cert WHERE cert.user_id = ? ORDER BY cert.issued_at`,
      args: [req.user!.id],
    });
    res.json({
      certificates: rows.rows.map(row => ({
        code: String(row.code),
        courseId: String(row.course_id),
        score: Number(row.score),
        issuedAt: String(row.issued_at ?? ''),
      })),
    });
  } catch (error) {
    next(error);
  }
});

/** Public verification endpoint. */
certificatesRouter.get('/verify/:code', async (req, res, next) => {
  try {
    const cl = await db();
    const code = param(req.params['code']).trim().toUpperCase();
    const rows = await cl.execute({
      sql: `SELECT cert.id AS code, cert.score AS score, cert.issued_at AS issued_at,
                   u.name AS user_name, c.title AS course_title
            FROM certificates cert
            JOIN users u ON u.id = cert.user_id
            JOIN courses c ON c.id = cert.course_id
            WHERE UPPER(cert.id) = ?`,
      args: [code],
    });
    const row = rows.rows[0];
    if (!row) throw notFound('Certificate not found. Check the code and try again.');
    res.json({
      valid: true,
      code: String(row.code),
      score: Number(row.score),
      issuedAt: String(row.issued_at ?? ''),
      userName: String(row.user_name),
      courseTitle: String(row.course_title),
    });
  } catch (error) {
    next(error);
  }
});
