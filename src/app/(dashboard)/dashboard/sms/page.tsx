'use client';

import React, { useState } from 'react';
import { MessageSquare, Send, CheckCircle2, Users, Sparkles } from 'lucide-react';
import { useMadrasa } from '@/context/MadrasaContext';
import { Department, SmsLog } from '@/types/madrasa';

export default function SmsPage() {
  const { students, activeTenant, smsLogs, recordSmsLogs } = useMadrasa();

  const [target, setTarget] = useState<'ALL' | Department | string>('ALL');
  const [category, setCategory] = useState<SmsLog['category']>('সাধারণ নোটিশ');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const templates: { label: string; cat: SmsLog['category']; text: string }[] = [
    {
      label: 'অনুপস্থিতি নোটিশ',
      cat: 'হাজিরা',
      text: `আসসালামু আলাইকুম। আজ আপনার সন্তান মাদ্রাসায় অনুপস্থিত রয়েছে। অনুগ্রহ করে অফিসে যোগাযোগ করুন। — ${activeTenant.nameBn}`,
    },
    {
      label: 'বেতন পরিশোধ রসিদ',
      cat: 'বেতন রসিদ',
      text: `আসসালামু আলাইকুম। চলতি মাসের বেতন ও বোর্ডিং ফি সফলভাবে জমা হয়েছে। জাযাকাল্লাহু খাইরান। — ${activeTenant.nameBn}`,
    },
    {
      label: 'বকেয়া বেতন তাগাদা',
      cat: 'বকেয়া তাগাদা',
      text: `আসসালামু আলাইকুম। চলতি মাসের বকেয়া বেতন আগামী ১০ তারিখের মধ্যে পরিশোধের অনুরোধ রইল। — ${activeTenant.nameBn}`,
    },
    {
      label: 'জরুরি ছুটি / মাহফিল',
      cat: 'সাধারণ নোটিশ',
      text: `আসসালামু আলাইকুম। আগামীকাল বিশেষ কারণে মাদ্রাসার নিয়মিত ক্লাস বন্ধ থাকবে। — ${activeTenant.nameBn}`,
    },
  ];

  const resolveRecipients = () => {
    if (target === 'ALL') {
      return students.map((s) => ({
        name: `${s.fatherName} (${s.name})`,
        phone: s.guardianPhone,
      }));
    }
    const byDept = students.filter((s) => s.department === target);
    if (byDept.length > 0) {
      return byDept.map((s) => ({
        name: `${s.fatherName} (${s.name})`,
        phone: s.guardianPhone,
      }));
    }
    const single = students.find((s) => s.id === target);
    return single
      ? [{ name: `${single.fatherName} (${single.name})`, phone: single.guardianPhone }]
      : [];
  };

  const recipients = resolveRecipients();

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || recipients.length === 0) return;

    setSending(true);
    setFeedback(null);

    try {
      const res = await fetch('/api/sms/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ recipients, message: message.trim() }),
      });
      const data = await res.json();

      const now = new Date().toLocaleString('bn-BD');
      const statusLabel: SmsLog['status'] = !data.ok
        ? 'ব্যর্থ'
        : data.mode === 'live'
        ? 'প্রেরিত (Live)'
        : 'ডেমো প্রেরিত';

      recordSmsLogs(
        recipients.map((r) => ({
          recipientName: r.name,
          phone: r.phone,
          message: message.trim(),
          category,
          status: statusLabel,
          provider: data.provider || 'Demo Gateway',
          sentAt: now,
        }))
      );

      setFeedback(
        data.mode === 'live'
          ? `সফলভাবে ${recipients.length} জন অভিভাবককে লাইভ SMS পাঠানো হয়েছে (${data.provider})।`
          : `${recipients.length} জন অভিভাবককে ডেমো SMS পাঠানো হয়েছে। লাইভ SMS পাঠাতে .env.local-এ BulkSMSBD বা Alpha SMS কী যুক্ত করুন।`
      );
      setMessage('');
    } catch {
      setFeedback('SMS পাঠাতে নেটওয়ার্ক ত্রুটি ঘটেছে।');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
            <MessageSquare className="h-6 w-6 text-amber-400" />
            SMS নোটিফিকেশন সিস্টেম (BulkSMSBD / Alpha SMS)
          </h1>
          <p className="mt-1 text-sm text-emerald-200/75">
            অভিভাবকদের মোবাইলে হাজিরা, বেতন রসিদ, বকেয়া ও জরুরি নোটিশ বাংলায় পাঠান।
          </p>
        </div>

        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-xs font-bold text-amber-300">
          অবশিষ্ট SMS ব্যালেন্স: {activeTenant.smsCredits} টি
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        {/* Composer */}
        <form
          onSubmit={handleSend}
          className="lg:col-span-2 rounded-2xl border border-amber-500/25 bg-madrasa-900/85 p-6 space-y-4 h-fit"
        >
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Send className="h-5 w-5 text-amber-400" />
            নতুন SMS পাঠান
          </h2>

          {/* Quick Templates */}
          <div>
            <span className="mb-1.5 flex items-center gap-1 text-[11px] font-semibold text-amber-300">
              <Sparkles className="h-3.5 w-3.5" /> দ্রুত বাংলা টেমপ্লেট:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {templates.map((t) => (
                <button
                  key={t.label}
                  type="button"
                  onClick={() => {
                    setMessage(t.text);
                    setCategory(t.cat);
                  }}
                  className="rounded-lg border border-emerald-800 bg-madrasa-950 px-2.5 py-1 text-[11px] text-emerald-200 hover:border-amber-400 hover:text-amber-200"
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-emerald-200">
              প্রাপক নির্বাচন করুন
            </label>
            <select
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2.5 text-sm text-white"
            >
              <option value="ALL">সকল অভিভাবক ({students.length} জন)</option>
              <option value="হিফজ বিভাগ">হিফজ বিভাগের অভিভাবক</option>
              <option value="কিতাব বিভাগ">কিতাব বিভাগের অভিভাবক</option>
              <option value="নাজেরা বিভাগ">নাজেরা বিভাগের অভিভাবক</option>
              <option value="নূরানী বিভাগ">নূরানী বিভাগের অভিভাবক</option>
              <optgroup label="নির্দিষ্ট ছাত্রের অভিভাবক">
                {students.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} — {s.guardianPhone}
                  </option>
                ))}
              </optgroup>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-emerald-200">
              SMS বার্তা (বাংলা / ইংরেজি) *
            </label>
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="অভিভাবকের জন্য বার্তা লিখুন..."
              className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
            />
            <div className="mt-1 flex justify-between text-[11px] text-emerald-300/70">
              <span className="inline-flex items-center gap-1">
                <Users className="h-3.5 w-3.5" /> প্রাপক: {recipients.length} জন
              </span>
              <span>অক্ষর: {message.length}</span>
            </div>
          </div>

          {feedback && (
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-200">
              {feedback}
            </div>
          )}

          <button
            type="submit"
            disabled={sending || recipients.length === 0}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 py-2.5 text-sm font-bold text-white hover:bg-emerald-500 disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
            {sending ? 'পাঠানো হচ্ছে...' : `${recipients.length} জনকে SMS পাঠান`}
          </button>
        </form>

        {/* Delivery Logs */}
        <div className="lg:col-span-3 space-y-3">
          <h2 className="text-lg font-bold text-white">SMS ডেলিভারি লগ ({smsLogs.length})</h2>
          {smsLogs.map((log) => (
            <div
              key={log.id}
              className="rounded-2xl border border-emerald-800/70 bg-madrasa-900/80 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-bold text-white text-sm">{log.recipientName}</p>
                  <p className="text-xs font-mono text-amber-300">{log.phone}</p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                  <CheckCircle2 className="h-3 w-3" />
                  {log.status}
                </span>
              </div>
              <p className="mt-2 rounded-xl bg-madrasa-950/70 p-3 text-xs text-emerald-100/85">
                {log.message}
              </p>
              <div className="mt-2 flex items-center justify-between text-[11px] text-emerald-300/65">
                <span>ধরন: {log.category} • {log.provider}</span>
                <span>{log.sentAt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
