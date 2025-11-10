import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { createClient } from '../utils/supabase/client';
import { 
  PRODUCTION_DOMAIN, 
  getAuthOptions, 
  getOAuthOptions, 
  getPasswordResetOptions, 
  getResendOptions 
} from '../utils/supabase/config';
import type { User as SupabaseUser } from '@supabase/supabase-js';
import { demoAuth } from '../utils/demoAuth';
import { toast } from 'sonner';

// Check if we're in demo mode (Supabase not configured or explicitly enabled)
const isDemoMode = () => {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get('demo') === 'true' || !import.meta.env.VITE_SUPABASE_URL;
};

interface User {
  id: string;
  name: string;
  email: string;
  isVerified: boolean;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  verifyEmail: () => void;
  resendVerification: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const supabase = createClient();

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Load user session on mount
  useEffect(() => {
    const loadSession = async () => {
      try {
        // Try Supabase first, fall back to demo mode on error
        try {
          const { data: { session } } = await supabase.auth.getSession();
          if (session?.user) {
            await updateUserState(session.user);
            setIsLoading(false);
            return;
          }
        } catch (supabaseError) {
          console.log('Supabase auth unavailable, checking demo mode...');
        }

        // Check for demo mode session
        const demoSession = demoAuth.getSession();
        if (demoSession) {
          setUser({
            id: demoSession.id,
            name: demoSession.name,
            email: demoSession.email,
            isVerified: demoSession.isVerified,
          });
          setIsAuthenticated(true);
        }
      } catch (error) {
        console.error('Error loading session:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadSession();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      console.log('Auth state changed:', event);
      
      if (session?.user) {
        await updateUserState(session.user);
        
        // Show welcome message for Google OAuth sign-ins
        if (event === 'SIGNED_IN' && session.user.app_metadata?.provider === 'google') {
          toast.success('Welcome! You have successfully signed in with Google.');
        }
      } else {
        setUser(null);
        setIsAuthenticated(false);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const updateUserState = async (supabaseUser: SupabaseUser) => {
    // Get user metadata
    const name = supabaseUser.user_metadata?.name || supabaseUser.email?.split('@')[0] || 'User';
    
    const userData: User = {
      id: supabaseUser.id,
      name,
      email: supabaseUser.email || '',
      isVerified: !!supabaseUser.email_confirmed_at,
    };
    
    setUser(userData);
    setIsAuthenticated(true);
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      // Try Supabase auth first
      try {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) {
          // If it's an invalid credentials error, try demo mode
          if (error.message.includes('Invalid login credentials')) {
            console.log('Supabase login failed, trying demo mode...');
            const demoUser = await demoAuth.login(email, password);
            if (demoUser) {
              setUser({
                id: demoUser.id,
                name: demoUser.name,
                email: demoUser.email,
                isVerified: demoUser.isVerified,
              });
              setIsAuthenticated(true);
              return true;
            }
            throw new Error('Invalid email or password. Try demo@echoes.com / demo1234 or sign up for a new account.');
          }
          throw new Error(error.message);
        }

        if (data.user) {
          await updateUserState(data.user);
          return true;
        }

        return false;
      } catch (supabaseError: any) {
        // If Supabase is completely unavailable, fall back to demo mode
        console.log('Supabase unavailable, using demo mode...');
        const demoUser = await demoAuth.login(email, password);
        if (demoUser) {
          setUser({
            id: demoUser.id,
            name: demoUser.name,
            email: demoUser.email,
            isVerified: demoUser.isVerified,
          });
          setIsAuthenticated(true);
          return true;
        }
        throw new Error('Invalid email or password. Try demo@echoes.com / demo1234 or sign up for a new account.');
      }
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  };

  const signup = async (name: string, email: string, password: string): Promise<boolean> => {
    try {
      // Try Supabase first
      try {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              name,
            },
            ...getAuthOptions(),
          },
        });

        if (error) {
          // If Supabase fails, fall back to demo mode
          console.log('Supabase signup failed, trying demo mode...');
          const demoUser = await demoAuth.signup(name, email, password);
          if (demoUser) {
            setUser({
              id: demoUser.id,
              name: demoUser.name,
              email: demoUser.email,
              isVerified: demoUser.isVerified,
            });
            setIsAuthenticated(true);
            return true;
          }
          throw new Error(error.message);
        }

        if (data.user) {
          await updateUserState(data.user);
          return true;
        }

        return false;
      } catch (supabaseError: any) {
        // If Supabase is completely unavailable, use demo mode
        console.log('Supabase unavailable, using demo mode for signup...');
        const demoUser = await demoAuth.signup(name, email, password);
        if (demoUser) {
          setUser({
            id: demoUser.id,
            name: demoUser.name,
            email: demoUser.email,
            isVerified: demoUser.isVerified,
          });
          setIsAuthenticated(true);
          return true;
        }
        throw supabaseError;
      }
    } catch (error: any) {
      console.error('Signup failed:', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      // Clear both Supabase and demo sessions
      await supabase.auth.signOut();
      demoAuth.clearSession();
      setUser(null);
      setIsAuthenticated(false);
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const verifyEmail = () => {
    // This is handled automatically by Supabase when user clicks email link
    // For demo mode, verify the user immediately
    if (user) {
      const demoSession = demoAuth.getSession();
      if (demoSession) {
        demoAuth.verifyEmail(user.id);
        setUser({ ...user, isVerified: true });
      } else {
        // Supabase verification
        supabase.auth.refreshSession();
      }
    }
  };

  const resendVerification = async () => {
    try {
      if (!user?.email) {
        throw new Error('No email found');
      }
      
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email: user.email,
        options: getResendOptions(),
      });

      if (error) {
        console.error('Resend verification error:', error.message);
        throw new Error(error.message);
      }
    } catch (error) {
      console.error('Resend verification failed:', error);
      throw error;
    }
  };

  const resetPassword = async (email: string) => {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, getPasswordResetOptions());

      if (error) {
        console.error('Password reset error:', error.message);
        throw new Error(error.message);
      }
    } catch (error) {
      console.error('Password reset failed:', error);
      throw error;
    }
  };

  const loginWithGoogle = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: getOAuthOptions(),
      });

      if (error) {
        console.error('Google login error:', error.message);
        throw new Error(error.message);
      }
      // Note: The OAuth flow will redirect the user to Google's login page
      // After successful authentication, they'll be redirected back
    } catch (error) {
      console.error('Google login failed:', error);
      throw error;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        isLoading,
        login,
        signup,
        loginWithGoogle,
        logout,
        verifyEmail,
        resendVerification,
        resetPassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}