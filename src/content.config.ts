import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const md = (dir: string) =>
  glob({ pattern: '**/*.md', base: `./src/content/${dir}`, generateId: ({ entry }) => entry.replace(/\.md$/, '').normalize('NFC') });
// The editor may save empty optional fields as null.
const text = z.string().nullish();

export const collections = {
  posts: defineCollection({
    loader: md('posts'),
    schema: z.object({
      title: z.string(),
      date: z.coerce.date(),
      published: z.boolean().default(false),
      summary: text,
      category: text,
      series: text,
    }),
  }),
  series: defineCollection({
    loader: md('series'),
    schema: z.object({ title: z.string(), description: text, complete: z.boolean().default(false) }),
  }),
  pages: defineCollection({ loader: md('pages'), schema: z.object({ title: z.string() }) }),
};
