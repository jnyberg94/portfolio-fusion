import { JWT_SECRET, POSTMARK_API_KEY, PRIVATE_TURNSTILE_SITE_KEY } from '$env/static/private'
import jwt from 'jsonwebtoken';
import { json } from '@sveltejs/kit';
import { dev } from '$app/environment';
import postmark from 'postmark'
import { addEmail } from '$lib/utils/kv';

const client = new postmark.ServerClient(POSTMARK_API_KEY)

export const POST = async ({ request }) => {
    try {
        const { email, consented, emailType, turnstileToken } = await request.json();

        if (!email || !email.includes('@') || !turnstileToken) {
            return json({ error: 'Invalid email or no verification token' }, { status: 400 });
        }

        if (!PRIVATE_TURNSTILE_SITE_KEY.startsWith('1x0000')) {
            const verifyResponse = await fetch(
                'https://challenges.cloudflare.com/turnstile/v0/siteverify',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        secret: PRIVATE_TURNSTILE_SITE_KEY,
                        response: turnstileToken
                    })
                }
            );

            const verifyResult = await verifyResponse.json();

            if (!verifyResult.success) {
                console.error('Turnstile verification failed:', verifyResult);
                return json(
                    {
                        error: 'Verification failed',
                        details: verifyResult['error-codes']
                    },
                    { status: 403 }
                );
            }
        } else {
            console.log('Development mode: Skipping Turnstile verification');
        }

        const token = jwt.sign({ email, consented, emailType }, JWT_SECRET, { expiresIn: '30d' });

        if (emailType === 'stash') {
            // USE THIS WHEN STASH APP IS READY
            await client.sendEmailWithTemplate({
                'From': 'Kole Jain <kole@updates.kolejain.com>',
                'To': email,
                'TemplateId': 42530789,
                'TemplateModel': { confirm_link: `https://kolejain.com/stash?token=${token}` },
            });

            // await addEmail(email, 'stash')
        }

        if (emailType === 'resources') {
            await client.sendEmailWithTemplate({
                'From': 'Kole Jain <kole@updates.kolejain.com>',
                'To': email,
                'TemplateId': 41883320,
                'TemplateModel': { confirm_link: `https://kolejain.com/resources?token=${token}` },
            });
        }

        return json({ success: true }, { status: 200 });
    } catch (error) {
        console.error('Email send failed:', error);
        return json({ error: 'Failed to send email' }, { status: 500 });
    }
};