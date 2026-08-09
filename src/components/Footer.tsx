import { ArrowUp, Heart } from 'lucide-react';
import type { Profile } from '@/lib/supabase';

export function Footer({ profile }: { profile: Profile | null }) {
  const name = profile?.name ?? 'Portfolio';
  const initials = name.split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase();

  return (
    <footer className="relative border-t border-white/5 py-12 overflow-hidden">
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 h-px w-full overflow-hidden">
        <div className="h-full w-1/3 bg-gradient-to-r from-transparent via-teal-accent-400 to-transparent animate-shimmer" />
      </div>

      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center gap-6">
          <a href="#home" className="group flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-teal-accent-500 to-emerald-accent-600 text-base-950 font-mono text-sm font-bold transition-transform group-hover:scale-110 group-hover:-rotate-12 group-active:scale-95">
              {initials || 'P'}
            </span>
            <span className="font-mono text-sm font-semibold text-white">{name}</span>
          </a>

          <div className="flex items-center gap-6 text-sm text-base-400">
            <a href="#about" className="hover:text-teal-accent-300 transition-colors">About</a>
            <a href="#skills" className="hover:text-teal-accent-300 transition-colors">Skills</a>
            <a href="#projects" className="hover:text-teal-accent-300 transition-colors">Projects</a>
            <a href="#contact" className="hover:text-teal-accent-300 transition-colors">Contact</a>
          </div>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-base-400 hover:text-teal-accent-300 hover:border-teal-accent-500/40 hover:bg-teal-accent-500/10 hover:scale-110 hover:-translate-y-1 transition-all"
            aria-label="Back to top"
          >
            <ArrowUp size={18} className="group-hover:-translate-y-0.5 transition-transform" />
          </button>

          <div className="flex flex-col sm:flex-row items-center gap-3 text-center">
            <p className="text-sm text-base-500">
              &copy; {new Date().getFullYear()} {name}. All rights reserved.
            </p>
            <span className="hidden sm:inline text-base-700">·</span>
            <p className="inline-flex items-center gap-1.5 text-xs font-mono text-base-600">
              Built with <Heart size={11} className="text-rose-accent-400 fill-rose-accent-400" /> React, Tailwind & Supabase
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
