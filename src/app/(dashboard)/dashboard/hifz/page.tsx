'use client';

import React, { useState } from 'react';
import { BookOpen, Plus, Award, CheckCircle2 } from 'lucide-react';
import { useMadrasa } from '@/context/MadrasaContext';
import { HifzGrade } from '@/types/madrasa';

export default function HifzTrackerPage() {
  const { students, hifzRecords, addHifzRecord } = useMadrasa();

  const hifzStudents = students.filter(
    (s) => s.department === 'হিফজ বিভাগ' || s.department === 'নাজেরা বিভাগ'
  );

  const [studentId, setStudentId] = useState(hifzStudents[0]?.id || '');
  const [paraNo, setParaNo] = useState('18');
  const [sabaq, setSabaq] = useState('');
  const [sabqi, setSabqi] = useState('');
  const [manzil, setManzil] = useState('');
  const [mistakes, setMistakes] = useState('0');
  const [grade, setGrade] = useState<HifzGrade>('মুমতাজ (অসাধারণ)');
  const [ustadNote, setUstadNote] = useState('');

  const handleAddRecord = (e: React.FormEvent) => {
    e.preventDefault();
    const target = students.find((s) => s.id === studentId);
    if (!target || !sabaq.trim()) return;

    addHifzRecord({
      studentId: target.id,
      studentName: target.name,
      date: new Date().toISOString().slice(0, 10),
      paraNo: Math.min(30, Math.max(1, Number(paraNo) || 1)),
      sabaq: sabaq.trim(),
      sabqi: sabqi.trim() || 'সম্পন্ন',
      manzil: manzil.trim() || 'সম্পন্ন',
      mistakes: Number(mistakes) || 0,
      grade,
      ustadNote: ustadNote.trim() || 'মাশাআল্লাহ, ভালো অগ্রগতি।',
    });

    setSabaq('');
    setSabqi('');
    setManzil('');
    setMistakes('0');
    setUstadNote('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
          <BookOpen className="h-6 w-6 text-amber-400" />
          হিফজ, সবক ও আমুখতা ট্র্যাকার
        </h1>
        <p className="mt-1 text-sm text-emerald-200/75">
          প্রতিদিনের নতুন সবক (Sabaq), সাতসবক (Sabqi), আমুখতা (Manzil) এবং ৩০ পারা অগ্রগতি ট্র্যাক করুন।
        </p>
      </div>

      {/* Hifz Progress Bars */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {hifzStudents.map((st) => {
          const para = st.currentPara || 1;
          const pct = Math.round((para / 30) * 100);
          return (
            <div
              key={st.id}
              className="rounded-2xl border border-emerald-800/70 bg-madrasa-900/80 p-5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-white">{st.name}</h3>
                  <p className="text-xs text-emerald-300/75">{st.department}</p>
                </div>
                <span className="rounded-lg bg-amber-500/15 px-2.5 py-1 text-xs font-bold text-amber-300">
                  পারা {para} / ৩০
                </span>
              </div>
              <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-madrasa-950">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-amber-400 transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <p className="mt-2 text-right text-[11px] font-semibold text-emerald-300">
                {pct}% হিফজ সম্পন্ন
              </p>
            </div>
          );
        })}
      </div>

      {/* Entry Form + History */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        {/* Form */}
        <form
          onSubmit={handleAddRecord}
          className="lg:col-span-2 rounded-2xl border border-amber-500/25 bg-madrasa-900/85 p-6 space-y-4 h-fit"
        >
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Plus className="h-5 w-5 text-amber-400" />
            দৈনিক সবক এন্ট্রি করুন
          </h2>

          <div>
            <label className="mb-1 block text-xs font-semibold text-emerald-200">
              তালেবে ইলম নির্বাচন করুন
            </label>
            <select
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
            >
              {hifzStudents.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.roll})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-emerald-200">
                চলমান পারা (১–৩০)
              </label>
              <input
                type="number"
                min={1}
                max={30}
                value={paraNo}
                onChange={(e) => setParaNo(e.target.value)}
                className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-emerald-200">
                লোকমা / ভুলের সংখ্যা
              </label>
              <input
                type="number"
                min={0}
                value={mistakes}
                onChange={(e) => setMistakes(e.target.value)}
                className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-emerald-200">
              নতুন সবক (Sabaq) *
            </label>
            <input
              required
              value={sabaq}
              onChange={(e) => setSabaq(e.target.value)}
              placeholder="যেমন: সূরা ইয়াসিন আয়াত ১–২০"
              className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-emerald-200">
                সাতসবক (Sabqi)
              </label>
              <input
                value={sabqi}
                onChange={(e) => setSabqi(e.target.value)}
                placeholder="পারা ১৮ — ৩ পৃষ্ঠা"
                className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-emerald-200">
                আমুখতা (Manzil)
              </label>
              <input
                value={manzil}
                onChange={(e) => setManzil(e.target.value)}
                placeholder="পারা ১৪ (সম্পূর্ণ)"
                className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-emerald-200">
              উস্তাদের মূল্যায়ন (Grade)
            </label>
            <select
              value={grade}
              onChange={(e) => setGrade(e.target.value as HifzGrade)}
              className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
            >
              <option value="মুমতাজ (অসাধারণ)">মুমতাজ (অসাধারণ)</option>
              <option value="জায়্যিদ জিদ্দান (খুব ভালো)">জায়্যিদ জিদ্দান (খুব ভালো)</option>
              <option value="জায়্যিদ (ভালো)">জায়্যিদ (ভালো)</option>
              <option value="মাকবুল (চলনসই)">মাকবুল (চলনসই)</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-emerald-200">
              উস্তাদের মন্তব্য
            </label>
            <textarea
              rows={2}
              value={ustadNote}
              onChange={(e) => setUstadNote(e.target.value)}
              placeholder="মাখরাজ, তাজবীদ বা হিফজ সংক্রান্ত নোট..."
              className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-emerald-600 py-2.5 text-sm font-bold text-white hover:bg-emerald-500 transition-colors"
          >
            সবক সংরক্ষণ করুন
          </button>
        </form>

        {/* Records Feed */}
        <div className="lg:col-span-3 space-y-3">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Award className="h-5 w-5 text-amber-400" />
            সবক ও শুনানির ইতিহাস ({hifzRecords.length})
          </h2>

          {hifzRecords.map((rec) => (
            <div
              key={rec.id}
              className="rounded-2xl border border-emerald-800/70 bg-madrasa-900/80 p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-bold text-white text-base">{rec.studentName}</h3>
                  <p className="text-xs text-emerald-300/70">
                    তারিখ: {rec.date} • চলমান পারা: {rec.paraNo}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {rec.grade}
                </span>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3 text-xs">
                <div className="rounded-xl bg-madrasa-950/70 p-3 border border-emerald-800/50">
                  <span className="block text-[10px] text-amber-300/80 font-semibold">নতুন সবক</span>
                  <span className="mt-0.5 block font-medium text-white">{rec.sabaq}</span>
                </div>
                <div className="rounded-xl bg-madrasa-950/70 p-3 border border-emerald-800/50">
                  <span className="block text-[10px] text-amber-300/80 font-semibold">সাতসবক</span>
                  <span className="mt-0.5 block font-medium text-white">{rec.sabqi}</span>
                </div>
                <div className="rounded-xl bg-madrasa-950/70 p-3 border border-emerald-800/50">
                  <span className="block text-[10px] text-amber-300/80 font-semibold">আমুখতা</span>
                  <span className="mt-0.5 block font-medium text-white">{rec.manzil}</span>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-200/80">
                <p>উস্তাদের মন্তব্য: &ldquo;{rec.ustadNote}&rdquo;</p>
                <span className="font-semibold text-amber-300">লোকমা/ভুল: {rec.mistakes} টি</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
