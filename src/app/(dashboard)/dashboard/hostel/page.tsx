'use client';

import { BedDouble, UtensilsCrossed, Plus, Minus, Building2 } from 'lucide-react';
import { useMadrasa } from '@/context/MadrasaContext';

export default function HostelPage() {
  const { hostelRooms, meals, updateMealCount } = useMadrasa();

  const totalCapacity = hostelRooms.reduce((s, r) => s + r.capacity, 0);
  const totalOccupied = hostelRooms.reduce((s, r) => s + r.occupied, 0);
  const dailyFoodCost = meals.reduce((s, m) => s + m.estimatedCost, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
          <BedDouble className="h-6 w-6 text-amber-400" />
          আবাসিক হোস্টেল, সিট ও খানা/মিল ব্যবস্থাপনা
        </h1>
        <p className="mt-1 text-sm text-emerald-200/75">
          আবাসিক ছাত্রদের ভবন/কক্ষের সিট বণ্টন এবং দৈনিক ৩ বেলার খানা ও বাজার খরচ ব্যবস্থাপনা।
        </p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-emerald-800/70 bg-madrasa-900/80 p-5">
          <p className="text-xs text-emerald-300/80 font-semibold">মোট সিট ও অবস্থান</p>
          <p className="mt-2 text-2xl font-extrabold text-white">
            {totalOccupied} / {totalCapacity} জন
          </p>
          <p className="mt-1 text-xs text-amber-300">খালি সিট: {totalCapacity - totalOccupied} টি</p>
        </div>
        <div className="rounded-2xl border border-emerald-800/70 bg-madrasa-900/80 p-5">
          <p className="text-xs text-emerald-300/80 font-semibold">আবাসিক ভবন</p>
          <p className="mt-2 text-2xl font-extrabold text-white">{hostelRooms.length} টি কক্ষ</p>
          <p className="mt-1 text-xs text-emerald-300/70">দারুল আমান ও দারুল ইলম</p>
        </div>
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5">
          <p className="text-xs text-amber-300 font-semibold">আজকের আনুমানিক খানা খরচ</p>
          <p className="mt-2 text-2xl font-extrabold text-white">
            ৳{dailyFoodCost.toLocaleString('en-IN')}
          </p>
          <p className="mt-1 text-xs text-emerald-200/80">সকাল, দুপুর ও রাতের মোট</p>
        </div>
      </div>

      {/* Rooms Grid */}
      <div>
        <h2 className="mb-3 text-lg font-bold text-white flex items-center gap-2">
          <Building2 className="h-5 w-5 text-amber-400" />
          আবাসিক কক্ষ ও সিট অবস্থা
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {hostelRooms.map((room) => {
            const pct = Math.round((room.occupied / room.capacity) * 100);
            return (
              <div
                key={room.id}
                className="rounded-2xl border border-emerald-800/70 bg-madrasa-900/80 p-5"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[11px] font-semibold text-amber-300">{room.building}</span>
                    <h3 className="text-lg font-bold text-white">{room.roomNo}</h3>
                    <p className="text-xs text-emerald-300/75">নেগরান: {room.wardenName}</p>
                  </div>
                  <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 text-xs font-semibold text-emerald-300">
                    {room.department}
                  </span>
                </div>

                <div className="mt-4">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-emerald-200/80">সিট পূর্ণতা</span>
                    <span className="font-bold text-white">
                      {room.occupied} / {room.capacity} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-madrasa-950">
                    <div
                      className={`h-full rounded-full ${
                        pct >= 100
                          ? 'bg-amber-400'
                          : 'bg-gradient-to-r from-emerald-500 to-emerald-400'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Daily Khana / Meal Section */}
      <div>
        <h2 className="mb-3 text-lg font-bold text-white flex items-center gap-2">
          <UtensilsCrossed className="h-5 w-5 text-amber-400" />
          আজকের খানা (বোর্ডিং মিল) তালিকা ও কাউন্টার
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {meals.map((meal) => (
            <div
              key={meal.id}
              className="rounded-2xl border border-emerald-800/70 bg-madrasa-900/80 p-5 flex flex-col justify-between"
            >
              <div>
                <span className="inline-block rounded-lg bg-amber-500/15 px-2.5 py-1 text-xs font-bold text-amber-300">
                  {meal.mealTime}
                </span>
                <p className="mt-3 text-sm font-medium text-white leading-relaxed">{meal.menu}</p>
              </div>

              <div className="mt-4 border-t border-emerald-800/60 pt-4 flex items-center justify-between">
                <div>
                  <span className="block text-[11px] text-emerald-300/70">মোট মিল</span>
                  <span className="text-lg font-extrabold text-white">{meal.totalMeals} জন</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => updateMealCount(meal.id, -1)}
                    className="rounded-lg border border-emerald-800 bg-madrasa-950 p-2 text-emerald-200 hover:bg-madrasa-800"
                    title="মিল কমান"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => updateMealCount(meal.id, 1)}
                    className="rounded-lg bg-emerald-600 p-2 text-white hover:bg-emerald-500"
                    title="মিল বাড়ান"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
