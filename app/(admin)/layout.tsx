import Link from 'next/link';
import { auth } from '@/auth';
import { logout } from '@/lib/auth-actions';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  const displayName = session?.user?.name ?? session?.user?.email ?? 'Bishopric';

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-amber-300 bg-amber-50 p-4">
        <div>
          <p className="font-semibold text-amber-900">Leader tools</p>
          <p className="text-sm text-amber-900">
            Signed in as <strong>{displayName}</strong>
          </p>
        </div>
        <form action={logout}>
          <button
            type="submit"
            className="rounded border border-amber-900 bg-white px-3 py-1.5 text-sm font-semibold text-amber-900 hover:bg-amber-100 focus:outline-none focus:ring-2 focus:ring-amber-900"
          >
            Sign out
          </button>
        </form>
      </div>
      <nav aria-label="Leader navigation" className="flex flex-wrap gap-4">
        <Link href="/meetings" className="font-medium text-blue-800 underline">
          Back to meetings
        </Link>
        <Link href="/meetings/new" className="font-medium text-blue-800 underline">
          Create meeting
        </Link>
      </nav>
      {children}
    </div>
  );
}