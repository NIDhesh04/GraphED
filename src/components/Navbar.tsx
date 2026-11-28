import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  onTryDemo: () => void;
}

const NAV_LINKS = [
  { href: '#problem', label: 'The problem' },
  { href: '#multi-hop', label: 'Multi-hop' },
  { href: '#reasoning', label: 'Reasoning' },
  { href: '#proof', label: 'Results' },
  { href: '#architecture', label: 'Architecture' },
];

export default function Navbar({ onTryDemo }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-14 border-b border-slate-200/80 bg-[#F8FAFC]/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#090D16]/90">
      <div className="mx-auto flex h-full max-w-screen-2xl items-center justify-between gap-8 px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* Zone 1: Single text wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-slate-900 transition-opacity hover:opacity-80 whitespace-nowrap shrink-0 dark:text-slate-50"
        >
          GraphED
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors hover:text-slate-950 hover:underline hover:underline-offset-4 dark:hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-500"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onTryDemo}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-700 whitespace-nowrap shrink-0 cursor-pointer dark:bg-teal-400 dark:text-slate-950 dark:hover:bg-teal-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500"
          >
            Try the demo
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-200/70 md:hidden dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      {mobileOpen && (
        <div className="border-b border-slate-200 bg-[#F8FAFC] px-5 py-4 md:hidden dark:border-slate-800 dark:bg-[#090D16]">
          <nav aria-label="Mobile" className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-200/60 dark:text-slate-200 dark:hover:bg-slate-800/70"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onTryDemo();
              }}
              className="mt-2 inline-flex h-11 items-center justify-center rounded-lg bg-teal-600 px-4 text-sm font-semibold text-white hover:bg-teal-700 dark:bg-teal-400 dark:text-slate-950"
            >
              Try the demo
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
