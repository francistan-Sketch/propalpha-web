import type { Metadata } from 'next';
import SignupForm from '@/components/auth/SignupForm';

export const metadata: Metadata = {
  title: 'Create an account — PropAlpha',
  description: 'Sign up for PropAlpha with Google or Apple. Free to start, one account for the web and the app.',
};

export default function SignupPage() {
  return <SignupForm />;
}
