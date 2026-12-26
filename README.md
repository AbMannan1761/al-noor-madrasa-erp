# Al-Noor Madrasa ERP (আন-নূর মাদ্রাসা ম্যানেজমেন্ট সফটওয়্যার)

An Islamic-themed, bilingual (Bangla + Arabic + English) **Madrasa Management Software** built with **Next.js 15**, **React 19**, **Tailwind CSS**, **Lucide React**, and **Firebase-ready** cloud sync.

## Features Included

1. **Islamic Landing Portal & Role Switcher (RBAC)** — Bismillah header, Hijri date, prayer times strip, and instant role switching (`মুহতামিম`, `উস্তাদ`, `অভিভাবক`, `তালেবে ইলম`).
2. **Madrasa Overview Dashboard (`/dashboard`)** — Live KPIs, residential/non-residential student counts, attendance rate, fees summary, recent Hifz updates, and daily madrasa routine.
3. **Students Directory & Admission (`/dashboard/students`)** — Filter by department (`নূরানী`, `নাজেরা`, `হিফজ`, `কিতাব`), search, and admit new students with persistent storage.
4. **Hifz, Sabaq & Amukhta Tracker (`/dashboard/hifz`)** — Daily Sabaq, Sabqi, Manzil entry, mistake count, 30-Para visual progress bar, and Ustad evaluation grades.
5. **Daily Attendance Register (`/dashboard/attendance`)** — One-click Present / Absent / Leave marking by department and date.
6. **Fees, Boarding & Zakat/Sadaqah (`/dashboard/fees`)** — Monthly tuition, boarding/khana fees, Zakat/Sadaqah receipts, and one-click due settlement.
7. **Exams & Printable Marksheet (`/dashboard/exams`)** — Enter exam marks and generate a print-ready Islamic-styled academic transcript/marksheet.
8. **Residential Hostel & Khana/Meal Management (`/dashboard/hostel`)** — Building/room capacity tracking and daily 3-time meal counter & cost estimator.
9. **Ustads & Staff Payroll (`/dashboard/teachers`)** — Teacher directory, monthly salary/hadiya tracking, and one-click salary payment.
10. **Notices & Guardian Leave Applications (`/dashboard/notices`)** — Publish urgent notices and approve/reject guardian leave requests.
11. **Firebase Cloud Sync & Backup (`/dashboard/settings`)** — Firestore snapshot sync (when `.env.local` is configured) plus one-click JSON backup export.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3001](http://localhost:3001) in your browser.

On Windows, you can also double-click `start-madrasa.bat` to launch the app automatically.
