'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function AdminDashboardPage() {
  const [adminName, setAdminName] = useState('Admin');

  useEffect(() => {
    setAdminName(localStorage.getItem('adminName') || 'Admin');
  }, []);

  return (
    <main className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <h2 className="text-2xl font-semibold">Admin Dashboard</h2>
      <p className="mt-3 text-slate-600">Dashboard admin bisa dipakai untuk uji coba chatbot dan input data.</p>
      <p className="mt-4 text-slate-700">Selamat datang, {adminName || 'Admin'}.</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <Link href="/admin/chat" className="rounded-xl border border-slate-200 bg-slate-100 p-4 hover:bg-slate-200">Uji coba Chatbot Admin</Link>
        <Link href="/admin/data" className="rounded-xl border border-slate-200 bg-slate-100 p-4 hover:bg-slate-200">Input Data Admin</Link>
      </div>
      <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
        <p>Catatan: autentikasi admin di frontend untuk chatbot saat ini dikomentari agar dashboard bisa dicoba lebih cepat.</p>
      </div>
    </main>
  );
}
