'use client';

import React, { createContext, useContext, useState } from 'react';
import { MadrasaRole, UserProfile } from '@/types/madrasa';

const ROLE_PROFILES: Record<MadrasaRole, UserProfile> = {
  MUHTAMIM: {
    uid: 'muhtamim-001',
    email: 'muhtamim@alnoor-madrasa.bd',
    displayName: 'মাওলানা আব্দুল্লাহ আল-মামুন',
    titleBn: 'মুহতামিম (প্রিন্সিপাল)',
    role: 'MUHTAMIM',
    madrasaId: 'al-noor-dhaka',
  },
  USTAD: {
    uid: 'ustad-001',
    email: 'hafez.karim@alnoor-madrasa.bd',
    displayName: 'হাফেজ মাওলানা রেজাউল করিম',
    titleBn: 'প্রধান হিফজ উস্তাদ',
    role: 'USTAD',
    madrasaId: 'al-noor-dhaka',
  },
  GUARDIAN: {
    uid: 'guardian-001',
    email: 'abdur.rahim@gmail.com',
    displayName: 'হাজী আব্দুর রহিম',
    titleBn: 'অভিভাবক (তালহা ইবনে রহিম)',
    role: 'GUARDIAN',
    madrasaId: 'al-noor-dhaka',
  },
  STUDENT: {
    uid: 'student-001',
    email: 'talha@alnoor-madrasa.bd',
    displayName: 'মুহাম্মদ তালহা',
    titleBn: 'তালেবে ইলম • হিফজ বিভাগ',
    role: 'STUDENT',
    madrasaId: 'al-noor-dhaka',
  },
};

interface AuthContextType {
  profile: UserProfile;
  role: MadrasaRole;
  setMockRole: (role: MadrasaRole) => void;
}

const AuthContext = createContext<AuthContextType>({
  profile: ROLE_PROFILES.MUHTAMIM,
  role: 'MUHTAMIM',
  setMockRole: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<MadrasaRole>('MUHTAMIM');

  const setMockRole = (nextRole: MadrasaRole) => {
    setRole(nextRole);
  };

  return (
    <AuthContext.Provider
      value={{
        profile: ROLE_PROFILES[role],
        role,
        setMockRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
