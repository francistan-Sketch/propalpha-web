import type { ReactNode } from 'react';
import Nav from '@/components/site/Nav';
import Footer, { CONTACT_EMAIL } from '@/components/site/Footer';

export type LegalSection = {
  heading: string;
  body: ReactNode[];
};

type Props = {
  title: string;
  intro: string;
  effective: string;
  sections: LegalSection[];
};

export function Mail() {
  return <a className="pa-link" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;
}

export function List({ items }: { items: ReactNode[] }) {
  return (
    <ul style={{ margin: 0, paddingLeft: 22, display: 'flex', flexDirection: 'column', gap: 8 }}>
      {items.map((it, i) => <li key={i}>{it}</li>)}
    </ul>
  );
}

export default function LegalPage({ title, intro, effective, sections }: Props) {
  return (
    <div className="pa-page">
      <Nav />
      <main style={{ maxWidth: 760, margin: '0 auto', padding: 'clamp(56px,8vw,112px) var(--pa-pad) var(--pa-sec)', display: 'flex', flexDirection: 'column', gap: 40 }}>
        <header style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <h1 style={{ fontSize: 'clamp(32px,4vw,52px)', lineHeight: 1.05 }}>{title}</h1>
          <p style={{ fontSize: 14, color: 'var(--pa-text-3)' }}>Effective {effective}</p>
          <p style={{ fontSize: 17, color: 'var(--pa-text-2)', lineHeight: 1.6 }}>{intro}</p>
        </header>
        <nav aria-label="Sections" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 18px', fontSize: 14 }}>
          {sections.map((s, i) => (
            <a key={i} className="pa-link" href={`#s${i + 1}`} style={{ color: 'var(--pa-text-3)' }}>{i + 1}. {s.heading}</a>
          ))}
        </nav>
        {sections.map((s, i) => (
          <section key={i} id={`s${i + 1}`} style={{ display: 'flex', flexDirection: 'column', gap: 14, scrollMarginTop: 96 }}>
            <h2 style={{ fontSize: 'clamp(20px,2.2vw,26px)', lineHeight: 1.2 }}>{i + 1}. {s.heading}</h2>
            {s.body.map((b, j) => (
              typeof b === 'string'
                ? <p key={j} style={{ fontSize: 16, color: 'var(--pa-text-2)', lineHeight: 1.65 }}>{b}</p>
                : <div key={j} style={{ fontSize: 16, color: 'var(--pa-text-2)', lineHeight: 1.65 }}>{b}</div>
            ))}
          </section>
        ))}
      </main>
      <Footer />
    </div>
  );
}
