'use client';

import { useEffect, useState, type CSSProperties, type MouseEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { setAuth } from '@/lib/auth';
import Wordmark from '@/components/site/Wordmark';
import ThemeToggle from '@/components/site/ThemeToggle';
import { useTheme } from '@/components/app/hooks';
import { APPLE_NOT_READY, APPLE_SERVICE_ID, appleSignIn, googleHref, isAppleCancel, loadAppleSdk, savePending, serverError } from '@/components/auth/sso';
import { AppleButton, GoogleButton } from '@/components/auth/SsoButtons';

// Web sign-up. The account itself is created by Google or Apple sign-in on the backend; this page
// collects what the app's onboarding collects first (privacy consent, optional marketing consent,
// optional agent join code) and hands over to /welcome once the account exists.

const check: CSSProperties = { display: 'flex', gap: 12, alignItems: 'flex-start', fontSize: 14, color: 'var(--pa-text-2)', lineHeight: 1.5, cursor: 'pointer' };
const box: CSSProperties = { width: 18, height: 18, marginTop: 2, flexShrink: 0, accentColor: 'var(--pa-primary)' };
const field: CSSProperties = { height: 48, padding: '0 14px', borderRadius: 12, border: '1px solid var(--pa-border)', background: 'var(--pa-card)', color: 'var(--pa-text)', fontSize: 15.5, width: '100%', minWidth: 0 };

const INCLUDED = [
  'AI Socrates, with 5 searches a month on the free plan',
  'Market Updates, new-launch tower views and the maps',
  'Buyer, seller and Executive Condo calculators',
];

export default function SignupForm() {
  const router = useRouter();
  const theme = useTheme();
  const [pdpa, setPdpa] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [join, setJoin] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState<'apple' | 'google' | null>(null);
  const [appleReady, setAppleReady] = useState<boolean | null>(null);

  useEffect(() => { loadAppleSdk().then(setAppleReady); }, []);

  const code = join.trim().toUpperCase();
  const busy = loading !== null;

  function needConsent(): boolean {
    if (pdpa) return false;
    setError('Please agree to the privacy notice to create an account.');
    return true;
  }

  function handleGoogle(e: MouseEvent<HTMLAnchorElement>) {
    setError('');
    if (needConsent()) { e.preventDefault(); return; }
    savePending({ pdpa: true, marketing, join: code || undefined });
    setLoading('google');
  }

  async function handleApple() {
    setError('');
    if (needConsent()) return;
    if (!APPLE_SERVICE_ID) { setError(APPLE_NOT_READY); return; }
    const ready = appleReady ?? (await loadAppleSdk());
    if (!ready) { setError(APPLE_NOT_READY); return; }
    savePending({ pdpa: true, marketing, join: code || undefined });
    setLoading('apple');
    try {
      const { token, user } = await appleSignIn();
      setAuth(token, user);
      router.push('/welcome');
    } catch (err: unknown) {
      if (isAppleCancel(err)) { setLoading(null); return; }
      setError(serverError(err) || 'Apple could not sign you up. Try again, or use Google.');
      setLoading(null);
    }
  }

  const dark = theme !== 'light';

  return (
    <div className="pa-page" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px var(--pa-pad)', gap: 12 }}>
        <Wordmark />
        <ThemeToggle size={36} />
      </div>
      <main style={{ flex: 1, display: 'grid', placeItems: 'center', padding: '24px var(--pa-pad) 64px' }}>
        <div style={{ width: 'min(440px,100%)', display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <h1 style={{ fontSize: 32 }}>Create your PropAlpha account</h1>
            <p style={{ fontSize: 15, color: 'var(--pa-text-2)' }}>Free to start. One account for the web and the app.</p>
          </div>

          <ul style={{ margin: 0, paddingLeft: 20, listStyle: 'disc', display: 'flex', flexDirection: 'column', gap: 6, fontSize: 14, color: 'var(--pa-text-2)' }}>
            {INCLUDED.map((t) => <li key={t}>{t}</li>)}
          </ul>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <label style={check}>
              <input type="checkbox" style={box} checked={pdpa} onChange={(e) => { setPdpa(e.target.checked); if (e.target.checked) setError(''); }} />
              <span>I have read the <Link className="pa-link" href="/privacy" target="_blank" style={{ color: 'var(--pa-text)', textDecoration: 'underline' }}>privacy notice</Link> and agree to PropAlpha collecting and using my personal data as it describes, and to the <Link className="pa-link" href="/terms" target="_blank" style={{ color: 'var(--pa-text)', textDecoration: 'underline' }}>terms of use</Link>.</span>
            </label>
            <label style={check}>
              <input type="checkbox" style={box} checked={marketing} onChange={(e) => setMarketing(e.target.checked)} />
              <span>Send me market updates and product news. Optional, and you can stop them at any time.</span>
            </label>
          </div>

          <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, color: 'var(--pa-text-2)' }}>
            <span>Agent join code <span style={{ color: 'var(--pa-text-3)' }}>(optional)</span></span>
            <input style={field} value={join} onChange={(e) => setJoin(e.target.value)} placeholder="From your agent's flyer or message" autoCapitalize="characters" autoComplete="off" maxLength={32} />
          </label>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <GoogleButton href={googleHref({ next: '/welcome', mode: 'signup', join: code || undefined })} onClick={handleGoogle} busy={busy} label={loading === 'google' ? 'Opening Google…' : 'Continue with Google'} />
            <AppleButton onClick={handleApple} busy={busy} loading={loading === 'apple'} dark={dark} />
          </div>

          {error && <p role="alert" style={{ fontSize: 13.5, color: '#F87171' }}>{error}</p>}

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, fontSize: 14, flexWrap: 'wrap' }}>
            <Link className="pa-link" href="/login">Already have an account? Sign in</Link>
            <Link className="pa-link" href="/download">Prefer the app?</Link>
          </div>
          <p style={{ fontSize: 13, color: 'var(--pa-text-3)', textAlign: 'center' }}>Licensed agents can request agent access right after signing up.</p>
        </div>
      </main>
    </div>
  );
}
