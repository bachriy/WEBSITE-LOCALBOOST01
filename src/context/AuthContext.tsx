import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import type {
  AccountStatus,
  EntitlementServiceId,
  PlanTierId,
  StaffPermissionId,
  UserRole,
} from '../types/rbac';
import { initGoogleAuthListener, signInWithGooglePopup, signOutGoogle } from '../lib/googleAuth';

/**
 * In-memory only Bearer token (never written to localStorage or sessionStorage).
 * Cross-reload session persistence is handled by the HttpOnly; Secure; SameSite=None
 * session cookie issued by the Express server.
 */
let memoryAuthToken: string | null = null;

export interface AppUser {
  uid: string;
  email: string;
  displayName: string;
  companyName?: string;
  city?: string;
  photoURL: string | null;
  emailVerified: boolean;
  role: UserRole;
  status: AccountStatus;
  planId: PlanTierId;
  credits: number;
  permissions: StaffPermissionId[];
  enabledServices: EntitlementServiceId[];
  createdAt?: string;
  lastLoginAt?: string;
  lockedUntil?: string | null;
}

export interface UserWorkspaceProfile {
  ownerId: string;
  displayName: string;
  companyName?: string;
  city?: string;
  role: UserRole;
  status: AccountStatus;
  planId: PlanTierId;
  credits: number;
  permissions: StaffPermissionId[];
  enabledServices: EntitlementServiceId[];
}

export interface AuthActionResult {
  ok: boolean;
  error?: string;
  code?: string;
  role?: UserRole;
}

interface AuthContextValue {
  authReady: boolean;
  user: AppUser | null;
  profile: UserWorkspaceProfile | null;
  isAdmin: boolean;
  isStaff: boolean;
  isStaffOrAdmin: boolean;
  needsAdminSetup: boolean;
  googleOnlyAccess: boolean;
  authError: string;
  hasPermission: (permission: StaffPermissionId) => boolean;
  hasService: (serviceId: EntitlementServiceId) => boolean;
  authFetch: (input: string, init?: RequestInit) => Promise<Response>;
  refreshSession: () => Promise<AppUser | null>;
  refreshBootstrapStatus: () => Promise<boolean>;
  bootstrapAdmin: (
    displayName: string,
    email: string,
    password: string,
    captchaProof?: string,
  ) => Promise<AuthActionResult>;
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
    planId?: PlanTierId,
  ) => Promise<AuthActionResult>;
  resetPassword: (email: string, captchaProof?: string) => Promise<AuthActionResult>;
  logout: () => Promise<void>;
  setLocalCredits: (next: number) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function toProfile(user: AppUser): UserWorkspaceProfile {
  return {
    ownerId: user.uid,
    displayName: user.displayName,
    companyName: user.companyName,
    city: user.city,
    role: user.role,
    status: user.status || 'active',
    planId: user.planId || 'free',
    credits: user.credits,
    permissions: Array.isArray(user.permissions) ? user.permissions : [],
    enabledServices: Array.isArray(user.enabledServices) ? user.enabledServices : [],
  };
}

function buildAuthHeaders(extra?: HeadersInit): Headers {
  const headers = new Headers(extra);
  if (memoryAuthToken && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${memoryAuthToken}`);
  }
  return headers;
}

function normalizeClientUser(raw: Partial<AppUser> & { uid: string; email: string }): AppUser {
  const role: UserRole =
    raw.role === 'admin' || raw.role === 'staff' || raw.role === 'client' ? raw.role : 'client';
  return {
    uid: raw.uid,
    email: raw.email,
    displayName: raw.displayName || raw.email.split('@')[0] || 'User',
    companyName: raw.companyName,
    city: raw.city,
    photoURL: raw.photoURL ?? null,
    emailVerified: Boolean(raw.emailVerified),
    role,
    status: raw.status === 'pending' || raw.status === 'suspended' ? raw.status : 'active',
    planId:
      raw.planId === 'free' ||
      raw.planId === 'growth' ||
      raw.planId === 'pro' ||
      raw.planId === 'websites' ||
      raw.planId === 'custom'
        ? raw.planId
        : 'free',
    credits: typeof raw.credits === 'number' ? raw.credits : 0,
    permissions: Array.isArray(raw.permissions) ? raw.permissions : [],
    enabledServices: Array.isArray(raw.enabledServices) ? raw.enabledServices : [],
    createdAt: raw.createdAt,
    lastLoginAt: raw.lastLoginAt,
    lockedUntil: raw.lockedUntil ?? null,
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<AppUser | null>(null);
  const [profile, setProfile] = useState<UserWorkspaceProfile | null>(null);
  const [needsAdminSetup, setNeedsAdminSetup] = useState(false);
  const [googleOnlyAccess, setGoogleOnlyAccess] = useState(true);
  const [authError, setAuthError] = useState('');

  const applyAuthenticatedUser = useCallback((rawUser: AppUser, token?: string) => {
    if (token) memoryAuthToken = token;
    const nextUser = normalizeClientUser(rawUser);
    setUser(nextUser);
    setProfile(toProfile(nextUser));
    setAuthError('');
    return nextUser;
  }, []);

  const clearAuth = useCallback(() => {
    memoryAuthToken = null;
    setUser(null);
    setProfile(null);
  }, []);

  const refreshBootstrapStatus = useCallback(async (): Promise<boolean> => {
    try {
      const res = await fetch('/api/admin/bootstrap-status', {
        method: 'GET',
        credentials: 'include',
        cache: 'no-store',
      });
      if (!res.ok) return false;
      const data = (await res.json()) as { needsAdminSetup?: boolean; googleOnlyAccess?: boolean };
      const needed = Boolean(data.needsAdminSetup);
      setNeedsAdminSetup(needed);
      if (typeof data.googleOnlyAccess === 'boolean') {
        setGoogleOnlyAccess(data.googleOnlyAccess);
      }
      return needed;
    } catch {
      return false;
    }
  }, []);

  const refreshSession = useCallback(async (): Promise<AppUser | null> => {
    try {
      const res = await fetch('/api/auth/me', {
        method: 'GET',
        credentials: 'include',
        headers: buildAuthHeaders(),
        cache: 'no-store',
      });
      if (!res.ok) {
        clearAuth();
        return null;
      }
      const data = (await res.json()) as { user?: AppUser | null };
      if (data.user) {
        return applyAuthenticatedUser(data.user);
      }
      clearAuth();
      return null;
    } catch {
      clearAuth();
      return null;
    }
  }, [applyAuthenticatedUser, clearAuth]);

  useEffect(() => {
    let active = true;
    const unsubscribeGoogle = initGoogleAuthListener(() => {
      // Keep session cookie intact until explicit logout; only clear in-memory Google token
    });
    Promise.all([refreshSession(), refreshBootstrapStatus()]).finally(() => {
      if (active) setAuthReady(true);
    });
    return () => {
      active = false;
      unsubscribeGoogle();
    };
  }, [refreshSession, refreshBootstrapStatus]);

  const authFetch = useCallback(async (input: string, init: RequestInit = {}) => {
    const headers = buildAuthHeaders(init.headers);
    if (init.body && !headers.has('Content-Type') && !(init.body instanceof FormData)) {
      headers.set('Content-Type', 'application/json');
    }
    return fetch(input, {
      ...init,
      credentials: 'include',
      headers,
      cache: init.cache ?? 'no-store',
    });
  }, []);

  const isAdmin = user?.role === 'admin';
  const isStaff = user?.role === 'staff';
  const isStaffOrAdmin = isAdmin || isStaff;

  const hasPermission = useCallback(
    (permission: StaffPermissionId): boolean => {
      if (!user) return false;
      if (user.role === 'admin') return true;
      if (user.role !== 'staff') return false;
      return user.permissions.includes(permission);
    },
    [user],
  );

  const hasService = useCallback(
    (serviceId: EntitlementServiceId): boolean => {
      if (!user) return false;
      if (user.role === 'admin' || user.role === 'staff') return true;
      return user.enabledServices.includes(serviceId);
    },
    [user],
  );

  const signInWithGoogle = async (): Promise<AuthActionResult> => {
    setAuthError('');
    try {
      const { accessToken } = await signInWithGooglePopup();
      const res = await fetch('/api/auth/google', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accessToken }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        token?: string;
        user?: AppUser;
        code?: string;
        error?: string;
      };
      if (res.ok && data.ok && data.user) {
        const nextUser = applyAuthenticatedUser(data.user, data.token);
        return { ok: true, role: nextUser.role };
      }
      await signOutGoogle();
      setAuthError(data.error || 'Access denied.');
      return { ok: false, code: data.code || 'auth/not-authorized', error: data.error };
    } catch (err: unknown) {
      const code =
        err && typeof err === 'object' && 'code' in err && typeof (err as { code?: unknown }).code === 'string'
          ? (err as { code: string }).code
          : 'auth/popup-failed';
      const msg =
        code === 'auth/popup-closed-by-user'
          ? 'Sign-in window closed.'
          : code === 'auth/popup-blocked'
          ? 'Pop-up blocked by browser. Please allow pop-ups and try again.'
          : 'Unable to sign in with Google.';
      setAuthError(msg);
      return { ok: false, code, error: msg };
    }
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
        const nextUser = applyAuthenticatedUser(data.user, data.token);
        return { ok: true, role: nextUser.role };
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
    planId?: PlanTierId,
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
          planId: planId || 'free',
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
        const nextUser = applyAuthenticatedUser(data.user, data.token);
        return { ok: true, role: nextUser.role };
      }
      setAuthError(data.error || 'Sign-up failed.');
      return { ok: false, code: data.code, error: data.error };
    } catch {
      const msg = 'Unable to reach the authentication server.';
      setAuthError(msg);
      return { ok: false, code: 'auth/network-error', error: msg };
    }
  };

  const bootstrapAdmin = async (
    displayName: string,
    email: string,
    password: string,
    captchaProof?: string,
  ): Promise<AuthActionResult> => {
    setAuthError('');
    try {
      const res = await fetch('/api/admin/bootstrap', {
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
        const nextUser = applyAuthenticatedUser(data.user, data.token);
        setNeedsAdminSetup(false);
        return { ok: true, role: nextUser.role };
      }
      setAuthError(data.error || 'Admin setup failed.');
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
      await authFetch('/api/auth/logout', { method: 'POST' });
    } catch {
      // ignore network errors on logout
    }
    await signOutGoogle();
    clearAuth();
    setAuthError('');
  };

  const setLocalCredits = (next: number) => {
    const clamped = Math.max(0, Math.min(5000, Math.round(next)));
    setProfile((prev) => (prev ? { ...prev, credits: clamped } : prev));
    setUser((prev) => (prev ? { ...prev, credits: clamped } : prev));
    if (user) {
      void authFetch('/api/auth/profile', {
        method: 'PATCH',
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
        isStaff,
        isStaffOrAdmin,
        needsAdminSetup,
        googleOnlyAccess,
        authError,
        hasPermission,
        hasService,
        authFetch,
        refreshSession,
        refreshBootstrapStatus,
        bootstrapAdmin,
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
