/*
import { redirect } from '@sveltejs/kit';
import { isValidSession } from '$lib/utils/auth.js';

export async function load({ cookies }) {
	const session = cookies.get('admin_session');
	
	if (!isValidSession(session)) {
		throw redirect(303, '/email/login');
	}
	
	return {};
}
	*/

import { redirect } from '@sveltejs/kit';
import { isValidSession } from '$lib/utils/auth';
import { getCollection } from '$lib/server/getCollection';

export async function load({ cookies }) {
	const session = cookies.get('admin_session');
	
	// Redirect to login if no valid session
	if (!isValidSession(session)) {
		throw redirect(303, '/email/login');
	}

	try {
		const emails = await getCollection('emails');

		// Sort by createdAt, most recent first
		emails.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

		return {
			emails
		};
	} catch (error) {
		console.log('No emails found yet');
		return {
			emails: []
		};
	}
}
