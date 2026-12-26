'use client';

import React, { useState } from 'react';
import { FileSpreadsheet, Printer, Plus, Award, X } from 'lucide-react';
import { useMadrasa } from '@/context/MadrasaContext';
import { ExamResult, HifzGrade } from '@/types/madrasa';

export default function ExamsPage() {
  const { students, exams, addExamResult } = useMadrasa();
  const [selectedResult, setSelectedResult] = useState<ExamResult | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const [studentId, setStudentId] = useState(students[0]?.id || '');
  const [examName, setExamName] = useState('২য় সাময়িক পরীক্ষা ১৪৪৮ হিজরি');
  const [sub1, setSub1] = useState('92');
  const [sub2, setSub2] = useState('88');
  const [sub3, setSub3] = useState('90');
  const [sub4, setSub4] = useState('84');

  const computeGrade = (pct: number): HifzGrade => {
    if (pct >= 80) return 'মুমতাজ (অসাধারণ)';
    if (pct >= 65) return 'জায়্যিদ জিদ্দান (খুব ভালো)';
    if (pct >= 50) return 'জায়্যিদ (ভালো)';
    return 'মাকবুল (চলনসই)';
  };

  const handleCreateResult = (e: React.FormEvent) => {
    e.preventDefault();
    const st = students.find((s) => s.id === studentId);
    if (!st) return;

    const subjects = [
      { subject: 'কুরআন ও তাজবীদ', fullMarks: 100, obtained: Number(sub1) || 0 },
      { subject: 'হাদিস / ফিকহ', fullMarks: 100, obtained: Number(sub2) || 0 },
      { subject: 'আরবী ও আদব', fullMarks: 100, obtained: Number(sub3) || 0 },
      { subject: 'বাংলা, ইংরেজি ও গণিত', fullMarks: 100, obtained: Number(sub4) || 0 },
    ];
    const totalMarks = 400;
    const obtainedMarks = subjects.reduce((a, b) => a + b.obtained, 0);
    const percentage = Number(((obtainedMarks / totalMarks) * 100).toFixed(1));

    addExamResult({
      examName,
      studentId: st.id,
      studentName: st.name,
      roll: st.roll,
      department: st.department,
      className: st.className,
      date: new Date().toISOString().slice(0, 10),
      subjects,
      totalMarks,
      obtainedMarks,
      percentage,
      grade: computeGrade(percentage),
      position: percentage >= 85 ? 'মেধাতালিকায় উত্তীর্ণ' : 'উত্তীর্ণ',
    });

    setShowAddModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between print:hidden">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
            <FileSpreadsheet className="h-6 w-6 text-amber-400" />
            পরীক্ষা, ফলাফল ও প্রিন্টযোগ্য মার্কশিট
          </h1>
          <p className="mt-1 text-sm text-emerald-200/75">
            সাময়িক ও বার্ষিক পরীক্ষার নম্বর এন্ট্রি করুন এবং এক ক্লিকে প্রিন্টযোগ্য মার্কশিট তৈরি করুন।
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-500 transition-colors"
        >
          <Plus className="h-4 w-4" />
          নতুন ফলাফল যুক্ত করুন
        </button>
      </div>

      {/* Results Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 print:hidden">
        {exams.map((res) => (
          <div
            key={res.id}
            className="rounded-2xl border border-emerald-800/70 bg-madrasa-900/80 p-5 hover:border-amber-500/40 transition-all"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[11px] font-semibold text-amber-300">{res.examName}</span>
                <h3 className="mt-1 text-lg font-bold text-white">{res.studentName}</h3>
                <p className="text-xs text-emerald-300/75">
                  রোল: {res.roll} • {res.department}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-300">
                <Award className="h-3.5 w-3.5" />
                {res.grade}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-madrasa-950/70 p-3 text-center text-xs">
              <div>
                <span className="block text-emerald-300/70">প্রাপ্ত নম্বর</span>
                <span className="font-bold text-white text-sm">
                  {res.obtainedMarks} / {res.totalMarks}
                </span>
              </div>
              <div>
                <span className="block text-emerald-300/70">শতকরা</span>
                <span className="font-bold text-amber-300 text-sm">{res.percentage}%</span>
              </div>
              <div>
                <span className="block text-emerald-300/70">অবস্থান</span>
                <span className="font-bold text-emerald-300 text-sm">{res.position}</span>
              </div>
            </div>

            <div className="mt-4 flex justify-end">
              <button
                onClick={() => setSelectedResult(res)}
                className="inline-flex items-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-xs font-bold text-amber-200 hover:bg-amber-500/20 transition-colors"
              >
                <Printer className="h-4 w-4" />
                মার্কশিট দেখুন ও প্রিন্ট করুন
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Printable Marksheet Preview Modal */}
      {selectedResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm overflow-y-auto print:static print:bg-white print:p-0">
          <div className="w-full max-w-2xl rounded-2xl border-2 border-amber-500/50 bg-madrasa-950 p-6 sm:p-8 shadow-2xl print:border-emerald-900 print:bg-white print:text-black print:shadow-none">
            <div className="flex items-center justify-between mb-4 print:hidden">
              <span className="text-xs font-semibold text-amber-300">প্রিন্ট প্রিভিউ</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-500"
                >
                  <Printer className="h-4 w-4" />
                  প্রিন্ট / PDF সেভ
                </button>
                <button
                  onClick={() => setSelectedResult(null)}
                  className="rounded-lg p-1.5 text-emerald-300 hover:bg-madrasa-800"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Official Marksheet Sheet */}
            <div className="rounded-xl border border-amber-500/30 p-6 text-center print:border-emerald-800">
              <p className="font-arabic text-xl text-amber-300 print:text-emerald-900">
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-white print:text-emerald-950">
                আন-নূর ইসলামিয়া মাদ্রাসা ও এতিমখানা
              </h2>
              <p className="text-xs text-emerald-300/80 print:text-slate-600">
                {selectedResult.examName} — একাডেমিক ট্রান্সক্রিপ্ট / মার্কশিট
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2 rounded-xl bg-madrasa-900/70 p-4 text-left text-xs print:bg-emerald-50">
                <p>
                  <strong className="text-amber-300 print:text-emerald-900">নাম:</strong>{' '}
                  {selectedResult.studentName}
                </p>
                <p>
                  <strong className="text-amber-300 print:text-emerald-900">রোল নং:</strong>{' '}
                  {selectedResult.roll}
                </p>
                <p>
                  <strong className="text-amber-300 print:text-emerald-900">বিভাগ:</strong>{' '}
                  {selectedResult.department}
                </p>
                <p>
                  <strong className="text-amber-300 print:text-emerald-900">তারিখ:</strong>{' '}
                  {selectedResult.date}
                </p>
              </div>

              <table className="mt-5 w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-emerald-800 text-amber-300 print:text-emerald-900">
                    <th className="py-2">বিষয় / কিতাব</th>
                    <th className="py-2 text-center">পূর্ণমান</th>
                    <th className="py-2 text-right">প্রাপ্ত নম্বর</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-emerald-800/50 print:divide-slate-300">
                  {selectedResult.subjects.map((sub) => (
                    <tr key={sub.subject}>
                      <td className="py-2.5 font-medium">{sub.subject}</td>
                      <td className="py-2.5 text-center">{sub.fullMarks}</td>
                      <td className="py-2.5 text-right font-bold">{sub.obtained}</td>
                    </tr>
                  ))}
                  <tr className="font-bold text-amber-300 print:text-emerald-950">
                    <td className="pt-3">সর্বমোট</td>
                    <td className="pt-3 text-center">{selectedResult.totalMarks}</td>
                    <td className="pt-3 text-right">
                      {selectedResult.obtainedMarks} ({selectedResult.percentage}%)
                    </td>
                  </tr>
                </tbody>
              </table>

              <div className="mt-6 flex items-center justify-between border-t border-emerald-800/60 pt-4 text-xs print:border-slate-300">
                <div className="text-left">
                  <span className="block text-emerald-300/70 print:text-slate-600">গ্রেড:</span>
                  <strong className="text-amber-300 print:text-emerald-900">
                    {selectedResult.grade}
                  </strong>
                </div>
                <div className="text-right">
                  <span className="block border-t border-emerald-700 pt-1 px-4 text-emerald-200 print:border-slate-500 print:text-slate-700">
                    মুহতামিমের স্বাক্ষর
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Exam Result Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm print:hidden">
          <div className="w-full max-w-md rounded-2xl border border-amber-500/30 bg-madrasa-900 p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-emerald-800 pb-3">
              <h2 className="text-lg font-bold text-white">নতুন পরীক্ষার নম্বর এন্ট্রি</h2>
              <button
                onClick={() => setShowAddModal(false)}
                className="rounded-lg p-1 text-emerald-300 hover:bg-madrasa-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateResult} className="mt-4 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold text-emerald-200">
                  পরীক্ষার নাম
                </label>
                <input
                  value={examName}
                  onChange={(e) => setExamName(e.target.value)}
                  className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-emerald-200">
                  তালেবে ইলম
                </label>
                <select
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                >
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.roll})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs text-emerald-200">কুরআন ও তাজবীদ (১০০)</label>
                  <input
                    type="number"
                    max={100}
                    value={sub1}
                    onChange={(e) => setSub1(e.target.value)}
                    className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3 py-2 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-emerald-200">হাদিস / ফিকহ (১০০)</label>
                  <input
                    type="number"
                    max={100}
                    value={sub2}
                    onChange={(e) => setSub2(e.target.value)}
                    className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3 py-2 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-emerald-200">আরবী ও আদব (১০০)</label>
                  <input
                    type="number"
                    max={100}
                    value={sub3}
                    onChange={(e) => setSub3(e.target.value)}
                    className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3 py-2 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-emerald-200">সাধারণ বিষয় (১০০)</label>
                  <input
                    type="number"
                    max={100}
                    value={sub4}
                    onChange={(e) => setSub4(e.target.value)}
                    className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3 py-2 text-sm text-white"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="rounded-xl border border-emerald-800 px-4 py-2 text-xs font-semibold text-emerald-200"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-600 px-5 py-2 text-xs font-bold text-white hover:bg-emerald-500"
                >
                  ফলাফল সংরক্ষণ করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
