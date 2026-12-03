import type { Metadata } from 'next';
import Image from 'next/image';
import { Link } from '@/navigation';
import { posts, formatTrDate } from '@/content/blog';
import { SITE, ORG_ID, trAlternates } from '@/config/site';
import PageShell from '@/components/seo/PageShell';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';

const title = 'LGS ve YKS Blogu: Hazırlık Rehberleri ve Çalışma Tüyoları';
const description =
  'LGS hazırlık, YKS stratejisi, puan hesaplama, tercih rehberi, sınav kaygısı ve Sarıyer’de kurs seçimi üzerine Tarabya Final rehber öğretmenlerinden yazılar.';

export const metadata: Metadata = {
  title: { absolute: "LGS ve YKS Blogu: Hazırlık Rehberleri | Tarabya Final" },
  description,
  alternates: trAlternates('/blog'),
  openGraph: { type: 'website', title, description, url: `${SITE.origin}/tr/blog`, locale: 'tr_TR', images: [SITE.ogImage] },
};

export default function BlogIndex() {
  return (
    <PageShell wide>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Blog',
          '@id': `${SITE.origin}/tr/blog#blog`,
          name: `${SITE.brand} Blog`,
          url: `${SITE.origin}/tr/blog`,
          inLanguage: 'tr-TR',
          publisher: { '@id': ORG_ID },
          blogPost: posts.map((p) => ({
            '@type': 'BlogPosting',
            headline: p.title,
            url: `${SITE.origin}/tr/blog/${p.slug}`,
            datePublished: p.datePublished,
          })),
        }}
      />
      <Breadcrumbs items={[{ name: 'Blog', path: '/blog' }]} />
      <header className="mb-14 max-w-3xl">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900 dark:text-white mb-5">
          Eğitim <span className="text-[#E21F26]">Blogu</span>
        </h1>
        <p className="text-lg text-slate-600 dark:text-white/60">{description}</p>
      </header>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((p, i) => (
          <article key={p.slug} className="group rounded-3xl overflow-hidden border border-black/5 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.03] hover:border-[#E21F26]/30 transition-colors">
            <Link href={`/blog/${p.slug}`} className="block">
              <div className="relative aspect-[16/9]">
                <Image src={p.image} alt={p.imageAlt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" priority={i < 3} />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-white/40 mb-3">
                  <span className="px-2 py-0.5 rounded-full bg-[#E21F26]/10 text-[#E21F26] font-semibold">{p.category}</span>
                  <time dateTime={p.datePublished}>{formatTrDate(p.datePublished)}</time>
                  <span>· {p.readMinutes} dk</span>
                </div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white leading-snug mb-2 group-hover:text-[#E21F26] transition-colors">{p.title}</h2>
                <p className="text-sm text-slate-600 dark:text-white/55 line-clamp-3">{p.description}</p>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
