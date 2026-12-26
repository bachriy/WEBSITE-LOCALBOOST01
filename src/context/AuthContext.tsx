import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

const TOKEN_STORAGE_KEY = 'localboost_auth_token_v1';

export interface AppUser {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string | null;
  emailVerified: boolean;
  role: 'client' | 'admin';
  credits: number;
}

export interface UserWorkspaceProfile {
  ownerId: string;
  displayName: string;
  role: 'client' | 'admin';
  credits: number;
}

export interface AuthActionResult {
  ok: boolean;
  error?: string;
  code?: string;
}

interface AuthContextValue {
  authReady: boolean;
  user: AppUser | null;
  profile: UserWorkspaceProfile | null;
  isAdmin: boolean;
  authError: string;
  signInWithGoogle: () => Promise<AuthActionResult>;
  signInWithEmail: (
    email: string,
    password: string,
    captchaProof?: string,
  ) => Promise<AuthActionResult>;
  signUpWithEmail: (
    displayName: string,
    email: string,
    password: string,
    captchaProof?: string,
  ) => Promise<AuthActionResult>;
  resetPassword: (email: string, captchaProof?: string) => Promise<AuthActionResult>;
  logout: () => Promise<void>;
  setLocalCredits: (next: number) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function getStoredToken(): string | null {
  try {
    return sessionStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

function setStoredToken(token: string | null) {
  try {
    if (token) sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
    else sessionStorage.removeItem(TOKEN_STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
}

function toProfile(user: AppUser): UserWorkspaceProfile {
  return {
    ownerId: user.uid,
    displayName: user.displayName,
    role: user.role,
    credits: user.credits,
  };
}

function authHeaders(): Record<string, string> {
  const token = getStoredToken();
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<AppUser | null>(null);
  const [profile, setProfile] = useState<UserWorkspaceProfile | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authError, setAuthError] = useState('');

  useEffect(() => {
    let active = true;
    const token = getStoredToken();
    const headers: Record<string, string> = {};
    if (token) headers.Authorization = `Bearer ${token}`;

    fetch('/api/auth/me', {
      method: 'GET',
      credentials: 'include',
      headers,
      cache: 'no-store',
    })
      .then((res) => res.json() as Promise<{ user?: AppUser | null }>)
      .then((data) => {
        if (!active) return;
        const nextUser = data.user ?? null;
        setUser(nextUser);
        setProfile(nextUser ? toProfile(nextUser) : null);
        setIsAdmin(nextUser?.role === 'admin');
        if (!nextUser) setStoredToken(null);
      })
      .catch(() => {
        if (!active) return;
        setUser(null);
        setProfile(null);
        setIsAdmin(false);
      })
      .finally(() => {
        if (active) setAuthReady(true);
      });

    return () => {
      active = false;
    };
  }, []);

  const applyAuthenticatedUser = (nextUser: AppUser, token?: string) => {
    if (token) setStoredToken(token);
    setUser(nextUser);
    setProfile(toProfile(nextUser));
    setIsAdmin(nextUser.role === 'admin');
    setAuthError('');
  };

  const signInWithGoogle = async (): Promise<AuthActionResult> => {
    return {
      ok: false,
      code: 'auth/provider-removed',
      error: 'Please sign in with your email and password.',
    };
  };

  const signInWithEmail = async (
    email: string,
    password: string,
    captchaProof?: string,
  ): Promise<AuthActionResult> => {
    setAuthError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password, captchaProof: captchaProof || '' }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        token?: string;
        user?: AppUser;
        code?: string;
        error?: string;
      };
      if (res.ok && data.ok && data.user) {
        applyAuthenticatedUser(data.user, data.token);
        return { ok: true };
      }
      setAuthError(data.error || 'Sign-in failed.');
      return { ok: false, code: data.code, error: data.error };
    } catch {
      const msg = 'Unable to reach the authentication server.';
      setAuthError(msg);
      return { ok: false, code: 'auth/network-error', error: msg };
    }
  };

  const signUpWithEmail = async (
    displayName: string,
    email: string,
    password: string,
    captchaProof?: string,
  ): Promise<AuthActionResult> => {
    setAuthError('');
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          displayName: displayName.trim(),
          email: email.trim(),
          password,
          captchaProof: captchaProof || '',
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        token?: string;
        user?: AppUser;
        code?: string;
        error?: string;
      };
      if (res.ok && data.ok && data.user) {
        applyAuthenticatedUser(data.user, data.token);
        return { ok: true };
      }
      setAuthError(data.error || 'Sign-up failed.');
      return { ok: false, code: data.code, error: data.error };
    } catch {
      const msg = 'Unable to reach the authentication server.';
      setAuthError(msg);
      return { ok: false, code: 'auth/network-error', error: msg };
    }
  };

  const resetPassword = async (
    email: string,
    captchaProof?: string,
  ): Promise<AuthActionResult> => {
    setAuthError('');
    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), captchaProof: captchaProof || '' }),
      });
      const data = (await res.json()) as { ok?: boolean; code?: string; error?: string };
      if (res.ok && data.ok) {
        return { ok: true };
      }
      return { ok: false, code: data.code, error: data.error };
    } catch {
      return { ok: false, code: 'auth/network-error', error: 'Network error.' };
    }
  };

  const logout = async () => {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
        headers: authHeaders(),
      });
    } catch {
      // ignore network errors on logout
    }
    setStoredToken(null);
    setUser(null);
    setProfile(null);
    setIsAdmin(false);
    setAuthError('');
  };

  const setLocalCredits = (next: number) => {
    const clamped = Math.max(0, Math.min(5000, Math.round(next)));
    setProfile((prev) => (prev ? { ...prev, credits: clamped } : prev));
    setUser((prev) => (prev ? { ...prev, credits: clamped } : prev));
    if (getStoredToken()) {
      void fetch('/api/auth/profile', {
        method: 'PATCH',
        credentials: 'include',
        headers: authHeaders(),
        body: JSON.stringify({ credits: clamped }),
      }).catch(() => {
        // ignore background sync errors
      });
    }
  };

  return (
    <AuthContext.Provider
      value={{
        authReady,
        user,
        profile,
        isAdmin,
        authError,
        signInWithGoogle,
        signInWithEmail,
        signUpWithEmail,
        resetPassword,
        logout,
        setLocalCredits,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
