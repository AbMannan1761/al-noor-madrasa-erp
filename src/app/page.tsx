'use client';

import Link from 'next/link';
import {
  BookOpen,
  Users,
  CheckSquare,
  Wallet,
  Sparkles,
  ArrowRight,
  MoonStar,
  Clock,
  GraduationCap,
  ShieldCheck,
  Building2,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { MadrasaRole } from '@/types/madrasa';

const PRAYER_TIMES = [
  { name: 'ফজর', time: '৫:১৮ AM' },
  { name: 'যোহর', time: '১২:০৫ PM' },
  { name: 'আসর', time: '৩:৪৫ PM' },
  { name: 'মাগরিব', time: '৫:২০ PM' },
  { name: 'এশা', time: '৬:৪৫ PM' },
];

const ROLE_LABELS: Record<MadrasaRole, string> = {
  SUPER_ADMIN: 'সুপার অ্যাডমিন',
  MUHTAMIM: 'মুহতামিম',
  USTAD: 'উস্তাদ',
  GUARDIAN: 'অভিভাবক',
  STUDENT: 'তালেবে ইলম',
};

export default function HomePage() {
  const { role, setMockRole, profile } = useAuth();
  const roles: MadrasaRole[] = ['SUPER_ADMIN', 'MUHTAMIM', 'USTAD', 'GUARDIAN'];

  return (
    <div className="min-h-screen bg-madrasa-950 islamic-pattern text-slate-100 flex flex-col">
      {/* Top Bismillah & Prayer Bar */}
      <div className="border-b border-amber-500/20 bg-madrasa-900/95 px-4 py-2 text-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <p className="font-arabic text-base tracking-wide text-amber-300">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>
          <div className="hidden md:flex items-center gap-4 text-emerald-200/80">
            <span className="inline-flex items-center gap-1.5 text-amber-300/90 font-medium">
              <Clock className="h-3.5 w-3.5" />
              নামাজের সময়সূচি:
            </span>
            {PRAYER_TIMES.map((p) => (
              <span key={p.name} className="text-[11px]">
                <strong className="text-emerald-100">{p.name}</strong> {p.time}
              </span>
            ))}
          </div>
          <span className="text-[11px] font-medium text-emerald-300/80">
            ১৬ রজব ১৪৪৮ হিজরি
          </span>
        </div>
      </div>

      {/* Navigation Header */}
      <header className="sticky top-0 z-50 border-b border-emerald-800/60 bg-madrasa-950/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-emerald-600 via-emerald-500 to-amber-400 shadow-lg shadow-emerald-900/50">
              <MoonStar className="h-5 w-5 text-madrasa-950" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-white">
                আন-নূর মাদ্রাসা ERP
              </span>
              <span className="block text-[10px] uppercase tracking-widest text-amber-400 font-semibold">
                Al-Noor Islamic Education Platform
              </span>
            </div>
          </div>

          {/* Center Demo Indicator Badge */}
          <div className="hidden md:flex items-center gap-2 rounded-full border border-amber-400/50 bg-amber-500/15 px-4 py-1.5 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-xs font-extrabold tracking-wide text-amber-300">
              লাইভ ডেমো ভার্সন (DEMO)
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="hidden xl:flex items-center gap-1 rounded-full border border-emerald-800 bg-madrasa-900/90 p-1">
              <span className="px-2.5 text-[11px] text-emerald-300/70">রোল:</span>
              {roles.map((r) => (
                <button
                  key={r}
                  onClick={() => setMockRole(r)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                    role === r
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'text-emerald-200/70 hover:text-white'
                  }`}
                >
                  {ROLE_LABELS[r]}
                </button>
              ))}
            </div>

            <Link
              href="/dashboard"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-emerald-600/60 bg-emerald-600/20 px-3.5 py-2 text-xs font-bold text-emerald-200 hover:bg-emerald-600/35 transition-all"
            >
              ডেমো ড্যাশবোর্ড
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>

            <Link
              href="/login?mode=register"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 px-4 py-2 text-xs font-extrabold text-madrasa-950 shadow-lg shadow-amber-900/30 hover:from-amber-400 hover:to-amber-300 transition-all"
            >
              নিবন্ধন করুন
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="relative overflow-hidden py-16 sm:py-24">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(45rem_40rem_at_top,rgba(16,185,129,0.18),transparent_70%)]" />
          <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs font-semibold text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              সম্পূর্ণ বাংলা ও ইসলামিক ইন্টারফেস • ধাপ ১ প্রস্তুত
            </div>

            <p className="font-arabic text-2xl sm:text-3xl text-amber-300/90 mb-3">
              السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ
            </p>

            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl leading-tight">
              একটি অ্যাপেই আপনার{' '}
              <span className="bg-gradient-to-r from-emerald-300 via-amber-200 to-amber-400 bg-clip-text text-transparent">
                মাদ্রাসার সম্পূর্ণ ব্যবস্থাপনা
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base text-emerald-100/75 sm:text-lg leading-relaxed">
              নূরানী, নাজেরা, হিফজ ও কিতাব বিভাগের তালেবে ইলম ভর্তি, দৈনিক সবক-সাতসবক-আমুখতা ট্র্যাকিং,
              উপস্থিতি, মাসিক বেতন-বোর্ডিং ফি ও যাকাত-সদকার হিসাব—সবকিছু এক জায়গায়।
            </p>

            <div className="mt-4 text-xs text-emerald-300/80">
              বর্তমান সেশন: <strong className="text-amber-300">{profile.displayName}</strong> ({profile.titleBn})
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/dashboard"
                className="flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-emerald-950/60 hover:bg-emerald-500 transition-all gold-glow"
              >
                <Building2 className="h-5 w-5" />
                মাদ্রাসা ড্যাশবোর্ড খুলুন
              </Link>
              <Link
                href="/dashboard/hifz"
                className="flex items-center gap-2 rounded-xl border border-amber-500/40 bg-madrasa-900/80 px-6 py-3.5 text-sm font-bold text-amber-200 hover:bg-madrasa-800 transition-all"
              >
                <BookOpen className="h-5 w-5 text-amber-400" />
                হিফজ ও সবক ট্র্যাকার
              </Link>
            </div>
          </div>
        </section>

        {/* Module Cards */}
        <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: 'তালেবে ইলম ও ভর্তি ব্যবস্থাপনা',
                desc: 'নূরানী, নাজেরা, হিফজ ও কিতাব বিভাগের ছাত্র তালিকা, আবাসিক/অনাবাসিক তথ্য ও নতুন ভর্তি ফর্ম।',
                href: '/dashboard/students',
                icon: Users,
                badge: 'সক্রিয় মডিউল',
              },
              {
                title: 'হিফজ, সবক ও আমুখতা ট্র্যাকার',
                desc: 'প্রতিদিনের নতুন সবক, সাতসবক, আমুখতা, ভুলের সংখ্যা, পারা প্রগ্রেস ও উস্তাদের মন্তব্য সংরক্ষণ।',
                href: '/dashboard/hifz',
                icon: BookOpen,
                badge: 'মাদ্রাসা স্পেশাল',
              },
              {
                title: 'দৈনিক হাজিরা রেজিস্টার',
                desc: 'বিভাগ অনুযায়ী এক ক্লিকে উপস্থিত, অনুপস্থিত ও ছুটি রেকর্ড এবং তাৎক্ষণিক উপস্থিতির হার।',
                href: '/dashboard/attendance',
                icon: CheckSquare,
                badge: 'সক্রিয় মডিউল',
              },
              {
                title: 'বেতন, বোর্ডিং ও যাকাত-সদকা',
                desc: 'মাসিক বেতন, খানা/বোর্ডিং ফি ও দাতাদের যাকাত-সদকা রসিদসহ বকেয়া হিসাব ব্যবস্থাপনা।',
                href: '/dashboard/fees',
                icon: Wallet,
                badge: 'আর্থিক হিসাব',
              },
              {
                title: 'জামাত, কিতাব ও রুটিন',
                desc: 'প্রতিটি বিভাগের ক্লাস রুটিন, দায়িত্বপ্রাপ্ত উস্তাদ ও পাঠ্য কিতাবের তালিকা।',
                href: '/dashboard/classes',
                icon: GraduationCap,
                badge: 'একাডেমিক',
              },
              {
                title: 'রোল-বেসড নিরাপত্তা (RBAC)',
                desc: 'মুহতামিম, উস্তাদ, অভিভাবক ও তালেবে ইলমের জন্য আলাদা অনুমতি এবং Firebase-রেডি আর্কিটেকচার।',
                href: '/dashboard',
                icon: ShieldCheck,
                badge: 'Firebase Ready',
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.title}
                  href={card.href}
                  className="group rounded-2xl border border-emerald-800/70 bg-madrasa-900/75 p-6 backdrop-blur-sm transition-all hover:border-amber-400/50 hover:bg-madrasa-850/90"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400 group-hover:bg-amber-500/20 group-hover:text-amber-300 transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-amber-500/25 bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-amber-300">
                      {card.badge}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-white group-hover:text-amber-200 transition-colors">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm text-emerald-100/70 leading-relaxed">
                    {card.desc}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 group-hover:text-amber-300">
                    প্রবেশ করুন <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
