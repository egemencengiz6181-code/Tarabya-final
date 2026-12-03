/** Navbar sabit olduğu için üst boşluk bırakan, dar okuma genişlikli sayfa kabı. */
export default function PageShell({ children, wide = false }: { children: React.ReactNode; wide?: boolean }) {
  return (
    <div className="relative z-10 pt-36 md:pt-40 pb-24">
      <div className={`mx-auto px-6 ${wide ? 'max-w-6xl' : 'max-w-3xl'}`}>{children}</div>
    </div>
  );
}
