import { getCollection } from 'astro:content';
import settings from '../data/settings.json';
import categories from '../data/categories.json';
import { published, episodes } from './blog.mjs';

export { settings, categories };
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const url = (path = '') => base + path;
export const posts = async () => published(await getCollection('posts'));
export const allSeries = async () => {
  const all = await posts();
  return (await getCollection('series')).map((s) => ({ ...s, episodes: episodes(all, s.id) }));
};
export const day = (d: Date) => d.toISOString().slice(0, 10).replaceAll('-', '.');
export const excerpt = (p: { body?: string; data: { summary?: string | null } }) =>
  p.data.summary || (p.body ?? '').replace(/!\[[^\]]*\]\([^)]*\)|[#>*_`]|\]\([^)]*\)|\[/g, '').trim().slice(0, 120);

const editorRoot = 'https://app.pagescms.org/github/inha16025-cmyk/blog/main';
export const editUrl = (collection: string, filePath = '') =>
  `${editorRoot}/collection/${collection}/entry/${filePath.split('/').map(encodeURIComponent).join('/')}`;
