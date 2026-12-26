'use client';

import React, { useState } from 'react';
import { BellRing, Plus, Check, X, CalendarDays, Megaphone } from 'lucide-react';
import { useMadrasa } from '@/context/MadrasaContext';

export default function NoticesPage() {
  const { notices, leaveRequests, addNotice, updateLeaveStatus, addLeaveRequest } = useMadrasa();

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [audience, setAudience] = useState<'সকল' | 'অভিভাবক' | 'উস্তাদ' | 'আবাসিক ছাত্র'>('সকল');
  const [urgent, setUrgent] = useState(false);

  const [showLeaveModal, setShowLeaveModal] = useState(false);
  const [studentName, setStudentName] = useState('মুহাম্মদ তালহা');
  const [roll, setRoll] = useState('HF-101');
  const [guardianName, setGuardianName] = useState('হাজী আব্দুর রহিম');
  const [reason, setReason] = useState('');
  const [fromDate, setFromDate] = useState('2026-12-28');
  const [toDate, setToDate] = useState('2026-12-29');

  const handlePublishNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    addNotice({
      title: title.trim(),
      body: body.trim(),
      audience,
      date: new Date().toISOString().slice(0, 10),
      urgent,
    });
    setTitle('');
    setBody('');
    setUrgent(false);
  };

  const handleLeaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason.trim()) return;
    addLeaveRequest({
      studentName,
      roll,
      guardianName,
      reason: reason.trim(),
      fromDate,
      toDate,
    });
    setReason('');
    setShowLeaveModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
            <BellRing className="h-6 w-6 text-amber-400" />
            অভিভাবক পোর্টাল, নোটিশ বোর্ড ও ছুটির আবেদন
          </h1>
          <p className="mt-1 text-sm text-emerald-200/75">
            মাদ্রাসার জরুরি নোটিশ প্রকাশ করুন এবং অভিভাবকদের ছুটির আবেদন অনুমোদন করুন।
          </p>
        </div>

        <button
          onClick={() => setShowLeaveModal(true)}
          className="inline-flex items-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/15 px-4 py-2.5 text-xs font-bold text-amber-200 hover:bg-amber-500/25"
        >
          <CalendarDays className="h-4 w-4" />
          + নতুন ছুটির আবেদন (অভিভাবক)
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        {/* Publish Notice Form */}
        <form
          onSubmit={handlePublishNotice}
          className="lg:col-span-2 rounded-2xl border border-emerald-800/70 bg-madrasa-900/85 p-6 space-y-4 h-fit"
        >
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Megaphone className="h-5 w-5 text-amber-400" />
            নতুন নোটিশ প্রকাশ করুন
          </h2>

          <div>
            <label className="mb-1 block text-xs font-semibold text-emerald-200">শিরোনাম *</label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="যেমন: শীতকালীন ছুটির বিজ্ঞপ্তি"
              className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2.5 text-sm text-white"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-emerald-200">কাদের জন্য</label>
            <select
              value={audience}
              onChange={(e) =>
                setAudience(e.target.value as 'সকল' | 'অভিভাবক' | 'উস্তাদ' | 'আবাসিক ছাত্র')
              }
              className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2.5 text-sm text-white"
            >
              <option value="সকল">সকল</option>
              <option value="অভিভাবক">অভিভাবক</option>
              <option value="উস্তাদ">উস্তাদ</option>
              <option value="আবাসিক ছাত্র">আবাসিক ছাত্র</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-emerald-200">বিস্তারিত *</label>
            <textarea
              required
              rows={3}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="নোটিশের বিস্তারিত বিবরণ লিখুন..."
              className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2 text-sm text-white"
            />
          </div>

          <label className="flex items-center gap-2 text-xs text-amber-300 cursor-pointer">
            <input
              type="checkbox"
              checked={urgent}
              onChange={(e) => setUrgent(e.target.checked)}
              className="rounded border-emerald-700"
            />
            জরুরি নোটিশ হিসেবে চিহ্নিত করুন
          </label>

          <button
            type="submit"
            className="w-full rounded-xl bg-emerald-600 py-2.5 text-sm font-bold text-white hover:bg-emerald-500"
          >
            <Plus className="inline h-4 w-4 mr-1" />
            নোটিশ প্রকাশ করুন
          </button>
        </form>

        {/* Notices + Leave Requests */}
        <div className="lg:col-span-3 space-y-6">
          {/* Active Notices */}
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-white">সাম্প্রতিক নোটিশ ({notices.length})</h2>
            {notices.map((n) => (
              <div
                key={n.id}
                className={`rounded-2xl border p-5 ${
                  n.urgent
                    ? 'border-amber-500/40 bg-amber-500/10'
                    : 'border-emerald-800/70 bg-madrasa-900/80'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-bold text-white">{n.title}</h3>
                  <span className="rounded-full bg-madrasa-950/70 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
                    {n.audience}
                  </span>
                </div>
                <p className="mt-2 text-xs text-emerald-100/85 leading-relaxed">{n.body}</p>
                <p className="mt-2 text-[11px] text-emerald-300/60">প্রকাশিত: {n.date}</p>
              </div>
            ))}
          </div>

          {/* Leave Applications */}
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-white">
              ছুটির আবেদনসমূহ ({leaveRequests.length})
            </h2>
            {leaveRequests.map((lv) => (
              <div
                key={lv.id}
                className="rounded-2xl border border-emerald-800/70 bg-madrasa-900/80 p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-white">
                      {lv.studentName}{' '}
                      <span className="text-xs font-mono text-amber-300">({lv.roll})</span>
                    </h3>
                    <p className="text-xs text-emerald-300/75">
                      আবেদনকারী অভিভাবক: {lv.guardianName} • {lv.fromDate} থেকে {lv.toDate}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      lv.status === 'অনুমোদিত'
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : lv.status === 'প্রত্যাখ্যাত'
                        ? 'bg-rose-500/20 text-rose-300'
                        : 'bg-amber-500/20 text-amber-300'
                    }`}
                  >
                    {lv.status}
                  </span>
                </div>
                <p className="mt-2 text-xs text-emerald-100/85">কারণ: {lv.reason}</p>

                {lv.status === 'অপেক্ষমাণ' && (
                  <div className="mt-3 flex gap-2">
                    <button
                      onClick={() => updateLeaveStatus(lv.id, 'অনুমোদিত')}
                      className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-500"
                    >
                      <Check className="h-3.5 w-3.5" /> অনুমোদন করুন
                    </button>
                    <button
                      onClick={() => updateLeaveStatus(lv.id, 'প্রত্যাখ্যাত')}
                      className="inline-flex items-center gap-1 rounded-lg border border-rose-500/40 bg-rose-500/15 px-3 py-1.5 text-xs font-bold text-rose-300 hover:bg-rose-500/25"
                    >
                      <X className="h-3.5 w-3.5" /> প্রত্যাখ্যান
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Guardian Leave Request Modal */}
      {showLeaveModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-amber-500/30 bg-madrasa-900 p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-emerald-800 pb-3">
              <h2 className="text-lg font-bold text-white">ছুটির আবেদন ফর্ম</h2>
              <button
                onClick={() => setShowLeaveModal(false)}
                className="rounded-lg p-1 text-emerald-300 hover:bg-madrasa-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleLeaveSubmit} className="mt-4 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs text-emerald-200">ছাত্রের নাম</label>
                  <input
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3 py-2 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-emerald-200">রোল</label>
                  <input
                    value={roll}
                    onChange={(e) => setRoll(e.target.value)}
                    className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3 py-2 text-sm text-white"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs text-emerald-200">অভিভাবকের নাম</label>
                <input
                  value={guardianName}
                  onChange={(e) => setGuardianName(e.target.value)}
                  className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3 py-2 text-sm text-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs text-emerald-200">শুরুর তারিখ</label>
                  <input
                    type="date"
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                    className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3 py-2 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-emerald-200">শেষ তারিখ</label>
                  <input
                    type="date"
                    value={toDate}
                    onChange={(e) => setToDate(e.target.value)}
                    className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3 py-2 text-sm text-white"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs text-emerald-200">ছুটির কারণ *</label>
                <textarea
                  required
                  rows={2}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="ছুটির কারণ লিখুন..."
                  className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3 py-2 text-sm text-white"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowLeaveModal(false)}
                  className="rounded-xl border border-emerald-800 px-4 py-2 text-xs text-emerald-200"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-600 px-5 py-2 text-xs font-bold text-white"
                >
                  আবেদন জমা দিন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
