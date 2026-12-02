'use client';

import api, { BACKEND_URL } from '@/lib/api';
import type { AuthUser } from '@/lib/auth';

// Shared sign-in / sign-up plumbing for the web: Google (server-side redirect through the backend,
// which creates the account when none exists) and Apple (Apple's JS SDK popup, token verified by
// the backend). Used by /login, /signup and /welcome.

export const APPLE_SERVICE_ID = process.env.NEXT_PUBLIC_APPLE_SERVICE_ID || '';
export const APPLE_REDIRECT_URI = process.env.NEXT_PUBLIC_APPLE_REDIRECT_URI || 'https://www.propalpha.tech/login';
export const APPLE_NOT_READY = 'Apple sign-in is not switched on yet. Use Google or email.';
const APPLE_SDK = 'https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/en_US/appleid.auth.js';

/** Version of the privacy notice a web sign-up agrees to (the policy page's effective date). */
export const CONSENT_VERSION = '2026-11-26';

type AppleSignInResult = {
  authorization: { id_token: string; code: string; state?: string };
  user?: { name?: { firstName?: string; lastName?: string }; email?: string };
};

declare global {
  interface Window {
    AppleID?: {
      auth: {
        init(config: { clientId: string; scope: string; redirectURI: string; state?: string; usePopup?: boolean }): void;
        signIn(): Promise<AppleSignInResult>;
      };
    };
  }
}

/** Where the Google button sends the browser. `next` is where the web app resumes afterwards. */
export function googleHref(opts: { next?: string; mode?: 'signup'; join?: string } = {}): string {
  const q = new URLSearchParams();
  if (opts.next) q.set('next', opts.next);
  if (opts.mode) q.set('mode', opts.mode);
  if (opts.join) q.set('join', opts.join);
  const qs = q.toString();
  return `${BACKEND_URL}/auth/google-web${qs ? `?${qs}` : ''}`;
}

/** Load Apple's SDK once and initialise it with the Services ID. Resolves false if the env is not set. */
export function loadAppleSdk(): Promise<boolean> {
  if (!APPLE_SERVICE_ID) return Promise.resolve(false);
  return new Promise((resolve) => {
    const init = () => {
      try {
        window.AppleID?.auth.init({ clientId: APPLE_SERVICE_ID, scope: 'name email', redirectURI: APPLE_REDIRECT_URI, usePopup: true });
        resolve(!!window.AppleID);
      } catch { resolve(false); }
    };
    if (window.AppleID) return init();
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${APPLE_SDK}"]`);
    const s = existing ?? document.createElement('script');
    s.addEventListener('load', init);
    s.addEventListener('error', () => resolve(false));
    if (!existing) { s.src = APPLE_SDK; s.async = true; document.head.appendChild(s); }
  });
}

/** Run Apple's popup and exchange the identity token with the backend. Throws on failure or cancel. */
export async function appleSignIn(): Promise<{ token: string; user: AuthUser; isNew: boolean }> {
  if (!window.AppleID) throw new Error(APPLE_NOT_READY);
  const result = await window.AppleID.auth.signIn();
  const n = result.user?.name;
  const fullName = n ? [n.firstName, n.lastName].filter(Boolean).join(' ') : undefined;
  const res = await api.post('/auth/apple', { identityToken: result.authorization.id_token, fullName: fullName || undefined });
  const { token, user, isNew } = res.data as { token: string; user: AuthUser; isNew?: boolean };
  return { token, user, isNew: !!isNew };
}

/** The user closing Apple's popup is not an error worth showing. */
export function isAppleCancel(err: unknown): boolean {
  const code = (err as { error?: string })?.error;
  return code === 'popup_closed_by_user' || code === 'user_cancelled_authorize';
}

export function serverError(err: unknown): string | null {
  const e = err as { response?: { data?: { error?: string; message?: string } }; message?: string };
  if (!e?.response) return null;
  return e.response.data?.error || e.response.data?.message || null;
}

// ── Pending sign-up details ──────────────────────────────────────────────────
// The sign-up page collects consent and an optional join code before the OAuth round trip; /welcome
// applies them once the account exists. sessionStorage survives the Google redirect in the same tab.

export type PendingSignup = { pdpa: boolean; marketing: boolean; join?: string };
const PENDING_KEY = 'pa_signup_pending';

export function savePending(p: PendingSignup): void {
  try { sessionStorage.setItem(PENDING_KEY, JSON.stringify(p)); } catch { /* private mode */ }
}
export function readPending(): PendingSignup | null {
  try { const raw = sessionStorage.getItem(PENDING_KEY); return raw ? (JSON.parse(raw) as PendingSignup) : null; } catch { return null; }
}
export function clearPending(): void {
  try { sessionStorage.removeItem(PENDING_KEY); } catch { /* ignore */ }
}

