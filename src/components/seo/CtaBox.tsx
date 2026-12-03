import { Link } from '@/navigation';
import { Phone, ArrowRight } from 'lucide-react';
import { SITE } from '@/config/site';

export default function CtaBox({ title, text }: { title?: string; text?: string }) {
  return (
    <aside className="my-12 p-8 rounded-3xl border border-[#E21F26]/20 bg-[#E21F26]/[0.04]">
      <p className="text-xl font-bold text-slate-900 dark:text-white mb-2">
        {title ?? 'Ücretsiz ön görüşme ve seviye değerlendirmesi'}
      </p>
      <p className="text-sm text-slate-600 dark:text-white/60 mb-6">
        {text ?? `${SITE.brand} rehberlik ekibiyle görüşün, öğrencinize uygun programı birlikte belirleyelim.`}
      </p>
      <div className="flex flex-wrap gap-3">
        <Link href="/form" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#E21F26] hover:bg-[#BE1821] text-white text-sm font-semibold transition-colors">
          Ön Kayıt Formu <ArrowRight className="w-4 h-4" />
        </Link>
        <a href={`tel:${SITE.phone}`} className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-black/10 dark:border-white/15 text-sm font-semibold text-slate-900 dark:text-white hover:border-[#E21F26]/50 transition-colors">
          <Phone className="w-4 h-4" /> {SITE.phoneDisplay}
        </a>
      </div>
    </aside>
  );
}
