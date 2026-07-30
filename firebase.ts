import { initializeApp, getApps } from 'firebase/app';
import { getFirestore, collection, addDoc, getDocs, updateDoc, deleteDoc, doc, query, orderBy, serverTimestamp } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

// CRITICAL: Initialize Firestore with custom database ID from config
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

export interface FirestoreInquiry {
  id?: string;
  name: string;
  email: string;
  channelUrl: string;
  message: string;
  createdAt: string;
  status: 'new' | 'contacted' | 'in_progress' | 'completed';
  syncedToSheets?: boolean;
}

/**
 * Submit inquiry to cloud Firestore database (accessible to all portfolio visitors)
 */
export const submitInquiryToFirestore = async (data: Omit<FirestoreInquiry, 'id' | 'createdAt' | 'status'>): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, 'inquiries'), {
      name: data.name.trim(),
      email: data.email.trim(),
      channelUrl: (data.channelUrl || '').trim(),
      message: data.message.trim(),
      createdAt: new Date().toISOString(),
      timestamp: serverTimestamp(),
      status: 'new',
      syncedToSheets: false,
    });
    return docRef.id;
  } catch (error) {
    console.error('Error adding inquiry to Firestore:', error);
    throw error;
  }
};

/**
 * Fetch all submitted inquiries for Rohaan's Admin Portal
 */
export const fetchAllInquiries = async (): Promise<FirestoreInquiry[]> => {
  try {
    const q = query(collection(db, 'inquiries'), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    
    const items: FirestoreInquiry[] = [];
    querySnapshot.forEach((docSnap) => {
      const d = docSnap.data();
      items.push({
        id: docSnap.id,
        name: d.name || '',
        email: d.email || '',
        channelUrl: d.channelUrl || '',
        message: d.message || '',
        createdAt: d.createdAt || new Date().toISOString(),
        status: d.status || 'new',
        syncedToSheets: d.syncedToSheets || false,
      });
    });
    return items;
  } catch (error) {
    console.error('Error fetching inquiries:', error);
    // Fallback to local storage if offline
    const local = localStorage.getItem('rohaan_inquiries');
    if (local) {
      try {
        return JSON.parse(local);
      } catch (e) {
        return [];
      }
    }
    return [];
  }
};

/**
 * Update status of an inquiry in Firestore
 */
export const updateInquiryStatus = async (id: string, status: FirestoreInquiry['status']): Promise<void> => {
  try {
    const docRef = doc(db, 'inquiries', id);
    await updateDoc(docRef, { status });
  } catch (error) {
    console.error('Error updating status:', error);
  }
};

/**
 * Delete an inquiry
 */
export const deleteInquiry = async (id: string): Promise<void> => {
  try {
    const docRef = doc(db, 'inquiries', id);
    await deleteDoc(docRef);
  } catch (error) {
    console.error('Error deleting inquiry:', error);
  }
};
