import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Link } from '@/navigation';
import { posts, getPost, relatedPosts, formatTrDate } from '@/content/blog';
import { SITE, ORG_ID, trAlternates, faqJsonLd } from '@/config/site';
import PageShell from '@/components/seo/PageShell';
import Prose from '@/components/seo/Prose';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import { Blocks, FaqList } from '@/components/seo/RichText';

type Params = Promise<{ locale: string; slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ locale: 'tr', slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  const url = `${SITE.origin}/tr/blog/${p.slug}`;
  return {
    title: { absolute: `${p.metaTitle ?? p.title} | ${SITE.brand}` },
    description: p.description,
    keywords: p.keywords,
    alternates: trAlternates(`/blog/${p.slug}`),
    openGraph: {
      type: 'article',
      title: p.title,
      description: p.description,
      url,
      locale: 'tr_TR',
      siteName: SITE.brand,
      publishedTime: p.datePublished,
      modifiedTime: p.dateModified ?? p.datePublished,
      section: p.category,
      tags: p.keywords,
      images: [{ url: p.image, width: 1400, height: 933, alt: p.imageAlt }],
    },
    twitter: { card: 'summary_large_image', title: p.title, description: p.description, images: [p.image] },
  };
}

export default async function BlogPostPage({ params }: { params: Params }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const url = `${SITE.origin}/tr/blog/${p.slug}`;
  const related = relatedPosts(p.slug);

  return (
    <PageShell>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            '@id': `${url}#article`,
            mainEntityOfPage: url,
            headline: p.title,
            description: p.description,
            image: [p.image],
            datePublished: p.datePublished,
            dateModified: p.dateModified ?? p.datePublished,
            inLanguage: 'tr-TR',
            articleSection: p.category,
            keywords: p.keywords.join(', '),
            author: { '@type': 'Organization', name: `${SITE.brand} Rehberlik Birimi`, url: `${SITE.origin}/tr/rehberlik` },
            publisher: { '@id': ORG_ID },
          },
          faqJsonLd(p.faqs),
        ]}
      />
      <Breadcrumbs items={[{ name: 'Blog', path: '/blog' }, { name: p.title, path: `/blog/${p.slug}` }]} />
      <article>
        <header className="mb-8">
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-white/40 mb-4">
            <span className="px-2 py-0.5 rounded-full bg-[#E21F26]/10 text-[#E21F26] font-semibold">{p.category}</span>
            <time dateTime={p.datePublished}>{formatTrDate(p.datePublished)}</time>
            {p.dateModified && <span>· Güncellendi: <time dateTime={p.dateModified}>{formatTrDate(p.dateModified)}</time></span>}
            <span>· {p.readMinutes} dk okuma</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight text-slate-900 dark:text-white mb-5">{p.title}</h1>
          <p className="text-lg text-slate-600 dark:text-white/60">{p.description}</p>
        </header>
        <div className="relative aspect-[16/9] rounded-3xl overflow-hidden mb-10">
          <Image src={p.image} alt={p.imageAlt} fill priority sizes="(max-width: 768px) 100vw, 768px" className="object-cover" />
        </div>
        <Prose>
          <Blocks blocks={p.blocks} />
        </Prose>
        <FaqList faqs={p.faqs} />
      </article>

      <section className="mt-14 p-6 rounded-3xl border border-black/10 dark:border-white/10">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">İlgili Programlar</h2>
        <ul className="flex flex-wrap gap-2">
          {p.relatedServices.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="inline-block px-4 py-2 rounded-full text-sm bg-[#E21F26]/10 text-[#E21F26] font-semibold hover:bg-[#E21F26]/20 transition-colors">
                {s.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Diğer Yazılar</h2>
        <ul className="space-y-4">
          {related.map((r) => (
            <li key={r.slug}>
              <Link href={`/blog/${r.slug}`} className="block p-5 rounded-2xl border border-black/5 dark:border-white/10 hover:border-[#E21F26]/30 transition-colors">
                <span className="text-xs text-[#E21F26] font-semibold">{r.category}</span>
                <span className="block font-semibold text-slate-900 dark:text-white mt-1">{r.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
