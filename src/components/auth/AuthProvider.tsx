'use client';

import React, { createContext, use, useCallback, useContext, useEffect, useState } from 'react';
import { User } from '@/types/auth';
import { api } from '@/lib/api-client';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  googleLogin: (access_token: string) => Promise<void>;
  register: (email: string, password: string, passcode: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  const login = async (email: string, password: string) => {
    try {
      await api.post('/auth/login', { email, password });
      await refreshUser();
    } catch (error) {
      throw error;
    }
  };

  const register = async (email: string, password: string, passcode: string) => {
    try {
      await api.post('/auth/register', {
        email,
        password,
        passcode,
      });
    } catch (error) {
      throw error;
    }
  };

  const logout = async () => {
    try {
      // Clear server session and Supabase local session
      await api.post('/auth/logout');
      try {
        await supabase.auth.signOut();
      } catch (e) {
        // ignore
      }
      setUser(null);
      router.push('/login');
    } catch (error) {
      setUser(null);
      router.push('/login');
    }
  };

  const refreshUser = useCallback(async () => {
    try {
      const userData = await api.get('/auth/user');
      setUser(userData);
    } catch (error) {
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const googleLogin = async (access_token: string) => {
    try {
      // If callers still send an access_token to the legacy endpoint, call it
      if (access_token) {
        await api.post('/auth/google-login', {
          access_token,
          callback_url: window.location.origin,
        });
      }

      // Ensure client session is synced with Supabase and server user info
      const { data } = await supabase.auth.getSession();
      if (data?.session) {
        await refreshUser();
      } else {
        await refreshUser();
      }
    } catch (error) {
      console.error('Google login failed:', error);
      throw error;
    }
  };

  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        // First, check Supabase client session
        const { data } = await supabase.auth.getSession();
        if (data?.session) {
          // If Supabase has a session, refresh server-side user info
          await refreshUser();
        } else {
          // No client session; attempt to refresh server user (may clear user)
          await refreshUser();
        }
      } catch (e) {
        // ignore
      }

      // Subscribe to auth state changes from Supabase and sync
      const { data: listener } = supabase.auth.onAuthStateChange(
        async (event, session) => {
          if (!mounted) return;
          if (event === 'SIGNED_IN' && session) {
            await refreshUser();
          } else if (event === 'SIGNED_OUT') {
            setUser(null);
            try {
              await api.post('/auth/logout');
            } catch (e) {
              // ignore
            }
          }
        }
      );

      return () => {
        mounted = false;
        try {
          listener?.subscription?.unsubscribe?.();
        } catch { }
      };
    })();
  }, [refreshUser]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 dark:border-white"></div>
      </div>
    );
  }

  const value = {
    user,
    isLoading,
    login,
    googleLogin,
    register,
    logout,
    refreshUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}