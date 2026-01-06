import { dev } from '$app/environment';
import { error } from '@sveltejs/kit';
import matter from 'gray-matter';

// Use eager loading in development for faster HMR, but lazy loading in production.
const modules = dev
  ? import.meta.glob('/content/**/*.md', { query: '?raw', eager: true })
  : import.meta.glob('/content/**/*.md', { query: '?raw'});


async function processContent() {
  const allContent = await Promise.all(
    Object.entries(modules).map(async ([path, resolver]) => {
      // The resolver is the file module itself if eager, or a function to load it if lazy.
      const file = typeof resolver === 'function' ? await resolver() : resolver;
      const slug = path.split('/').pop()?.replace('.md', '');

      // e.g., /content/posts/my-first-post.md -> ['content', 'posts']
      const collection = path.split('/')[2];

      if (!slug || !collection) return null;
      
      const { data, content } = matter(file.default);

      return {
        ...data, // Spread the frontmatter metadata
        slug,
        collection,
        content, // The raw markdown body
      };
    })
  );

  // Filter out any null entries from skipped files
  return allContent.filter(Boolean);
}

// Process the content and store the promise
const allContentPromise = processContent();


export async function getCollection(collectionName) {
  const allContent = await allContentPromise;
  const collection = allContent.filter(item => item.collection === collectionName);

  if (!collection.length) {
    throw error(404, `Collection '${collectionName}' not found`);
  }
  
  return collection;
}