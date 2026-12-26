'use client';

import React, { useState } from 'react';
import { Cloud, Database, Download, CheckCircle2, AlertTriangle, RefreshCw } from 'lucide-react';
import { useMadrasa } from '@/context/MadrasaContext';
import { useAuth } from '@/context/AuthContext';
import { isFirebaseConfigured, syncMadrasaSnapshotToFirestore } from '@/lib/firebase/sync';

export default function SettingsPage() {
  const { students, hifzRecords, fees, exams, teachers, notices, leaveRequests } = useMadrasa();
  const { profile } = useAuth();
  const [syncing, setSyncing] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const configured = isFirebaseConfigured();

  const handleSync = async () => {
    setSyncing(true);
    setStatusMsg(null);
    const res = await syncMadrasaSnapshotToFirestore(profile.madrasaId, {
      students,
      hifzRecords,
      fees,
      exams,
      teachers,
      notices,
      leaveRequests,
    });
    setStatusMsg(res.message);
    setSyncing(false);
  };

  const handleExportJson = () => {
    const data = {
      exportedAt: new Date().toISOString(),
      madrasaId: profile.madrasaId,
      students,
      hifzRecords,
      fees,
      exams,
      teachers,
      notices,
      leaveRequests,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `al-noor-madrasa-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
          <Cloud className="h-6 w-6 text-amber-400" />
          Firebase Firestore ক্লাউড সিঙ্ক ও ব্যাকআপ
        </h1>
        <p className="mt-1 text-sm text-emerald-200/75">
          ডেমো মোডে আপনার সমস্ত ডাটা ব্রাউজারের লোকাল স্টোরেজে সংরক্ষিত থাকে। চাইলে Firebase কানেক্ট করে ক্লাউডে সিঙ্ক করতে পারবেন।
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Status & Sync Card */}
        <div className="rounded-2xl border border-emerald-800/70 bg-madrasa-900/80 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Database className="h-5 w-5 text-amber-400" />
              ডাটাবেজ সংযোগ অবস্থা
            </h2>
            {configured ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" /> Connected
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 px-3 py-1 text-xs font-semibold text-amber-300">
                <AlertTriangle className="h-3.5 w-3.5" /> Demo (LocalStorage)
              </span>
            )}
          </div>

          <p className="text-xs text-emerald-200/80 leading-relaxed">
            মোট রেকর্ড: <strong>{students.length}</strong> ছাত্র •{' '}
            <strong>{hifzRecords.length}</strong> হিফজ রেকর্ড •{' '}
            <strong>{fees.length}</strong> আর্থিক রসিদ •{' '}
            <strong>{exams.length}</strong> পরীক্ষার ফলাফল •{' '}
            <strong>{teachers.length}</strong> উস্তাদ/স্টাফ।
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={handleSync}
              disabled={syncing}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-500 disabled:opacity-50"
            >
              <RefreshCw className={`h-4 w-4 ${syncing ? 'animate-spin' : ''}`} />
              Firestore-এ সিঙ্ক করুন
            </button>
            <button
              onClick={handleExportJson}
              className="inline-flex items-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-xs font-bold text-amber-200 hover:bg-amber-500/20"
            >
              <Download className="h-4 w-4" />
              JSON ব্যাকআপ ডাউনলোড
            </button>
          </div>

          {statusMsg && (
            <div className="rounded-xl border border-amber-500/30 bg-madrasa-950/80 p-3 text-xs text-amber-200">
              {statusMsg}
            </div>
          )}
        </div>

        {/* Setup Guide */}
        <div className="rounded-2xl border border-emerald-800/70 bg-madrasa-900/80 p-6 space-y-3">
          <h2 className="text-lg font-bold text-white">কীভাবে Firebase যুক্ত করবেন</h2>
          <ol className="list-decimal list-inside space-y-2 text-xs text-emerald-100/80 leading-relaxed">
            <li>
              <code className="text-amber-300">.env.local.example</code> ফাইলটি কপি করে{' '}
              <code className="text-amber-300">.env.local</code> নামে সেভ করুন।
            </li>
            <li>
              Firebase Console থেকে আপনার প্রজেক্টের Web App Config কীগুলো বসিয়ে দিন।
            </li>
            <li>
              সার্ভার রিস্টার্ট করলে অটোমেটিক ক্লাউড সিঙ্ক সক্রিয় হয়ে যাবে।
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
}
