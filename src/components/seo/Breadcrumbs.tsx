import { Link } from '@/navigation';
import { ChevronRight } from 'lucide-react';
import JsonLd from './JsonLd';
import { breadcrumbJsonLd } from '@/config/site';

/** Görünür içerik haritası + BreadcrumbList şeması. İlk öğe her zaman Ana Sayfa. */
export default function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  const all = [{ name: 'Ana Sayfa', path: '' }, ...items];
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(all)} />
      <nav aria-label="İçerik haritası" className="text-xs text-slate-500 dark:text-white/40 mb-8">
        <ol className="flex flex-wrap items-center gap-1.5">
          {all.map((it, i) => (
            <li key={it.path} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="w-3 h-3 opacity-50" aria-hidden />}
              {i === all.length - 1 ? (
                <span aria-current="page" className="text-slate-700 dark:text-white/70">{it.name}</span>
              ) : (
                <Link href={it.path || '/'} className="hover:text-[#E21F26] transition-colors">{it.name}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
