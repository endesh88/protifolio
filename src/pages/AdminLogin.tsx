import { useState } from 'react';
import { ArrowLeft, Lock, Mail, ShieldCheck } from 'lucide-react';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { AuroraBackground } from '@/components/AuroraBackground';

export function AdminLogin({ onBack }: { onBack: () => void }) {
  const { setSessionToken } = useAuth();
  const adminEmail = import.meta.env.ADMIN_EMAIL as string | undefined;
  const adminPassword = import.meta.env.ADMIN_PASSWORD as string | undefined;

  const [email, setEmail] = useState(adminEmail ?? '');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const data = await api.login(email, password);
      setSessionToken(data.token);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center px-6">
      <AuroraBackground />

      <div className="relative w-full max-w-md animate-scale-in">
        <button
          onClick={onBack}
          className="group inline-flex items-center gap-2 text-sm text-base-400 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back to portfolio
        </button>

        <div className="gradient-border rounded-2xl glass-strong p-8">
          <div className="flex justify-center mb-6">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-accent-500 to-emerald-accent-600 text-base-950">
              <ShieldCheck size={26} />
            </span>
          </div>

          <h1 className="text-2xl font-bold text-white mb-1 text-center">Admin Sign In</h1>
          <p className="text-sm text-base-400 mb-6 text-center">Sign in to manage your portfolio.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-base-300 mb-1.5">Email</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base-500" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input pl-11"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-base-300 mb-1.5">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base-500" />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input pl-11"
                  placeholder="Min. 6 characters"
                />
              </div>
            </div>

            {error && (
              <p className="text-sm text-rose-accent-400 bg-rose-accent-500/10 border border-rose-accent-500/20 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="group relative w-full py-3 rounded-lg bg-gradient-to-r from-teal-accent-500 to-emerald-accent-500 hover:from-teal-accent-400 hover:to-emerald-accent-400 disabled:opacity-50 text-base-950 font-semibold text-sm overflow-hidden transition-all"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:translate-x-full transition-transform duration-700" />
              {loading ? 'Please wait...' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
