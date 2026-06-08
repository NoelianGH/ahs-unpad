import Link from 'next/link';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'Admin Dashboard',
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-5xl p-6">
        <header className="mb-8">
          <h1 className="text-3xl font-semibold">Admin Panel</h1>
          <p className="text-slate-600">Login dulu di /admin/login atau langsung akses dashboard untuk percobaan.</p>
          <nav className="mt-4 flex flex-wrap gap-3">
            <Link href="/admin/login" className="rounded-lg bg-slate-900 px-4 py-2 text-white">Login</Link>
            <Link href="/admin/register" className="rounded-lg bg-slate-700 px-4 py-2 text-white">Register</Link>
            <Link href="/admin/dashboard" className="rounded-lg bg-slate-600 px-4 py-2 text-white">Dashboard</Link>
          </nav>
        </header>
        <main>{children}</main>
      </div>
    </div>
  );
}
