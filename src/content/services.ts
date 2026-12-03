// Bölge sayfaları ve şemalar için program listesi (slug'lar services/[slug] ile aynı).
export const SERVICES = [
  { slug: '6-sinif', name: '6. Sınıf Programı', group: 'LGS' },
  { slug: '7-sinif', name: '7. Sınıf Programı', group: 'LGS' },
  { slug: '8-sinif', name: '8. Sınıf LGS Hazırlık', group: 'LGS' },
  { slug: '8-sinif-vip', name: '8. Sınıf VIP LGS', group: 'LGS' },
  { slug: '8-sinif-vip-ozel-dersli', name: '8. Sınıf VIP Özel Dersli', group: 'LGS' },
  { slug: '10-sinif', name: '10. Sınıf Programı', group: 'YKS' },
  { slug: '11-sinif', name: '11. Sınıf YKS Hazırlık', group: 'YKS' },
  { slug: '11-sinif-vip', name: '11. Sınıf VIP', group: 'YKS' },
  { slug: '12-sinif', name: '12. Sınıf YKS Hazırlık', group: 'YKS' },
  { slug: '12-sinif-vip', name: '12. Sınıf VIP', group: 'YKS' },
  { slug: 'mezun', name: 'Mezun YKS Programı', group: 'YKS' },
  { slug: 'deneme-kulubu', name: 'Deneme Kulübü', group: 'Destek' },
  { slug: 'ozel-ders', name: 'Birebir Özel Ders', group: 'Destek' },
] as const;

export type ServiceSlug = (typeof SERVICES)[number]['slug'];
export const SERVICE_SLUGS = SERVICES.map((s) => s.slug) as ServiceSlug[];
