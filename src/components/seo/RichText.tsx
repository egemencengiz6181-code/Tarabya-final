import { Fragment } from 'react';
import { Link } from '@/navigation';
import type { Block } from '@/content/types';
import CtaBox from './CtaBox';

/** **kalın** ve [metin](/yol) sözdizimini işler. İç linkler locale önekli Link ile, dış linkler <a> ile. */
export function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (m) {
          const [, label, href] = m;
          return href.startsWith('/') ? (
            <Link key={i} href={href}>{label}</Link>
          ) : (
            <a key={i} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
          );
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'p':
            return <p key={i}><Inline text={b.text} /></p>;
          case 'h2':
            return <h2 key={i}>{b.text}</h2>;
          case 'h3':
            return <h3 key={i}>{b.text}</h3>;
          case 'ul':
            return <ul key={i}>{b.items.map((t, j) => <li key={j}><Inline text={t} /></li>)}</ul>;
          case 'ol':
            return <ol key={i}>{b.items.map((t, j) => <li key={j}><Inline text={t} /></li>)}</ol>;
          case 'table':
            return (
              <div key={i} className="overflow-x-auto">
                <table>
                  <thead><tr>{b.head.map((h, j) => <th key={j}>{h}</th>)}</tr></thead>
                  <tbody>{b.rows.map((r, j) => <tr key={j}>{r.map((c, k) => <td key={k}><Inline text={c} /></td>)}</tr>)}</tbody>
                </table>
              </div>
            );
          case 'cta':
            return <CtaBox key={i} title={b.title} text={b.text} />;
        }
      })}
    </>
  );
}

export function FaqList({ faqs, title = 'Sıkça Sorulan Sorular' }: { faqs: { q: string; a: string }[]; title?: string }) {
  return (
    <section className="mt-14">
      <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight">{title}</h2>
      <div className="space-y-3">
        {faqs.map((f, i) => (
          <details key={i} className="group rounded-2xl border border-black/10 dark:border-white/10 p-5 open:border-[#E21F26]/30">
            <summary className="cursor-pointer list-none font-semibold text-slate-900 dark:text-white flex justify-between gap-4">
              {f.q}
              <span className="text-[#E21F26] transition-transform group-open:rotate-45" aria-hidden>+</span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-white/60">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
