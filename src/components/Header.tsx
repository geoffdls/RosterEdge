export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#070b12]/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-cyan-400 text-sm font-black text-slate-950">
            RE
          </span>
          <span>
            <span className="block text-lg font-bold text-white">RosterEdge</span>
            <span className="block text-xs uppercase tracking-[0.22em] text-cyan-200/70">Trade Lab</span>
          </span>
        </a>
        <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
          <a className="transition hover:text-white" href="#features">Features</a>
          <a className="transition hover:text-white" href="#trade-machine">Trade Machine</a>
          <a className="transition hover:text-white" href="#analysis">Analysis</a>
        </nav>
      </div>
    </header>
  );
}
