import { json } from '@sveltejs/kit';
import jwt from 'jsonwebtoken';
import { addEmail } from '$lib/utils/kv.js';
import { JWT_SECRET } from '$env/static/private';

export async function POST({ request }) {
  try {
    const { token, tag } = await request.json();
    if (!token) return new Response('Missing token', { status: 400 });

    const payload = jwt.verify(token, JWT_SECRET);
    const { email, consented } = payload ?? {};

    if (!email) return json({ success: true, note: 'User did not consent; no contact created' }, { status: 200 });

    if (!consented) {
      return json({ success: true, note: 'User did not consent; no contact created' });
    }

    await addEmail(email, tag)

    return json({ success: true }, { status: 200 });
  } catch (err) {

    if (err.name === 'TokenExpiredError' || err.name === 'JsonWebTokenError') {
      return json({ ok: false, error: 'Invalid or expired token' }, { status: 401 });
    }
    console.error('Confirm endpoint error:', err);
    return json({ ok: false, error: 'Internal server error' }, { status: 500 });
  }
}
