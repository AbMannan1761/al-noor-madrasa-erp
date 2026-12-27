'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  BookOpen,
  CheckSquare,
  Wallet,
  GraduationCap,
  FileSpreadsheet,
  BedDouble,
  UserCheck,
  BellRing,
  Cloud,
  Palette,
  CreditCard,
  MessageSquare,
  Menu,
  X,
  MoonStar,
  Home,
  Sparkles,
  LogIn,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useMadrasa } from '@/context/MadrasaContext';
import { MadrasaRole } from '@/types/madrasa';

const NAV_ITEMS = [
  { name: 'ড্যাশবোর্ড', href: '/dashboard', icon: LayoutDashboard, exact: true },
  { name: 'মাল্টি-মাদ্রাসা ও ব্র্যান্ডিং', href: '/dashboard/branding', icon: Palette },
  { name: 'তালেবে ইলম (ছাত্র)', href: '/dashboard/students', icon: Users },
  { name: 'স্টুডেন্ট আইডি কার্ড', href: '/dashboard/id-cards', icon: CreditCard },
  { name: 'হিফজ ও সবক ট্র্যাকার', href: '/dashboard/hifz', icon: BookOpen },
  { name: 'দৈনিক হাজিরা', href: '/dashboard/attendance', icon: CheckSquare },
  { name: 'বেতন ও অফিস রসিদ', href: '/dashboard/fees', icon: Wallet },
  { name: 'পরীক্ষা ও মার্কশিট', href: '/dashboard/exams', icon: FileSpreadsheet },
  { name: 'হোস্টেল ও খানা/মিল', href: '/dashboard/hostel', icon: BedDouble },
  { name: 'উস্তাদ ও স্টাফ বেতন', href: '/dashboard/teachers', icon: UserCheck },
  { name: 'SMS নোটিফিকেশন', href: '/dashboard/sms', icon: MessageSquare },
  { name: 'নোটিশ ও ছুটির আবেদন', href: '/dashboard/notices', icon: BellRing },
  { name: 'বিভাগ ও কিতাব', href: '/dashboard/classes', icon: GraduationCap },
  { name: 'Firebase ক্লাউড সিঙ্ক', href: '/dashboard/settings', icon: Cloud },
];

const ROLE_LABELS: Record<MadrasaRole, string> = {
  SUPER_ADMIN: 'সুপার অ্যাডমিন',
  MUHTAMIM: 'মুহতামিম',
  USTAD: 'উস্তাদ',
  GUARDIAN: 'অভিভাবক',
  STUDENT: 'ছাত্র',
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const { profile, role, setMockRole } = useAuth();
  const { tenants, activeTenant, switchTenant } = useMadrasa();
  const roles: MadrasaRole[] = ['SUPER_ADMIN', 'MUHTAMIM', 'USTAD', 'GUARDIAN'];

  return (
    <div className="flex h-screen bg-madrasa-950 text-slate-100 overflow-hidden">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden print:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 border-r border-emerald-800/60 bg-madrasa-900 transition-transform duration-300 lg:static lg:translate-x-0 print:hidden ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-full flex-col justify-between p-4 overflow-y-auto">
          <div>
            {/* Dynamic Madrasa Brand */}
            <div className="flex items-center justify-between px-1 py-2">
              <Link href="/" className="flex items-center gap-3 min-w-0">
                {activeTenant.logoDataUrl ? (
                  <img
                    src={activeTenant.logoDataUrl}
                    alt={activeTenant.nameBn}
                    className="h-10 w-10 rounded-xl object-cover border border-amber-400/50 flex-shrink-0"
                  />
                ) : (
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-emerald-600 via-emerald-500 to-amber-400 shadow-md">
                    <MoonStar className="h-5 w-5 text-madrasa-950" />
                  </div>
                )}
                <div className="min-w-0">
                  <span className="block text-xs font-bold text-white truncate">
                    {activeTenant.nameBn}
                  </span>
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-amber-400 truncate">
                    {activeTenant.nameEn}
                  </span>
                </div>
              </Link>
              <button
                className="rounded-lg p-1.5 text-emerald-300 hover:bg-madrasa-800 lg:hidden"
                onClick={() => setSidebarOpen(false)}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Quick Tenant Switcher */}
            <div className="mt-2">
              <label className="mb-1 block text-[10px] font-semibold text-amber-300/80">
                সক্রিয় মাদ্রাসা পরিবর্তন (SaaS):
              </label>
              <select
                value={activeTenant.id}
                onChange={(e) => switchTenant(e.target.value)}
                className="w-full rounded-xl border border-emerald-800 bg-madrasa-950/90 px-2.5 py-2 text-xs font-semibold text-emerald-100 focus:border-amber-400 focus:outline-none"
              >
                {tenants.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.nameBn}
                  </option>
                ))}
              </select>
            </div>

            {/* Quick Home & Login Links */}
            <div className="mt-3 grid grid-cols-2 gap-1.5">
              <Link
                href="/"
                className="flex items-center justify-center gap-1.5 rounded-xl border border-emerald-800/60 bg-madrasa-950/50 px-2.5 py-2 text-[11px] font-medium text-emerald-200/80 hover:bg-madrasa-800 hover:text-white"
              >
                <Home className="h-3.5 w-3.5 text-amber-400" />
                হোম
              </Link>
              <Link
                href="/login"
                className="flex items-center justify-center gap-1.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-2.5 py-2 text-[11px] font-semibold text-amber-200 hover:bg-amber-500/20"
              >
                <LogIn className="h-3.5 w-3.5" />
                লগইন
              </Link>
            </div>

            <nav className="mt-4 space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive = item.exact
                  ? pathname === item.href
                  : pathname.startsWith(item.href);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center gap-3 rounded-xl px-3 py-2 text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-emerald-600 to-emerald-500 text-white shadow-lg shadow-emerald-950/50 font-semibold'
                        : 'text-emerald-100/75 hover:bg-madrasa-800/70 hover:text-white'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 flex-shrink-0 ${
                        isActive ? 'text-amber-200' : 'text-emerald-400/80'
                      }`}
                    />
                    {item.name}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-4 rounded-xl border border-emerald-800/70 bg-madrasa-950/60 p-3">
              <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold text-amber-300">
                <Sparkles className="h-3.5 w-3.5" />
                রোল সুইচার (RBAC)
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {roles.map((r) => (
                  <button
                    key={r}
                    onClick={() => setMockRole(r)}
                    className={`rounded-lg px-2 py-1.5 text-[11px] font-semibold transition-all ${
                      role === r
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-400/40'
                        : 'bg-madrasa-900 text-emerald-200/70 hover:text-white'
                    }`}
                  >
                    {ROLE_LABELS[r]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-emerald-800/60 bg-madrasa-950/70 p-3">
            <p className="text-xs font-bold text-white truncate">{profile.displayName}</p>
            <p className="text-[11px] text-amber-300/90 truncate">{profile.titleBn}</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <header className="flex h-16 items-center justify-between border-b border-emerald-800/60 bg-madrasa-900/75 px-4 sm:px-6 backdrop-blur-md print:hidden">
          <div className="flex items-center gap-3 min-w-0">
            <button
              className="rounded-lg p-2 text-emerald-200 hover:bg-madrasa-800 lg:hidden"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <p className="text-sm font-bold text-white truncate">
                {activeTenant.nameBn}
              </p>
              <p className="text-[11px] text-emerald-300/75 truncate">
                {activeTenant.address} • SMS ব্যালেন্স: {activeTenant.smsCredits} টি
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/50 bg-amber-500/15 px-3 py-1 text-[11px] font-extrabold text-amber-300">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
              ডেমো
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
              {ROLE_LABELS[role]}
            </span>
            <Link
              href="/login?mode=register"
              className="rounded-lg bg-amber-400 px-3 py-1.5 text-[11px] font-extrabold text-madrasa-950 hover:bg-amber-300 transition-colors"
            >
              নিবন্ধন করুন
            </Link>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto islamic-pattern p-4 sm:p-6 lg:p-8 print:p-0 print:bg-white print:text-black">
          <div className="mx-auto max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
