// routes/api/save-email/+server.js
import { json } from '@sveltejs/kit';
import { writeFile } from 'fs/promises';
import { join } from 'path';

export async function POST({ request }) {
	try {
		const { subject, htmlBody, messageStream, status, recipientCount } = await request.json();

		if (!subject || !htmlBody) {
			return json({ message: 'Subject and content required' }, { status: 400 });
		}

		const now = new Date();
		const timestamp = now.toISOString();
		const dateSlug = now.toISOString().split('T')[0]; // 2025-10-21
		const timeSlug = now.toTimeString().split(' ')[0].replace(/:/g, '-'); // 10-30-00
		const slug = `${dateSlug}-${timeSlug}-${status || 'draft'}`;

		// Build frontmatter
		const frontmatter = {
			subject,
			messageStream,
			status: status || 'draft',
			createdAt: timestamp,
			...(status === 'sent' && recipientCount && { 
				sentAt: timestamp,
				recipientCount 
			})
		};

		// Convert to YAML frontmatter
		const yaml = Object.entries(frontmatter)
			.map(([key, value]) => `${key}: ${typeof value === 'string' ? `"${value}"` : value}`)
			.join('\n');

		const markdownContent = `---\n${yaml}\n---\n${htmlBody}`;

		// Write to /content/emails/
		const filePath = join(process.cwd(), 'content', 'emails', `${slug}.md`);
		await writeFile(filePath, markdownContent, 'utf-8');

		return json({ 
			message: 'Email saved successfully',
			slug 
		});

	} catch (error) {
		console.error('Save email error:', error);
		return json({ message: 'Failed to save email' }, { status: 500 });
	}
}