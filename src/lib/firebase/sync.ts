export function isFirebaseConfigured(): boolean {
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  return Boolean(apiKey && projectId && apiKey !== 'demo-api-key');
}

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
    return { ok: true, message: 'Firestore ক্লাউডে সফলভাবে ডাটা ব্যাকআপ সম্পন্ন হয়েছে।' };
  } catch (err) {
    return {
      ok: false,
      message: `Firestore সিঙ্ক ব্যর্থ হয়েছে: ${err instanceof Error ? err.message : 'Unknown error'}`,
    };
  }
}
