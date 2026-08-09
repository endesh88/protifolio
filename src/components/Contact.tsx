import { ArrowUpRight, Download, GitBranch, Link, Mail, MapPin, Phone } from 'lucide-react';
import type { Profile } from '@/lib/supabase';
import { Reveal } from './Reveal';
import { StaggeredText } from './StaggeredText';
import { MagneticButton } from './MagneticButton';

export function Contact({ profile }: { profile: Profile | null }) {
  const email = profile?.email ?? '';

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl gradient-border glass-strong p-8 md:p-12 group">
            {/* Animated glow orbs */}
            <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-teal-accent-600/15 blur-[100px] animate-pulse-glow pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-emerald-accent-600/10 blur-[90px] animate-pulse-glow pointer-events-none" style={{ animationDelay: '2s' }} />
            {/* Shimmer line */}
            <div className="absolute top-0 left-0 h-px w-full overflow-hidden">
              <div className="h-full w-1/3 bg-gradient-to-r from-transparent via-teal-accent-400 to-transparent animate-shimmer" />
            </div>

            <div className="relative grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3 mb-2">
                  <span className="h-px w-12 bg-gradient-to-r from-teal-accent-500 to-transparent" />
                  <p className="font-mono text-sm text-teal-accent-400">04 / Contact</p>
                </div>
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 text-balance">
                  <StaggeredText text="Let's build something together" />
                </h2>
                <p className="text-lg text-base-400 mb-8">
                  I'm always open to discussing new projects, creative ideas, or opportunities
                  to be part of your vision.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  {email && (
                    <MagneticButton
                      href={`mailto:${email}`}
                      strength={0.15}
                      className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-accent-500 to-emerald-accent-500 px-5 py-3 text-sm font-semibold text-base-950 hover:from-teal-accent-400 hover:to-emerald-accent-400 transition-all"
                    >
                      <Mail size={16} />
                      Send Email
                      <ArrowUpRight
                        size={18}
                        className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      />
                    </MagneticButton>
                  )}

                  {profile?.cv_url && (
                    <a
                      href={profile.cv_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 rounded-full border border-teal-accent-500/30 bg-teal-accent-500/10 px-4 py-3 text-sm font-medium text-teal-accent-300 hover:bg-teal-accent-500/20 hover:text-white transition-all"
                    >
                      <Download size={16} className="group-hover:translate-y-0.5 transition-transform" />
                      Download CV
                    </a>
                  )}
                </div>
              </div>

              <div className="grid gap-4">
                {profile?.location && (
                  <ContactDetail icon={<MapPin size={18} />} label="Location" value={profile.location} />
                )}
                {profile?.phone && (
                  <ContactDetail icon={<Phone size={18} />} label="Phone" value={profile.phone} href={`tel:${profile.phone}`} />
                )}
                {profile?.email && (
                  <ContactDetail icon={<Mail size={18} />} label="Email" value={profile.email} href={`mailto:${profile.email}`} />
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ContactPill({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-base-300 hover:text-white hover:border-teal-accent-500/40 hover:bg-teal-accent-500/10 hover:scale-110 hover:-rotate-2 transition-all duration-300"
    >
      <span className="text-teal-accent-400 group-hover:scale-125 transition-transform duration-300">{icon}</span>
      {label}
    </a>
  );
}

function ContactDetail({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-base-900/40 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-teal-accent-500/30 hover:bg-teal-accent-500/10">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-accent-500/10 text-teal-accent-300 ring-1 ring-teal-accent-500/10">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-base-500">{label}</p>
        <p className="mt-1 break-words text-sm text-base-100">{value}</p>
      </div>
    </div>
  );

  if (!href) return content;

  return (
    <a href={href} className="block">
      {content}
    </a>
  );
}
