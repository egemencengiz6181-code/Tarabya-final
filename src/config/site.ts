// Kurumun tek kaynaktan yönetilen kimlik bilgileri.
// Yasal unvan, iletişim ve adres değişirse yalnızca burayı güncelleyin.

export const SITE = {
  origin: 'https://www.tarabyafinal.com',
  brand: 'Tarabya Final Dershanesi',
  legalName: 'Tarabya Final Özel Öğretim Kursu',
  phone: '+902122238283',
  phoneDisplay: '0212 223 82 83',
  email: 'tarabyaozelogretimkursu@abdkurumlari.com',
  instagram: 'https://www.instagram.com/tarabyafinalegitimkurumlari',
  address: {
    street: 'Ferahevler, Aydın Sokak No:13',
    district: 'Sarıyer',
    city: 'İstanbul',
    postalCode: '34457',
    country: 'TR',
    full: 'Ferahevler, Aydın Sokak No:13, 34457 Sarıyer/İstanbul',
  },
  // Koordinat ve harita linki Google İşletme Profili'nden ("TARABYA FİNAL ÖZEL ÖĞRETİM KURSU") alınmıştır.
  geo: { latitude: 41.1310732, longitude: 29.0420073 },
  mapsUrl:
    'https://www.google.com/maps/place/TARABYA+F%C4%B0NAL+%C3%96ZEL+%C3%96%C4%9ERET%C4%B0M+KURSU/@41.1310732,29.0420073,15z/data=!4m6!3m5!1s0x14cab57c46af34db:0x852f7d664b791ae0!8m2!3d41.1310732!4d29.0420073!16s%2Fg%2F11hd9qg921?entry=ttu',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=41.1310732%2C29.0420073',
  mapsCidUrl: 'https://maps.google.com/?cid=9597027209256180448',
  parentOrg: {
    name: 'ABD Eğitim Kurumları',
    url: 'https://www.abdegitimkurumlari.com',
    branchPage: 'https://www.abdegitimkurumlari.com/kurumlarimiz/tarabya-final',
  },
  ogImage: 'https://www.tarabyafinal.com/okul/okul.jpeg',
  logo: 'https://www.tarabyafinal.com/logos/final%20logo%20png.png',
} as const;

/** Site tek dilli (tr). hreflang için tr + x-default döndürür. */
export function trAlternates(path: string) {
  const url = `${SITE.origin}/tr${path}`;
  return {
    canonical: url,
    languages: { tr: url, 'x-default': url },
  };
}

/** Schema.org'da @id ile referans verilen ana kurum düğümü. */
export const ORG_ID = `${SITE.origin}/#organization`;

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${SITE.origin}/tr${it.path}`,
    })),
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}
