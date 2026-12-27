'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { MadrasaRole, UserProfile } from '@/types/madrasa';
import { isFirebaseConfigured } from '@/lib/firebase/client';

const ROLE_PROFILES: Record<MadrasaRole, UserProfile> = {
  SUPER_ADMIN: {
    uid: 'super-admin-001',
    email: 'admin@madrasa-erp.bd',
    displayName: 'ইঞ্জি. এ. বি. এম. মান্নান',
    titleBn: 'সুপার অ্যাডমিন (সিস্টেম মালিক)',
    role: 'SUPER_ADMIN',
    madrasaId: 'al-noor-dhaka',
  },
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
    titleBn: 'অভিভাবক (মুহাম্মদ তালহা)',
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
  firebaseReady: boolean;
  setMockRole: (role: MadrasaRole) => void;
  signInWithEmail: (email: string, password: string) => Promise<{ ok: boolean; message: string }>;
  registerWithEmail: (
    email: string,
    password: string,
    displayName: string,
    madrasaId: string
  ) => Promise<{ ok: boolean; message: string }>;
  signOutUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  profile: ROLE_PROFILES.SUPER_ADMIN,
  role: 'SUPER_ADMIN',
  firebaseReady: false,
  setMockRole: () => {},
  signInWithEmail: async () => ({ ok: false, message: '' }),
  registerWithEmail: async () => ({ ok: false, message: '' }),
  signOutUser: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<MadrasaRole>('SUPER_ADMIN');
  const [liveProfile, setLiveProfile] = useState<UserProfile | null>(null);
  const firebaseReady = isFirebaseConfigured();

  useEffect(() => {
    if (!firebaseReady) return;
    let unsubscribe: (() => void) | undefined;

    (async () => {
      try {
        const [{ onAuthStateChanged }, { doc, getDoc }, { getFirebaseAuth, getFirebaseDb }] =
          await Promise.all([
            import('firebase/auth'),
            import('firebase/firestore'),
            import('@/lib/firebase/client'),
          ]);

        const auth = getFirebaseAuth();
        const db = getFirebaseDb();

        unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
          if (fbUser) {
            try {
              const snap = await getDoc(doc(db, 'users', fbUser.uid));
              if (snap.exists()) {
                const data = snap.data() as UserProfile;
                setLiveProfile({ ...data, isLiveAuth: true });
                setRole(data.role || 'MUHTAMIM');
                return;
              }
            } catch {
              // fallback below
            }
            setLiveProfile({
              uid: fbUser.uid,
              email: fbUser.email || '',
              displayName: fbUser.displayName || fbUser.email?.split('@')[0] || 'ব্যবহারকারী',
              titleBn: 'মাদ্রাসা অ্যাডমিন (Firebase)',
              role: 'MUHTAMIM',
              madrasaId: 'al-noor-dhaka',
              isLiveAuth: true,
            });
            setRole('MUHTAMIM');
          } else {
            setLiveProfile(null);
          }
        });
      } catch {
        // stay in demo mode
      }
    })();

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, [firebaseReady]);

  const setMockRole = (nextRole: MadrasaRole) => {
    setLiveProfile(null);
    setRole(nextRole);
  };

  const signInWithEmail = async (email: string, password: string) => {
    if (!firebaseReady) {
      setLiveProfile({
        uid: 'demo-login',
        email,
        displayName: email.split('@')[0],
        titleBn: 'মুহতামিম (ডেমো সেশন)',
        role: 'MUHTAMIM',
        madrasaId: 'al-noor-dhaka',
        isLiveAuth: false,
      });
      setRole('MUHTAMIM');
      return {
        ok: true,
        message: 'ডেমো মোডে লগইন সম্পন্ন হয়েছে (Firebase কী যুক্ত করলে লাইভ অথেনটিকেশন কাজ করবে)।',
      };
    }

    try {
      const [{ signInWithEmailAndPassword }, { getFirebaseAuth }] = await Promise.all([
        import('firebase/auth'),
        import('@/lib/firebase/client'),
      ]);
      await signInWithEmailAndPassword(getFirebaseAuth(), email, password);
      return { ok: true, message: 'Firebase অ্যাকাউন্টে সফলভাবে লগইন হয়েছে।' };
    } catch (err) {
      return {
        ok: false,
        message: `লগইন ব্যর্থ হয়েছে: ${err instanceof Error ? err.message : 'ইমেইল বা পাসওয়ার্ড ভুল'}`,
      };
    }
  };

  const registerWithEmail = async (
    email: string,
    password: string,
    displayName: string,
    madrasaId: string
  ) => {
    if (!firebaseReady) {
      setLiveProfile({
        uid: `demo-${Date.now()}`,
        email,
        displayName,
        titleBn: 'মুহতামিম (ডেমো সেশন)',
        role: 'MUHTAMIM',
        madrasaId,
        isLiveAuth: false,
      });
      setRole('MUHTAMIM');
      return {
        ok: true,
        message: 'ডেমো অ্যাকাউন্ট তৈরি হয়েছে। লাইভ Firebase কী দিলে ক্লাউডে সংরক্ষিত হবে।',
      };
    }

    try {
      const [{ createUserWithEmailAndPassword, updateProfile }, { doc, setDoc }, { getFirebaseAuth, getFirebaseDb }] =
        await Promise.all([
          import('firebase/auth'),
          import('firebase/firestore'),
          import('@/lib/firebase/client'),
        ]);
      const auth = getFirebaseAuth();
      const db = getFirebaseDb();
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(cred.user, { displayName });
      const newProfile: UserProfile = {
        uid: cred.user.uid,
        email,
        displayName,
        titleBn: 'মুহতামিম (প্রিন্সিপাল)',
        role: 'MUHTAMIM',
        madrasaId,
        isLiveAuth: true,
      };
      await setDoc(doc(db, 'users', cred.user.uid), newProfile);
      setLiveProfile(newProfile);
      setRole('MUHTAMIM');
      return { ok: true, message: 'নতুন Firebase অ্যাকাউন্ট সফলভাবে তৈরি হয়েছে।' };
    } catch (err) {
      return {
        ok: false,
        message: `রেজিস্ট্রেশন ব্যর্থ হয়েছে: ${err instanceof Error ? err.message : 'ত্রুটি ঘটেছে'}`,
      };
    }
  };

  const signOutUser = async () => {
    if (firebaseReady) {
      try {
        const [{ signOut }, { getFirebaseAuth }] = await Promise.all([
          import('firebase/auth'),
          import('@/lib/firebase/client'),
        ]);
        await signOut(getFirebaseAuth());
      } catch {
        // ignore
      }
    }
    setLiveProfile(null);
    setRole('SUPER_ADMIN');
  };

  const activeProfile = liveProfile || ROLE_PROFILES[role];

  return (
    <AuthContext.Provider
      value={{
        profile: activeProfile,
        role: activeProfile.role,
        firebaseReady,
        setMockRole,
        signInWithEmail,
        registerWithEmail,
        signOutUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
