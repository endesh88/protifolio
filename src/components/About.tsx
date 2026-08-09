import { Zap, Code, Server, Palette, ArrowRight } from 'lucide-react';
import type { Profile, Project, Skill } from '@/lib/supabase';
import { Reveal } from './Reveal';
import { StaggeredText } from './StaggeredText';
import { AnimatedCounter } from './AnimatedCounter';
import developerPortrait from '../assets/endeshaw.JPG';

export function About({ profile, projects, skills }: { profile: Profile | null; projects: Project[]; skills: Skill[] }) {
  const stats = [
    { icon: <Code size={20} />, label: 'Projects', value: projects.length, suffix: '' },
    { icon: <Zap size={20} />, label: 'Years Exp', value: 1, suffix: '+' },
    { icon: <Server size={20} />, label: 'APIs Built', value: projects.length, suffix: '' },
    { icon: <Palette size={20} />, label: 'Skills', value: skills.length, suffix: '' },
  ];
  const bio =
    profile?.bio ||
    'I am a high-impact Full-Stack Software Engineer dedicated to crafting end-to-end web applications with sleek user experiences and rock-solid backend architectures. Specialized in React, TypeScript, Node.js, Express, and MongoDB, I bridge the gap between intuitive UI design and scalable server-side systems. From architecting RESTful APIs and database schemas to optimizing web performance, I focus on delivering clean, maintainable, and production-ready software solutions.';
  const initials = getInitials(profile?.name ?? 'Profile');

  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="mb-2 flex items-center gap-3">
            <span className="h-px w-12 bg-gradient-to-r from-teal-accent-500 to-transparent" />
            <p className="font-mono text-sm text-teal-accent-400">01 / About</p>
          </div>
          <h2 className="mb-12 text-3xl font-bold text-white text-balance md:text-5xl">
            <StaggeredText text="A bit about me" />
          </h2>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal delay={100}>
            <div className="gradient-border relative overflow-hidden rounded-[1.75rem] glass p-4 md:p-5 min-h-[460px] group">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(45,212,191,0.2),_transparent_55%)]" />
              <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-teal-accent-500/15 blur-3xl transition-colors duration-700 group-hover:bg-teal-accent-500/25" />
              <div className="relative flex h-full flex-col overflow-hidden rounded-[1.35rem] border border-white/10 bg-base-950/70">
                <div className="relative flex-1 overflow-hidden rounded-[1.1rem]">
                  <img
                    src={developerPortrait}
                    alt={profile?.name ? `${profile.name} portrait` : 'Developer portrait'}
                    className="portrait-drift h-full min-h-[360px] w-full object-cover object-top"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-base-950 via-base-950/45 to-transparent" />
                <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-[11px] font-mono uppercase tracking-[0.32em] text-teal-accent-200 backdrop-blur-md animate-fade-up">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-accent-400 shadow-[0_0_16px_rgba(52,211,153,0.8)]" />
                  Live profile
                </div>
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 md:p-6">
                  <div className="max-w-[75%]">
                    <p className="font-mono text-[0.65rem] uppercase tracking-[0.42em] text-teal-accent-300/90 animate-fade-up">
                      Developer portrait
                    </p>
                    <h3 className="mt-2 text-3xl font-semibold tracking-tight text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.55)] animate-fade-up">
                      {profile?.name || 'Your Name'}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-teal-accent-200/95 animate-fade-up">
                      {profile?.title || 'Full-Stack Engineer'}
                    </p>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-base-100/80 animate-fade-up">
                      Crafting clean interfaces, robust APIs, and polished experiences with a product-focused mindset.
                    </p>
                  </div>
                  <div className="hidden rounded-full border border-white/10 bg-white/8 px-4 py-2 text-xs font-mono uppercase tracking-[0.28em] text-base-100/80 backdrop-blur-md md:block animate-fade-up">
                    Open to work
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col gap-6">
            <Reveal delay={200}>
              <div className="gradient-border relative h-full overflow-hidden rounded-[1.75rem] glass p-8 md:p-10 group">
                <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-teal-accent-600/10 blur-[60px] transition-colors duration-700 group-hover:bg-teal-accent-600/20" />
                <div className="absolute left-0 top-0 h-px w-full overflow-hidden">
                  <div className="h-full w-1/3 animate-shimmer bg-gradient-to-r from-transparent via-teal-accent-400 to-transparent" />
                </div>
                <p className="relative text-lg leading-relaxed text-base-200">{bio}</p>

                <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-base-300">
                  <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Full-Stack Architecture</span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">React & TypeScript</span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Node.js & Express</span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">MongoDB & REST APIs</span>
                </div>

                <a
                  href="#projects"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-teal-accent-300 transition-colors hover:text-teal-accent-200"
                >
                  View selected work
                  <ArrowRight size={16} />
                </a>
              </div>
            </Reveal>

            <Reveal delay={300}>
              <div className="grid grid-cols-2 gap-3">
                {stats.map((s, i) => (
                  <div
                    key={s.label}
                    className="gradient-border rounded-2xl glass p-4 text-center transition-all duration-300 group hover:-translate-y-1 hover:scale-[1.02]"
                    style={{ animationDelay: `${i * 50}ms` }}
                  >
                    <span className="mb-2 inline-flex text-teal-accent-400 transition-transform duration-300 group-hover:scale-125">
                      {s.icon}
                    </span>
                    <p className="text-2xl font-bold text-white">
                      <AnimatedCounter value={s.value} suffix={s.suffix} />
                    </p>
                    <p className="mt-0.5 text-xs text-base-400">{s.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

       
      </div>
    </section>
  );
}

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}
