import React, { useEffect, useState } from 'react';
import {
  onAuthStateChanged, signInWithEmailAndPassword,
  createUserWithEmailAndPassword, signOut,
} from 'firebase/auth';
import { auth, seedDemoData } from './firebase';
import AccountingApp from './App.jsx';

export default function AuthGate() {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => onAuthStateChanged(auth, (u) => { setUser(u); setReady(true); }), []);

  const login = async () => {
    setError('');
    try { await signInWithEmailAndPassword(auth, email, password); }
    catch (e) { setError(e.message); }
  };

  const register = async () => {
    setError('');
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      await seedDemoData(cred.user.uid); // remove this line for an empty start
    } catch (e) { setError(e.message); }
  };

  if (!ready) return <p style={{ padding: 40 }}>Loading...</p>;

  if (!user) {
    return (
      <div style={{ maxWidth: 360, margin: '15vh auto', fontFamily: 'sans-serif', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <h2>💼 FinanceHub</h2>
        <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ padding: 10 }} />
        <input placeholder="Password (min 6 chars)" type="password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ padding: 10 }} />
        {error && <p style={{ color: '#991b1b', fontSize: 13 }}>{error}</p>}
        <button onClick={login} style={{ padding: 10 }}>Sign in</button>
        <button onClick={register} style={{ padding: 10 }}>Create account</button>
      </div>
    );
  }

  return (
    <>
      <button
        onClick={() => signOut(auth)}
        style={{ position: 'fixed', top: 14, right: 150, zIndex: 50, padding: '6px 12px', cursor: 'pointer' }}
      >
        Sign out
      </button>
      <AccountingApp uid={user.uid} />
    </>
  );
}