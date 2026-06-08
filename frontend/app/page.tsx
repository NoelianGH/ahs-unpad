import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 p-8 text-slate-900">
      <div className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-10 shadow-sm">
        <h1 className="text-4xl font-semibold">Academic Health System</h1>
        <p className="mt-4 text-slate-600">Website kesehatan akademik dengan chatbot AI untuk informasi kesehatan umum.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Link href="/chat" className="rounded-3xl border border-slate-200 bg-slate-900 px-6 py-4 text-center text-white hover:bg-slate-800">
            Chat dengan AHS Bot
          </Link>
          <Link href="/admin" className="rounded-3xl border border-slate-200 bg-slate-900 px-6 py-4 text-center text-white hover:bg-slate-800">
            Admin Dashboard
          </Link>
        </div>
        <div className="mt-8 rounded-3xl bg-slate-50 p-6 text-slate-600">
          <p>Admin login tersedia di <strong>http://localhost:3000/admin/login</strong>.</p>
          <p className="mt-2">Untuk koneksi backend, pastikan server Express berjalan di <strong>http://localhost:5000</strong>.</p>
          <p className="mt-2">Chatbot menggunakan AI Gemini untuk memberikan informasi kesehatan yang akurat dan profesional.</p>
        </div>
      </div>
    </main>
  );
}
