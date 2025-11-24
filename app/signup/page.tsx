import { Metadata } from 'next';
import { SignupForm } from '@/components/auth/signup-form';

export const metadata: Metadata = {
  title: 'Sign Up - Blog',
  description: 'Create an account to start contributing to our blog',
};

export default function SignupPage() {
  return (
    <div className="container mx-auto px-4 py-16 flex items-center justify-center min-h-[calc(100vh-200px)]">
      <SignupForm />
    </div>
  );
}
