/** Uzun metin sayfaları (blog, yasal metinler, bölge sayfaları) için okunaklı tipografi. */
export default function Prose({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="text-[15px] md:text-base leading-relaxed text-slate-700 dark:text-white/70
      [&_h2]:text-2xl [&_h2]:md:text-3xl [&_h2]:font-bold [&_h2]:text-slate-900 [&_h2]:dark:text-white [&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:tracking-tight
      [&_h3]:text-lg [&_h3]:md:text-xl [&_h3]:font-semibold [&_h3]:text-slate-900 [&_h3]:dark:text-white [&_h3]:mt-8 [&_h3]:mb-3
      [&_p]:mb-5 [&_ul]:mb-6 [&_ul]:pl-5 [&_ul]:list-disc [&_ol]:mb-6 [&_ol]:pl-5 [&_ol]:list-decimal [&_li]:mb-2
      [&_a]:text-[#E21F26] [&_a]:underline [&_a]:underline-offset-2 [&_strong]:text-slate-900 [&_strong]:dark:text-white
      [&_table]:w-full [&_table]:mb-6 [&_table]:text-sm [&_th]:text-left [&_th]:p-2 [&_th]:border-b [&_th]:border-black/10 [&_th]:dark:border-white/10 [&_td]:p-2 [&_td]:border-b [&_td]:border-black/5 [&_td]:dark:border-white/5"
    >
      {children}
    </div>
  );
}
