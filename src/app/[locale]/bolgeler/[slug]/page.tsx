import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Link } from '@/navigation';
import { MapPin, Navigation, Phone, CheckCircle2 } from 'lucide-react';
import { regions, getRegion } from '@/content/regions';
import { SERVICES } from '@/content/services';
import { posts } from '@/content/blog';
import { SITE, ORG_ID, trAlternates, faqJsonLd } from '@/config/site';
import PageShell from '@/components/seo/PageShell';
import Prose from '@/components/seo/Prose';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import CtaBox from '@/components/seo/CtaBox';
import { FaqList } from '@/components/seo/RichText';

type Params = Promise<{ locale: string; slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return regions.map((r) => ({ locale: 'tr', slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const r = getRegion(slug);
  if (!r) return {};
  return {
    title: { absolute: r.metaTitle },
    description: r.description,
    keywords: r.keywords,
    alternates: trAlternates(`/bolgeler/${r.slug}`),
    openGraph: {
      title: r.metaTitle,
      description: r.description,
      url: `${SITE.origin}/tr/bolgeler/${r.slug}`,
      locale: 'tr_TR',
      siteName: SITE.brand,
      images: [{ url: SITE.ogImage, width: 1280, height: 720, alt: `${SITE.brand} – ${r.name}` }],
    },
  };
}

export default async function RegionPage({ params }: { params: Params }) {
  const { slug } = await params;
  const r = getRegion(slug);
  if (!r) notFound();
  const url = `${SITE.origin}/tr/bolgeler/${r.slug}`;
  const neighbors = r.neighbors.map(getRegion).filter(Boolean) as NonNullable<ReturnType<typeof getRegion>>[];
  const guides = posts.filter((p) => ['sariyer-dershane-secimi', 'lgs-hazirlik-rehberi', 'tyt-ayt-hazirlik-stratejisi'].includes(p.slug));

  return (
    <PageShell>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            '@id': `${url}#service`,
            name: `${r.name} LGS ve YKS Hazırlık Kursu`,
            serviceType: 'Sınav hazırlık kursu (LGS, YKS)',
            description: r.description,
            url,
            provider: { '@id': ORG_ID },
            areaServed: { '@type': 'Place', name: `${r.name}, Sarıyer, İstanbul` },
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: 'Programlar',
              itemListElement: SERVICES.map((s) => ({
                '@type': 'Offer',
                itemOffered: { '@type': 'Course', name: s.name, url: `${SITE.origin}/tr/services/${s.slug}`, provider: { '@id': ORG_ID } },
              })),
            },
          },
          faqJsonLd(r.faqs),
        ]}
      />
      <Breadcrumbs items={[{ name: 'Hizmet Bölgeleri', path: '/bolgeler' }, { name: r.name, path: `/bolgeler/${r.slug}` }]} />
      <h1 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight text-slate-900 dark:text-white mb-5">
        {r.name} Dershane: LGS ve YKS Hazırlık Kursu
      </h1>
      <p className="text-lg text-slate-600 dark:text-white/60 mb-10">{r.description}</p>

      <Prose>
        <p>{r.intro}</p>

        <h2>{r.ablative} Tarabya Final’e Ulaşım</h2>
        <p>{r.access}</p>
      </Prose>

      <div className="grid sm:grid-cols-3 gap-3 my-8">
        <a href={SITE.mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 p-4 rounded-2xl border border-black/10 dark:border-white/10 text-sm font-semibold text-slate-900 dark:text-white hover:border-[#E21F26]/40">
          <Navigation className="w-4 h-4 text-[#E21F26]" /> Yol Tarifi Al
        </a>
        <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 p-4 rounded-2xl border border-black/10 dark:border-white/10 text-sm font-semibold text-slate-900 dark:text-white hover:border-[#E21F26]/40">
          <MapPin className="w-4 h-4 text-[#E21F26]" /> Google Haritalar
        </a>
        <a href={`tel:${SITE.phone}`} className="flex items-center gap-2 p-4 rounded-2xl border border-black/10 dark:border-white/10 text-sm font-semibold text-slate-900 dark:text-white hover:border-[#E21F26]/40">
          <Phone className="w-4 h-4 text-[#E21F26]" /> {SITE.phoneDisplay}
        </a>
      </div>

      <Prose>
        <h2>{r.locative} Öğrenciler İçin Neden Tarabya Final?</h2>
        <ul>
          {r.localNotes.map((n) => <li key={n}>{n}</li>)}
          <li>Seviyeye göre oluşturulan sınıflar ve danışman öğretmen takibi</li>
          <li>Yaprak testler, tarama ve deneme sınavlarıyla düzenli ölçme</li>
          <li>Anlaşılmayan konular için tekrar dersleri ve soru çözüm günleri</li>
        </ul>

        <h2>{r.name} İçin LGS ve YKS Programlarımız</h2>
      </Prose>
      <div className="grid sm:grid-cols-2 gap-3 mb-8">
        {SERVICES.map((s) => (
          <Link key={s.slug} href={`/services/${s.slug}`} className="flex items-center gap-3 p-4 rounded-2xl border border-black/5 dark:border-white/10 hover:border-[#E21F26]/30 transition-colors">
            <CheckCircle2 className="w-4 h-4 text-[#E21F26] shrink-0" aria-hidden />
            <span className="text-sm">
              <span className="font-semibold text-slate-900 dark:text-white">{s.name}</span>
              <span className="text-slate-500 dark:text-white/40"> · {s.group}</span>
            </span>
          </Link>
        ))}
      </div>

      <CtaBox title={`${r.locative} ücretsiz ön görüşme`} text={`${r.genitive} öğrencileri için uygun programı birlikte belirleyelim. Seviye değerlendirmesi ücretsizdir.`} />

      <FaqList faqs={r.faqs} title={`${r.name} Dershane Hakkında Sık Sorulanlar`} />

      <section className="mt-14">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Faydalı Rehberler</h2>
        <ul className="space-y-2 text-sm">
          {guides.map((g) => (
            <li key={g.slug}><Link href={`/blog/${g.slug}`} className="text-[#E21F26] underline underline-offset-2">{g.title}</Link></li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Yakın Bölgeler</h2>
        <ul className="flex flex-wrap gap-2">
          {neighbors.map((n) => (
            <li key={n.slug}>
              <Link href={`/bolgeler/${n.slug}`} className="inline-block px-4 py-2 rounded-full text-sm border border-black/10 dark:border-white/10 hover:border-[#E21F26]/40">
                {n.name} Dershane
              </Link>
            </li>
          ))}
          <li>
            <Link href="/bolgeler" className="inline-block px-4 py-2 rounded-full text-sm border border-black/10 dark:border-white/10 hover:border-[#E21F26]/40">Tüm Bölgeler</Link>
          </li>
        </ul>
      </section>
    </PageShell>
  );
}
