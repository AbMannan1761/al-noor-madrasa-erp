'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { MoonStar, Lock, Mail, User, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useMadrasa } from '@/context/MadrasaContext';

export default function LoginPage() {
  const router = useRouter();
  const { signInWithEmail, registerWithEmail, firebaseReady } = useAuth();
  const { tenants, activeTenant, switchTenant } = useMadrasa();

  const [mode, setMode] = useState<'login' | 'register'>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('mode') === 'register') return 'register';
    }
    return 'login';
  });
  const [email, setEmail] = useState('muhtamim@alnoor-madrasa.bd');
  const [password, setPassword] = useState('123456');
  const [displayName, setDisplayName] = useState('');
  const [selectedMadrasa, setSelectedMadrasa] = useState(activeTenant.id);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setFeedback(null);
    switchTenant(selectedMadrasa);

    const res =
      mode === 'login'
        ? await signInWithEmail(email, password)
        : await registerWithEmail(email, password, displayName || 'মুহতামিম', selectedMadrasa);

    setFeedback(res);
    setLoading(false);

    if (res.ok) {
      setTimeout(() => router.push('/dashboard'), 600);
    }
  };

  return (
    <div className="min-h-screen bg-madrasa-950 islamic-pattern flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl border border-amber-500/30 bg-madrasa-900/90 p-7 shadow-2xl backdrop-blur-md">
        <div className="text-center">
          <p className="font-arabic text-xl text-amber-300">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
          <div className="mx-auto mt-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-emerald-600 via-emerald-500 to-amber-400 shadow-lg">
            <MoonStar className="h-6 w-6 text-madrasa-950" />
          </div>
          <h1 className="mt-3 text-2xl font-extrabold text-white">মাদ্রাসা পোর্টাল লগইন</h1>
          <p className="mt-1 text-xs text-emerald-200/75">
            {firebaseReady
              ? 'লাইভ Firebase Authentication সক্রিয় আছে'
              : 'ডেমো Auth মোড সক্রিয় (.env.local দিলে লাইভ Firebase Auth চালু হবে)'}
          </p>
        </div>

        {/* Mode Toggle */}
        <div className="mt-5 grid grid-cols-2 gap-1 rounded-xl border border-emerald-800 bg-madrasa-950 p-1">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`rounded-lg py-2 text-xs font-bold transition-all ${
              mode === 'login' ? 'bg-emerald-600 text-white' : 'text-emerald-300/75'
            }`}
          >
            লগইন করুন
          </button>
          <button
            type="button"
            onClick={() => setMode('register')}
            className={`rounded-lg py-2 text-xs font-bold transition-all ${
              mode === 'register' ? 'bg-emerald-600 text-white' : 'text-emerald-300/75'
            }`}
          >
            নতুন অ্যাকাউন্ট
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-emerald-200">
              মাদ্রাসা নির্বাচন করুন
            </label>
            <select
              value={selectedMadrasa}
              onChange={(e) => setSelectedMadrasa(e.target.value)}
              className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
            >
              {tenants.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.nameBn}
                </option>
              ))}
            </select>
          </div>

          {mode === 'register' && (
            <div>
              <label className="mb-1 block text-xs font-semibold text-emerald-200">
                পূর্ণ নাম
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-400/70" />
                <input
                  required
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="মাওলানা আব্দুল্লাহ"
                  className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 py-2.5 pl-10 pr-4 text-sm text-white focus:border-amber-400 focus:outline-none"
                />
              </div>
            </div>
          )}

          <div>
            <label className="mb-1 block text-xs font-semibold text-emerald-200">ইমেইল</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-400/70" />
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 py-2.5 pl-10 pr-4 text-sm text-white focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-emerald-200">পাসওয়ার্ড</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-400/70" />
              <input
                required
                type="password"
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 py-2.5 pl-10 pr-4 text-sm text-white focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          {feedback && (
            <div
              className={`rounded-xl border p-3 text-xs ${
                feedback.ok
                  ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-200'
                  : 'border-rose-500/40 bg-rose-500/15 text-rose-200'
              }`}
            >
              {feedback.message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white hover:bg-emerald-500 disabled:opacity-50"
          >
            <ShieldCheck className="h-4 w-4" />
            {loading
              ? 'যাচাই হচ্ছে...'
              : mode === 'login'
              ? 'ড্যাশবোর্ডে লগইন করুন'
              : 'অ্যাকাউন্ট তৈরি করুন'}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-5 text-center">
          <Link
            href="/dashboard"
            className="text-xs font-semibold text-amber-300 hover:text-amber-200 underline"
          >
            লগইন ছাড়াই সরাসরি ডেমো ড্যাশবোর্ড দেখুন →
          </Link>
        </div>
      </div>
    </div>
  );
}
