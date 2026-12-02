'use client';

import { useState, useEffect, type FormEvent, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import api from '@/lib/api';
import { setAuth, safeNextPath, type AuthUser } from '@/lib/auth';
import Wordmark from '@/components/site/Wordmark';
import ThemeToggle from '@/components/site/ThemeToggle';
import { Spinner } from '@/components/app/States';
import { useTheme } from '@/components/app/hooks';
import { APPLE_NOT_READY, APPLE_SERVICE_ID, appleSignIn, googleHref, isAppleCancel, loadAppleSdk, serverError } from '@/components/auth/sso';
import { AppleButton, GoogleButton } from '@/components/auth/SsoButtons';

// Login gate from PropAlpha-Login.dc.html: Google (server-side redirect), Apple (Apple JS SDK popup),
// email + password. States: default, loading, error, "signed out on another device" (?reason=session).
// A first-ever Google/Apple sign-in creates the account on the backend and lands on /welcome.

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  // An ?error= from the Google redirect is the initial error; the form clears it on the next attempt.
  const [error, setError] = useState(() => { const e = searchParams.get('error'); return e ? decodeURIComponent(e) : ''; });
  // Only an email/password failure outlines the fields; an Apple or Google problem is shown as text alone.
  const [fieldError, setFieldError] = useState(false);
  const [loading, setLoading] = useState<'email' | 'apple' | null>(null);
  const theme = useTheme();
  const [appleReady, setAppleReady] = useState<boolean | null>(null);

  const next = safeNextPath(searchParams.get('next'));
  const signedOutElsewhere = searchParams.get('reason') === 'session';

  useEffect(() => { loadAppleSdk().then(setAppleReady); }, []);

  // Handle redirect back from Google OAuth (server-side flow): /login?token=…&userId=…&name=…&role=…&email=…
  useEffect(() => {
    const token = searchParams.get('token');
    const userId = searchParams.get('userId');
    const name = searchParams.get('name');
    const role = searchParams.get('role');
    const mail = searchParams.get('email');

    if (searchParams.get('error')) return; // shown as the initial error above; nothing to store
    if (token) {
      const user: AuthUser = { id: userId || '', name: name || '', role: role || 'public', plan: 'free' };
      if (mail) user.email = mail;
      setAuth(token, user);
      router.replace(searchParams.get('new') === '1' ? '/welcome' : next);
    }
  }, [searchParams, router, next]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(''); setFieldError(false);
    setLoading('email');
    try {
      const res = await api.post('/auth/login', { email, password });
      const { token, user } = res.data as { token: string; user: AuthUser };
      setAuth(token, user);
      router.push(next);
    } catch (err: unknown) {
      setFieldError(true);
      setError(serverError(err) || 'Wrong email or password. Try again, or reset your password.');
      setLoading(null);
    }
  }

  async function handleApple() {
    setError(''); setFieldError(false);
    if (!APPLE_SERVICE_ID) { setError(APPLE_NOT_READY); return; }
    const ready = appleReady ?? (await loadAppleSdk());
    if (!ready) { setError(APPLE_NOT_READY); return; }
    setLoading('apple');
    try {
      const { token, user, isNew } = await appleSignIn();
      setAuth(token, user);
      router.push(isNew ? '/welcome' : next);
    } catch (err: unknown) {
      if (isAppleCancel(err)) { setLoading(null); return; }
      setError(serverError(err) || 'Apple could not sign you in. Try again, or use Google or email.');
      setLoading(null);
    }
  }

  // Apple's button follows Apple's rules: white on the dark theme, black on the light theme.
  const dark = theme !== 'light';
  const fieldBorder = fieldError && error ? '#F87171' : 'var(--pa-border)';
  const busy = loading !== null;
  const fieldStyle = { height: 48, padding: '0 14px', borderRadius: 12, border: `1px solid ${fieldBorder}`, background: 'var(--pa-card)', color: 'var(--pa-text)', fontSize: 15.5, width: '100%', minWidth: 0 } as const;

  return (
    <div className="pa-page" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px var(--pa-pad)', gap: 12 }}>
        <Wordmark />
        <ThemeToggle size={36} />
      </div>
      <main style={{ flex: 1, display: 'grid', placeItems: 'center', padding: '24px var(--pa-pad) 64px' }}>
        <div style={{ width: 'min(420px,100%)', display: 'flex', flexDirection: 'column', gap: 22 }}>
          {signedOutElsewhere && (
            <div role="status" style={{ display: 'flex', gap: 12, padding: '14px 16px', borderRadius: 12, border: '1px solid color-mix(in srgb, var(--pa-amber) 50%, transparent)', background: 'color-mix(in srgb, var(--pa-amber) 12%, transparent)', fontSize: 14, color: 'var(--pa-text)' }}>
              <span style={{ color: 'var(--pa-amber)', fontWeight: 800 }}>!</span>
              <span>You have been signed out on another device. The free plan allows one active session. Sign in again to continue here.</span>
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <h1 style={{ fontSize: 32 }}>Sign in to PropAlpha</h1>
            <p style={{ fontSize: 15, color: 'var(--pa-text-2)' }}>Sign in or <Link className="pa-link" href="/signup" style={{ color: 'var(--pa-text)', textDecoration: 'underline' }}>sign up here</Link>.</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <GoogleButton href={googleHref({ next })} busy={busy} />
            <AppleButton onClick={handleApple} busy={busy} loading={loading === 'apple'} dark={dark} />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 12.5, color: 'var(--pa-text-3)' }}>
            <span style={{ flex: 1, height: 1, background: 'var(--pa-border)' }} />
            or continue with email
            <span style={{ flex: 1, height: 1, background: 'var(--pa-border)' }} />
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, color: 'var(--pa-text-2)' }}>
              Email
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" placeholder="you@agency.sg" aria-invalid={!!error || undefined} style={fieldStyle} />
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, color: 'var(--pa-text-2)' }}>
              Password
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" placeholder="••••••••" aria-invalid={!!error || undefined} style={fieldStyle} />
            </label>
            {error && (
              <p role="alert" style={{ fontSize: 13.5, color: '#F87171', display: 'flex', gap: 8 }}>
                <span style={{ fontWeight: 800 }}>×</span>
                <span>{error}</span>
              </p>
            )}
            <button
              type="submit"
              className="pa-btn"
              disabled={busy}
              style={{ height: 50, borderRadius: 12, border: 0, background: 'var(--pa-primary)', color: '#fff', fontWeight: 700, fontSize: 15.5, cursor: busy ? 'default' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, opacity: loading === 'email' ? 0.8 : 1 }}
            >
              {loading === 'email' && <Spinner light />}
              {loading === 'email' ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', fontSize: 14 }}>
            <Link className="pa-link" href="/signup">New to PropAlpha? Create an account</Link>
            <Link className="pa-link" href="/forgot">Forgot password</Link>
          </div>
          <p style={{ fontSize: 13, color: 'var(--pa-text-3)', textAlign: 'center' }}>Market data is free. Agent tools are activated by Luminaire Proptech. <Link className="pa-link" href="/download" style={{ color: 'var(--pa-text-2)' }}>Get the app</Link></p>
        </div>
      </main>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
