'use client';

import React from 'react';

const WHATSAPP_NUMBER = '8801928571761';
const DEFAULT_MESSAGE = encodeURIComponent(
  'আসসালামু আলাইকুম, আমি আন-নূর মাদ্রাসা ম্যানেজমেন্ট সফটওয়্যার (ERP) ডেমোটি দেখেছি। আমার মাদ্রাসার জন্য এটি নেওয়ার ব্যাপারে কথা বলতে চাই।'
);

export function WhatsAppFloat() {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${DEFAULT_MESSAGE}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="হোয়াটসঅ্যাপে যোগাযোগ করুন"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-2xl shadow-emerald-950/70 transition-all hover:scale-105 hover:bg-[#1ebe5d] print:hidden"
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/40" />
        <svg
          viewBox="0 0 32 32"
          className="relative h-6 w-6 fill-current"
          aria-hidden="true"
        >
          <path d="M16.002 3C8.832 3 3 8.832 3 16.002c0 2.293.6 4.53 1.74 6.503L3 29l6.678-1.714a12.95 12.95 0 0 0 6.324 1.646h.005C23.17 28.932 29 23.1 29 15.93 29 8.76 23.172 3 16.002 3zm7.547 18.42c-.317.893-1.855 1.707-2.567 1.812-.654.098-1.483.14-2.393-.15-.552-.175-1.26-.408-2.167-.8-3.813-1.646-6.303-5.485-6.494-5.738-.19-.254-1.55-2.063-1.55-3.936 0-1.872.98-2.792 1.328-3.173.349-.38.76-.476 1.014-.476.254 0 .507.002.73.013.234.012.548-.089.857.654.317.762 1.078 2.634 1.173 2.825.095.19.159.413.032.667-.127.254-.19.413-.38.635-.19.222-.4.496-.572.667-.19.19-.388.397-.167.778.222.38.986 1.627 2.118 2.636 1.456 1.298 2.683 1.7 3.064 1.89.38.19.603.159.825-.095.222-.254.952-1.111 1.206-1.492.254-.38.508-.317.857-.19.349.127 2.222 1.048 2.603 1.238.38.19.635.286.73.444.095.159.095.92-.222 1.813z" />
        </svg>
      </span>
      <span className="hidden sm:inline text-xs font-extrabold tracking-wide">
        হোয়াটসঅ্যাপে কথা বলুন
      </span>
    </a>
  );
}
