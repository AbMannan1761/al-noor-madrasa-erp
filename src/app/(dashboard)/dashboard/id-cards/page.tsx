'use client';

import React, { useState } from 'react';
import { CreditCard, Printer, MoonStar, User } from 'lucide-react';
import { useMadrasa } from '@/context/MadrasaContext';

export default function IdCardsPage() {
  const { students, activeTenant } = useMadrasa();
  const [selectedId, setSelectedId] = useState<string>('ALL');

  const visibleStudents =
    selectedId === 'ALL' ? students : students.filter((s) => s.id === selectedId);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between print:hidden">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
            <CreditCard className="h-6 w-6 text-amber-400" />
            প্রিন্টযোগ্য স্টুডেন্ট আইডি কার্ড
          </h1>
          <p className="mt-1 text-sm text-emerald-200/75">
            মাদ্রাসার নিজস্ব লোগো, নাম ও মুহতামিমের স্বাক্ষরসহ অফিসিয়াল তালেবে ইলম পরিচয়পত্র প্রিন্ট করুন।
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="rounded-xl border border-emerald-800 bg-madrasa-900 px-3.5 py-2.5 text-xs font-semibold text-white focus:border-amber-400 focus:outline-none"
          >
            <option value="ALL">সকল ছাত্র ({students.length} জন)</option>
            {students.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.roll})
              </option>
            ))}
          </select>

          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-emerald-500"
          >
            <Printer className="h-4 w-4" />
            আইডি কার্ড প্রিন্ট / PDF
          </button>
        </div>
      </div>

      {/* Printable ID Cards Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 print:grid-cols-2 print:gap-4">
        {visibleStudents.map((st) => (
          <div
            key={st.id}
            className="mx-auto w-full max-w-[320px] overflow-hidden rounded-2xl border-2 border-amber-500/50 bg-madrasa-900 shadow-2xl break-inside-avoid print:border-emerald-900 print:bg-white print:text-black print:shadow-none"
          >
            {/* Card Header */}
            <div className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-emerald-800 px-4 py-3 text-center border-b-2 border-amber-400 print:bg-emerald-900 print:text-white">
              <div className="flex items-center justify-center gap-2">
                {activeTenant.logoDataUrl ? (
                  <img
                    src={activeTenant.logoDataUrl}
                    alt={activeTenant.nameBn}
                    className="h-8 w-8 rounded-lg object-cover border border-amber-300"
                  />
                ) : (
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-400 text-madrasa-950">
                    <MoonStar className="h-4 w-4" />
                  </div>
                )}
                <div className="text-left">
                  <h2 className="text-xs font-extrabold text-white leading-tight">
                    {activeTenant.nameBn}
                  </h2>
                  <p className="text-[9px] text-amber-200">{activeTenant.address}</p>
                </div>
              </div>
              <span className="mt-2 inline-block rounded-full bg-amber-400 px-3 py-0.5 text-[10px] font-extrabold text-madrasa-950">
                তালেবে ইলম পরিচয়পত্র • ২০২৬
              </span>
            </div>

            {/* Card Body */}
            <div className="p-4 text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border-2 border-amber-400/60 bg-madrasa-950 text-amber-300 print:bg-emerald-50 print:text-emerald-900">
                <User className="h-10 w-10" />
              </div>

              <h3 className="mt-3 text-base font-extrabold text-white print:text-emerald-950">
                {st.name}
              </h3>
              <p className="text-xs font-bold text-amber-300 print:text-emerald-700">
                রোল নং: {st.roll} • {st.department}
              </p>

              <div className="mt-3 space-y-1.5 rounded-xl border border-emerald-800/60 bg-madrasa-950/70 p-3 text-left text-[11px] print:border-slate-300 print:bg-slate-50">
                <p>
                  <strong className="text-amber-300 print:text-emerald-900">পিতা:</strong>{' '}
                  {st.fatherName}
                </p>
                <p>
                  <strong className="text-amber-300 print:text-emerald-900">শ্রেণি/জামাত:</strong>{' '}
                  {st.className}
                </p>
                <p>
                  <strong className="text-amber-300 print:text-emerald-900">আবাসন:</strong>{' '}
                  {st.residence} {st.roomNo ? `(${st.roomNo})` : ''}
                </p>
                <p>
                  <strong className="text-amber-300 print:text-emerald-900">রক্তের গ্রুপ:</strong>{' '}
                  {st.bloodGroup || 'O+'} •{' '}
                  <strong className="text-amber-300 print:text-emerald-900">জরুরি ফোন:</strong>{' '}
                  {st.guardianPhone}
                </p>
              </div>

              {/* Footer Signature */}
              <div className="mt-4 flex items-end justify-between border-t border-emerald-800/60 pt-3 text-[10px] print:border-slate-300">
                <span className="text-emerald-300/70 print:text-slate-600">
                  অফিস: {activeTenant.phone}
                </span>
                <div className="text-right">
                  <span className="block font-semibold text-amber-300 print:text-emerald-900">
                    {activeTenant.muhtamimName}
                  </span>
                  <span className="text-[9px] text-emerald-300/70 print:text-slate-600">
                    মুহতামিমের স্বাক্ষর
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
