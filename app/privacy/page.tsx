import type { Metadata } from 'next';
import LegalPage, { List, Mail, type LegalSection } from '@/components/site/LegalPage';

export const metadata: Metadata = {
  title: 'Privacy Policy — PropAlpha',
  description: 'How PropAlpha by Luminaire Proptech collects, uses, shares and protects personal data, and the choices you have.',
};

const SECTIONS: LegalSection[] = [
  {
    heading: 'Who we are',
    body: [
      <>PropAlpha is operated by Luminaire Proptech, a company based in Singapore. This policy covers the PropAlpha mobile apps for iOS and Android, the website and web app at propalpha.tech and propalpha.io, the PropAlpha partner API, and AI Socrates where it is embedded in a partner’s website. It is written to meet Singapore’s Personal Data Protection Act (PDPA). Questions, requests and complaints go to our Data Protection Officer at <Mail />.</>,
    ],
  },
  {
    heading: 'What we collect',
    body: [
      'We collect only what the service needs to work. Depending on how you use PropAlpha, this includes:',
      <List items={[
        <><strong>Account details.</strong> Your name, email address and mobile number, a password (stored only as a salted hash), and the identifier Apple or Google gives us if you sign in with them. We never see your Apple or Google password.</>,
        <><strong>Singpass verification.</strong> If you verify with Singpass, we receive the identity attributes shown to you on the Singpass consent screen and use them to confirm that you are who you say you are.</>,
        <><strong>Agent profile.</strong> For property agents: your CEA registration number, agency, a portrait and any photos you add to flyers and reports, and your WhatsApp contact for the buttons and QR codes you place on them.</>,
        <><strong>What you ask and create.</strong> Your questions to AI Socrates and the conversations that follow, searches, saved properties and tenancies, valuation inputs, flyers, and messages you send to your clients through the app.</>,
        <><strong>Your clients’ details.</strong> If you are an agent and you add client contacts, send them messages, or invite them with your join code, we hold those names and contact numbers on your behalf. You are responsible for having the right to share them with us (see section 7).</>,
        <><strong>Billing.</strong> If you subscribe to PropAlpha Plus, Stripe processes your payment. We receive your plan, subscription status and the last four digits and expiry of your card, never the full card number.</>,
        <><strong>Device and usage data.</strong> Device type, operating system, app version, a push-notification token if you allow notifications, crash reports, server logs with IP addresses and timestamps, and counts of how many searches and API calls you make.</>,
      ]} />,
    ],
  },
  {
    heading: 'Device permissions',
    body: [
      'The apps ask for permissions only when a feature needs them, and you can withdraw each one in your device settings.',
      <List items={[
        <><strong>Location</strong> centres the property map on where you are. It is used while the map is open. We do not keep a history of your location.</>,
        <><strong>Microphone and speech recognition</strong> let you speak a question to AI Socrates. Transcription runs on your device; only the resulting text is sent to us, and only when you tap the microphone.</>,
        <><strong>Photos</strong> lets you choose a portrait or property photos for flyers and reports. Only the photos you pick are uploaded.</>,
        <><strong>Notifications</strong> let us send service messages and alerts you have asked for. Turning them off does not affect the rest of the app.</>,
      ]} />,
    ],
  },
  {
    heading: 'How we use personal data',
    body: [
      <List items={[
        'To provide the service: answer your questions, run searches and valuations, build flyers, store your records and sync them between the app and the web.',
        'To run your account: sign you in, verify your identity, send one-time codes by SMS, reset passwords and keep your session secure.',
        'To bill you: start trials, collect subscription payments, handle plan changes and send receipts.',
        'To keep PropAlpha safe: detect abuse, enforce usage limits, investigate incidents and protect data that is restricted to vetted professionals.',
        'To improve the product: understand which features are used and fix crashes. We do this with aggregate counts and crash reports, not by reading your conversations.',
        'To contact you about the service: important changes, security notices and replies to your requests. Marketing messages are sent only with your consent, and every one has an opt-out.',
      ]} />,
      'Under the PDPA we rely on your consent when you create an account and grant permissions, on the need to perform our contract with you, and on our legitimate interest in keeping the service secure and reliable.',
    ],
  },
  {
    heading: 'AI Socrates and automated processing',
    body: [
      'AI Socrates is a large-language-model assistant. When you ask a question, the text of your question, the recent turns of that conversation and the data our tools retrieve for it are sent to our model provider, Anthropic, to generate the answer. Anthropic processes this under commercial terms that do not allow it to train models on your content. We keep your conversations so you can return to them, and you can delete them at any time.',
      'AI answers can be wrong. They are generated from public transaction records and your inputs, and they are not financial, investment, valuation or legal advice. No decision about you is made solely by automated means.',
    ],
  },
  {
    heading: 'Who we share data with',
    body: [
      'We do not sell personal data. We share it only with providers that help us run PropAlpha, each bound by contract to use it only for that purpose:',
      <List items={[
        <><strong>Hosting and database:</strong> Supabase and Railway, with data stored in Amazon Web Services’ Singapore region; Vercel for the website.</>,
        <><strong>AI:</strong> Anthropic, for AI Socrates and AI-written flyer copy.</>,
        <><strong>Payments:</strong> Stripe.</>,
        <><strong>Sign-in and verification:</strong> Apple, Google and Singpass, each under its own privacy policy.</>,
        <><strong>Messaging:</strong> Twilio for SMS codes and notices; Expo for push notifications and app updates.</>,
        <><strong>Monitoring:</strong> Sentry for crash reports.</>,
      ]} />,
      'We also disclose data when the law requires it, to protect our rights or users’ safety, or as part of a merger or acquisition, in which case this policy continues to apply to your data.',
      'Some of these providers process data outside Singapore. Where they do, we take the steps the PDPA requires so that your data receives a standard of protection comparable to Singapore’s.',
    ],
  },
  {
    heading: 'Agents, partners and your clients',
    body: [
      'If you are a property agent, you act as the organisation responsible for your clients’ personal data and PropAlpha processes it on your instructions. Before you add a client, message them or invite them with your join code, make sure you have their consent, respect the Do Not Call Registry for marketing messages, and follow the CEA’s rules of conduct.',
      'Partners who embed PropAlpha data or AI Socrates in their own websites control the data their visitors enter on those sites. We receive a visitor’s query, and their contact details only when they choose to submit them to that partner. The partner’s privacy policy governs how they handle that information.',
      'Certain tools are available only to vetted professional users and draw on property-ownership records from public registers. Access to them is granted individually by us, is limited to legitimate real-estate work, and every lookup is logged.',
    ],
  },
  {
    heading: 'How long we keep data',
    body: [
      'We keep your account data while your account is active. If you delete your account, we delete your profile, conversations, saved records, flyers, client contacts and messages at once; copies in backups are overwritten within 30 days. We keep billing records for as long as tax and accounting law requires, server logs for up to 90 days, and anonymised usage statistics indefinitely.',
    ],
  },
  {
    heading: 'Security',
    body: [
      'Data travels over TLS. Passwords are stored as salted hashes, sign-in tokens expire and can be revoked, and access to production systems is limited to the people who operate them. Restricted datasets sit behind separate, individually granted permissions with access logs. No system is perfectly secure, so if you suspect a problem with your account tell us straight away.',
    ],
  },
  {
    heading: 'Your rights and choices',
    body: [
      <List items={[
        <><strong>Access and correction.</strong> You can see and edit your profile in the app or on the web. For anything else, email us and we will respond within 30 days.</>,
        <><strong>Delete your account.</strong> In the app, open Settings and choose Delete account. You can also email us. Deletion is permanent.</>,
        <><strong>Withdraw consent.</strong> Turn off device permissions in your phone’s settings, unsubscribe from marketing with the link in the message, or email us. Withdrawing consent for data the service needs may mean we can no longer provide it.</>,
        <><strong>Cancel billing.</strong> Manage or cancel PropAlpha Plus from your profile at any time.</>,
        <><strong>Complain.</strong> If you are not satisfied with our response you may contact the Personal Data Protection Commission of Singapore.</>,
      ]} />,
    ],
  },
  {
    heading: 'Children',
    body: [
      'PropAlpha is for adults working in or dealing with Singapore property. We do not knowingly collect data from anyone under 18. If you believe a minor has created an account, email us and we will remove it.',
    ],
  },
  {
    heading: 'Changes to this policy',
    body: [
      'When we change this policy we will update the effective date above and, for significant changes, tell you in the app or by email before they take effect. Continuing to use PropAlpha after a change means you accept the updated policy.',
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      effective="26 November 2026"
      intro="PropAlpha gives you Singapore property analytics through AI Socrates, the app and the web. To do that we hold some personal data about you. This page explains what we collect, why, who sees it, how long we keep it and how to exercise your rights."
      sections={SECTIONS}
    />
  );
}
