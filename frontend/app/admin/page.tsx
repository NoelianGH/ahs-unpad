import Link from 'next/link';

export default function AdminIndex() {
  return (
    <main className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <h2 className="text-2xl font-semibold">Admin area</h2>
      <p className="mt-3 text-slate-600">Gunakan halaman login /register admin, lalu masuk ke dashboard untuk uji coba dan data input.</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <Link href="/admin/login" className="rounded-xl border border-slate-200 bg-slate-100 p-4 hover:bg-slate-200">Login Admin</Link>
        <Link href="/admin/register" className="rounded-xl border border-slate-200 bg-slate-100 p-4 hover:bg-slate-200">Register Admin</Link>
        <Link href="/admin/dashboard" className="rounded-xl border border-slate-200 bg-slate-100 p-4 hover:bg-slate-200">Dashboard Admin</Link>
      </div>
    </main>
  );
}
