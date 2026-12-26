'use client';

import Link from 'next/link';
import {
  Users,
  BookOpen,
  CheckSquare,
  Wallet,
  Clock,
  ArrowUpRight,
  Sparkles,
  Home,
} from 'lucide-react';
import { useMadrasa } from '@/context/MadrasaContext';

const DAILY_ROUTINE = [
  { time: '৫:১৮ AM', title: 'ফজরের নামাজ ও সকালের সবক', dept: 'সকল আবাসিক বিভাগ' },
  { time: '৭:৩০ AM', title: 'নূরানী ও নাজেরা ক্লাস শুরু', dept: 'নূরানী ও নাজেরা' },
  { time: '৮:০০ AM', title: 'দরসে কিতাব (১ম পিরিয়ড)', dept: 'কিতাব বিভাগ' },
  { time: '১২:০৫ PM', title: 'যোহরের নামাজ ও দুপুরের খাবার', dept: 'মাদ্রাসা মসজিদ ও বোর্ডিং' },
  { time: '৩:৪৫ PM', title: 'আসর ও আমুখতা শুনানি', dept: 'হিফজ বিভাগ' },
  { time: '৫:২০ PM', title: 'মাগরিব ও রাতের তাকরার (রিভিশন)', dept: 'সকল বিভাগ' },
];

export default function DashboardOverviewPage() {
  const { students, hifzRecords, fees, attendance } = useMadrasa();

  const totalStudents = students.length;
  const residentialCount = students.filter((s) => s.residence === 'আবাসিক').length;
  const presentCount = Object.values(attendance).filter((v) => v === 'উপস্থিত').length;
  const attendancePct = totalStudents > 0 ? Math.round((presentCount / totalStudents) * 100) : 0;

  const totalCollected = fees
    .filter((f) => f.status === 'পরিশোধিত')
    .reduce((sum, f) => sum + f.amount, 0);
  const totalDue = fees
    .filter((f) => f.status !== 'পরিশোধিত')
    .reduce((sum, f) => sum + f.amount, 0);

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="rounded-2xl border border-amber-500/25 bg-gradient-to-r from-madrasa-900 via-madrasa-850 to-madrasa-900 p-6 shadow-xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              মাদ্রাসা সারসংক্ষেপ
            </span>
            <h1 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
              আন-নূর ইসলামিয়া মাদ্রাসা ও এতিমখানা
            </h1>
            <p className="mt-1 text-sm text-emerald-200/75">
              আজকের একাডেমিক কার্যক্রম, হিফজ প্রগ্রেস, উপস্থিতি এবং আর্থিক অবস্থার লাইভ রিপোর্ট।
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/dashboard/students"
              className="rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-500 transition-colors"
            >
              + নতুন ছাত্র ভর্তি
            </Link>
            <Link
              href="/dashboard/hifz"
              className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-xs font-bold text-amber-200 hover:bg-amber-500/20 transition-colors"
            >
              + আজকের সবক এন্ট্রি
            </Link>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-emerald-800/70 bg-madrasa-900/80 p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-emerald-300/80">মোট তালেবে ইলম</span>
            <Users className="h-5 w-5 text-emerald-400" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-white">{totalStudents} জন</p>
          <p className="mt-1 flex items-center gap-1 text-xs text-emerald-300/70">
            <Home className="h-3.5 w-3.5 text-amber-400" />
            আবাসিক: {residentialCount} জন • অনাবাসিক/ডে-কেয়ার: {totalStudents - residentialCount} জন
          </p>
        </div>

        <div className="rounded-2xl border border-emerald-800/70 bg-madrasa-900/80 p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-emerald-300/80">আজকের উপস্থিতি</span>
            <CheckSquare className="h-5 w-5 text-amber-400" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-white">{attendancePct}%</p>
          <p className="mt-1 text-xs text-emerald-300/70">
            উপস্থিত {presentCount} জন / মোট {totalStudents} জন
          </p>
        </div>

        <div className="rounded-2xl border border-emerald-800/70 bg-madrasa-900/80 p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-emerald-300/80">মাসিক সংগ্রহ (ফি ও সদকা)</span>
            <Wallet className="h-5 w-5 text-emerald-400" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-white">
            ৳{totalCollected.toLocaleString('en-IN')}
          </p>
          <p className="mt-1 text-xs text-amber-300/90">
            বকেয়া: ৳{totalDue.toLocaleString('en-IN')}
          </p>
        </div>

        <div className="rounded-2xl border border-emerald-800/70 bg-madrasa-900/80 p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-emerald-300/80">আজকের হিফজ রেকর্ড</span>
            <BookOpen className="h-5 w-5 text-amber-400" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-white">{hifzRecords.length} টি</p>
          <p className="mt-1 text-xs text-emerald-300/70">
            সর্বশেষ সবক ও আমুখতা আপডেট
          </p>
        </div>
      </div>

      {/* Main 2-Column Section */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Recent Hifz Updates */}
        <div className="lg:col-span-2 rounded-2xl border border-emerald-800/70 bg-madrasa-900/80 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-amber-400" />
              সাম্প্রতিক হিফজ ও সবক আপডেট
            </h2>
            <Link
              href="/dashboard/hifz"
              className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300 hover:text-amber-200"
            >
              সব দেখুন <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="space-y-3">
            {hifzRecords.slice(0, 4).map((rec) => (
              <div
                key={rec.id}
                className="rounded-xl border border-emerald-800/60 bg-madrasa-950/60 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-bold text-white">{rec.studentName}</p>
                    <p className="text-xs text-emerald-300/80">
                      পারা {rec.paraNo} • সবক: <span className="text-emerald-100">{rec.sabaq}</span>
                    </p>
                  </div>
                  <span className="rounded-full border border-amber-500/30 bg-amber-500/15 px-3 py-1 text-[11px] font-semibold text-amber-300">
                    {rec.grade}
                  </span>
                </div>
                <div className="mt-2 flex flex-wrap gap-4 text-xs text-emerald-200/70">
                  <span>সাতসবক: {rec.sabqi}</span>
                  <span>আমুখতা: {rec.manzil}</span>
                  <span>ভুল: {rec.mistakes} টি</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Daily Madrasa Routine */}
        <div className="rounded-2xl border border-emerald-800/70 bg-madrasa-900/80 p-6">
          <h2 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
            <Clock className="h-5 w-5 text-amber-400" />
            মাদ্রাসার দৈনিক সময়সূচি
          </h2>
          <div className="space-y-3">
            {DAILY_ROUTINE.map((item) => (
              <div
                key={item.time}
                className="flex items-start gap-3 rounded-xl border border-emerald-800/50 bg-madrasa-950/50 p-3"
              >
                <span className="rounded-lg bg-emerald-500/15 px-2.5 py-1 text-[11px] font-bold text-amber-300 whitespace-nowrap">
                  {item.time}
                </span>
                <div>
                  <p className="text-xs font-bold text-white">{item.title}</p>
                  <p className="text-[11px] text-emerald-300/70">{item.dept}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
