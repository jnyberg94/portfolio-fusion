import { KV_KV_REST_API_URL, KV_KV_REST_API_TOKEN } from '$env/static/private';
import { Redis } from '@upstash/redis';

const redis = new Redis({
  url: KV_KV_REST_API_URL,
  token: KV_KV_REST_API_TOKEN
});

const EMAIL_HASH_KEY = 'emails';

function normalizeEmail(email) {
  const norm = String(email).trim().toLowerCase();
  if (!norm.includes('@')) {
    throw new Error('Invalid email address');
  }
  return norm;
}

export async function getSubscribedList() {
  const result = await redis.hgetall(EMAIL_HASH_KEY);
  if (!result) return [];
  return Object.entries(result).map(([email, data]) => ({
    email,
    subscribed: data.subscribed === true,
    tag: data.tag 
  }));
}

export async function addEmail(email, tag = null) {
	const norm = normalizeEmail(email);

	const existing = await redis.hget(EMAIL_HASH_KEY, norm);
	
	let data;
	if (existing) {
		data = existing;
		
		if (tag) {
			if (!data.tag) {
				data.tag = [tag];
			} else if (Array.isArray(data.tag)) {
				if (!data.tag.includes(tag)) {
					data.tag.push(tag);
				}
			} else {
				data.tag = [data.tag, tag];
			}
		}
		
		data.updatedAt = new Date().toISOString();
	} else {
		data = {
			subscribed: true,
			tag: tag ? [tag] : [],
			addedAt: new Date().toISOString()
		};
	}
	
	await redis.hset(EMAIL_HASH_KEY, { [norm]: data });
}


export async function changeSubscription(email, subscribed) {
  const norm = normalizeEmail(email);

  const existing = await redis.hget(EMAIL_HASH_KEY, norm);

  if (existing) {
    data = existing
    data.subscribed = subscribed;
    data.updatedAt = new Date().toISOString();
  }

  await redis.hset(EMAIL_HASH_KEY, { [norm]: JSON.stringify(data) });
}