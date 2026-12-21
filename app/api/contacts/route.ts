import { NextResponse } from 'next/server';
import { Pool } from 'pg';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clip = (value: unknown, max: number) =>
  typeof value === 'string' ? value.trim().slice(0, max) : '';

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  // Honeypot: silently accept bot submissions without storing them
  if (clip(body.fax, 200)) {
    return NextResponse.json({ success: true }, { status: 201 });
  }

  const name = clip(body.name, 200);
  const email = clip(body.email, 320);
  const company = clip(body.company, 200);
  const website = clip(body.website, 300);
  const budget = clip(body.budget, 100);
  // `service` is the new field; `interest` is accepted for older clients
  const interest = clip(body.service, 100) || clip(body.interest, 100);
  const challenge = clip(body.message, 5000);

  if (!name || !email || !interest || !challenge) {
    return NextResponse.json({ error: 'Please fill in all required fields.' }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
  }

  // Website and budget are stored with the message so the existing
  // `contacts` table can be used without a schema migration.
  const extras = [website && `Website: ${website}`, budget && `Budget: ${budget}`].filter(Boolean);
  const message = extras.length ? `${challenge}\n\n---\n${extras.join('\n')}` : challenge;

  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
      rejectUnauthorized: false
    }
  });

  try {
    const result = await pool.query(
      `INSERT INTO contacts (id, name, email, company, interest, message, "createdAt")
       VALUES (gen_random_uuid()::text, $1, $2, $3, $4, $5, NOW())
       RETURNING id`,
      [name, email, company || null, interest, message]
    );

    return NextResponse.json(
      { success: true, id: result.rows[0].id },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating contact:', error);
    return NextResponse.json(
      { error: 'Failed to submit contact form' },
      { status: 500 }
    );
  } finally {
    await pool.end().catch(() => {});
  }
}
