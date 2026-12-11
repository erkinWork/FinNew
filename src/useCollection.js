import { useEffect, useState } from 'react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from './firebase';

export function useCollection(uid, name, orderField = 'createdAt') {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!uid) return;
    const q = query(collection(db, 'users', uid, name), orderBy(orderField, 'asc'));
    const unsub = onSnapshot(
      q,
      (snap) => {
        setData(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
        setLoading(false);
      },
      (err) => { console.error(`Firestore ${name}:`, err); setLoading(false); }
    );
    return unsub;
  }, [uid, name, orderField]);

  return { data, loading };
}