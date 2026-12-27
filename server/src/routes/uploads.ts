import { Router } from 'express';
import multer from 'multer';
import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { requireAuth } from '../auth';
import { HttpError } from '../errors';

export const uploadsRouter = Router();

const MAX_BYTES = 20 * 1024 * 1024;

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_BYTES, files: 1 },
  fileFilter: (_req, file, cb) => {
    const mime = file.mimetype ?? '';
    const allowed = mime.startsWith('image/') || mime === 'video/mp4' || mime === 'video/webm';
    cb(null, allowed);
  },
});

function s3Configured(): boolean {
  return Boolean(
    process.env['S3_BUCKET'] && process.env['S3_REGION'] && process.env['S3_ENDPOINT'] &&
    process.env['S3_ACCESS_KEY_ID'] && process.env['S3_SECRET_ACCESS_KEY'],
  );
}

function safeName(name: string): string {
  return name.replace(/[^a-zA-Z0-9._-]/g, '-').slice(-80) || 'file';
}

uploadsRouter.post('/', requireAuth, upload.single('file'), async (req, res, next) => {
  try {
    const file = req.file;
    if (!file) throw new HttpError(400, 'Attach a file under the "file" field.');
    if (!s3Configured()) throw new HttpError(501, 'storage-not-configured');
    const viewer = req.user!;
    const key = `${viewer.id}/${Date.now()}-${safeName(file.originalname)}`;
    const client = new S3Client({
      region: process.env['S3_REGION']!,
      endpoint: process.env['S3_ENDPOINT']!,
      forcePathStyle: true,
      credentials: {
        accessKeyId: process.env['S3_ACCESS_KEY_ID']!,
        secretAccessKey: process.env['S3_SECRET_ACCESS_KEY']!,
      },
    });
    await client.send(new PutObjectCommand({
      Bucket: process.env['S3_BUCKET']!,
      Key: key,
      Body: file.buffer,
      ContentType: file.mimetype ?? 'application/octet-stream',
    }));
    const base = String(process.env['S3_ENDPOINT']!).replace(/\/$/, '');
    res.status(201).json({ url: `${base}/${process.env['S3_BUCKET']}/${key}`, key });
  } catch (error) {
    next(error);
  }
});
