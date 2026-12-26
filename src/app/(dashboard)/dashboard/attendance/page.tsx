'use client';

import React, { useState } from 'react';
import { CheckSquare, Check, X, Clock } from 'lucide-react';
import { useMadrasa } from '@/context/MadrasaContext';
import { AttendanceStatus, Department } from '@/types/madrasa';

const DEPARTMENTS: ('সকল বিভাগ' | Department)[] = [
  'সকল বিভাগ',
  'নূরানী বিভাগ',
  'নাজেরা বিভাগ',
  'হিফজ বিভাগ',
  'কিতাব বিভাগ',
];

export default function AttendancePage() {
  const { students, attendance, setStudentAttendance } = useMadrasa();
  const [selectedDept, setSelectedDept] = useState<'সকল বিভাগ' | Department>('সকল বিভাগ');
  const [selectedDate, setSelectedDate] = useState('2026-12-26');

  const filtered = students.filter(
    (s) => selectedDept === 'সকল বিভাগ' || s.department === selectedDept
  );

  const presentCount = filtered.filter((s) => attendance[s.id] === 'উপস্থিত').length;
  const absentCount = filtered.filter((s) => attendance[s.id] === 'অনুপস্থিত').length;
  const leaveCount = filtered.filter((s) => attendance[s.id] === 'ছুটি').length;

  const statuses: AttendanceStatus[] = ['উপস্থিত', 'অনুপস্থিত', 'ছুটি'];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
            <CheckSquare className="h-6 w-6 text-amber-400" />
            দৈনিক হাজিরা রেজিস্টার
          </h1>
          <p className="mt-1 text-sm text-emerald-200/75">
            এক ক্লিকে তালেবে ইলমের উপস্থিতি, অনুপস্থিতি ও ছুটি চিহ্নিত করুন।
          </p>
        </div>

        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="rounded-xl border border-emerald-800 bg-madrasa-900 px-4 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
        />
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-center">
          <p className="text-xs font-semibold text-emerald-300">উপস্থিত</p>
          <p className="mt-1 text-2xl font-extrabold text-white">{presentCount} জন</p>
        </div>
        <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-center">
          <p className="text-xs font-semibold text-rose-300">অনুপস্থিত</p>
          <p className="mt-1 text-2xl font-extrabold text-white">{absentCount} জন</p>
        </div>
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-center">
          <p className="text-xs font-semibold text-amber-300">ছুটিতে</p>
          <p className="mt-1 text-2xl font-extrabold text-white">{leaveCount} জন</p>
        </div>
      </div>

      {/* Department Filter */}
      <div className="flex flex-wrap gap-2">
        {DEPARTMENTS.map((dept) => (
          <button
            key={dept}
            onClick={() => setSelectedDept(dept)}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
              selectedDept === dept
                ? 'bg-emerald-600 text-white'
                : 'border border-emerald-800/70 bg-madrasa-900/70 text-emerald-200/75 hover:text-white'
            }`}
          >
            {dept}
          </button>
        ))}
      </div>

      {/* Attendance Table */}
      <div className="overflow-hidden rounded-2xl border border-emerald-800/70 bg-madrasa-900/80">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-emerald-800/80 bg-madrasa-950/70 text-xs uppercase text-amber-300/90">
              <tr>
                <th className="px-5 py-3.5">রোল</th>
                <th className="px-5 py-3.5">তালেবে ইলমের নাম</th>
                <th className="px-5 py-3.5">বিভাগ</th>
                <th className="px-5 py-3.5 text-right">হাজিরা অবস্থা</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-800/50">
              {filtered.map((student) => {
                const current = attendance[student.id] || 'উপস্থিত';
                return (
                  <tr key={student.id} className="hover:bg-madrasa-850/60 transition-colors">
                    <td className="px-5 py-4 font-mono text-xs font-bold text-amber-300">
                      {student.roll}
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-bold text-white">{student.name}</p>
                      <p className="text-xs text-emerald-300/70">{student.className}</p>
                    </td>
                    <td className="px-5 py-4 text-xs text-emerald-200">{student.department}</td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        {statuses.map((st) => {
                          const active = current === st;
                          const style =
                            st === 'উপস্থিত'
                              ? active
                                ? 'bg-emerald-600 text-white border-emerald-500'
                                : 'border-emerald-800 text-emerald-300/70 hover:bg-emerald-950'
                              : st === 'অনুপস্থিত'
                              ? active
                                ? 'bg-rose-600 text-white border-rose-500'
                                : 'border-emerald-800 text-emerald-300/70 hover:bg-rose-950/50'
                              : active
                              ? 'bg-amber-600 text-white border-amber-500'
                              : 'border-emerald-800 text-emerald-300/70 hover:bg-amber-950/50';

                          return (
                            <button
                              key={st}
                              onClick={() => setStudentAttendance(student.id, st)}
                              className={`inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all ${style}`}
                            >
                              {st === 'উপস্থিত' && <Check className="h-3.5 w-3.5" />}
                              {st === 'অনুপস্থিত' && <X className="h-3.5 w-3.5" />}
                              {st === 'ছুটি' && <Clock className="h-3.5 w-3.5" />}
                              {st}
                            </button>
                          );
                        })}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
