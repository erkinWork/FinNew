import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, writeBatch, doc, collection, serverTimestamp } from 'firebase/firestore';

const app = initializeApp({
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
});

export const auth = getAuth(app);
export const db = getFirestore(app);

// Optional: one-off demo data for a new user
export async function seedDemoData(uid) {
  const batch = writeBatch(db);
  const add = (name, data) =>
    batch.set(doc(collection(db, 'users', uid, name)), { ...data, createdAt: serverTimestamp() });

  add('invoices', { customer: 'Acme Corp', invoiceNumber: 'INV-001', date: '2025-08-15', dueDate: '2025-09-15', amount: 4200, status: 'paid' });
  add('invoices', { customer: 'Global Systems', invoiceNumber: 'INV-002', date: '2025-09-10', dueDate: '2025-10-10', amount: 6100, status: 'paid' });
  add('invoices', { customer: 'TechStart Inc', invoiceNumber: 'INV-003', date: '2025-10-05', dueDate: '2025-11-05', amount: 3500, status: 'sent' });
  add('expenses', { vendor: 'AWS', date: '2025-08-03', amount: 1100, category: 'Cloud Services', status: 'paid' });
  add('expenses', { vendor: 'WeWork', date: '2025-09-07', amount: 2500, category: 'Rent', status: 'paid' });
  batch.set(doc(db, 'users', uid, 'vatObligations', '25A2'), {
    periodKey: '25A2', start: '2025-07-01', end: '2025-09-30', due: '2025-11-07', status: 'O',
  });
  await batch.commit();
}s