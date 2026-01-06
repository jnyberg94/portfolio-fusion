import { defineConfig } from 'vite';
import { sveltekit } from '@sveltejs/kit/vite';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isDev = process.env.NODE_ENV !== 'production';

// Only load certs in development if they exist
let httpsConfig = undefined; //new comment
if (isDev) {
	const certPath = path.resolve(__dirname, 'localhost+2.pem');
	const keyPath = path.resolve(__dirname, 'localhost+2-key.pem');
	
	if (fs.existsSync(certPath) && fs.existsSync(keyPath)) {
		httpsConfig = {
			key: fs.readFileSync(keyPath),
			cert: fs.readFileSync(certPath)
		};
	}
}

export default defineConfig({
	plugins: [sveltekit()],
	server: {
		https: httpsConfig,
		port: 5174,
		strictPort: false
	}
});
