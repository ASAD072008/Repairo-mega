import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported } from 'firebase/analytics';
import { getFirestore, doc, getDocFromServer } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// Web app's Firebase configuration
export const firebaseConfig = {
  apiKey: "AIzaSyBjsYG9P6ReqbFJ4X6pl4DdOnmR6rl-478",
  authDomain: "repairo-g30.firebaseapp.com",
  projectId: "repairo-g30",
  storageBucket: "repairo-g30.firebasestorage.app",
  messagingSenderId: "657806965847",
  appId: "1:657806965847:web:5d489ffa2450b72b3af712",
  measurementId: "G-22P0RXBQN6"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

// Analytics initialization (safe in browser environment)
export let analytics: ReturnType<typeof getAnalytics> | null = null;
if (typeof window !== 'undefined') {
  isSupported().then((supported) => {
    if (supported) {
      analytics = getAnalytics(app);
    }
  }).catch(() => {});
}

// Connectivity state verification
export async function testFirestoreConnection(): Promise<boolean> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    return true;
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn("Firestore client is operating in offline-resilient mode.");
      return false;
    }
    return true;
  }
}

