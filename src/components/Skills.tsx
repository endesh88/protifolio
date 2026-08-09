import { Code2 } from 'lucide-react';
import type { Skill } from '@/lib/supabase';
import { Reveal } from './Reveal';
import { StaggeredText } from './StaggeredText';

export function Skills({ skills }: { skills: Skill[] }) {
  const categories = Array.from(new Set(skills.map((s) => s.category)));

  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="flex items-center gap-3 mb-2">
            <span className="h-px w-12 bg-gradient-to-r from-teal-accent-500 to-transparent" />
            <p className="font-mono text-sm text-teal-accent-400">02 / Skills</p>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-12 text-balance">
            <StaggeredText text="Technologies I work with" />
          </h2>
        </Reveal>

        {skills.length === 0 ? (
          <p className="text-base-400">No skills added yet.</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat, i) => (
              <Reveal key={cat} delay={i * 80}>
                <div className="gradient-border group relative h-full rounded-2xl glass p-6 overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-teal-accent-500/10">
                  {/* Glow on hover */}
                  <div className="absolute -top-16 -right-16 h-32 w-32 rounded-full bg-teal-accent-500/10 blur-[50px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  {/* Animated top border */}
                  <div className="absolute top-0 left-0 h-px w-0 bg-gradient-to-r from-teal-accent-400 to-emerald-accent-400 group-hover:w-full transition-all duration-500" />

                  <div className="relative flex items-center gap-2.5 mb-5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-teal-accent-500/20 to-emerald-accent-500/10 text-teal-accent-400 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                      <Code2 size={18} />
                    </span>
                    <h3 className="font-semibold text-white text-lg">{cat}</h3>
                  </div>

                  <div className="relative flex flex-wrap gap-2">
                    {skills
                      .filter((s) => s.category === cat)
                      .map((s, si) => (
                        <span
                          key={s.id}
                          className="px-3 py-1.5 rounded-lg bg-base-800/50 border border-white/5 text-sm text-base-200 hover:border-teal-accent-500/40 hover:text-white hover:bg-teal-accent-500/10 hover:scale-110 hover:-rotate-3 transition-all duration-200 cursor-default"
                          style={{ transitionDelay: `${si * 20}ms` }}
                        >
                          {s.name}
                        </span>
                      ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
