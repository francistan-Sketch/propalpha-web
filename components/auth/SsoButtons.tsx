'use client';

import type { CSSProperties, ReactNode } from 'react';
import { Spinner } from '@/components/app/States';

// The Google and Apple buttons used on /login and /signup. Apple's button follows Apple's rules:
// white on the dark theme, black on the light theme.

export function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.5l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.3l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" /><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7-10.1 7-17.6z" /><path fill="#FBBC05" d="M10.5 28.6A14.5 14.5 0 0 1 9.7 24c0-1.6.3-3.1.8-4.6l-7.9-6.1A24 24 0 0 0 0 24c0 3.9.9 7.5 2.6 10.7l7.9-6.1z" /><path fill="#34A853" d="M24 48c6.3 0 11.7-2.1 15.5-5.7l-7.6-5.9c-2.1 1.4-4.8 2.3-7.9 2.3-6.3 0-11.6-4.1-13.5-9.9l-7.9 6.1C6.5 42.6 14.6 48 24 48z" /></svg>
  );
}

export function AppleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.4 12.6c0-2.5 2-3.7 2.1-3.7-1.2-1.7-3-1.9-3.6-2-1.5-.2-3 .9-3.7.9-.8 0-2-.9-3.3-.9-1.7 0-3.2 1-4.1 2.5-1.8 3-.5 7.6 1.3 10.1.8 1.2 1.8 2.6 3.1 2.5 1.3 0 1.7-.8 3.3-.8s2 .8 3.3.8c1.4 0 2.2-1.2 3.1-2.5.9-1.4 1.3-2.7 1.4-2.8-.1 0-2.9-1.1-2.9-4.1ZM14 5.3c.7-.8 1.2-2 1-3.1-1 0-2.2.7-2.9 1.5-.6.7-1.2 1.9-1.1 3 1.1.1 2.3-.6 3-1.4Z" /></svg>
  );
}

export function ssoStyle(busy: boolean): CSSProperties {
  return { height: 50, width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, borderRadius: 12, fontWeight: 600, fontSize: 15.5, cursor: busy ? 'default' : 'pointer', fontFamily: 'var(--font-body)', textDecoration: 'none', opacity: busy ? 0.8 : 1 };
}

export function GoogleButton({ href, onClick, busy, label = 'Continue with Google' }: { href: string; onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void; busy: boolean; label?: string }) {
  return (
    <a className="pa-btn" href={href} onClick={(e) => { if (busy) { e.preventDefault(); return; } onClick?.(e); }} aria-disabled={busy || undefined} style={{ ...ssoStyle(busy), border: '1px solid #DADCE0', background: '#fff', color: '#1F1F1F' }}>
      <GoogleIcon />{label}
    </a>
  );
}

export function AppleButton({ onClick, busy, loading, dark, label = 'Continue with Apple' }: { onClick: () => void; busy: boolean; loading: boolean; dark: boolean; label?: string }) {
  const apple = { bg: dark ? '#fff' : '#000', fg: dark ? '#000' : '#fff', border: dark ? '#fff' : '#000' };
  return (
    <button type="button" onClick={onClick} disabled={busy} style={{ ...ssoStyle(busy), border: `1px solid ${apple.border}`, background: apple.bg, color: apple.fg }}>
      {loading ? (
        <span aria-hidden="true" className="pa-spin" style={{ width: 16, height: 16, borderRadius: '50%', border: `2px solid ${dark ? 'rgba(0,0,0,.25)' : 'rgba(255,255,255,.35)'}`, borderTopColor: apple.fg, display: 'inline-block' }} />
      ) : <AppleIcon />}
      {loading ? 'Signing in…' : label}
    </button>
  );
}

export function PrimaryButton({ children, busy, onClick, type = 'button', style }: { children: ReactNode; busy?: boolean; onClick?: () => void; type?: 'button' | 'submit'; style?: CSSProperties }) {
  return (
    <button type={type} onClick={onClick} disabled={busy} style={{ height: 50, borderRadius: 12, border: 0, background: 'var(--pa-primary)', color: '#fff', fontWeight: 700, fontSize: 15.5, cursor: busy ? 'default' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, width: '100%', opacity: busy ? 0.8 : 1, ...style }}>
      {busy && <Spinner size={16} light />}{children}
    </button>
  );
}
