'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import HeaderNav from '@/components/HeaderNav';
import { FooterView } from '@/components/Footer';
import { DEFAULT_SETTINGS } from '@/lib/data';
import { createClient } from '@/lib/supabase/client';

export default function LoginPage() {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setBusy(true);
    const supabase = createClient();

    if (mode === 'signup') {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName } },
      });
      if (error) {
        setError(error.message);
        setBusy(false);
        return;
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setError(error.message);
        setBusy(false);
        return;
      }
    }

    // Check if this account is an admin — if so, send to the admin dashboard
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      const { data: isAdmin } = await supabase.rpc('is_admin');
      router.push(isAdmin ? '/admin' : '/services');
    }
    setBusy(false);
  }

  return (
    <>
      <HeaderNav />
      <div className="admin-shell">
        <div className="admin-login">
          <h1>{mode === 'signin' ? 'Sign In' : 'Create an Account'}</h1>
          <p>{mode === 'signin' ? 'Sign in to view package pricing.' : 'Create a free account to view package pricing.'}</p>

          <form onSubmit={handleSubmit}>
            {mode === 'signup' && (
              <div className="form-field">
                <label>Full Name</label>
                <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
              </div>
            )}
            <div className="form-field">
              <label>Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="form-field">
              <label>Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />
            </div>
            {error && <div className="form-error">{error}</div>}
            <button type="submit" className="btn-block" disabled={busy}>
              {busy ? 'Please wait…' : mode === 'signin' ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <p style={{ marginTop: 18, fontSize: '0.88rem', textAlign: 'center' }}>
            {mode === 'signin' ? (
              <>Don&apos;t have an account? <a href="#" onClick={(e) => { e.preventDefault(); setMode('signup'); }} style={{ color: 'var(--blue)', fontWeight: 600 }}>Sign up</a></>
            ) : (
              <>Already have an account? <a href="#" onClick={(e) => { e.preventDefault(); setMode('signin'); }} style={{ color: 'var(--blue)', fontWeight: 600 }}>Sign in</a></>
            )}
          </p>
        </div>
      </div>
      <FooterView s={DEFAULT_SETTINGS} />
    </>
  );
}
