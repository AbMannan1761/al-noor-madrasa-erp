'use client';

import React, { useState } from 'react';
import {
  Users,
  Plus,
  Search,
  Phone,
  Home,
  BookOpen,
  X,
} from 'lucide-react';
import { useMadrasa } from '@/context/MadrasaContext';
import { Department, ResidenceType } from '@/types/madrasa';

const DEPARTMENTS: ('সকল বিভাগ' | Department)[] = [
  'সকল বিভাগ',
  'নূরানী বিভাগ',
  'নাজেরা বিভাগ',
  'হিফজ বিভাগ',
  'কিতাব বিভাগ',
];

export default function StudentsPage() {
  const { students, addStudent } = useMadrasa();
  const [search, setSearch] = useState('');
  const [selectedDept, setSelectedDept] = useState<'সকল বিভাগ' | Department>('সকল বিভাগ');
  const [showModal, setShowModal] = useState(false);

  // Form state
  const [name, setName] = useState('');
  const [fatherName, setFatherName] = useState('');
  const [guardianPhone, setGuardianPhone] = useState('');
  const [department, setDepartment] = useState<Department>('হিফজ বিভাগ');
  const [className, setClassName] = useState('হিফজ — নতুন ব্যাচ');
  const [residence, setResidence] = useState<ResidenceType>('আবাসিক');
  const [roomNo, setRoomNo] = useState('কক্ষ-২০৩');
  const [monthlyFee, setMonthlyFee] = useState('3500');

  const filtered = students.filter((s) => {
    const matchesDept = selectedDept === 'সকল বিভাগ' || s.department === selectedDept;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      s.name.toLowerCase().includes(q) ||
      s.roll.toLowerCase().includes(q) ||
      s.fatherName.toLowerCase().includes(q) ||
      s.guardianPhone.includes(q);
    return matchesDept && matchesSearch;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !fatherName.trim()) return;

    const prefix =
      department === 'হিফজ বিভাগ'
        ? 'HF'
        : department === 'কিতাব বিভাগ'
        ? 'KT'
        : department === 'নাজেরা বিভাগ'
        ? 'NZ'
        : 'NR';

    addStudent({
      roll: `${prefix}-${Math.floor(100 + Math.random() * 900)}`,
      name: name.trim(),
      fatherName: fatherName.trim(),
      guardianPhone: guardianPhone.trim() || '01700-000000',
      department,
      className: className.trim() || department,
      residence,
      roomNo: residence === 'আবাসিক' ? roomNo : undefined,
      monthlyFee: Number(monthlyFee) || 2500,
      admissionDate: new Date().toISOString().slice(0, 10),
      status: 'সক্রিয়',
      currentPara: department === 'হিফজ বিভাগ' || department === 'নাজেরা বিভাগ' ? 1 : undefined,
    });

    setName('');
    setFatherName('');
    setGuardianPhone('');
    setShowModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
            <Users className="h-6 w-6 text-amber-400" />
            তালেবে ইলম (ছাত্র) ব্যবস্থাপনা
          </h1>
          <p className="mt-1 text-sm text-emerald-200/75">
            মোট নিবন্ধিত ছাত্র: {students.length} জন • বিভাগ অনুযায়ী ফিল্টার ও নতুন ভর্তি
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg hover:bg-emerald-500 transition-colors"
        >
          <Plus className="h-4 w-4" />
          নতুন তালেবে ইলম ভর্তি
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {DEPARTMENTS.map((dept) => (
            <button
              key={dept}
              onClick={() => setSelectedDept(dept)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                selectedDept === dept
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'border border-emerald-800/70 bg-madrasa-900/70 text-emerald-200/75 hover:text-white'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-400/70" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="নাম, রোল বা মোবাইল নম্বর..."
            className="w-full rounded-xl border border-emerald-800 bg-madrasa-900/90 py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-emerald-300/40 focus:border-amber-400/60 focus:outline-none"
          />
        </div>
      </div>

      {/* Students Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((student) => (
          <div
            key={student.id}
            className="rounded-2xl border border-emerald-800/70 bg-madrasa-900/80 p-5 hover:border-amber-500/40 transition-all"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="inline-block rounded-md bg-amber-500/15 px-2 py-0.5 text-[11px] font-bold text-amber-300">
                  {student.roll}
                </span>
                <h3 className="mt-1.5 text-lg font-bold text-white">{student.name}</h3>
                <p className="text-xs text-emerald-200/70">পিতা: {student.fatherName}</p>
              </div>
              <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                {student.department}
              </span>
            </div>

            <div className="mt-4 space-y-2 border-t border-emerald-800/60 pt-3 text-xs text-emerald-100/80">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-emerald-300/75">
                  <BookOpen className="h-3.5 w-3.5 text-amber-400" />
                  শ্রেণি / জামাত
                </span>
                <span className="font-semibold text-white">{student.className}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-emerald-300/75">
                  <Home className="h-3.5 w-3.5 text-amber-400" />
                  আবাসন
                </span>
                <span className="font-semibold text-white">
                  {student.residence} {student.roomNo ? `(${student.roomNo})` : ''}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-emerald-300/75">
                  <Phone className="h-3.5 w-3.5 text-amber-400" />
                  অভিভাবকের ফোন
                </span>
                <span className="font-mono text-emerald-200">{student.guardianPhone}</span>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-emerald-300/75">মাসিক বেতন/বোর্ডিং</span>
                <span className="font-bold text-amber-300">
                  ৳{student.monthlyFee.toLocaleString('en-IN')} / মাস
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Admission Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl border border-amber-500/30 bg-madrasa-900 p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-emerald-800 pb-3">
              <h2 className="text-lg font-bold text-white">নতুন তালেবে ইলম ভর্তি ফর্ম</h2>
              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg p-1 text-emerald-300 hover:bg-madrasa-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-emerald-200">
                    ছাত্রের পূর্ণ নাম *
                  </label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="যেমন: মুহাম্মদ সালমান"
                    className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-emerald-200">
                    পিতার নাম *
                  </label>
                  <input
                    required
                    value={fatherName}
                    onChange={(e) => setFatherName(e.target.value)}
                    placeholder="যেমন: মোঃ রফিকুল ইসলাম"
                    className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-emerald-200">
                    অভিভাবকের মোবাইল
                  </label>
                  <input
                    value={guardianPhone}
                    onChange={(e) => setGuardianPhone(e.target.value)}
                    placeholder="017XX-XXXXXX"
                    className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-emerald-200">
                    বিভাগ নির্বাচন করুন
                  </label>
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value as Department)}
                    className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                  >
                    <option value="নূরানী বিভাগ">নূরানী বিভাগ</option>
                    <option value="নাজেরা বিভাগ">নাজেরা বিভাগ</option>
                    <option value="হিফজ বিভাগ">হিফজ বিভাগ</option>
                    <option value="কিতাব বিভাগ">কিতাব বিভাগ</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-emerald-200">
                    আবাসন ধরন
                  </label>
                  <select
                    value={residence}
                    onChange={(e) => setResidence(e.target.value as ResidenceType)}
                    className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                  >
                    <option value="আবাসিক">আবাসিক</option>
                    <option value="অনাবাসিক">অনাবাসিক</option>
                    <option value="ডে-কেয়ার">ডে-কেয়ার</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-emerald-200">
                    কক্ষ নং (আবাসিক)
                  </label>
                  <input
                    value={roomNo}
                    onChange={(e) => setRoomNo(e.target.value)}
                    disabled={residence !== 'আবাসিক'}
                    className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2.5 text-sm text-white disabled:opacity-40 focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-emerald-200">
                    মাসিক ফি (৳)
                  </label>
                  <input
                    type="number"
                    value={monthlyFee}
                    onChange={(e) => setMonthlyFee(e.target.value)}
                    className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-emerald-200">
                  জামাত / শ্রেণির বিবরণ
                </label>
                <input
                  value={className}
                  onChange={(e) => setClassName(e.target.value)}
                  className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-xl border border-emerald-800 px-4 py-2 text-xs font-semibold text-emerald-200 hover:bg-madrasa-800"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-600 px-5 py-2 text-xs font-bold text-white hover:bg-emerald-500"
                >
                  ভর্তি নিশ্চিত করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
