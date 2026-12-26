'use client';

import { GraduationCap, UserCheck, Clock, MapPin, BookMarked } from 'lucide-react';
import { useMadrasa } from '@/context/MadrasaContext';

export default function ClassesPage() {
  const { classes } = useMadrasa();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
          <GraduationCap className="h-6 w-6 text-amber-400" />
          বিভাগ, জামাত ও পাঠ্য কিতাব
        </h1>
        <p className="mt-1 text-sm text-emerald-200/75">
          মাদ্রাসার সকল বিভাগ, দায়িত্বপ্রাপ্ত উস্তাদ, সময়সূচি এবং নির্ধারিত কিতাবের তালিকা।
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {classes.map((cls) => (
          <div
            key={cls.id}
            className="rounded-2xl border border-emerald-800/70 bg-madrasa-900/80 p-6 hover:border-amber-500/40 transition-all"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="rounded-full bg-amber-500/15 border border-amber-500/30 px-3 py-0.5 text-[11px] font-semibold text-amber-300">
                  {cls.department}
                </span>
                <h2 className="mt-2 text-lg font-bold text-white">{cls.name}</h2>
              </div>
              <span className="rounded-xl bg-emerald-500/15 px-3 py-1.5 text-xs font-bold text-emerald-300">
                {cls.studentCount} ছাত্র
              </span>
            </div>

            <div className="mt-4 space-y-2 text-xs text-emerald-100/80">
              <div className="flex items-center gap-2">
                <UserCheck className="h-4 w-4 text-amber-400" />
                <span className="font-semibold text-white">{cls.ustadName}</span>
                <span className="text-emerald-300/70">({cls.ustadTitle})</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-amber-400" />
                <span>{cls.room}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-amber-400" />
                <span>{cls.schedule}</span>
              </div>
            </div>

            <div className="mt-4 border-t border-emerald-800/60 pt-4">
              <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-amber-300">
                <BookMarked className="h-3.5 w-3.5" />
                নির্ধারিত কিতাব ও বিষয়সমূহ:
              </p>
              <div className="flex flex-wrap gap-2">
                {cls.kitabs.map((kitab) => (
                  <span
                    key={kitab}
                    className="rounded-lg border border-emerald-800 bg-madrasa-950/70 px-2.5 py-1 text-xs text-emerald-100"
                  >
                    {kitab}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
