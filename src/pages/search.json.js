import { posts, url } from '../lib/site';

export async function GET() {
  const items = (await posts()).map((p) => ({ title: p.data.title, href: url(`posts/${p.id}/`), text: (p.body ?? '').normalize('NFC') }));
  return new Response(JSON.stringify(items));
}
