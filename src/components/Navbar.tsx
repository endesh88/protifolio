import { useEffect, useState } from 'react';
import { Menu, X, Lock } from 'lucide-react';

const links = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar({ name, onAdminClick }: { name: string; onAdminClick: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      // Track active section
      const sections = links.map((l) => document.querySelector(l.href));
      const scrollY = window.scrollY + 100;
      for (let i = sections.length - 1; i >= 0; i--) {
        const sec = sections[i] as HTMLElement | null;
        if (sec && sec.offsetTop <= scrollY) {
          setActive(links[i].href);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const initials = name.split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase();

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass border-b border-white/5 py-0' : 'bg-transparent py-2'
      }`}
    >
      <nav className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="group flex items-center gap-2.5">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-teal-accent-500 to-emerald-accent-600 text-base-950 font-mono text-sm font-bold transition-transform group-hover:scale-110 group-hover:rotate-12 group-active:scale-95">
            {initials || 'P'}
            <span className="absolute inset-0 rounded-lg bg-gradient-to-br from-teal-accent-400 to-emerald-accent-400 opacity-0 group-hover:opacity-60 blur-md transition-opacity duration-300" />
          </span>
          <span className="font-mono text-sm font-semibold tracking-tight text-white hidden sm:block">
            {name || 'Portfolio'}
          </span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`relative px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                  active === l.href ? 'text-white' : 'text-base-400 hover:text-white'
                }`}
              >
                {l.label}
                {active === l.href && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-6 rounded-full bg-gradient-to-r from-teal-accent-400 to-emerald-accent-400 animate-pulse-glow" />
                )}
              </a>
            </li>
          ))}
        </ul>

        {/* Admin button */}
        <div className="hidden md:block">
          <button
            onClick={onAdminClick}
            className="group inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-base-300 hover:text-white hover:border-teal-accent-500/40 hover:bg-teal-accent-500/10 transition-all duration-300"
          >
            <Lock size={13} className="transition-transform group-hover:scale-110" />
            Admin
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-base-200 p-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          open ? 'max-h-96 glass border-b border-white/5' : 'max-h-0'
        }`}
      >
        <ul className="px-6 py-4 space-y-1">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className={`block rounded-lg px-4 py-2.5 text-sm transition-colors ${
                  active === l.href
                    ? 'text-white bg-teal-accent-500/10'
                    : 'text-base-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <button
              onClick={() => {
                setOpen(false);
                onAdminClick();
              }}
              className="flex w-full items-center gap-2 rounded-lg px-4 py-2.5 text-sm text-base-300 hover:text-white hover:bg-white/5 transition-colors"
            >
              <Lock size={14} />
              Admin
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
}
