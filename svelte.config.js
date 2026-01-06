import adapter from '@sveltejs/adapter-vercel';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		// Use Vercel adapter for proper Vercel deployment
		adapter: adapter(),
		// csrf: {
		// 	checkOrigin: process.env.NODE_ENV === 'development' ? false : true
		// }
	}
};

export default config;
