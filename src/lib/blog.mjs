export const norm = (s) => String(s ?? '').normalize('NFC');

export const published = (posts) =>
  posts.filter((p) => p.data.published).sort((a, b) => b.data.date - a.data.date);

export const episodes = (posts, seriesId) =>
  published(posts).filter((p) => p.data.series && norm(p.data.series) === norm(seriesId)).reverse();

export const categoryName = (categories, id) => categories.find((c) => c.id === id)?.name ?? '미분류';

export function menuLinks(menu, categories, base) {
  const root = base.replace(/\/?$/, '/');
  return menu
    .filter((m) => m.visible !== false)
    .filter((m) => m.type !== 'category' || categories.some((c) => c.id === m.category))
    .map((m) => ({
      label: m.label,
      href: m.type === 'category' ? `${root}category/${m.category}/` : `${root}${m.type}/`,
    }));
}
