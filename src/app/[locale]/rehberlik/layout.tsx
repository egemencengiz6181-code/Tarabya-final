import type { Metadata } from 'next';

export async function generateMetadata({
 params,
}: {
 params: Promise<{ locale: string }>;
}): Promise<Metadata> {
 const { locale } = await params;
 const origin = 'https://www.tarabyafinal.com';
 const path = `${origin}/${locale}/rehberlik`;

 const title = 'Rehberlik ve Danışman Öğretmenlik';
 const description =
 "Tarabya Final'de her öğrenciye danışman öğretmen: haftalık rehberlik görüşmeleri, deneme sınavı analizi, ödev takibi ve düzenli veli bilgilendirmesi. Sarıyer Tarabya.";

 return {
 title: { absolute: `${title} | Tarabya Final Dershanesi` },
 description,
 alternates: {
 canonical: path,
 languages: {
  tr: `${origin}/tr/rehberlik`,
  'x-default': `${origin}/tr/rehberlik`,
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

export default function RehberlikLayout({ children }: { children: React.ReactNode }) {
 return <>{children}</>;
}
