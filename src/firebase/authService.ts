import { 
  GoogleAuthProvider, 
  signInWithPopup, 
  signOut as firebaseSignOut, 
  onAuthStateChanged,
  User as FirebaseUser,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
} from 'firebase/auth';
import { auth } from './config';
import { AuthUser } from '../types';

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: 'select_account'
});

export function mapFirebaseUser(user: FirebaseUser | null): AuthUser | null {
  if (!user) return null;
  return {
    uid: user.uid,
    displayName: user.displayName || (user.email ? user.email.split('@')[0] : 'Repairo User'),
    email: user.email,
    photoURL: user.photoURL,
    phoneNumber: user.phoneNumber,
    providerId: user.providerData?.[0]?.providerId || 'google.com'
  };
}

export async function loginWithGooglePopup(): Promise<{ 
  user: AuthUser | null; 
  error?: string;
  isUnauthorizedDomain?: boolean;
  domain?: string;
}> {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const mapped = mapFirebaseUser(result.user);
    return { user: mapped };
  } catch (err: any) {
    console.warn('Firebase Google Sign-In notice:', err?.code, err?.message);
    const isUnauthorizedDomain = err?.code === 'auth/unauthorized-domain';
    const currentDomain = typeof window !== 'undefined' ? window.location.hostname : '';

    let errorMsg = 'Google sign-in encountered an issue.';
    if (isUnauthorizedDomain) {
      errorMsg = `Unauthorized domain: "${currentDomain}" is not in your Firebase project's authorized domains list.`;
    } else if (err?.code === 'auth/popup-blocked') {
      errorMsg = 'Popup was blocked by your browser. Please allow popups for this site.';
    } else if (err?.code === 'auth/popup-closed-by-user') {
      errorMsg = 'Sign-in popup was closed before completion.';
    } else if (err?.message) {
      errorMsg = err.message;
    }

    return { 
      user: null, 
      error: errorMsg,
      isUnauthorizedDomain,
      domain: currentDomain
    };
  }
}

export async function loginWithEmailFirebase(email: string, password: string): Promise<{
  user: AuthUser | null;
  error?: string;
}> {
  try {
    // Attempt sign in first
    try {
      const res = await signInWithEmailAndPassword(auth, email, password);
      return { user: mapFirebaseUser(res.user) };
    } catch (signInErr: any) {
      // If user not found, auto-create
      if (signInErr?.code === 'auth/user-not-found' || signInErr?.code === 'auth/invalid-credential') {
        const createRes = await createUserWithEmailAndPassword(auth, email, password);
        return { user: mapFirebaseUser(createRes.user) };
      }
      throw signInErr;
    }
  } catch (err: any) {
    return { user: null, error: err?.message || 'Authentication failed' };
  }
}

export function createLocalAccountUser(
  email: string, 
  displayName?: string, 
  phoneNumber?: string,
  address?: string
): AuthUser {
  const cleanEmail = email.trim();
  const defaultName = cleanEmail.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());
  return {
    uid: `usr_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    displayName: displayName?.trim() || defaultName || 'Repairo User',
    email: cleanEmail,
    photoURL: null,
    phoneNumber: phoneNumber?.trim() || null,
    address: address?.trim() || 'Rendal City, Maharashtra (416203)',
    providerId: cleanEmail.endsWith('@gmail.com') ? 'google.com' : 'password'
  };
}

export async function logoutUser(): Promise<void> {
  try {
    await firebaseSignOut(auth);
  } catch (err) {
    console.error('Logout error:', err);
  }
}

export function onAuthUserChanged(callback: (user: AuthUser | null) => void) {
  return onAuthStateChanged(auth, (firebaseUser) => {
    callback(mapFirebaseUser(firebaseUser));
  });
}
