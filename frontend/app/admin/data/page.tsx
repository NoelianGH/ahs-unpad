'use client';

import { FormEvent, useEffect, useState } from 'react';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:5000';

type DataItem = {
  id: string;
  title: string;
  value: string;
};

export default function AdminDataPage() {
  const [title, setTitle] = useState('');
  const [value, setValue] = useState('');
  const [data, setData] = useState<DataItem[]>([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const response = await fetch(`${API_BASE}/api/admin/data`, {
      headers: {
        'Content-Type': 'application/json',
        // 'x-admin-token': localStorage.getItem('adminToken') || '',
      },
    });
    const result = await response.json();
    setData(result.data || []);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage('');

    const response = await fetch(`${API_BASE}/api/admin/data`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // 'x-admin-token': localStorage.getItem('adminToken') || '',
      },
      body: JSON.stringify({ title, value }),
    });

    const result = await response.json();
    if (!response.ok) {
      setMessage(result?.error || 'Gagal menyimpan data.');
      return;
    }

    setMessage('Data tersimpan.');
    setTitle('');
    setValue('');
    fetchData();
  };

  return (
    <main className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <h2 className="text-2xl font-semibold">Admin Data Input</h2>
      <p className="mt-3 text-slate-600">Masukkan data apapun untuk menyimpan dan ditampilkan kembali.</p>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Judul</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-3"
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Isi</label>
          <textarea
            value={value}
            rows={4}
            onChange={(e) => setValue(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-3"
          />
        </div>
        <button className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-6 py-3 text-white hover:bg-slate-700">Simpan Data</button>
      </form>
      {message ? <p className="mt-4 text-sm text-slate-700">{message}</p> : null}
      <div className="mt-8 space-y-4">
        {data.map((item) => (
          <div key={item.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
            <h3 className="font-semibold">{item.title}</h3>
            <p className="mt-2 text-slate-700 whitespace-pre-wrap">{item.value}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
