import type { Metadata } from 'next';
import LegalPage, { List, Mail, type LegalSection } from '@/components/site/LegalPage';

export const metadata: Metadata = {
  title: 'Terms of Use — PropAlpha',
  description: 'The terms that govern use of the PropAlpha apps, website, web app and partner API.',
};

const SECTIONS: LegalSection[] = [
  {
    heading: 'Agreement',
    body: [
      <>These terms are a contract between you and Luminaire Proptech (“we”, “us”), operator of PropAlpha. They cover the PropAlpha apps for iOS and Android, the website and web app at propalpha.tech and propalpha.io, the PropAlpha partner API, and AI Socrates wherever we make it available. By creating an account or using any of them you accept these terms and our <a className="pa-link" href="/privacy">Privacy Policy</a>. Downloads from the App Store or Google Play are also subject to those stores’ own terms.</>,
    ],
  },
  {
    heading: 'Who may use PropAlpha',
    body: [
      'You must be at least 18 and able to enter a contract. Agent features, including Flyer Maker, client messaging and join codes, are for salespersons registered with the Council for Estate Agencies (CEA) and the people who work with them; you confirm you hold that registration when you use them. Some tools are released only to users we have individually vetted and may be withdrawn at any time.',
    ],
  },
  {
    heading: 'Your account',
    body: [
      'Keep your sign-in details to yourself and tell us at once if you think someone else is using your account. One account is for one person; shared or pooled accounts are not allowed. You are responsible for everything done through your account until you tell us otherwise. We may suspend or close an account that breaks these terms or puts other users or the service at risk.',
    ],
  },
  {
    heading: 'Data, AI and what PropAlpha is not',
    body: [
      'PropAlpha presents information drawn from public records such as URA REALIS, HDB and URA J-SPACE, together with your own inputs, and AI Socrates generates answers from that material. Figures can be late, incomplete or wrong, and AI can make mistakes. Everything PropAlpha shows is for information and illustration only. It is not financial, investment, valuation, tax or legal advice, and it is not a substitute for a licensed valuer, lawyer or financial adviser. Check anything that matters before you rely on it or pass it to a client.',
      'Where PropAlpha estimates a value, yield, return or loan limit, the result depends on assumptions you can see and change. We make no promise that any property will reach any price or return.',
    ],
  },
  {
    heading: 'Acceptable use',
    body: [
      'You agree not to:',
      <List items={[
        'Scrape, bulk-download, resell or redistribute PropAlpha data, or use it to build a competing database or service.',
        'Share your account, API key or join code so that others can use your access.',
        'Use client contacts, messaging or any ownership information for purposes other than legitimate real-estate work, or in breach of the PDPA, the Do Not Call Registry provisions or CEA rules.',
        'Send spam, misleading or unlawful content, or content you do not have the right to use.',
        'Try to bypass usage limits, access controls or security, or to probe or disrupt the service.',
        'Reverse-engineer the apps except where the law allows it.',
      ]} />,
      'You are responsible for the content you create and send, including flyers, messages and photos. Make sure you have the rights and consents you need, and that your marketing complies with the CEA’s advertising rules.',
    ],
  },
  {
    heading: 'Plans, payment and trials',
    body: [
      'Every account starts on the Free plan, which includes a limited number of searches each calendar month. PropAlpha Plus is a subscription at S$38 a month or S$288 a year, prices inclusive of any applicable tax and subject to change with notice before your next renewal.',
      <List items={[
        'New Plus subscriptions start with a 14-day free trial. You will not be charged if you cancel before the trial ends; otherwise the first payment is taken when it ends.',
        'Subscriptions renew automatically until cancelled. Cancel at any time from your profile; you keep Plus until the end of the period you have paid for.',
        'Switching from monthly to yearly is prorated: the unused part of your month is credited against the yearly price.',
        'Payments are processed by Stripe. Except where the law requires otherwise, payments are non-refundable and we do not give refunds or credits for partial periods.',
        'If a payment fails we may downgrade your account to Free after notice.',
      ]} />,
      'Some tools are enabled by us individually rather than by subscription, and we may add, change or withdraw them without notice.',
    ],
  },
  {
    heading: 'Partner API and embedded Socrates',
    body: [
      'Partners who receive an API key may display PropAlpha data and AI Socrates on the websites we approve, within the rate limits we set, and must identify PropAlpha as the source where we ask them to. Keys are confidential and may not be shared. Cached responses may be held only as long as our documentation allows. Partners are responsible for their own sites, their visitors’ data and any claims made around our data, and must not present AI output as advice. We may change, throttle or revoke API access at any time, and will give reasonable notice where we can.',
    ],
  },
  {
    heading: 'Intellectual property',
    body: [
      'PropAlpha, AI Socrates, the apps, the website, our designs, templates and software belong to Luminaire Proptech or our licensors. We grant you a personal, non-transferable licence to use them under these terms. You own the flyers, reports and other content you create with your own material, and you grant us a licence to store and process that content so we can provide the service. Public-record data remains subject to the terms of its original publisher.',
    ],
  },
  {
    heading: 'Third-party services',
    body: [
      'Sign-in with Apple, Google and Singpass, payments through Stripe, maps, and the app stores are provided by third parties under their own terms. We are not responsible for their availability or conduct. Links to other websites are provided for convenience and do not mean we endorse them.',
    ],
  },
  {
    heading: 'Availability and changes',
    body: [
      'We aim to keep PropAlpha available but do not guarantee uninterrupted service. We may change, suspend or discontinue any feature, update the apps automatically, and change these terms. For significant changes we will tell you in the app or by email before they take effect; continuing to use PropAlpha afterwards means you accept them.',
    ],
  },
  {
    heading: 'Liability',
    body: [
      'PropAlpha is provided “as is”. To the fullest extent the law allows, we exclude all warranties, and we are not liable for any loss of profit, business, data or opportunity, or any indirect or consequential loss, arising from your use of PropAlpha or reliance on anything it shows. Our total liability to you for any claim is limited to the amount you paid us in the 12 months before the claim arose. Nothing in these terms limits liability that cannot be limited under Singapore law.',
      'You agree to indemnify us against claims arising from your breach of these terms, including claims by your clients about data or messages you handled through PropAlpha.',
    ],
  },
  {
    heading: 'Ending the agreement',
    body: [
      'You may close your account at any time from Settings in the app or by emailing us. We may suspend or end your access if you breach these terms, if the law requires it, or if we stop providing PropAlpha. Sections on data and AI, intellectual property, liability and governing law survive termination.',
    ],
  },
  {
    heading: 'Governing law and contact',
    body: [
      <>These terms are governed by the laws of Singapore, and the courts of Singapore have exclusive jurisdiction over any dispute. Questions about these terms go to <Mail />.</>,
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      effective="26 November 2026"
      intro="These terms set out what you can expect from PropAlpha and what we ask of you in return. They are written in plain language, and the plain meaning is the one that counts."
      sections={SECTIONS}
    />
  );
}
