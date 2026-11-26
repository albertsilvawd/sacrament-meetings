import type { Metadata } from 'next';
import LoginForm from '@/components/LoginForm';

export const metadata: Metadata = {
  title: 'Bishopric Sign In',
  description: 'Sign in to create, edit, and delete sacrament meeting programs for the Nunez Ward.',
};

export default function LoginPage() {
  return (
    <section className="mx-auto max-w-md">
      <h1 className="text-3xl font-bold text-gray-900">Bishopric sign in</h1>
      <p className="mt-2 text-gray-700">
        Sign in to manage the sacrament meeting schedule. Ward members can view meetings without
        signing in.
      </p>
      <div className="mt-6 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <LoginForm />
      </div>
    </section>
  );
}