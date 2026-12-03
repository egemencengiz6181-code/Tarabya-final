import type { Metadata } from 'next';
import { Link } from '@/navigation';
import { MapPin } from 'lucide-react';
import { regions } from '@/content/regions';
import { SITE, ORG_ID, trAlternates } from '@/config/site';
import PageShell from '@/components/seo/PageShell';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import CtaBox from '@/components/seo/CtaBox';

const title = 'Hizmet Bölgelerimiz: Sarıyer ve Boğaz Hattında LGS & YKS Kursu';
const description =
  'Tarabya Final Özel Öğretim Kursu; Tarabya, Sarıyer, Ferahevler, Yeniköy, Kireçburnu, Büyükdere, İstinye, Emirgan, Bahçeköy ve Maslak’taki öğrencilere LGS ve YKS hazırlık programları sunar.';

export const metadata: Metadata = {
  title: { absolute: 'Hizmet Bölgeleri: Sarıyer LGS & YKS Kursu | Tarabya Final Dershanesi' },
  description,
  alternates: trAlternates('/bolgeler'),
  openGraph: { title, description, url: `${SITE.origin}/tr/bolgeler`, locale: 'tr_TR', images: [SITE.ogImage] },
};

export default function RegionsIndex() {
  return (
    <PageShell wide>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Hizmet Bölgeleri',
          itemListElement: regions.map((r, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: `${r.name} LGS ve YKS Kursu`,
            url: `${SITE.origin}/tr/bolgeler/${r.slug}`,
          })),
          about: { '@id': ORG_ID },
        }}
      />
      <Breadcrumbs items={[{ name: 'Hizmet Bölgeleri', path: '/bolgeler' }]} />
      <header className="mb-12 max-w-3xl">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900 dark:text-white mb-5">
          Hizmet <span className="text-[#E21F26]">Bölgelerimiz</span>
        </h1>
        <p className="text-lg text-slate-600 dark:text-white/60">{description}</p>
      </header>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {regions.map((r) => (
          <li key={r.slug}>
            <Link href={`/bolgeler/${r.slug}`} className="flex gap-4 p-6 rounded-3xl border border-black/5 dark:border-white/10 hover:border-[#E21F26]/30 transition-colors h-full">
              <MapPin className="w-5 h-5 text-[#E21F26] shrink-0 mt-1" aria-hidden />
              <span>
                <span className="block font-bold text-slate-900 dark:text-white">{r.name} Dershane · LGS & YKS Kursu</span>
                <span className="block text-sm text-slate-600 dark:text-white/55 mt-1 line-clamp-2">{r.intro}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="max-w-3xl">
        <CtaBox />
      </div>
    </PageShell>
  );
}
