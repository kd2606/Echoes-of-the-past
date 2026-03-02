import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  sendEmailVerification,
  sendPasswordResetEmail,
  GoogleAuthProvider,
  signInWithPopup,
  User as FirebaseUser
} from 'firebase/auth';
import { auth } from '../utils/firebase/config';
import { demoAuth } from '../utils/demoAuth';
import { toast } from 'sonner';

// Check if we're in demo mode (Firebase not configured or explicitly enabled)
const isDemoMode = () => {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get('demo') === 'true' || !import.meta.env.VITE_FIREBASE_API_KEY;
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

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Load user session on mount
  useEffect(() => {
    // Listen for auth changes
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      console.log('Auth state changed:', firebaseUser);

      if (firebaseUser) {
        await updateUserState(firebaseUser);
      } else {
        // Checking demo mode session if Firebase is not logged in / not working
        const demoSession = demoAuth.getSession();
        if (demoSession) {
          setUser({
            id: demoSession.id,
            name: demoSession.name,
            email: demoSession.email,
            isVerified: demoSession.isVerified,
          });
          setIsAuthenticated(true);
        } else {
          setUser(null);
          setIsAuthenticated(false);
        }
      }
      setIsLoading(false);
    }, (error) => {
      console.error('Firebase Auth error:', error);
      // Fallback to demo session
      const demoSession = demoAuth.getSession();
      if (demoSession) {
        setUser({
          id: demoSession.id,
          name: demoSession.name,
          email: demoSession.email,
          isVerified: demoSession.isVerified,
        });
        setIsAuthenticated(true);
      } else {
        setUser(null);
        setIsAuthenticated(false);
      }
      setIsLoading(false);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const updateUserState = async (firebaseUser: FirebaseUser) => {
    // Get user metadata
    const name = firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'User';

    const userData: User = {
      id: firebaseUser.uid,
      name,
      email: firebaseUser.email || '',
      isVerified: firebaseUser.emailVerified,
    };

    setUser(userData);
    setIsAuthenticated(true);
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      // Try Firebase auth first
      try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        if (userCredential.user) {
          await updateUserState(userCredential.user);
          return true;
        }
        return false;
      } catch (firebaseError: any) {
        // If it's an invalid credentials error, try demo mode
        if (firebaseError.code === 'auth/invalid-credential' || firebaseError.code === 'auth/wrong-password' || firebaseError.code === 'auth/user-not-found') {
          console.log('Firebase login failed, trying demo mode...');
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
        }
        // If completely unavailable or another error, we try demo mode
        console.log('Firebase unavailable or error, using demo mode...');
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
      // Try Firebase first
      try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        if (userCredential.user) {
          await updateUserState(userCredential.user);
          return true;
        }
        return false;
      } catch (firebaseError: any) {
        // If Firebase fails, fall back to demo mode
        console.log('Firebase signup failed, trying demo mode...', firebaseError);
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
        throw new Error(firebaseError.message);
      }
    } catch (error: any) {
      console.error('Signup failed:', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      // Clear both Firebase and demo sessions
      await signOut(auth);
      demoAuth.clearSession();
      setUser(null);
      setIsAuthenticated(false);
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const verifyEmail = () => {
    // This is handled automatically by Firebase when user clicks email link
    // For demo mode, verify the user immediately
    if (user) {
      const demoSession = demoAuth.getSession();
      if (demoSession) {
        demoAuth.verifyEmail(user.id);
        setUser({ ...user, isVerified: true });
      } else {
        // Firebase verification
        if (auth.currentUser) {
          // Re-trigger auth state or manually reload the user data
          auth.currentUser.reload().then(() => {
            if (auth.currentUser) updateUserState(auth.currentUser);
          });
        }
      }
    }
  };

  const resendVerification = async () => {
    try {
      if (!user?.email) {
        throw new Error('No email found');
      }

      if (auth.currentUser) {
        await sendEmailVerification(auth.currentUser);
      } else {
        throw new Error('User not logged in via Firebase');
      }
    } catch (error) {
      console.error('Resend verification failed:', error);
      throw error;
    }
  };

  const resetPassword = async (email: string) => {
    try {
      await sendPasswordResetEmail(auth, email);
    } catch (error) {
      console.error('Password reset failed:', error);
      throw error;
    }
  };

  const loginWithGoogle = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const userCredential = await signInWithPopup(auth, provider);

      if (userCredential.user) {
        toast.success('Welcome! You have successfully signed in with Google.');
      }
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