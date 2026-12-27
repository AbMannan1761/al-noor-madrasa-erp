'use client';

import React, { useEffect, useState } from 'react';
import {
  Palette,
  Building2,
  Upload,
  CheckCircle2,
  Plus,
  Power,
  X,
  MoonStar,
  Save,
} from 'lucide-react';
import { useMadrasa } from '@/context/MadrasaContext';

export default function BrandingPage() {
  const { tenants, activeTenant, switchTenant, updateActiveTenant, addTenant, toggleTenantActive } =
    useMadrasa();

  const [nameBn, setNameBn] = useState(activeTenant.nameBn);
  const [nameEn, setNameEn] = useState(activeTenant.nameEn);
  const [taglineBn, setTaglineBn] = useState(activeTenant.taglineBn);
  const [address, setAddress] = useState(activeTenant.address);
  const [phone, setPhone] = useState(activeTenant.phone);
  const [muhtamimName, setMuhtamimName] = useState(activeTenant.muhtamimName);
  const [logoDataUrl, setLogoDataUrl] = useState<string | undefined>(activeTenant.logoDataUrl);
  const [savedNotice, setSavedNotice] = useState(false);

  // Super Admin: Add New Madrasa Modal
  const [showNewModal, setShowNewModal] = useState(false);
  const [newNameBn, setNewNameBn] = useState('');
  const [newNameEn, setNewNameEn] = useState('');
  const [newAddress, setNewAddress] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newMuhtamim, setNewMuhtamim] = useState('');
  const [newPlan, setNewPlan] = useState<'বেসিক' | 'স্ট্যান্ডার্ড' | 'প্রিমিয়াম'>('স্ট্যান্ডার্ড');

  useEffect(() => {
    setNameBn(activeTenant.nameBn);
    setNameEn(activeTenant.nameEn);
    setTaglineBn(activeTenant.taglineBn);
    setAddress(activeTenant.address);
    setPhone(activeTenant.phone);
    setMuhtamimName(activeTenant.muhtamimName);
    setLogoDataUrl(activeTenant.logoDataUrl);
  }, [activeTenant]);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 500 * 1024) {
      alert('লোগো ফাইলের সাইজ ৫০০ KB-এর কম হতে হবে।');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setLogoDataUrl(result);
    };
    reader.readAsDataURL(file);
  };

  const handleSaveBranding = (e: React.FormEvent) => {
    e.preventDefault();
    updateActiveTenant({
      nameBn: nameBn.trim(),
      nameEn: nameEn.trim(),
      taglineBn: taglineBn.trim(),
      address: address.trim(),
      phone: phone.trim(),
      muhtamimName: muhtamimName.trim(),
      logoDataUrl,
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  const handleCreateTenant = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNameBn.trim()) return;
    const fee = newPlan === 'প্রিমিয়াম' ? 2000 : newPlan === 'স্ট্যান্ডার্ড' ? 1500 : 1000;
    const credits = newPlan === 'প্রিমিয়াম' ? 500 : newPlan === 'স্ট্যান্ডার্ড' ? 250 : 100;
    addTenant({
      slug: newNameEn.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'madrasa',
      nameBn: newNameBn.trim(),
      nameEn: newNameEn.trim() || 'Islamia Madrasa',
      taglineBn: 'আবাসিক ও অনাবাসিক ইসলামী শিক্ষা প্রতিষ্ঠান',
      address: newAddress.trim() || 'বাংলাদেশ',
      phone: newPhone.trim() || '01700-000000',
      email: 'office@madrasa.bd',
      muhtamimName: newMuhtamim.trim() || 'মুহতামিম সাহেব',
      plan: newPlan,
      monthlyFeeBdt: fee,
      smsCredits: credits,
    });
    setNewNameBn('');
    setNewNameEn('');
    setNewAddress('');
    setNewPhone('');
    setNewMuhtamim('');
    setShowNewModal(false);
  };

  const totalMonthlyRevenue = tenants
    .filter((t) => t.active)
    .reduce((sum, t) => sum + t.monthlyFeeBdt, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
            <Palette className="h-6 w-6 text-amber-400" />
            মাল্টি-মাদ্রাসা ব্র্যান্ডিং ও সুপার অ্যাডমিন
          </h1>
          <p className="mt-1 text-sm text-emerald-200/75">
            প্রতিটি মাদ্রাসার নিজস্ব নাম, লোগো, ঠিকানা ও মুহতামিমের নাম সেট করুন। এটি আইডি কার্ড, মার্কশিট ও রসিদে অটোমেটিক বসে যাবে।
          </p>
        </div>

        <button
          onClick={() => setShowNewModal(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-500"
        >
          <Plus className="h-4 w-4" />
          নতুন মাদ্রাসা যুক্ত করুন (SaaS)
        </button>
      </div>

      {/* Super Admin SaaS Overview */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-emerald-800/70 bg-madrasa-900/80 p-5">
          <p className="text-xs font-semibold text-emerald-300/80">মোট নিবন্ধিত মাদ্রাসা</p>
          <p className="mt-2 text-2xl font-extrabold text-white">{tenants.length} টি</p>
          <p className="mt-1 text-xs text-emerald-300/70">
            সক্রিয়: {tenants.filter((t) => t.active).length} টি
          </p>
        </div>
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5">
          <p className="text-xs font-semibold text-amber-300">মাসিক SaaS সাবস্ক্রিপশন আয়</p>
          <p className="mt-2 text-2xl font-extrabold text-white">
            ৳{totalMonthlyRevenue.toLocaleString('en-IN')} / মাস
          </p>
        </div>
        <div className="rounded-2xl border border-emerald-800/70 bg-madrasa-900/80 p-5">
          <p className="text-xs font-semibold text-emerald-300/80">বর্তমান নির্বাচিত মাদ্রাসা</p>
          <p className="mt-2 text-base font-bold text-amber-300 truncate">{activeTenant.nameBn}</p>
          <p className="mt-1 text-xs text-emerald-300/70">
            প্ল্যান: {activeTenant.plan} • SMS: {activeTenant.smsCredits} টি
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        {/* Branding Form */}
        <form
          onSubmit={handleSaveBranding}
          className="lg:col-span-3 rounded-2xl border border-amber-500/25 bg-madrasa-900/85 p-6 space-y-4"
        >
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Building2 className="h-5 w-5 text-amber-400" />
            বর্তমান মাদ্রাসার ব্র্যান্ডিং সেটিংস
          </h2>

          {/* Logo Upload */}
          <div className="flex items-center gap-4 rounded-xl border border-emerald-800/70 bg-madrasa-950/60 p-4">
            {logoDataUrl ? (
              <img
                src={logoDataUrl}
                alt="Madrasa Logo"
                className="h-16 w-16 rounded-xl object-cover border border-amber-400/50"
              />
            ) : (
              <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-tr from-emerald-600 to-amber-400">
                <MoonStar className="h-8 w-8 text-madrasa-950" />
              </div>
            )}
            <div className="flex-1">
              <p className="text-xs font-bold text-white">মাদ্রাসার নিজস্ব লোগো (PNG / JPG)</p>
              <p className="text-[11px] text-emerald-300/70 mb-2">
                সাইডবার, স্টুডেন্ট আইডি কার্ড, মার্কশিট ও অফিস রসিদে এই লোগো ব্যবহৃত হবে।
              </p>
              <div className="flex flex-wrap gap-2">
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-500">
                  <Upload className="h-3.5 w-3.5" />
                  লোগো আপলোড করুন
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="hidden"
                  />
                </label>
                {logoDataUrl && (
                  <button
                    type="button"
                    onClick={() => setLogoDataUrl(undefined)}
                    className="rounded-lg border border-rose-500/40 px-3 py-1.5 text-xs text-rose-300 hover:bg-rose-500/10"
                  >
                    লোগো মুছুন
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-emerald-200">
                মাদ্রাসার নাম (বাংলা) *
              </label>
              <input
                required
                value={nameBn}
                onChange={(e) => setNameBn(e.target.value)}
                className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-emerald-200">
                মাদ্রাসার নাম (ইংরেজি)
              </label>
              <input
                value={nameEn}
                onChange={(e) => setNameEn(e.target.value)}
                className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-emerald-200">
              ট্যাগলাইন / বিভাগ পরিচিতি
            </label>
            <input
              value={taglineBn}
              onChange={(e) => setTaglineBn(e.target.value)}
              className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-emerald-200">ঠিকানা</label>
              <input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-emerald-200">অফিস মোবাইল</label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-emerald-200">
              মুহতামিম / প্রিন্সিপালের নাম (আইডি কার্ড ও রসিদের স্বাক্ষরের জন্য)
            </label>
            <input
              value={muhtamimName}
              onChange={(e) => setMuhtamimName(e.target.value)}
              className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            {savedNotice ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                <CheckCircle2 className="h-4 w-4" /> ব্র্যান্ডিং সফলভাবে সংরক্ষিত হয়েছে!
              </span>
            ) : (
              <span />
            )}
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-emerald-500"
            >
              <Save className="h-4 w-4" />
              ব্র্যান্ডিং সেভ করুন
            </button>
          </div>
        </form>

        {/* All Registered Madrasas (Super Admin List) */}
        <div className="lg:col-span-2 space-y-3">
          <h2 className="text-lg font-bold text-white">নিবন্ধিত সকল মাদ্রাসা ({tenants.length})</h2>
          {tenants.map((t) => {
            const isCurrent = t.id === activeTenant.id;
            return (
              <div
                key={t.id}
                className={`rounded-2xl border p-4 transition-all ${
                  isCurrent
                    ? 'border-amber-400/60 bg-madrasa-850/90'
                    : 'border-emerald-800/70 bg-madrasa-900/80'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-white text-sm">{t.nameBn}</h3>
                    <p className="text-[11px] text-emerald-300/75">{t.address}</p>
                    <p className="mt-1 text-[11px] text-amber-300">
                      প্ল্যান: {t.plan} (৳{t.monthlyFeeBdt}/মাস) • SMS: {t.smsCredits}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                      t.active
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-rose-500/20 text-rose-300'
                    }`}
                  >
                    {t.active ? 'সক্রিয়' : 'স্থগিত'}
                  </span>
                </div>

                <div className="mt-3 flex items-center gap-2">
                  <button
                    onClick={() => switchTenant(t.id)}
                    className={`flex-1 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                      isCurrent
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-400/40'
                        : 'bg-emerald-600 text-white hover:bg-emerald-500'
                    }`}
                  >
                    {isCurrent ? 'বর্তমানে নির্বাচিত' : 'এই মাদ্রাসায় প্রবেশ করুন'}
                  </button>
                  <button
                    onClick={() => toggleTenantActive(t.id)}
                    className="rounded-lg border border-emerald-800 p-1.5 text-emerald-300 hover:bg-madrasa-800"
                    title="সক্রিয় / স্থগিত করুন"
                  >
                    <Power className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Add New Madrasa Modal */}
      {showNewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-amber-500/30 bg-madrasa-900 p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-emerald-800 pb-3">
              <h2 className="text-lg font-bold text-white">নতুন মাদ্রাসা নিবন্ধন (SaaS)</h2>
              <button
                onClick={() => setShowNewModal(false)}
                className="rounded-lg p-1 text-emerald-300 hover:bg-madrasa-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateTenant} className="mt-4 space-y-3.5">
              <div>
                <label className="mb-1 block text-xs text-emerald-200">মাদ্রাসার নাম (বাংলা) *</label>
                <input
                  required
                  value={newNameBn}
                  onChange={(e) => setNewNameBn(e.target.value)}
                  placeholder="যেমন: জামিয়া ইসলামিয়া বাইতুল উলূম"
                  className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2 text-sm text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-emerald-200">ইংরেজি নাম</label>
                <input
                  value={newNameEn}
                  onChange={(e) => setNewNameEn(e.target.value)}
                  placeholder="Jamia Islamia Baitul Ulum"
                  className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2 text-sm text-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs text-emerald-200">মোবাইল</label>
                  <input
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    placeholder="017XX-XXXXXX"
                    className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3 py-2 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-emerald-200">সাবস্ক্রিপশন প্ল্যান</label>
                  <select
                    value={newPlan}
                    onChange={(e) =>
                      setNewPlan(e.target.value as 'বেসিক' | 'স্ট্যান্ডার্ড' | 'প্রিমিয়াম')
                    }
                    className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3 py-2 text-sm text-white"
                  >
                    <option value="বেসিক">বেসিক (৳১,০০০/মাস)</option>
                    <option value="স্ট্যান্ডার্ড">স্ট্যান্ডার্ড (৳১,৫০০/মাস)</option>
                    <option value="প্রিমিয়াম">প্রিমিয়াম (৳২,০০০/মাস)</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs text-emerald-200">ঠিকানা</label>
                <input
                  value={newAddress}
                  onChange={(e) => setNewAddress(e.target.value)}
                  placeholder="উপজেলা, জেলা"
                  className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2 text-sm text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-emerald-200">মুহতামিমের নাম</label>
                <input
                  value={newMuhtamim}
                  onChange={(e) => setNewMuhtamim(e.target.value)}
                  placeholder="মাওলানা ..."
                  className="w-full rounded-xl border border-emerald-800 bg-madrasa-950 px-3.5 py-2 text-sm text-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowNewModal(false)}
                  className="rounded-xl border border-emerald-800 px-4 py-2 text-xs text-emerald-200"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-600 px-5 py-2 text-xs font-bold text-white"
                >
                  মাদ্রাসা তৈরি করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
