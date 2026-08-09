import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Skills } from '@/components/Skills';
import { Projects } from '@/components/Projects';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { AuroraBackground } from '@/components/AuroraBackground';
import { ScrollProgress } from '@/components/ScrollProgress';
import { CursorGlow } from '@/components/CursorGlow';
import type { Profile, Project, Skill } from '@/lib/supabase';

export function PortfolioPage({
  profile,
  projects,
  skills,
}: {
  profile: Profile | null;
  projects: Project[];
  skills: Skill[];
}) {
  return (
    <div className="relative min-h-screen">
      <AuroraBackground />
      <CursorGlow />
      <ScrollProgress />
      <Navbar name={profile?.name ?? 'Portfolio'} />
      <main>
        <Hero profile={profile} />
        <About profile={profile} projects={projects} skills={skills} />
        <Skills skills={skills} />
        <Projects projects={projects} />
        <Contact profile={profile} />
      </main>
      <Footer profile={profile} />
    </div>
  );
}
