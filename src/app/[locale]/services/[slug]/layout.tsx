import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import JsonLd from '@/components/seo/JsonLd';
import { SITE, ORG_ID, breadcrumbJsonLd } from '@/config/site';
import { regions } from '@/content/regions';

// Valid service slugs that match messages keys
const validSlugs = [
 '6-sinif',
 '7-sinif',
 '8-sinif',
 '8-sinif-vip',
 '8-sinif-vip-ozel-dersli',
 '10-sinif',
 '11-sinif',
 '11-sinif-vip',
 '12-sinif',
 '12-sinif-vip',
 'mezun',
 'deneme-kulubu',
 'ozel-ders',
] as const;

type ServiceSlug = (typeof validSlugs)[number];

function isValidSlug(slug: string): slug is ServiceSlug {
 return validSlugs.includes(slug as ServiceSlug);
}

export async function generateMetadata({
 params,
}: {
 params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
 const { locale, slug } = await params;
 const origin = 'https://www.tarabyafinal.com';
 const path = `${origin}/${locale}/services/${slug}`;

 if (!isValidSlug(slug)) {
 return {
 alternates: { canonical: path },
 };
 }

 const t = await getTranslations({ locale, namespace: `Services.items.${slug}` });

 const title = t('meta_title');
 const description = t('meta_description');

 return {
 title,
 description,
 alternates: {
 canonical: path,
 languages: {
  tr: `${origin}/tr/services/${slug}`,
  'x-default': `${origin}/tr/services/${slug}`,
 },
 },
 openGraph: {
 title,
 description,
 url: path,
 locale: 'tr_TR',
 images: [{ url: `${origin}/okul/okul.jpeg`, width: 1280, height: 720, alt: 'Tarabya Final Dershanesi' }],
 },
 twitter: {
 card: 'summary_large_image',
 title,
 description,
 images: [`${origin}/okul/okul.jpeg`],
 },
 };
}

export default async function ServiceSlugLayout({
 children,
 params,
}: {
 children: React.ReactNode;
 params: Promise<{ locale: string; slug: string }>;
}) {
 const { locale, slug } = await params;
 if (!isValidSlug(slug)) return <>{children}</>;
 const t = await getTranslations({ locale, namespace: `Services.items.${slug}` });
 const url = `${SITE.origin}/tr/services/${slug}`;
 const name = t('title');
 return (
 <>
  <JsonLd
  data={[
  {
   '@context': 'https://schema.org',
   '@type': 'Course',
   '@id': `${url}#course`,
   name: `${name} – ${SITE.brand}`,
   description: t('meta_description'),
   url,
   inLanguage: 'tr-TR',
   provider: { '@id': ORG_ID, '@type': 'EducationalOrganization', name: SITE.brand, sameAs: SITE.origin },
   hasCourseInstance: {
   '@type': 'CourseInstance',
   courseMode: 'Onsite',
   location: { '@type': 'Place', name: SITE.legalName, address: SITE.address.full },
   },
   offers: { '@type': 'Offer', category: 'Paid', availability: 'https://schema.org/InStock', url },
   areaServed: regions.map((r) => r.name),
  },
  breadcrumbJsonLd([
   { name: 'Ana Sayfa', path: '' },
   { name: 'Programlar', path: '/services' },
   { name, path: `/services/${slug}` },
  ]),
  ]}
  />
  {children}
 </>
 );
}
