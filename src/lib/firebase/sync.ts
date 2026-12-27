import { isFirebaseConfigured } from '@/lib/firebase/client';

export { isFirebaseConfigured };

export async function syncMadrasaSnapshotToFirestore(
  madrasaId: string,
  payload: Record<string, unknown>
): Promise<{ ok: boolean; message: string }> {
  if (!isFirebaseConfigured()) {
    return {
      ok: false,
      message:
        'Firebase এনভায়রনমেন্ট ভ্যারিয়েবল (.env.local) এখনো যুক্ত করা হয়নি। বর্তমানে লোকাল স্টোরেজ ডেমো মোডে চলছে।',
    };
  }

  try {
    const [{ doc, setDoc }, { getFirebaseDb }] = await Promise.all([
      import('firebase/firestore'),
      import('@/lib/firebase/client'),
    ]);
    const db = getFirebaseDb();
    await setDoc(
      doc(db, 'madrasas', madrasaId, 'snapshots', 'latest'),
      {
        ...payload,
        updatedAt: new Date().toISOString(),
      },
      { merge: true }
    );
    return { ok: true, message: 'Firestore ক্লাউডে সফলভাবে ডাটা সংরক্ষিত হয়েছে।' };
  } catch (err) {
    return {
      ok: false,
      message: `Firestore সিঙ্ক ব্যর্থ হয়েছে: ${err instanceof Error ? err.message : 'Unknown error'}`,
    };
  }
}

export async function loadMadrasaSnapshotFromFirestore(
  madrasaId: string
): Promise<Record<string, unknown> | null> {
  if (!isFirebaseConfigured()) return null;

  try {
    const [{ doc, getDoc }, { getFirebaseDb }] = await Promise.all([
      import('firebase/firestore'),
      import('@/lib/firebase/client'),
    ]);
    const db = getFirebaseDb();
    const snap = await getDoc(doc(db, 'madrasas', madrasaId, 'snapshots', 'latest'));
    if (snap.exists()) {
      return snap.data() as Record<string, unknown>;
    }
    return null;
  } catch {
    return null;
  }
}
