import { User, onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  auth,
  completeGoogleRedirectIfAny,
  db,
  sendResetPasswordEmail,
  sendUserVerificationEmail,
  signInWithEmail,
  signInWithGooglePopup,
  signOutFirebase,
} from '@/src/services/firebase';

const BOOTSTRAP_ADMIN_EMAILS = new Set([
  'willsontesha01@gmail.com',
  'hello.anzotech01@gmail.com',
]);

function isBootstrapEmail(email?: string | null): boolean {
  return Boolean(email && BOOTSTRAP_ADMIN_EMAILS.has(email.trim().toLowerCase()));
}

interface AuthContextValue {
  authReady: boolean;
  user: User | null;
  isAdmin: boolean;
  isBootstrapAdminEmail: boolean;
  authActionLoading: boolean;
  authError: string | null;
  clearAuthError: () => void;
  signInWithGoogle: () => Promise<void>;
  signInWithEmailPassword: (email: string, password: string) => Promise<boolean>;
  requestPasswordReset: (email: string) => Promise<boolean>;
  resendVerificationEmail: () => Promise<boolean>;
  refreshAuthUser: () => Promise<void>;
  signOutUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function getFriendlyAuthMessage(error: unknown): string {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: string }).code)
      : '';

  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Invalid admin email or password. Please check your details or use Forgot Password.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a moment and try again.';
    case 'auth/operation-not-allowed':
      return 'Email/Password sign-in is not yet enabled in Firebase Authentication Console.';
    case 'auth/popup-closed-by-user':
      return 'Google sign-in popup was closed before finishing.';
    case 'auth/popup-blocked':
      return 'Sign-in popup was blocked by Chrome. Allow popups or tap Ingia na Google again.';
    case 'auth/unauthorized-domain':
      return 'This domain must be added in Firebase Console -> Authentication -> Settings -> Authorized domains.';
    case 'auth/network-request-failed':
      return 'Network request to Firebase failed. Check mobile data/Wi-Fi and try again.';
    case 'auth/account-exists-with-different-credential':
      return 'An account already exists with this email using a different sign-in method.';
    default:
      return error instanceof Error ? error.message : 'Authentication error occurred.';
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authActionLoading, setAuthActionLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const evaluateUserSession = async (nextUser: User | null) => {
    setUser(nextUser);

    if (!nextUser || !nextUser.emailVerified) {
      setIsAdmin(false);
      setAuthReady(true);
      return;
    }

    if (isBootstrapEmail(nextUser.email)) {
      setIsAdmin(true);
      setAuthReady(true);
      return;
    }

    try {
      const adminSnap = await getDoc(doc(db, 'admins', nextUser.uid));
      setIsAdmin(adminSnap.exists());
    } catch {
      setIsAdmin(false);
    } finally {
      setAuthReady(true);
    }
  };

  useEffect(() => {
    void completeGoogleRedirectIfAny().catch((error) => {
      setAuthError(getFriendlyAuthMessage(error));
    });
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      void evaluateUserSession(nextUser);
    });
    return unsubscribe;
  }, []);

  const clearAuthError = () => setAuthError(null);

  const signInWithGoogle = async () => {
    setAuthActionLoading(true);
    setAuthError(null);
    try {
      await signInWithGooglePopup();
    } catch (error) {
      setAuthError(getFriendlyAuthMessage(error));
    } finally {
      setAuthActionLoading(false);
    }
  };

  const signInWithEmailPassword = async (email: string, password: string): Promise<boolean> => {
    setAuthActionLoading(true);
    setAuthError(null);
    try {
      await signInWithEmail(email, password);
      return true;
    } catch (error) {
      setAuthError(getFriendlyAuthMessage(error));
      return false;
    } finally {
      setAuthActionLoading(false);
    }
  };

  const requestPasswordReset = async (email: string): Promise<boolean> => {
    setAuthActionLoading(true);
    setAuthError(null);
    try {
      await sendResetPasswordEmail(email);
      return true;
    } catch (error) {
      setAuthError(getFriendlyAuthMessage(error));
      return false;
    } finally {
      setAuthActionLoading(false);
    }
  };

  const resendVerificationEmail = async (): Promise<boolean> => {
    if (!auth.currentUser) return false;
    setAuthActionLoading(true);
    setAuthError(null);
    try {
      await sendUserVerificationEmail(auth.currentUser);
      return true;
    } catch (error) {
      setAuthError(getFriendlyAuthMessage(error));
      return false;
    } finally {
      setAuthActionLoading(false);
    }
  };

  const refreshAuthUser = async () => {
    if (!auth.currentUser) return;
    setAuthActionLoading(true);
    try {
      await auth.currentUser.reload();
      await evaluateUserSession(auth.currentUser);
    } finally {
      setAuthActionLoading(false);
    }
  };

  const signOutUser = async () => {
    setAuthActionLoading(true);
    setAuthError(null);
    try {
      await signOutFirebase();
    } catch (error) {
      setAuthError(getFriendlyAuthMessage(error));
    } finally {
      setAuthActionLoading(false);
    }
  };

  const isBootstrapAdminEmail = isBootstrapEmail(user?.email);

  return (
    <AuthContext.Provider
      value={{
        authReady,
        user,
        isAdmin,
        isBootstrapAdminEmail,
        authActionLoading,
        authError,
        clearAuthError,
        signInWithGoogle,
        signInWithEmailPassword,
        requestPasswordReset,
        resendVerificationEmail,
        refreshAuthUser,
        signOutUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
