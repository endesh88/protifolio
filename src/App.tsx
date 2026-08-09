import { useCallback, useEffect, useState } from 'react';
import { AuthProvider, useAuth } from '@/lib/auth';
import { supabase, type Profile, type Project, type Skill } from '@/lib/supabase';
import { PortfolioPage } from '@/pages/PortfolioPage';
import { AdminLogin } from '@/pages/AdminLogin';
import { AdminDashboard } from '@/pages/AdminDashboard';

type Route = 'portfolio' | 'admin';

function AppContent() {
  const { session, loading } = useAuth();
  const [route, setRoute] = useState<Route>('portfolio');
  const [profile, setProfile] = useState<Profile | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [dataLoading, setDataLoading] = useState(true);

  const loadData = useCallback(async () => {
    const [pRes, projRes, sRes] = await Promise.all([
      supabase.from('profile').select('*').eq('id', 1).maybeSingle(),
      supabase.from('projects').select('*').order('sort_order', { ascending: true }),
      supabase.from('skills').select('*').order('sort_order', { ascending: true }),
    ]);
    setProfile(pRes.data);
    setProjects(projRes.data ?? []);
    setSkills(sRes.data ?? []);
    setDataLoading(false);
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Sync route with URL hash
  useEffect(() => {
    const sync = () => {
      setRoute(window.location.hash === '#admin' ? 'admin' : 'portfolio');
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  const goAdmin = () => {
    window.location.hash = '#admin';
    setRoute('admin');
  };

  const goPortfolio = () => {
    window.location.hash = '';
    setRoute('portfolio');
    window.scrollTo(0, 0);
  };

  if (loading || dataLoading) {
    return (
      <div className="relative min-h-screen flex items-center justify-center bg-base-950">
        <div className="relative flex flex-col items-center gap-4">
          <span className="h-10 w-10 rounded-full border-2 border-teal-accent-500 border-t-transparent animate-spin-slow" style={{ animationDuration: '0.8s' }} />
          <div className="text-base-400 text-sm font-mono">Loading...</div>
        </div>
      </div>
    );
  }

  if (route === 'admin') {
    if (!session) return <AdminLogin onBack={goPortfolio} />;
    return <AdminDashboard onExit={goPortfolio} />;
  }

  return (
    <PortfolioPage
      profile={profile}
      projects={projects}
      skills={skills}
      onAdminClick={goAdmin}
    />
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
