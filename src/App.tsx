import { useCallback, useEffect, useState } from 'react';
import { AuthProvider, useAuth } from '@/lib/auth';
import { api, type Profile, type Project, type Skill } from '@/lib/api';
import { PortfolioPage } from '@/pages/PortfolioPage';
import { AdminLogin } from '@/pages/AdminLogin';
import { AdminDashboard } from '@/pages/AdminDashboard';

type Route = 'portfolio' | 'admin';

function getRouteFromLocation(): Route {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  if (path === '/admin' || window.location.hash === '#admin') return 'admin';
  return 'portfolio';
}

function AppContent() {
  const { session, loading } = useAuth();
  const [route, setRoute] = useState<Route>('portfolio');
  const [profile, setProfile] = useState<Profile | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [dataLoading, setDataLoading] = useState(true);

  const loadData = useCallback(async () => {
    try {
      const [pRes, projRes, sRes] = await Promise.all([
        api.getProfile().catch(() => null),
        api.getProjects().catch(() => []),
        api.getSkills().catch(() => []),
      ]);
      setProfile(pRes);
      setProjects(projRes);
      setSkills(sRes);
    } catch (err) {
      console.error('Failed to load portfolio data:', err);
    } finally {
      setDataLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Sync route with URL changes
  useEffect(() => {
    const sync = () => {
      setRoute(getRouteFromLocation());
    };
    sync();
    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener('hashchange', sync);
    };
  }, []);

  const goPortfolio = () => {
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    } else if (window.location.hash) {
      window.history.pushState({}, '', '/');
    }
    setRoute('portfolio');
    window.scrollTo(0, 0);
  };

  if (loading || dataLoading) {
    return (
      <div className="relative min-h-screen flex items-center justify-center bg-base-950">
        <div className="relative flex flex-col items-center gap-4">
          <span
            className="h-10 w-10 rounded-full border-2 border-teal-accent-500 border-t-transparent animate-spin-slow"
            style={{ animationDuration: '0.8s' }}
          />
          <div className="text-base-400 text-sm font-mono">Loading...</div>
        </div>
      </div>
    );
  }

  if (route === 'admin') {
    if (!session) return <AdminLogin onBack={goPortfolio} />;
    return <AdminDashboard onExit={goPortfolio} />;
  }

  return <PortfolioPage profile={profile} projects={projects} skills={skills} />;
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
