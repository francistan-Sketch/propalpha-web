'use client';

import { useEffect, useState, type CSSProperties, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import api from '@/lib/api';
import { getUser, isLoggedIn, type AuthUser } from '@/lib/auth';
import Wordmark from '@/components/site/Wordmark';
import ThemeToggle from '@/components/site/ThemeToggle';
import { CONSENT_VERSION, clearPending, readPending, serverError } from '@/components/auth/sso';
import { PrimaryButton } from '@/components/auth/SsoButtons';

// First run after a web sign-up (or a first-ever Google/Apple sign-in): record the privacy consent,
// link an agent's join code, and let licensed agents request agent access. Everything here is
// optional except consent, and the page can be left at any time.

const card: CSSProperties = { padding: 20, borderRadius: 16, border: '1px solid var(--pa-border)', background: 'color-mix(in srgb, var(--pa-card) 85%, transparent)', display: 'flex', flexDirection: 'column', gap: 12 };
const field: CSSProperties = { height: 46, padding: '0 14px', borderRadius: 12, border: '1px solid var(--pa-border)', background: 'var(--pa-card)', color: 'var(--pa-text)', fontSize: 15, width: '100%', minWidth: 0 };
const label: CSSProperties = { display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, color: 'var(--pa-text-2)' };
const small: CSSProperties = { fontSize: 13.5, color: 'var(--pa-text-2)', lineHeight: 1.5 };
const ok: CSSProperties = { fontSize: 13.5, color: 'var(--pa-green, #34D399)' };
const bad: CSSProperties = { fontSize: 13.5, color: '#F87171' };

type ConsentState = 'checking' | 'needed' | 'saving' | 'done' | 'failed';

export default function Welcome() {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [consent, setConsent] = useState<ConsentState>('checking');
  const [tick, setTick] = useState(false);
  const [marketing, setMarketing] = useState(false);

  const [join, setJoin] = useState('');
  const [joinMsg, setJoinMsg] = useState<{ kind: 'ok' | 'bad'; text: string } | null>(null);
  const [joinBusy, setJoinBusy] = useState(false);

  const [agentOpen, setAgentOpen] = useState(false);
  const [agent, setAgent] = useState({ name: '', cea_reg_no: '', agency: '', designation: '', mobile: '' });
  const [agentMsg, setAgentMsg] = useState<{ kind: 'ok' | 'bad'; text: string } | null>(null);
  const [agentBusy, setAgentBusy] = useState(false);

  useEffect(() => {
    if (!isLoggedIn()) { router.replace('/login?next=%2Fwelcome'); return; }
    const u = getUser();
    const pending = readPending();

    (async () => {
      setUser(u);
      setAgent((a) => ({ ...a, name: u?.name || '' }));
      if (pending?.join) setJoin(pending.join);
      if (pending?.pdpa) {
        // Consent was given on the sign-up page; record it now that the account exists.
        setConsent('saving');
        try {
          await api.post('/profile/consent', { pdpa_consent: true, notification_consent: !!pending.marketing, version: CONSENT_VERSION });
          setConsent('done');
        } catch { setConsent('needed'); }
      } else {
        try {
          const r = await api.get('/profile/consent');
          setConsent(r.data?.pdpa_consent ? 'done' : 'needed');
        } catch { setConsent('needed'); }
      }
      // An Apple sign-up carries the join code here; a Google sign-up had it applied on the server
      // (linking again is harmless: the backend answers "already connected").
      if (pending?.join) {
        try {
          const r = await api.post('/profile/link-agent', { join_code: pending.join });
          setJoinMsg({ kind: 'ok', text: r.data?.agent_name ? `Connected to ${r.data.agent_name}.` : 'Connected to your agent.' });
        } catch (err: unknown) {
          const e = err as { response?: { status?: number } };
          if (e?.response?.status === 409) setJoinMsg({ kind: 'ok', text: 'Connected to your agent.' });
          else setJoinMsg({ kind: 'bad', text: serverError(err) || 'That join code did not work. You can try again below.' });
        }
      }
      clearPending();
    })();
  }, [router]);

  async function saveConsent() {
    if (!tick) return;
    setConsent('saving');
    try {
      await api.post('/profile/consent', { pdpa_consent: true, notification_consent: marketing, version: CONSENT_VERSION });
      setConsent('done');
    } catch { setConsent('failed'); }
  }

  async function linkAgent(e: FormEvent) {
    e.preventDefault();
    const code = join.trim().toUpperCase();
    if (!code) return;
    setJoinBusy(true); setJoinMsg(null);
    try {
      const r = await api.post('/profile/link-agent', { join_code: code });
      setJoinMsg({ kind: 'ok', text: r.data?.agent_name ? `Connected to ${r.data.agent_name}.` : 'Connected to your agent.' });
    } catch (err: unknown) {
      setJoinMsg({ kind: 'bad', text: serverError(err) || 'That join code did not work.' });
    } finally { setJoinBusy(false); }
  }

  async function requestAgent(e: FormEvent) {
    e.preventDefault();
    setAgentBusy(true); setAgentMsg(null);
    try {
      const r = await api.post('/profile/upgrade-request', { ...agent, cea_reg_no: agent.cea_reg_no.trim().toUpperCase() });
      setAgentMsg({ kind: 'ok', text: r.data?.message || 'Request received.' });
    } catch (err: unknown) {
      setAgentMsg({ kind: 'bad', text: serverError(err) || 'Could not send the request. Check the fields and try again.' });
    } finally { setAgentBusy(false); }
  }

  const firstName = (user?.name || '').trim().split(/\s+/)[0] || '';
  const isPublic = (user?.role || 'public').toLowerCase() === 'public';
  const canContinue = consent === 'done';

  return (
    <div className="pa-page" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px var(--pa-pad)', gap: 12 }}>
        <Wordmark />
        <ThemeToggle size={36} />
      </div>
      <main style={{ flex: 1, display: 'grid', placeItems: 'start center', padding: '16px var(--pa-pad) 64px' }}>
        <div style={{ width: 'min(520px,100%)', display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <h1 style={{ fontSize: 32 }}>{firstName ? `Welcome, ${firstName}.` : 'Welcome to PropAlpha.'}</h1>
            <p style={{ fontSize: 15, color: 'var(--pa-text-2)' }}>Your account is ready. Two quick things before you start.</p>
          </div>

          {/* Consent */}
          <section style={card}>
            <strong style={{ fontSize: 15 }}>Privacy notice</strong>
            {consent === 'checking' || consent === 'saving' ? <p style={small}>Saving your preferences…</p> : null}
            {consent === 'done' && <p style={ok}>Consent recorded. Thank you.</p>}
            {(consent === 'needed' || consent === 'failed') && (
              <>
                <label style={{ display: 'flex', gap: 12, alignItems: 'flex-start', fontSize: 14, color: 'var(--pa-text-2)', lineHeight: 1.5, cursor: 'pointer' }}>
                  <input type="checkbox" checked={tick} onChange={(e) => setTick(e.target.checked)} style={{ width: 18, height: 18, marginTop: 2, flexShrink: 0, accentColor: 'var(--pa-primary)' }} />
                  <span>I have read the <Link className="pa-link" href="/privacy" target="_blank" style={{ color: 'var(--pa-text)', textDecoration: 'underline' }}>privacy notice</Link> and agree to PropAlpha collecting and using my personal data as it describes.</span>
                </label>
                <label style={{ display: 'flex', gap: 12, alignItems: 'flex-start', fontSize: 14, color: 'var(--pa-text-2)', lineHeight: 1.5, cursor: 'pointer' }}>
                  <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} style={{ width: 18, height: 18, marginTop: 2, flexShrink: 0, accentColor: 'var(--pa-primary)' }} />
                  <span>Send me market updates and product news. Optional.</span>
                </label>
                {consent === 'failed' && <p style={bad}>Could not save. Try again.</p>}
                <PrimaryButton onClick={saveConsent} busy={false} style={{ height: 44, opacity: tick ? 1 : 0.6 }}>Agree and continue</PrimaryButton>
              </>
            )}
          </section>

          {/* Join code */}
          {isPublic && (
            <section style={card}>
              <strong style={{ fontSize: 15 }}>Working with an agent?</strong>
              <p style={small}>Enter their PropAlpha join code and their contact buttons appear on your valuation reports, and they can keep you posted on listings and launches.</p>
              <form onSubmit={linkAgent} style={{ display: 'flex', gap: 10 }}>
                <input style={field} value={join} onChange={(e) => setJoin(e.target.value)} placeholder="Join code" autoCapitalize="characters" autoComplete="off" maxLength={32} />
                <PrimaryButton type="submit" busy={joinBusy} style={{ width: 'auto', padding: '0 18px', height: 46 }}>Connect</PrimaryButton>
              </form>
              {joinMsg && <p style={joinMsg.kind === 'ok' ? ok : bad}>{joinMsg.text}</p>}
            </section>
          )}

          {/* Agent access */}
          {isPublic && (
            <section style={card}>
              <button type="button" onClick={() => setAgentOpen((o) => !o)} style={{ background: 'none', border: 0, padding: 0, textAlign: 'left', color: 'var(--pa-text)', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, font: 'inherit' }}>
                <span><strong style={{ fontSize: 15 }}>I am a licensed property agent</strong><br /><span style={small}>Request agent access with your CEA registration.</span></span>
                <span aria-hidden="true" style={{ fontSize: 18, color: 'var(--pa-text-3)' }}>{agentOpen ? '−' : '+'}</span>
              </button>
              {agentOpen && (
                <form onSubmit={requestAgent} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <label style={label}>Name as registered with CEA<input style={field} required value={agent.name} onChange={(e) => setAgent({ ...agent, name: e.target.value })} /></label>
                  <label style={label}>CEA registration number<input style={field} required value={agent.cea_reg_no} onChange={(e) => setAgent({ ...agent, cea_reg_no: e.target.value })} placeholder="R0123456A" autoCapitalize="characters" /></label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                    <label style={label}>Agency<input style={field} required value={agent.agency} onChange={(e) => setAgent({ ...agent, agency: e.target.value })} placeholder="e.g. SRI" /></label>
                    <label style={label}>Designation<input style={field} required value={agent.designation} onChange={(e) => setAgent({ ...agent, designation: e.target.value })} placeholder="e.g. Associate Director" /></label>
                  </div>
                  <label style={label}>Mobile<input style={field} required type="tel" value={agent.mobile} onChange={(e) => setAgent({ ...agent, mobile: e.target.value })} placeholder="+65 9123 4567" /></label>
                  <PrimaryButton type="submit" busy={agentBusy} style={{ height: 46 }}>Request agent access</PrimaryButton>
                  {agentMsg && <p style={agentMsg.kind === 'ok' ? ok : bad}>{agentMsg.text}</p>}
                  <p style={{ ...small, fontSize: 12.5, color: 'var(--pa-text-3)' }}>Verified registrations are switched on straight away; others are reviewed by Luminaire Proptech.</p>
                </form>
              )}
            </section>
          )}

          <PrimaryButton onClick={() => router.push('/dashboard')} busy={false} style={{ opacity: canContinue ? 1 : 0.6 }}>{canContinue ? 'Open PropAlpha' : 'Agree to the privacy notice to continue'}</PrimaryButton>
          <p style={{ fontSize: 13, color: 'var(--pa-text-3)', textAlign: 'center' }}>You can change any of this later under Profile.</p>
        </div>
      </main>
    </div>
  );
}
