import type { MetadataRoute } from 'next';
import { SITE } from '@/config/site';
import { SERVICE_SLUGS } from '@/content/services';
import { posts } from '@/content/blog';
import { regions } from '@/content/regions';

const base = `${SITE.origin}/tr`;

function entry(
  path: string,
  priority: number,
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'],
  lastModified: Date | string = new Date()
): MetadataRoute.Sitemap[number] {
  const url = `${base}${path}`;
  return { url, lastModified, changeFrequency, priority, alternates: { languages: { tr: url } } };
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    entry('', 1.0, 'weekly'),
    entry('/services', 0.9, 'monthly'),
    entry('/bolgeler', 0.9, 'monthly'),
    entry('/blog', 0.8, 'weekly'),
    entry('/about', 0.7, 'monthly'),
    entry('/rehberlik', 0.7, 'monthly'),
    entry('/references', 0.7, 'monthly'),
    entry('/contact', 0.8, 'monthly'),
    ...SERVICE_SLUGS.map((s) => entry(`/services/${s}`, 0.8, 'monthly')),
    ...regions.map((r) => entry(`/bolgeler/${r.slug}`, 0.8, 'monthly')),
    ...posts.map((p) => entry(`/blog/${p.slug}`, 0.7, 'monthly', p.dateModified ?? p.datePublished)),
    entry('/kvkk-aydinlatma-metni', 0.3, 'yearly'),
    entry('/gizlilik-politikasi', 0.3, 'yearly'),
  ];
}
