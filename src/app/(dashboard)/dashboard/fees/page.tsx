'use client';

import React, { useState } from 'react';
import { Wallet, Plus, CheckCircle2, HeartHandshake, X } from 'lucide-react';
import { useMadrasa } from '@/context/MadrasaContext';
import { FeeType } from '@/types/madrasa';

export default function FeesPage() {
  const { fees, markFeePaid, addFeeTransaction } = useMadrasa();
  const [showModal, setShowModal] = useState(false);

  const [payerName, setPayerName] = useState('');
  const [type, setType] = useState<FeeType>('মাসিক বেতন');
  const [month, setMonth] = useState('ডিসেম্বর ২০২৬');
  const [amount, setAmount] = useState('3500');
  const [method, setMethod] = useState<'নগদ' | 'বিকাশ' | 'নগদ অ্যাপ' | 'ব্যাংক'>('নগদ');

  const totalPaid = fees
    .filter((f) => f.status === 'পরিশোধিত')
    .reduce((sum, f) => sum + f.amount, 0);
  const totalDue = fees
    .filter((f) => f.status !== 'পরিশোধিত')
    .reduce((sum, f) => sum + f.amount, 0);
  const totalZakat = fees
    .filter((f) => f.type === 'যাকাত / সদকা')
    .reduce((sum, f) => sum + f.amount, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!payerName.trim() || !amount) return;

    addFeeTransaction({
      payerName: payerName.trim(),
      type,
      month,
      amount: Number(amount),
      status: 'পরিশোধিত',
      date: new Date().toISOString().slice(0, 10),
      method,
    });

    setPayerName('');
    setShowModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
            <Wallet className="h-6 w-6 text-amber-400" />
            বেতন, বোর্ডিং ও যাকাত-সদকা হিসাব
          </h1>
          <p className="mt-1 text-sm text-emerald-200/75">
            তালেবে ইলমের মাসিক বেতন, খানা ফি এবং দাতাদের যাকাত-সদকা রসিদ ব্যবস্থাপনা।
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg hover:bg-emerald-500 transition-colors"
        >
          <Plus className="h-4 w-4" />
          নতুন রসিদ / সদকা এন্ট্রি
        </button>
      </div>

      {/* Totals */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5">
          <p className="text-xs font-semibold text-emerald-300">মোট আদায় (পরিশোধিত)</p>
          <p className="mt-2 text-2xl font-extrabold text-white">
            ৳{totalPaid.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-5">
          <p className="text-xs font-semibold text-rose-300">মোট বকেয়া</p>
          <p className="mt-2 text-2xl font-extrabold text-white">
            ৳{totalDue.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5">
          <p className="text-xs font-semibold text-amber-300 flex items-center gap-1.5">
            <HeartHandshake className="h-4 w-4" />
            যাকাত ও সদকা তহবিল
          </p>
          <p className="mt-2 text-2xl font-extrabold text-white">
            ৳{totalZakat.toLocaleString('en-IN')}
          </p>
        </div>
      </div>

      {/* Ledger Table */}
      <div className="overflow-hidden rounded-2xl border border-emerald-800/70 bg-madrasa-900/80">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-emerald-800/80 bg-madrasa-950/70 text-xs uppercase text-amber-300/90">
              <tr>
                <th className="px-5 py-3.5">রসিদ নং</th>
                <th className="px-5 py-3.5">ছাত্র / দাতার নাম</th>
                <th className="px-5 py-3.5">খাত</th>
                <th className="px-5 py-3.5">মাধ্যম</th>
                <th className="px-5 py-3.5">টাকা</th>
                <th className="px-5 py-3.5 text-right">অবস্থা</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-800/50">
              {fees.map((tx) => (
                <tr key={tx.id} className="hover:bg-madrasa-850/60 transition-colors">
                  <td className="px-5 py-4 font-mono text-xs text-amber-300">
                    {tx.receiptNo}
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-bold text-white">{tx.payerName}</p>
                    <p className="text-xs text-emerald-300/70">
                      {tx.month} • {tx.date}
                    </p>
                  </td>
                  <td className="px-5 py-4 text-xs text-emerald-100">{tx.type}</td>
                  <td className="px-5 py-4 text-xs text-emerald-300/80">{tx.method}</td>
                  <td className="px-5 py-4 font-bold text-white">
                    ৳{tx.amount.toLocaleString('en-IN')}
                  </td>
                  <td className="px-5 py-4 text-right">
                    {tx.status === 'পরিশোধিত' ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 text-xs font-semibold text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        পরিশোধিত
                      </span>
                    ) : (
                      <button
                        onClick={() => markFeePaid(tx.id)}
                        className="rounded-lg bg-amber-500/20 border border-amber-400/40 px-3 py-1.5 text-xs font-bold text-amber-300 hover:bg-amber-500/30 transition-colors"
                      >
                        পরিশোধ করুন
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Fee / Donation Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-amber-500/30 bg-madrasa-900 p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-emerald-800 pb-3">
              <h2 className="text-lg font-bold text-white">নতুন রসিদ / যাকাত-সদকা এন্ট্রি</h2>
              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg p-1 text-emerald-300 hover:bg-madrasa-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold text-emerald-200">
                  ছাত্র বা দাতার নাম *
                </label>
                <input
                  required
                  value={payerName}
                  onChange={(e) => setPayerName(e.target.value)}
                  placeholder="যেমন: মুহাম্মদ তালহা বা আলহাজ্ব করিম"
                  className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-emerald-200">
                    খাত
                  </label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as FeeType)}
                    className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                  >
                    <option value="মাসিক বেতন">মাসিক বেতন</option>
                    <option value="বোর্ডিং / খানা">বোর্ডিং / খানা</option>
                    <option value="ভর্তি ফি">ভর্তি ফি</option>
                    <option value="যাকাত / সদকা">যাকাত / সদকা</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-emerald-200">
                    মাধ্যম
                  </label>
                  <select
                    value={method}
                    onChange={(e) =>
                      setMethod(e.target.value as 'নগদ' | 'বিকাশ' | 'নগদ অ্যাপ' | 'ব্যাংক')
                    }
                    className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                  >
                    <option value="নগদ">নগদ</option>
                    <option value="বিকাশ">বিকাশ</option>
                    <option value="নগদ অ্যাপ">নগদ অ্যাপ</option>
                    <option value="ব্যাংক">ব্যাংক</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-emerald-200">
                    মাস
                  </label>
                  <input
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                    className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-emerald-200">
                    পরিমাণ (৳) *
                  </label>
                  <input
                    required
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>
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
                  রসিদ সংরক্ষণ করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
