'use client';

import React, { useState } from 'react';
import { UserCheck, Plus, Phone, CheckCircle2, X } from 'lucide-react';
import { useMadrasa } from '@/context/MadrasaContext';
import { Department } from '@/types/madrasa';

export default function TeachersPage() {
  const { teachers, addTeacher, markTeacherPaid } = useMadrasa();
  const [showModal, setShowModal] = useState(false);

  const [name, setName] = useState('');
  const [designation, setDesignation] = useState('সহকারী উস্তাদ');
  const [department, setDepartment] = useState<Department | 'প্রশাসন ও বোর্ডিং'>('হিফজ বিভাগ');
  const [phone, setPhone] = useState('');
  const [monthlySalary, setMonthlySalary] = useState('18000');

  const totalPayroll = teachers.reduce((sum, t) => sum + t.monthlySalary, 0);
  const paidPayroll = teachers
    .filter((t) => t.salaryStatus === 'পরিশোধিত')
    .reduce((sum, t) => sum + t.monthlySalary, 0);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    addTeacher({
      name: name.trim(),
      designation: designation.trim(),
      department,
      phone: phone.trim() || '01700-000000',
      joiningDate: new Date().toISOString().slice(0, 10),
      monthlySalary: Number(monthlySalary) || 15000,
      salaryStatus: 'বকেয়া',
    });
    setName('');
    setPhone('');
    setShowModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
            <UserCheck className="h-6 w-6 text-amber-400" />
            উস্তাদ ও স্টাফ ব্যবস্থাপনা এবং হাদিয়া/বেতন
          </h1>
          <p className="mt-1 text-sm text-emerald-200/75">
            সকল উস্তাদ ও কর্মচারীদের তালিকা এবং মাসিক বেতন পরিশোধের হিসাব।
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-500 transition-colors"
        >
          <Plus className="h-4 w-4" />
          নতুন উস্তাদ / স্টাফ যুক্ত করুন
        </button>
      </div>

      {/* Payroll Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-emerald-800/70 bg-madrasa-900/80 p-5">
          <p className="text-xs font-semibold text-emerald-300/80">মোট উস্তাদ ও স্টাফ</p>
          <p className="mt-2 text-2xl font-extrabold text-white">{teachers.length} জন</p>
        </div>
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5">
          <p className="text-xs font-semibold text-emerald-300">পরিশোধিত হাদিয়া/বেতন</p>
          <p className="mt-2 text-2xl font-extrabold text-white">
            ৳{paidPayroll.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5">
          <p className="text-xs font-semibold text-amber-300">মোট মাসিক বেতন বাজেট</p>
          <p className="mt-2 text-2xl font-extrabold text-white">
            ৳{totalPayroll.toLocaleString('en-IN')}
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-emerald-800/70 bg-madrasa-900/80">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-emerald-800/80 bg-madrasa-950/70 text-xs uppercase text-amber-300/90">
              <tr>
                <th className="px-5 py-3.5">নাম ও পদবি</th>
                <th className="px-5 py-3.5">বিভাগ</th>
                <th className="px-5 py-3.5">মোবাইল</th>
                <th className="px-5 py-3.5">মাসিক হাদিয়া</th>
                <th className="px-5 py-3.5 text-right">বেতন অবস্থা</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-800/50">
              {teachers.map((tc) => (
                <tr key={tc.id} className="hover:bg-madrasa-850/60 transition-colors">
                  <td className="px-5 py-4">
                    <p className="font-bold text-white">{tc.name}</p>
                    <p className="text-xs text-amber-300/80">{tc.designation}</p>
                  </td>
                  <td className="px-5 py-4 text-xs text-emerald-200">{tc.department}</td>
                  <td className="px-5 py-4 text-xs font-mono text-emerald-200">
                    <span className="inline-flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5 text-amber-400" />
                      {tc.phone}
                    </span>
                  </td>
                  <td className="px-5 py-4 font-bold text-white">
                    ৳{tc.monthlySalary.toLocaleString('en-IN')}
                  </td>
                  <td className="px-5 py-4 text-right">
                    {tc.salaryStatus === 'পরিশোধিত' ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        পরিশোধিত
                      </span>
                    ) : (
                      <button
                        onClick={() => markTeacherPaid(tc.id)}
                        className="rounded-lg border border-amber-400/40 bg-amber-500/20 px-3 py-1.5 text-xs font-bold text-amber-300 hover:bg-amber-500/30"
                      >
                        বেতন পরিশোধ করুন
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Teacher Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-amber-500/30 bg-madrasa-900 p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-emerald-800 pb-3">
              <h2 className="text-lg font-bold text-white">নতুন উস্তাদ / স্টাফ যুক্ত করুন</h2>
              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg p-1 text-emerald-300 hover:bg-madrasa-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleAdd} className="mt-4 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold text-emerald-200">পূর্ণ নাম *</label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="যেমন: মাওলানা আবু বকর সিদ্দিক"
                  className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2.5 text-sm text-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-emerald-200">পদবি</label>
                  <input
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2.5 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-emerald-200">বিভাগ</label>
                  <select
                    value={department}
                    onChange={(e) =>
                      setDepartment(e.target.value as Department | 'প্রশাসন ও বোর্ডিং')
                    }
                    className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3 py-2.5 text-sm text-white"
                  >
                    <option value="হিফজ বিভাগ">হিফজ বিভাগ</option>
                    <option value="কিতাব বিভাগ">কিতাব বিভাগ</option>
                    <option value="নাজেরা বিভাগ">নাজেরা বিভাগ</option>
                    <option value="নূরানী বিভাগ">নূরানী বিভাগ</option>
                    <option value="প্রশাসন ও বোর্ডিং">প্রশাসন ও বোর্ডিং</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-emerald-200">মোবাইল</label>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="017XX-XXXXXX"
                    className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2.5 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-emerald-200">মাসিক বেতন (৳)</label>
                  <input
                    type="number"
                    value={monthlySalary}
                    onChange={(e) => setMonthlySalary(e.target.value)}
                    className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2.5 text-sm text-white"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-xl border border-emerald-800 px-4 py-2 text-xs font-semibold text-emerald-200"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-600 px-5 py-2 text-xs font-bold text-white hover:bg-emerald-500"
                >
                  সংরক্ষণ করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
