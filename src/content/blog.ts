import type { BlogPost } from './types';
import { lgsPosts } from './blog-lgs';
import { yksPosts } from './blog-yks';

export const posts: BlogPost[] = [...lgsPosts, ...yksPosts].sort((a, b) =>
  b.datePublished.localeCompare(a.datePublished)
);

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function relatedPosts(slug: string, n = 3) {
  const cur = getPost(slug);
  const same = posts.filter((p) => p.slug !== slug && p.category === cur?.category);
  const rest = posts.filter((p) => p.slug !== slug && p.category !== cur?.category);
  return [...same, ...rest].slice(0, n);
}

export function formatTrDate(iso: string) {
  return new Date(`${iso}T09:00:00+03:00`).toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Istanbul',
  });
}
