import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
const endpoint = '/api/site/';

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}

export function AuthProvider({children}: {children: ReactNode}) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    fetch(endpoint + 'session')
      .then(response => response.json())
      .then(data => { if (mounted) setUser(data.user ?? null); })
      .catch(() => {})
      .finally(() => { if (mounted) setIsLoading(false); });
    return () => { mounted = false; };
  }, []);

  async function updateSession(operation: string, fields: Record<string, string>) {
    setIsLoading(true);
    try {
      const result = await fetch(endpoint + operation, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(fields),
      });
      if (!result.ok) return false;
      const data = await result.json();
      setUser(data.user ?? null);
      return true;
    } catch {
      return false;
    } finally {
      setIsLoading(false);
    }
  }

  return <AuthContext.Provider value={{
    user, isLoading,
    login: (email, password) => updateSession('login', {email, password}),
    signup: (name, email, password) => updateSession('signup', {name, email, password}),
    logout: () => { void updateSession('logout', {}); },
  }}>{children}</AuthContext.Provider>;
}

