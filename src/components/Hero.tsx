import { useEffect, useState } from 'react';
import { ArrowDown, Download, GitBranch, Link, Mail, Sparkles } from 'lucide-react';
import type { Profile } from '@/lib/supabase';
import { MagneticButton } from './MagneticButton';

const roles = [
  'Full-Stack Engineer',
  'React Specialist',
  'Node.js Developer',
  'API Architect',
  'UI/UX Enthusiast',
];

export function Hero({ profile }: { profile: Profile | null }) {
  const name = profile?.name ?? 'Your Name';
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 40);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIdx((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIdx]);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="relative mx-auto max-w-6xl px-6 pt-24 pb-16 w-full">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-accent-500/20 bg-teal-accent-500/5 px-4 py-1.5 mb-6 animate-fade-up">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-accent-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-accent-400" />
            </span>
            <span className="text-xs font-medium text-teal-accent-300">Available for new projects</span>
          </div>

          {/* Greeting */}
          <p className="font-mono text-sm text-teal-accent-400 mb-4 animate-fade-up" style={{ animationDelay: '0.1s' }}>
            <Sparkles size={14} className="inline mr-2" />
            Hi, I'm
          </p>

          {/* Name with char reveal */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white text-balance">
            {name.split('').map((char, i) => (
              <span
                key={i}
                className="char-reveal"
                style={{ animationDelay: `${0.15 + i * 0.04}s`, whiteSpace: char === ' ' ? 'pre' : 'normal' }}
              >
                {char}
              </span>
            ))}
          </h1>

          {/* Animated role */}
          <div className="mt-4 flex items-center gap-1 animate-fade-up" style={{ animationDelay: '0.5s' }}>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold gradient-text">
              {displayed}
              <span className="ml-1 inline-block w-0.5 h-7 sm:h-8 md:h-9 bg-teal-accent-400 animate-blink align-middle" />
            </h2>
          </div>

          {/* Description */}
          <p className="mt-6 text-lg text-base-400 leading-relaxed max-w-xl animate-fade-up" style={{ animationDelay: '0.6s' }}>
            I build accessible, pixel-perfect web experiences from the database to the UI —
            crafting robust APIs, intuitive interfaces, and everything in between.
          </p>

          {/* CTAs with magnetic effect */}
          <div className="mt-8 flex flex-wrap items-center gap-4 animate-fade-up" style={{ animationDelay: '0.7s' }}>
            <MagneticButton
              href="#projects"
              strength={0.25}
              className="group relative items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-teal-accent-500 to-emerald-accent-500 text-base-950 font-semibold text-sm overflow-hidden hover:shadow-2xl hover:shadow-teal-accent-500/30"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:translate-x-full transition-transform duration-700" />
              View My Work
              <ArrowDown size={16} className="transition-transform group-hover:translate-y-0.5" />
            </MagneticButton>

            {profile?.cv_url && (
              <MagneticButton
                href={profile.cv_url}
                strength={0.2}
                className="group items-center gap-2 px-7 py-3.5 rounded-xl border border-white/10 bg-white/5 text-base-100 hover:text-white hover:border-teal-accent-500/40 hover:bg-teal-accent-500/10 font-medium text-sm"
              >
                <Download size={16} className="transition-transform group-hover:translate-y-0.5" />
                Download CV
              </MagneticButton>
            )}
          </div>

          {/* Social icons */}
          <div className="mt-10 flex items-center gap-3 animate-fade-up" style={{ animationDelay: '0.8s' }}>
            {profile?.github_url && (
              <SocialIcon href={profile.github_url} label="GitHub">
                <GitBranch size={20} />
              </SocialIcon>
            )}
            {profile?.linkedin_url && (
              <SocialIcon href={profile.linkedin_url} label="LinkedIn">
                <Link size={20} />
              </SocialIcon>
            )}
            {profile?.email && (
              <SocialIcon href={`mailto:${profile.email}`} label="Email">
                <Mail size={20} />
              </SocialIcon>
            )}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-base-500 hover:text-teal-accent-400 transition-colors"
        aria-label="Scroll down"
      >
        <span className="flex flex-col items-center gap-1">
          <span className="text-xs font-mono uppercase tracking-widest text-base-600">Scroll</span>
          <span className="flex h-9 w-6 justify-center rounded-full border-2 border-base-700 p-1">
            <span className="h-2 w-1 rounded-full bg-teal-accent-400 animate-bounce-subtle" />
          </span>
        </span>
      </a>
    </section>
  );
}

function SocialIcon({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-base-400 hover:text-teal-accent-300 hover:border-teal-accent-500/40 hover:bg-teal-accent-500/10 hover:scale-110 hover:-rotate-6 transition-all duration-300"
    >
      {children}
    </a>
  );
}
