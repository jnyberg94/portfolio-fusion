// routes/api/upload-image/+server.js
import { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } from '$env/static/private';
import { json } from '@sveltejs/kit';
import crypto from 'crypto';

export async function POST({ request }) {
	try {
		const formData = await request.formData();
		const image = formData.get('image');

		if (!image) {
			return json({ error: 'No image provided' }, { status: 400 });
		}

		// Convert image to base64
		const arrayBuffer = await image.arrayBuffer();
		const buffer = Buffer.from(arrayBuffer);
		const base64Image = `data:${image.type};base64,${buffer.toString('base64')}`;

		// Generate signature for signed upload
		const timestamp = Math.round(Date.now() / 1000);
		const stringToSign = `timestamp=${timestamp}${CLOUDINARY_API_SECRET}`;
		const signature = crypto.createHash('sha1').update(stringToSign).digest('hex');

		// Upload to Cloudinary
		const cloudinaryFormData = new FormData();
		cloudinaryFormData.append('file', base64Image);
		cloudinaryFormData.append('api_key', CLOUDINARY_API_KEY);
		cloudinaryFormData.append('timestamp', timestamp.toString());
		cloudinaryFormData.append('signature', signature);

		const response = await fetch(
			`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
			{
				method: 'POST',
				body: cloudinaryFormData,
			}
		);

		const result = await response.json();

		if (!response.ok) {
			return json({ error: result.error?.message || 'Upload failed' }, { status: response.status });
		}

		return json({ url: result.secure_url });
	} catch (error) {
		console.error('Upload error:', error);
		return json({ error: 'Internal server error' }, { status: 500 });
	}
}