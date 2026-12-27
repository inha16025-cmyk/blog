import test from 'node:test';
import assert from 'node:assert/strict';
import { norm, published, episodes, categoryName, menuLinks } from '../src/lib/blog.mjs';

const post = (id, data) => ({ id, data: { published: true, date: new Date('2026-01-01'), ...data } });

test('unpublished posts are dropped and the newest comes first', () => {
  const out = published([post('a', {}), post('b', { published: false }), post('c', { date: new Date('2026-02-01') })]);
  assert.deepEqual(out.map(p => p.id), ['c', 'a']);
});

test('episodes are oldest first and match decomposed Korean ids', () => {
  const s = '독서';
  const out = episodes([
    post('2', { series: s.normalize('NFD'), date: new Date('2026-02-01') }),
    post('1', { series: s }),
    post('x', {}),
    post('d', { series: s, published: false }),
  ], s);
  assert.deepEqual(out.map(p => p.id), ['1', '2']);
  assert.equal(norm(s.normalize('NFD')), s);
});

test('missing category shows 미분류', () => {
  const cats = [{ id: 'k1', name: '그림' }];
  assert.equal(categoryName(cats, 'k1'), '그림');
  assert.equal(categoryName(cats, 'gone'), '미분류');
  assert.equal(categoryName(cats, undefined), '미분류');
});

test('menu keeps order, skips hidden items and deleted categories', () => {
  const links = menuLinks([
    { label: '글타래', type: 'series', visible: true },
    { label: '글', type: 'posts' },
    { label: '숨김', type: 'about', visible: false },
    { label: '그림', type: 'category', category: 'k1', visible: true },
    { label: '삭제됨', type: 'category', category: 'gone', visible: true },
  ], [{ id: 'k1', name: '그림' }], '/Psy/');
  assert.deepEqual(links, [
    { label: '글타래', href: '/Psy/series/' },
    { label: '글', href: '/Psy/posts/' },
    { label: '그림', href: '/Psy/category/k1/' },
  ]);
});
