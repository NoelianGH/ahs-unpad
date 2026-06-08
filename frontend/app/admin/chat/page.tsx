'use client';

import { FormEvent, useEffect, useState } from 'react';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:5000';

export default function AdminChatPage() {
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState<Array<{ role: string; text: string; timestamp: string }>>([
    {
      role: 'assistant',
      text: 'Selamat datang di tester chatbot Academic Health System (AHS). Saya siap membantu dengan informasi kesehatan. Silakan uji coba pertanyaan Anda.',
      timestamp: new Date().toLocaleTimeString(),
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [token, setToken] = useState('');

  useEffect(() => {
    const savedToken = localStorage.getItem('adminToken');
    setToken(savedToken || '');
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    if (!prompt.trim()) {
      setError('Silakan masukkan prompt.');
      return;
    }

    const timestamp = new Date().toLocaleTimeString();
    const nextMessages = [...messages, { role: 'user', text: prompt, timestamp }];
    setMessages(nextMessages);

    const response = await fetch(`${API_BASE}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // 'x-admin-token': token, // jika ingin mengaktifkan auth admin di backend
      },
      body: JSON.stringify({ prompt }),
    });

    const result = await response.json();
    setLoading(false);

    if (!response.ok) {
      setError(result?.error || 'Terjadi kesalahan saat memanggil chatbot.');
      return;
    }

    setMessages((current) => [...current, { role: 'assistant', text: result.output || result.message || 'Tidak ada respons.', timestamp: new Date().toLocaleTimeString() }]);
    setPrompt('');
  };

  return (
    <main className="flex min-h-screen flex-col bg-slate-50">
      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col">
        <header className="border-b border-slate-200 bg-white p-4 shadow-sm">
          <h1 className="text-xl font-semibold text-slate-900">AHS Chatbot Tester</h1>
          <p className="text-sm text-slate-600">Uji coba chatbot Academic Health System</p>
        </header>
        <div className="flex-1 overflow-y-auto p-4">
          <div className="space-y-4">
            {messages.map((message, index) => (
              <div key={index} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-xs rounded-2xl px-4 py-2 text-sm ${message.role === 'user' ? 'bg-slate-900 text-white' : 'bg-white text-slate-900 border border-slate-200'}`}>
                  <p className="whitespace-pre-wrap">{message.text}</p>
                  <p className="mt-1 text-xs opacity-70">{message.timestamp}</p>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="max-w-xs rounded-2xl bg-white px-4 py-2 text-sm text-slate-900 border border-slate-200">
                  <p>Mengetik...</p>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="border-t border-slate-200 bg-white p-4">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ketik pesan Anda..."
              className="flex-1 rounded-full border border-slate-300 px-4 py-2 focus:border-slate-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              className="rounded-full bg-slate-900 px-6 py-2 text-white hover:bg-slate-700 disabled:opacity-50"
            >
              Kirim
            </button>
          </form>
          {error && <p className="mt-2 text-sm text-rose-600">{error}</p>}
        </div>
      </div>
    </main>
  );
}
