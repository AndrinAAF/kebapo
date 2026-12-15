import crypto from 'node:crypto';
import { Redis } from '@upstash/redis';
import { neon } from '@neondatabase/serverless';

const REDIS_KEY = 'kebapo:reviews';
const MAX_REVIEWS = 1000;

function getRedisClient() {
  const url =
    process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  return new Redis({ url, token });
}

function getPostgresClient() {
  const dbUrl = process.env.POSTGRES_URL || process.env.DATABASE_URL;
  if (!dbUrl) return null;
  return neon(dbUrl);
}

let pgTableInitialized = false;

async function ensurePgTable(sql) {
  if (pgTableInitialized) return;
  await sql`
    CREATE TABLE IF NOT EXISTS kebapo_reviews (
      id TEXT PRIMARY KEY,
      name VARCHAR(40) NOT NULL,
      rating SMALLINT NOT NULL CHECK (rating >= 1 AND rating <= 5),
      comment VARCHAR(800) NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  pgTableInitialized = true;
}

function sanitizeText(value) {
  return String(value ?? '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim();
}

function normalizeReview(entry) {
  if (!entry) return null;
  let obj = entry;
  if (typeof entry === 'string') {
    try {
      obj = JSON.parse(entry);
    } catch {
      return null;
    }
  }
  const rating = Number(obj.rating);
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return null;
  return {
    id: String(obj.id || ''),
    name: String(obj.name || ''),
    rating,
    comment: String(obj.comment || ''),
    created_at: obj.created_at
      ? new Date(obj.created_at).toISOString()
      : new Date().toISOString(),
  };
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  const redis = getRedisClient();
  const sql = !redis ? getPostgresClient() : null;

  if (!redis && !sql) {
    return res.status(503).json({
      configured: false,
      error: 'STORAGE_NOT_CONFIGURED',
      message:
        'Bitte im Vercel-Dashboard unter Storage eine Datenbank verbinden (z. B. Upstash Redis oder Neon Postgres).',
    });
  }

  try {
    if (req.method === 'GET') {
      if (redis) {
        const rawEntries = await redis.lrange(REDIS_KEY, 0, MAX_REVIEWS - 1);
        const reviews = (rawEntries || [])
          .map(normalizeReview)
          .filter(Boolean);
        return res.status(200).json({ configured: true, reviews });
      }

      await ensurePgTable(sql);
      const rows = await sql`
        SELECT id, name, rating, comment, created_at
        FROM kebapo_reviews
        ORDER BY created_at DESC
        LIMIT ${MAX_REVIEWS}
      `;
      const reviews = rows.map(normalizeReview).filter(Boolean);
      return res.status(200).json({ configured: true, reviews });
    }

    if (req.method === 'POST') {
      const body =
        typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};

      const name = sanitizeText(body.name);
      const comment = sanitizeText(body.comment);
      const rating = Number(body.rating);

      if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
        return res.status(400).json({ error: 'Ungültige Sterne-Bewertung (1–5).' });
      }
      if (!name || name.length > 40) {
        return res.status(400).json({ error: 'Name muss zwischen 1 und 40 Zeichen lang sein.' });
      }
      if (comment.length < 3 || comment.length > 800) {
        return res.status(400).json({ error: 'Kommentar muss zwischen 3 und 800 Zeichen lang sein.' });
      }

      const review = {
        id: crypto.randomUUID(),
        name,
        rating,
        comment,
        created_at: new Date().toISOString(),
      };

      if (redis) {
        await redis.lpush(REDIS_KEY, JSON.stringify(review));
        await redis.ltrim(REDIS_KEY, 0, MAX_REVIEWS - 1);
      } else {
        await ensurePgTable(sql);
        await sql`
          INSERT INTO kebapo_reviews (id, name, rating, comment, created_at)
          VALUES (${review.id}, ${review.name}, ${review.rating}, ${review.comment}, ${review.created_at})
        `;
      }

      return res.status(201).json({ configured: true, review });
    }

    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'Method Not Allowed' });
  } catch (err) {
    console.error('Error in /api/reviews:', err);
    return res.status(500).json({ error: 'Interner Serverfehler beim Verarbeiten der Bewertung.' });
  }
}
