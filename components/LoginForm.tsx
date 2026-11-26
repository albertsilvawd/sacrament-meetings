'use client';

import { useActionState } from 'react';
import { authenticate } from '@/lib/auth-actions';

const inputClass =
  'w-full rounded border border-gray-400 bg-white px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-800';

export default function LoginForm() {
  const [errorMessage, formAction, isPending] = useActionState(authenticate, undefined);

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-semibold text-gray-900">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          aria-describedby="login-error"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="password" className="mb-1 block text-sm font-semibold text-gray-900">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          minLength={8}
          autoComplete="current-password"
          aria-describedby="login-error"
          className={inputClass}
        />
      </div>

      <div id="login-error" aria-live="polite" aria-atomic="true">
        {errorMessage && (
          <p className="rounded border border-red-300 bg-red-50 px-3 py-2 text-sm font-medium text-red-800">
            {errorMessage}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded bg-blue-900 px-4 py-2 font-semibold text-white hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-800 focus:ring-offset-2 disabled:opacity-60"
      >
        {isPending ? 'Signing in...' : 'Sign in'}
      </button>
    </form>
  );
}