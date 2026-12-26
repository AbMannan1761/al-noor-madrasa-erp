'use client';

import React from 'react';
import { ShieldAlert } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { MadrasaRole } from '@/types/madrasa';

interface RoleGuardProps {
  allowedRoles: MadrasaRole[];
  children: React.ReactNode;
}

export function RoleGuard({ allowedRoles, children }: RoleGuardProps) {
  const { role, setMockRole } = useAuth();

  if (!allowedRoles.includes(role)) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-madrasa-950 islamic-pattern p-6">
        <div className="max-w-md w-full rounded-2xl border border-amber-500/30 bg-madrasa-900/90 p-8 text-center shadow-2xl">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-400">
            <ShieldAlert className="h-7 w-7" />
          </div>
          <h2 className="text-xl font-bold text-white">অনুমতি সীমিত</h2>
          <p className="mt-2 text-sm text-emerald-200/70">
            বর্তমান রোল (<span className="font-semibold text-amber-300">{role}</span>) দিয়ে এই পাতায় প্রবেশের অনুমতি নেই।
          </p>
          <button
            onClick={() => setMockRole('MUHTAMIM')}
            className="mt-6 w-full rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500 transition-colors"
          >
            মুহতামিম (Admin) রোলে ফিরে যান
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
