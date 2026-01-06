import { redirect } from '@sveltejs/kit';
import { isValidSession } from '$lib/utils/auth.js';

export async function handle({ event, resolve }) {
	if (event.url.pathname.startsWith('/email/dashboard')) {
		const session = event.cookies.get('admin_session');
		
		if (!isValidSession(session)) {
			throw redirect(303, '/email/login');
		}
	}
	
	return resolve(event);
}