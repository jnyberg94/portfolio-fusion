import { randomBytes } from 'crypto';
import { EMAIL_DASHBOARD_KEY as KEY } from '$env/static/private'

export const EMAIL_DASHBOARD_KEY = KEY
export const validSessions = new Set();

export function createSession() {
	const token = randomBytes(32).toString('hex');
	validSessions.add(token);
	return token;
}

export function isValidSession(token) {
	return token && validSessions.has(token);
}

export function destroySession(token) {
	validSessions.delete(token);
}