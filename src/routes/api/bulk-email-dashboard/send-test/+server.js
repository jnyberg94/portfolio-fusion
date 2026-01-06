// routes/api/send-test-email/+server.js
import { POSTMARK_API_KEY } from '$env/static/private';
import { json } from '@sveltejs/kit';

export async function POST({ request }) {
	try {
		const { subject, htmlBody, messageStream, testEmail } = await request.json();

		// Validation
		if (!subject || !htmlBody || !testEmail) {
			return json({ message: 'Missing required fields' }, { status: 400 });
		}

		// Validate email format
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!emailRegex.test(testEmail)) {
			return json({ message: 'Invalid email address' }, { status: 400 });
		}

		// Send via Postmark
		const response = await fetch('https://api.postmarkapp.com/email', {
			method: 'POST',
			headers: {
				'Accept': 'application/json',
				'Content-Type': 'application/json',
				'X-Postmark-Server-Token': POSTMARK_API_KEY
			},
			body: JSON.stringify({
				From: 'Kole Jain <kole@updates.kolejain.com>',
				To: testEmail,
				Subject: subject,
				HtmlBody: htmlBody,
				MessageStream: messageStream
			})
		});

		const result = await response.json();

		if (!response.ok) {
			console.error('Postmark error:', result);
			return json(
				{ message: result.Message || 'Failed to send email' },
				{ status: response.status }
			);
		}

		return json({ 
			message: 'Test email sent successfully',
			messageId: result.MessageID 
		});

	} catch (error) {
		console.error('Send test email error:', error);
		return json({ message: 'Internal server error' }, { status: 500 });
	}
}