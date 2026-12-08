import {
  collection,
  doc,
  setDoc,
  onSnapshot,
  updateDoc,
  deleteDoc
} from 'firebase/firestore';
import { db, auth } from './config';
import {
  Booking,
  ProfessionalProfile,
  Complaint,
  NotificationItem,
  CustomerReview
} from '../types';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
  };
}

type ErrorListener = (info: FirestoreErrorInfo) => void;
const errorListeners: ErrorListener[] = [];

export function subscribeFirestoreErrors(listener: ErrorListener): () => void {
  errorListeners.push(listener);
  return () => {
    const idx = errorListeners.indexOf(listener);
    if (idx !== -1) errorListeners.splice(idx, 1);
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email
    },
    operationType,
    path
  };
  console.warn('Firestore Operation Notice:', errInfo);
  errorListeners.forEach((cb) => cb(errInfo));
  return errInfo;
}

/**
 * Recursively strips `undefined` values so Firestore `setDoc` / `updateDoc`
 * never fail with "Unsupported field value: undefined".
 */
function sanitizeForFirestore<T>(value: T): T {
  if (value === null || value === undefined) {
    return value;
  }
  if (Array.isArray(value)) {
    return value
      .filter((item) => item !== undefined)
      .map((item) => sanitizeForFirestore(item)) as unknown as T;
  }
  if (typeof value === 'object') {
    const cleaned: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (v !== undefined) {
        cleaned[k] = sanitizeForFirestore(v);
      }
    }
    return cleaned as T;
  }
  return value;
}

// -------------------------------------------------------------
// REAL-TIME LISTENERS
// -------------------------------------------------------------

export function listenToBookings(onData: (bookings: Booking[]) => void): () => void {
  try {
    const colRef = collection(db, 'bookings');
    return onSnapshot(
      colRef,
      (snapshot) => {
        const list: Booking[] = [];
        snapshot.forEach((docSnap) => {
          list.push(docSnap.data() as Booking);
        });
        list.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
        onData(list);
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, 'bookings');
      }
    );
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'bookings');
    return () => {};
  }
}

export function listenToProfessionals(onData: (pros: ProfessionalProfile[]) => void): () => void {
  try {
    const colRef = collection(db, 'professionals');
    return onSnapshot(
      colRef,
      (snapshot) => {
        const list: ProfessionalProfile[] = [];
        snapshot.forEach((docSnap) => {
          list.push(docSnap.data() as ProfessionalProfile);
        });
        onData(list);
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, 'professionals');
      }
    );
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'professionals');
    return () => {};
  }
}

export function listenToComplaints(onData: (complaints: Complaint[]) => void): () => void {
  try {
    const colRef = collection(db, 'complaints');
    return onSnapshot(
      colRef,
      (snapshot) => {
        const list: Complaint[] = [];
        snapshot.forEach((docSnap) => {
          list.push(docSnap.data() as Complaint);
        });
        onData(list);
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, 'complaints');
      }
    );
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'complaints');
    return () => {};
  }
}

export function listenToReviews(onData: (reviews: CustomerReview[]) => void): () => void {
  try {
    const colRef = collection(db, 'reviews');
    return onSnapshot(
      colRef,
      (snapshot) => {
        const list: CustomerReview[] = [];
        snapshot.forEach((docSnap) => {
          list.push(docSnap.data() as CustomerReview);
        });
        onData(list);
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, 'reviews');
      }
    );
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'reviews');
    return () => {};
  }
}

export function listenToNotifications(onData: (notifs: NotificationItem[]) => void): () => void {
  try {
    const colRef = collection(db, 'notifications');
    return onSnapshot(
      colRef,
      (snapshot) => {
        const list: NotificationItem[] = [];
        snapshot.forEach((docSnap) => {
          list.push(docSnap.data() as NotificationItem);
        });
        onData(list);
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, 'notifications');
      }
    );
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'notifications');
    return () => {};
  }
}

// -------------------------------------------------------------
// REAL-TIME WRITE OPERATIONS
// -------------------------------------------------------------

export async function saveBookingToFirestore(booking: Booking): Promise<boolean> {
  const path = `bookings/${booking.id}`;
  try {
    await setDoc(doc(db, 'bookings', booking.id), sanitizeForFirestore(booking), { merge: true });
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
    return false;
  }
}

export async function updateBookingInFirestore(bookingId: string, partial: Partial<Booking>): Promise<boolean> {
  const path = `bookings/${bookingId}`;
  try {
    await updateDoc(doc(db, 'bookings', bookingId), sanitizeForFirestore(partial) as any);
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
    return false;
  }
}

export async function saveProfessionalToFirestore(pro: ProfessionalProfile): Promise<boolean> {
  const path = `professionals/${pro.id}`;
  try {
    await setDoc(doc(db, 'professionals', pro.id), sanitizeForFirestore(pro), { merge: true });
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
    return false;
  }
}

export async function updateProfessionalInFirestore(proId: string, partial: Partial<ProfessionalProfile>): Promise<boolean> {
  const path = `professionals/${proId}`;
  try {
    await updateDoc(doc(db, 'professionals', proId), sanitizeForFirestore(partial) as any);
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
    return false;
  }
}

export async function saveComplaintToFirestore(complaint: Complaint): Promise<boolean> {
  const path = `complaints/${complaint.id}`;
  try {
    await setDoc(doc(db, 'complaints', complaint.id), sanitizeForFirestore(complaint), { merge: true });
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
    return false;
  }
}

export async function updateComplaintInFirestore(complaintId: string, partial: Partial<Complaint>): Promise<boolean> {
  const path = `complaints/${complaintId}`;
  try {
    await updateDoc(doc(db, 'complaints', complaintId), sanitizeForFirestore(partial) as any);
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
    return false;
  }
}

export async function saveReviewToFirestore(review: CustomerReview): Promise<boolean> {
  const path = `reviews/${review.id}`;
  try {
    await setDoc(doc(db, 'reviews', review.id), sanitizeForFirestore(review), { merge: true });
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
    return false;
  }
}

export async function saveNotificationToFirestore(notif: NotificationItem): Promise<boolean> {
  const path = `notifications/${notif.id}`;
  try {
    await setDoc(doc(db, 'notifications', notif.id), sanitizeForFirestore(notif), { merge: true });
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
    return false;
  }
}

export async function deleteProfessionalFromFirestore(proId: string): Promise<boolean> {
  const path = `professionals/${proId}`;
  try {
    await deleteDoc(doc(db, 'professionals', proId));
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
    return false;
  }
}

export async function deleteReviewFromFirestore(reviewId: string): Promise<boolean> {
  const path = `reviews/${reviewId}`;
  try {
    await deleteDoc(doc(db, 'reviews', reviewId));
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
    return false;
  }
}
