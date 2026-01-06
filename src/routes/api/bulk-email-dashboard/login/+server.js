import { json } from '@sveltejs/kit';
import { dev } from '$app/environment';
import { EMAIL_DASHBOARD_KEY, createSession } from '$lib/utils/auth.js';

export async function POST({ request, cookies }) {
	const { password } = await request.json();
	
	if (password === EMAIL_DASHBOARD_KEY) {
		const sessionToken = createSession();
		
		cookies.set('admin_session', sessionToken, {
			path: '/',
			httpOnly: true,
			secure: !dev,
			sameSite: 'strict',
			maxAge: 60 * 60 * 24 * 7
		});
		
		return json({ success: true });
	}
	
	return json({ success: false }, { status: 401 });
}
