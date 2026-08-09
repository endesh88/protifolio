import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { getAuthToken, clearAuthToken } from '@/lib/api';

type AuthContextType = {
  session: { token: string } | null;
  loading: boolean;
  logout: () => void;
  setSessionToken: (token: string) => void;
};

const AuthContext = createContext<AuthContextType>({
  session: null,
  loading: true,
  logout: () => {},
  setSessionToken: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<{ token: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getAuthToken();
    if (token) {
      setSession({ token });
    } else {
      setSession(null);
    }
    setLoading(false);
  }, []);

  const logout = () => {
    clearAuthToken();
    setSession(null);
  };

  const setSessionToken = (token: string) => {
    setSession({ token });
  };

  return (
    <AuthContext.Provider value={{ session, loading, logout, setSessionToken }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
