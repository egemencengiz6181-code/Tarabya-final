// Metin içinde **kalın** ve [bağlantı metni](/yol) sözdizimi desteklenir.
export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'table'; head: string[]; rows: string[][] }
  | { type: 'cta'; title?: string; text?: string };

export interface Faq {
  q: string;
  a: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  /** <title> için; boşsa title kullanılır. 60 karakter civarı tutun. */
  metaTitle?: string;
  description: string;
  keywords: string[];
  category: 'LGS' | 'YKS' | 'Rehberlik' | 'Bölge';
  datePublished: string; // YYYY-MM-DD
  dateModified?: string;
  readMinutes: number;
  image: string;
  imageAlt: string;
  blocks: Block[];
  faqs: Faq[];
  relatedServices: { slug: string; label: string }[];
}

export interface Region {
  slug: string;
  name: string; // Görünen semt adı (ör. "Yeniköy")
  locative: string; // "Yeniköy'de"
  genitive: string; // "Yeniköy'ün"
  ablative: string; // "Yeniköy'den"
  metaTitle: string;
  description: string;
  keywords: string[];
  intro: string;
  /** Kuruma ulaşım ve semtle ilişki: bölgeye özgü, tekrar etmeyen metin. */
  access: string;
  localNotes: string[];
  faqs: Faq[];
  neighbors: string[]; // diğer bölge slug'ları
}
