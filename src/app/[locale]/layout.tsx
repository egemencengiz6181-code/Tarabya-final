import type { Metadata } from 'next';
import {getMessages, getTranslations} from 'next-intl/server';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import MobileStickyButton from '@/components/shared/MobileStickyButton';
import Providers from './providers';
import {locales} from '@/config/locales';
import Image from 'next/image';
import { Inter } from 'next/font/google';
import '../globals.css';
import JsonLd from '@/components/seo/JsonLd';
import { SITE, ORG_ID } from '@/config/site';
import { regions } from '@/content/regions';

const orgJsonLd = {
 '@context': 'https://schema.org',
 '@graph': [
  {
  '@type': ['EducationalOrganization', 'LocalBusiness'],
  '@id': ORG_ID,
  name: SITE.brand,
  legalName: SITE.legalName,
  alternateName: [SITE.legalName, 'Tarabya Final', 'Final Dershanesi Tarabya', 'Tarabya Final Eğitim Kurumları'],
  description: "Sarıyer Tarabya'da LGS ve YKS hazırlık kursu. 6-12. sınıf ve mezun programları, VIP sınıflar, deneme kulübü ve birebir rehberlik.",
  url: SITE.origin,
  telephone: SITE.phone,
  email: SITE.email,
  image: SITE.ogImage,
  logo: SITE.logo,
  priceRange: '₺₺',
  address: {
   '@type': 'PostalAddress',
   streetAddress: SITE.address.street,
   addressLocality: SITE.address.district,
   addressRegion: SITE.address.city,
   postalCode: SITE.address.postalCode,
   addressCountry: SITE.address.country,
  },
  geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.latitude, longitude: SITE.geo.longitude },
  hasMap: SITE.mapsUrl,
  areaServed: regions.map((r) => ({ '@type': 'Place', name: `${r.name}, Sarıyer, İstanbul` })),
  openingHoursSpecification: [
   { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '21:00' },
   { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '09:00', closes: '18:00' },
  ],
  parentOrganization: { '@type': 'EducationalOrganization', name: SITE.parentOrg.name, url: SITE.parentOrg.url },
  sameAs: [SITE.instagram, SITE.mapsCidUrl, SITE.parentOrg.branchPage],
  knowsAbout: ['LGS hazırlık', 'YKS hazırlık', 'TYT', 'AYT', 'Özel ders', 'Eğitim rehberliği'],
  },
  {
  '@type': 'WebSite',
  '@id': `${SITE.origin}/#website`,
  url: SITE.origin,
  name: SITE.brand,
  inLanguage: 'tr-TR',
  publisher: { '@id': ORG_ID },
  },
 ],
};

const GTM_ID = 'GTM-KSCWDFL3';
const GTM_INIT = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`;

const inter = Inter({
 subsets: ['latin'],
 display: 'swap',
 variable: '--font-inter',
 weight: ['400', '500', '600', '700'],
 preload: true,
});

export function generateStaticParams() {
 return locales.map((locale) => ({locale}));
}

export async function generateMetadata({
 params,
}: {
 params: Promise<{ locale: string }>;
}): Promise<Metadata> {
 const { locale } = await params;
 const t = await getTranslations({ locale, namespace: 'Index' });

 const origin = 'https://www.tarabyafinal.com';

 return {
 title: t('title'),
 description: t('description'),
 alternates: {
 canonical: `${origin}/${locale}`,
 languages: { tr: `${origin}/tr`, 'x-default': `${origin}/tr` },
 },
 openGraph: {
 type: 'website',
 locale: 'tr_TR',
 siteName: 'Tarabya Final Dershanesi',
 title: t('title'),
 description: t('description'),
 url: `${origin}/${locale}`,
 images: [{
  url: `${origin}/okul/okul.jpeg`,
  width: 1280,
  height: 720,
  alt: 'Tarabya Final Dershanesi - Sarıyer İstanbul',
 }],
 },
 twitter: {
 card: 'summary_large_image',
 title: t('title'),
 description: t('description'),
 images: [`${origin}/okul/okul.jpeg`],
 },
 };
}

export default async function LocaleLayout({
 children,
 params,
}: {
 children: React.ReactNode;
 params: Promise<{locale: string}>;
}) {
 const {locale} = await params;
 const messages = await getMessages();

 return (
 <html lang={locale} className={inter.variable} suppressHydrationWarning>
 <head>
  {/* Google Tag Manager */}
  <script async src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} />
  <script dangerouslySetInnerHTML={{ __html: GTM_INIT }} />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
  <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
  <meta name="keywords" content="LGS hazırlık, YKS hazırlık, dershane Sarıyer, Tarabya dershane, ortaokul dershanesi, lise dershanesi, Final Dershanesi İstanbul, öğrenci etütleri, eğitim danışmanlığı, rehberlik hizmeti, sınav hazırlık, akademik başarı, özel ders, okul destekleme, İstanbul dershane" />
  <meta name="category" content="education" />
  <link rel="apple-touch-icon" href="/logos/final%20logo%20png.png" />
  <JsonLd data={orgJsonLd} />
 </head>
 <body className="bg-background text-foreground antialiased selection:bg-primary/30 min-h-screen relative font-sans" suppressHydrationWarning>
  <Providers locale={locale} messages={messages ?? {}}>
  <Navbar />
  <main className="relative z-10 pb-20 md:pb-0">
   {children}
  </main>
  <Footer />
  {/* Mobil sticky buton — her sayfada görünür, layout seviyesinde */}
  <MobileStickyButton />
  </Providers>
 </body>
 </html>
 );
}
