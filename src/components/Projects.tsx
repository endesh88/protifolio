import { useRef, useState } from 'react';
import { ExternalLink, GitBranch, Star } from 'lucide-react';
import type { Project } from '@/lib/supabase';
import { Reveal } from './Reveal';
import { StaggeredText } from './StaggeredText';

export function Projects({ projects }: { projects: Project[] }) {
  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="flex items-center gap-3 mb-2">
            <span className="h-px w-12 bg-gradient-to-r from-teal-accent-500 to-transparent" />
            <p className="font-mono text-sm text-teal-accent-400">03 / Projects</p>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-12 text-balance">
            <StaggeredText text="Things I've built" />
          </h2>
        </Reveal>

        {projects.length === 0 ? (
          <p className="text-base-400">No projects added yet.</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((p, i) => (
              <Reveal key={p.id} delay={i * 100}>
                <ProjectCard project={p} index={i} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });

  // 3D tilt + glow follow on mouse move
  const handleMouseMove = (e: React.MouseEvent) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
    setGlowPos({ x: (x / rect.width) * 100, y: (y / rect.height) * 100 });
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    setGlowPos({ x: 50, y: 50 });
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative rounded-2xl gradient-border glass overflow-hidden transition-transform duration-200 ease-out h-full"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Radial glow following cursor */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(400px circle at ${glowPos.x}% ${glowPos.y}%, rgba(34, 211, 238, 0.08), transparent 40%)`,
        }}
      />

      {/* Image */}
      {project.image_url && (
        <div className="relative aspect-video overflow-hidden bg-base-800">
          <img
            src={project.image_url}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-base-950/80 via-transparent to-transparent" />
          {project.featured && (
            <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-amber-accent-500/20 border border-amber-accent-400/30 px-2.5 py-1 text-xs text-amber-accent-400 backdrop-blur-sm animate-pulse-glow">
              <Star size={11} className="fill-amber-accent-400" />
              Featured
            </span>
          )}
          {/* Project number badge */}
          <span className="absolute top-3 left-3 flex h-8 w-8 items-center justify-center rounded-lg bg-base-950/60 backdrop-blur-sm border border-white/10 text-xs font-mono font-bold text-teal-accent-400">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>
      )}

      {/* Body */}
      <div className="relative p-6">
        {!project.image_url && project.featured && (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-accent-500/20 border border-amber-accent-400/30 px-2.5 py-1 text-xs text-amber-accent-400 mb-3">
            <Star size={11} className="fill-amber-accent-400" />
            Featured
          </span>
        )}

        {!project.image_url && (
          <span className="absolute top-6 right-6 flex h-8 w-8 items-center justify-center rounded-lg bg-base-800/60 border border-white/10 text-xs font-mono font-bold text-teal-accent-400">
            {String(index + 1).padStart(2, '0')}
          </span>
        )}

        <h3 className="text-xl font-semibold text-white group-hover:text-teal-accent-300 transition-colors duration-300 mb-2">
          {project.title}
        </h3>

        <p className="text-sm text-base-400 leading-relaxed mb-4">{project.description}</p>

        {project.tech_stack.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-5">
            {project.tech_stack.map((t, ti) => (
              <span
                key={t}
                className="px-2.5 py-1 rounded-md text-xs font-mono bg-teal-accent-500/10 text-teal-accent-300 border border-teal-accent-500/20 group-hover:border-teal-accent-500/40 transition-colors"
                style={{ transitionDelay: `${ti * 30}ms` }}
              >
                {t}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center gap-3">
          {project.live_url && (
            <a
              href={project.live_url}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm text-base-200 hover:text-white hover:bg-teal-accent-500/10 transition-all duration-200"
            >
              <ExternalLink size={15} className="group-hover/btn:scale-110 group-hover/btn:-translate-y-0.5 transition-transform" />
              Live Demo
            </a>
          )}
          {project.repo_url && (
            <a
              href={project.repo_url}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm text-base-200 hover:text-white hover:bg-teal-accent-500/10 transition-all duration-200"
            >
              <GitBranch size={15} className="group-hover/btn:scale-110 transition-transform" />
              Source
            </a>
          )}
        </div>
      </div>

      {/* Hover glow line at bottom */}
      <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-teal-accent-400 to-emerald-accent-400 group-hover:w-full transition-all duration-500" />
    </article>
  );
}
