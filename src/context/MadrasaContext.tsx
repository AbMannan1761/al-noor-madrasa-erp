'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  AttendanceStatus,
  ExamResult,
  FeeTransaction,
  HifzRecord,
  HostelRoom,
  LeaveRequest,
  MadrasaClass,
  MadrasaNotice,
  MadrasaStudent,
  MadrasaTeacher,
  MealScheduleItem,
} from '@/types/madrasa';

const INITIAL_STUDENTS: MadrasaStudent[] = [
  {
    id: 'st-101',
    roll: 'HF-101',
    name: 'মুহাম্মদ তালহা',
    fatherName: 'হাজী আব্দুর রহিম',
    guardianPhone: '01711-234567',
    department: 'হিফজ বিভাগ',
    className: 'হিফজ — তাজবীদ ও মুখস্থ',
    residence: 'আবাসিক',
    roomNo: 'কক্ষ-২০১ (দারুল আমান)',
    monthlyFee: 3500,
    admissionDate: '২০২৪-০১-১০',
    status: 'সক্রিয়',
    currentPara: 18,
    attendanceRate: 97,
  },
  {
    id: 'st-102',
    roll: 'HF-102',
    name: 'আব্দুল্লাহ আল-মুজাহিদ',
    fatherName: 'মোঃ সাইফুল ইসলাম',
    guardianPhone: '01819-456789',
    department: 'হিফজ বিভাগ',
    className: 'হিফজ — দাওর (শুনানি)',
    residence: 'আবাসিক',
    roomNo: 'কক্ষ-২০২ (দারুল আমান)',
    monthlyFee: 3500,
    admissionDate: '২০২৩-০৫-১৪',
    status: 'সক্রিয়',
    currentPara: 27,
    attendanceRate: 99,
  },
  {
    id: 'st-103',
    roll: 'KT-201',
    name: 'মুহাম্মদ ইয়াসিন আরাফাত',
    fatherName: 'মাওলানা নূরুল হুদা',
    guardianPhone: '01912-876543',
    department: 'কিতাব বিভাগ',
    className: 'মিযান ও নাহবেমীর',
    residence: 'আবাসিক',
    roomNo: 'কক্ষ-৩০৪ (দারুল ইলম)',
    monthlyFee: 4000,
    admissionDate: '২০২৪-০২-০১',
    status: 'সক্রিয়',
    attendanceRate: 94,
  },
  {
    id: 'st-104',
    roll: 'NZ-301',
    name: 'উমর ফারুক',
    fatherName: 'মোঃ কামরুল হাসান',
    guardianPhone: '01755-998877',
    department: 'নাজেরা বিভাগ',
    className: 'নাজেরা — কুরআন তিলাওয়াত',
    residence: 'অনাবাসিক',
    monthlyFee: 1800,
    admissionDate: '২০২৫-০১-০৫',
    status: 'সক্রিয়',
    currentPara: 9,
    attendanceRate: 91,
  },
  {
    id: 'st-105',
    roll: 'NR-401',
    name: 'আহমাদুল্লাহ সাদিক',
    fatherName: 'মোঃ জহিরুল ইসলাম',
    guardianPhone: '01678-112233',
    department: 'নূরানী বিভাগ',
    className: 'নূরানী — ২য় শ্রেণি',
    residence: 'ডে-কেয়ার',
    monthlyFee: 2200,
    admissionDate: '২০২৫-০১-১২',
    status: 'সক্রিয়',
    attendanceRate: 95,
  },
  {
    id: 'st-106',
    roll: 'KT-202',
    name: 'মুহাম্মদ জুবায়ের হোসেন',
    fatherName: 'মোঃ মিজানুর রহমান',
    guardianPhone: '01722-334455',
    department: 'কিতাব বিভাগ',
    className: 'হেদায়াতুন্নাহু',
    residence: 'আবাসিক',
    roomNo: 'কক্ষ-৩০৫ (দারুল ইলম)',
    monthlyFee: 4000,
    admissionDate: '২০২৩-০১-২০',
    status: 'সক্রিয়',
    attendanceRate: 96,
  },
];

const INITIAL_HIFZ: HifzRecord[] = [
  {
    id: 'hz-1',
    studentId: 'st-101',
    studentName: 'মুহাম্মদ তালহা',
    date: '২০২৬-১২-২৬',
    paraNo: 18,
    sabaq: "সূরা আল-মু'মিনুন (আয়াত ১–২৫)",
    sabqi: 'পারা ১৮ — প্রথম ২ রুকু',
    manzil: 'পারা ১৫ (সম্পূর্ণ)',
    mistakes: 1,
    grade: 'মুমতাজ (অসাধারণ)',
    ustadNote: 'মাশাআল্লাহ, মাখরাজ ও গুন্নাহ অত্যন্ত সুন্দর হয়েছে।',
  },
  {
    id: 'hz-2',
    studentId: 'st-102',
    studentName: 'আব্দুল্লাহ আল-মুজাহিদ',
    date: '২০২৬-১২-২৬',
    paraNo: 27,
    sabaq: 'সূরা আর-রহমান (আয়াত ১–৪৫)',
    sabqi: 'পারা ২৭ — ১ম অর্ধেক',
    manzil: 'পারা ২০ ও ২১',
    mistakes: 0,
    grade: 'মুমতাজ (অসাধারণ)',
    ustadNote: 'কোনো ভুল হয়নি। আগামী মাসে খতম হিফজ ইনশাআল্লাহ।',
  },
  {
    id: 'hz-3',
    studentId: 'st-104',
    studentName: 'উমর ফারুক',
    date: '২০২৬-১২-২৬',
    paraNo: 9,
    sabaq: "সূরা আল-আ'রাফ (পৃষ্ঠা ১২–১৪)",
    sabqi: 'পারা ৮ — শেষ ৩ পৃষ্ঠা',
    manzil: 'পারা ৭',
    mistakes: 3,
    grade: 'জায়্যিদ জিদ্দান (খুব ভালো)',
    ustadNote: 'মাদ্দে মুত্তাসিলের প্রতি একটু বেশি খেয়াল রাখতে হবে।',
  },
];

const INITIAL_FEES: FeeTransaction[] = [
  {
    id: 'fee-1',
    receiptNo: 'MR-2026-0841',
    studentId: 'st-101',
    payerName: 'মুহাম্মদ তালহা',
    department: 'হিফজ বিভাগ',
    type: 'মাসিক বেতন',
    month: 'ডিসেম্বর ২০২৬',
    amount: 3500,
    status: 'পরিশোধিত',
    date: '২০২৬-১২-০৫',
    method: 'বিকাশ',
  },
  {
    id: 'fee-2',
    receiptNo: 'MR-2026-0842',
    studentId: 'st-102',
    payerName: 'আব্দুল্লাহ আল-মুজাহিদ',
    department: 'হিফজ বিভাগ',
    type: 'বোর্ডিং / খানা',
    month: 'ডিসেম্বর ২০২৬',
    amount: 3500,
    status: 'পরিশোধিত',
    date: '২০২৬-১২-০৬',
    method: 'নগদ',
  },
  {
    id: 'fee-3',
    receiptNo: 'MR-2026-0843',
    studentId: 'st-103',
    payerName: 'মুহাম্মদ ইয়াসিন আরাফাত',
    department: 'কিতাব বিভাগ',
    type: 'মাসিক বেতন',
    month: 'ডিসেম্বর ২০২৬',
    amount: 4000,
    status: 'বকেয়া',
    date: '২০২৬-১২-১০',
    method: 'নগদ',
  },
  {
    id: 'fee-4',
    receiptNo: 'MR-2026-0844',
    studentId: 'st-104',
    payerName: 'উমর ফারুক',
    department: 'নাজেরা বিভাগ',
    type: 'মাসিক বেতন',
    month: 'ডিসেম্বর ২০২৬',
    amount: 1800,
    status: 'বকেয়া',
    date: '২০২৬-১২-১২',
    method: 'নগদ অ্যাপ',
  },
  {
    id: 'fee-5',
    receiptNo: 'DN-2026-0112',
    payerName: 'আলহাজ্ব শফিকুল ইসলাম (দাতা)',
    type: 'যাকাত / সদকা',
    month: 'ডিসেম্বর ২০২৬',
    amount: 25000,
    status: 'পরিশোধিত',
    date: '২০২৬-১২-১৮',
    method: 'ব্যাংক',
  },
];

const INITIAL_CLASSES: MadrasaClass[] = [
  {
    id: 'cls-1',
    name: 'হিফজুল কুরআন (তাজবীদ ও হিফজ)',
    department: 'হিফজ বিভাগ',
    ustadName: 'হাফেজ মাওলানা রেজাউল করিম',
    ustadTitle: 'প্রধান হিফজ উস্তাদ',
    room: 'হিফজ হল — ২য় তলা',
    schedule: 'ফজরের পর – রাত ৯:৩০ (সাবাক, সাতসবক ও আমুখতা)',
    studentCount: 42,
    kitabs: ['আল-কুরআনুল কারীম (হাফেজী)', 'তাজবীদুল কুরআন', 'মাসনূন দুআ ও আদব'],
  },
  {
    id: 'cls-2',
    name: 'মিযান ও নাহবেমীর জামাত',
    department: 'কিতাব বিভাগ',
    ustadName: 'মুফতি মাহমুদুল হাসান',
    ustadTitle: 'সিনিয়র মুহাদ্দিস',
    room: 'কিতাব ভবন — কক্ষ ৩০১',
    schedule: 'সকাল ৮:০০ – দুপুর ১:৩০',
    studentCount: 28,
    kitabs: ['মিযানুস সরফ', 'নাহবেমীর', 'এসো আরবী শিখি', 'তালীমুল ইসলাম'],
  },
  {
    id: 'cls-3',
    name: 'নাজেরা ও মাশক বিভাগ',
    department: 'নাজেরা বিভাগ',
    ustadName: 'ক্বারী মাওলানা ইমরান হোসাইন',
    ustadTitle: 'সিনিয়র ক্বারী',
    room: 'নাজেরা কক্ষ — ১০৪',
    schedule: 'সকাল ৭:৩০ – দুপুর ১২:৩০',
    studentCount: 36,
    kitabs: ['আমপারা ও নাজেরা কুরআন', 'নূরানী তাজবীদ', 'বাংলা, ইংরেজি ও গণিত'],
  },
  {
    id: 'cls-4',
    name: 'নূরানী মক্তব (১ম – ৩য় শ্রেণি)',
    department: 'নূরানী বিভাগ',
    ustadName: 'মাওলানা সানাউল্লাহ',
    ustadTitle: 'নূরানী প্রধান',
    room: 'নিচতলা — কক্ষ ১০১ ও ১০২',
    schedule: 'সকাল ৭:৩০ – সকাল ১১:৩০',
    studentCount: 54,
    kitabs: ['নূরানী কায়দা', 'মাসনূন দুআ', 'বাংলা, ইংরেজি, গণিত ও হস্তলিপি'],
  },
];

const INITIAL_EXAMS: ExamResult[] = [
  {
    id: 'ex-1',
    examName: '২য় সাময়িক পরীক্ষা ১৪৪৮ হিজরি',
    studentId: 'st-101',
    studentName: 'মুহাম্মদ তালহা',
    roll: 'HF-101',
    department: 'হিফজ বিভাগ',
    className: 'হিফজ — তাজবীদ ও মুখস্থ',
    date: '২০২৬-১২-২০',
    subjects: [
      { subject: 'হিফজুল কুরআন (মৌখিক)', fullMarks: 100, obtained: 96 },
      { subject: 'তাজবীদ ও মাখরাজ', fullMarks: 100, obtained: 92 },
      { subject: 'মাসনূন দুআ ও আখলাক', fullMarks: 100, obtained: 89 },
      { subject: 'বাংলা ও ইংরেজি', fullMarks: 100, obtained: 85 },
    ],
    totalMarks: 400,
    obtainedMarks: 362,
    percentage: 90.5,
    grade: 'মুমতাজ (অসাধারণ)',
    position: '১ম স্থান',
  },
  {
    id: 'ex-2',
    examName: '২য় সাময়িক পরীক্ষা ১৪৪৮ হিজরি',
    studentId: 'st-103',
    studentName: 'মুহাম্মদ ইয়াসিন আরাফাত',
    roll: 'KT-201',
    department: 'কিতাব বিভাগ',
    className: 'মিযান ও নাহবেমীর',
    date: '২০২৬-১২-২০',
    subjects: [
      { subject: 'মিযানুস সরফ', fullMarks: 100, obtained: 88 },
      { subject: 'নাহবেমীর', fullMarks: 100, obtained: 84 },
      { subject: 'ফিকহ ও তালীমুল ইসলাম', fullMarks: 100, obtained: 91 },
      { subject: 'আরবী সাহিত্য', fullMarks: 100, obtained: 82 },
    ],
    totalMarks: 400,
    obtainedMarks: 345,
    percentage: 86.3,
    grade: 'মুমতাজ (অসাধারণ)',
    position: '২য় স্থান',
  },
];

const INITIAL_ROOMS: HostelRoom[] = [
  {
    id: 'rm-1',
    building: 'দারুল আমান ভবন (২য় তলা)',
    roomNo: 'কক্ষ-২০১',
    wardenName: 'হাফেজ মাওলানা রেজাউল করিম',
    capacity: 12,
    occupied: 10,
    department: 'হিফজ বিভাগ',
  },
  {
    id: 'rm-2',
    building: 'দারুল আমান ভবন (২য় তলা)',
    roomNo: 'কক্ষ-২০২',
    wardenName: 'হাফেজ আব্দুল কাদের',
    capacity: 12,
    occupied: 12,
    department: 'হিফজ বিভাগ',
  },
  {
    id: 'rm-3',
    building: 'দারুল ইলম ভবন (৩য় তলা)',
    roomNo: 'কক্ষ-৩০৪',
    wardenName: 'মুফতি মাহমুদুল হাসান',
    capacity: 10,
    occupied: 8,
    department: 'কিতাব বিভাগ',
  },
  {
    id: 'rm-4',
    building: 'দারুল ইলম ভবন (৩য় তলা)',
    roomNo: 'কক্ষ-৩০৫',
    wardenName: 'মাওলানা যুবায়ের আহমাদ',
    capacity: 10,
    occupied: 7,
    department: 'কিতাব বিভাগ',
  },
];

const INITIAL_MEALS: MealScheduleItem[] = [
  {
    id: 'ml-1',
    mealTime: 'সকাল (নাস্তা)',
    menu: 'ভুনা খিচুড়ি, ডিম ভাজি ও চা',
    totalMeals: 78,
    estimatedCost: 2800,
  },
  {
    id: 'ml-2',
    mealTime: 'দুপুর (খানা)',
    menu: 'সাদা ভাত, রুই মাছের ঝোল, সবজি ও মসুর ডাল',
    totalMeals: 82,
    estimatedCost: 5400,
  },
  {
    id: 'ml-3',
    mealTime: 'রাত (খানা)',
    menu: 'সাদা ভাত, মুরগির মাংস ও পাতলা ডাল',
    totalMeals: 78,
    estimatedCost: 5900,
  },
];

const INITIAL_TEACHERS: MadrasaTeacher[] = [
  {
    id: 'tc-1',
    name: 'মাওলানা আব্দুল্লাহ আল-মামুন',
    designation: 'মুহতামিম (প্রিন্সিপাল)',
    department: 'প্রশাসন ও বোর্ডিং',
    phone: '01711-000111',
    joiningDate: '২০১৯-০১-০১',
    monthlySalary: 32000,
    salaryStatus: 'পরিশোধিত',
  },
  {
    id: 'tc-2',
    name: 'হাফেজ মাওলানা রেজাউল করিম',
    designation: 'প্রধান হিফজ উস্তাদ',
    department: 'হিফজ বিভাগ',
    phone: '01812-334455',
    joiningDate: '২০২০-০৩-১৫',
    monthlySalary: 22000,
    salaryStatus: 'পরিশোধিত',
  },
  {
    id: 'tc-3',
    name: 'মুফতি মাহমুদুল হাসান',
    designation: 'সিনিয়র মুহাদ্দিস',
    department: 'কিতাব বিভাগ',
    phone: '01915-667788',
    joiningDate: '২০২১-০১-১০',
    monthlySalary: 25000,
    salaryStatus: 'বকেয়া',
  },
  {
    id: 'tc-4',
    name: 'ক্বারী মাওলানা ইমরান হোসাইন',
    designation: 'সিনিয়র ক্বারী',
    department: 'নাজেরা বিভাগ',
    phone: '01725-998811',
    joiningDate: '২০২২-০৫-০১',
    monthlySalary: 16000,
    salaryStatus: 'বকেয়া',
  },
];

const INITIAL_NOTICES: MadrasaNotice[] = [
  {
    id: 'nt-1',
    title: 'বার্ষিক ওয়াজ মাহফিল ও পাগড়ি প্রদান অনুষ্ঠান',
    body: 'আগামী ১০ জানুয়ারি ২০২৭ রোজ রবিবার বাদ আসর মাদ্রাসা প্রাঙ্গণে বার্ষিক ওয়াজ মাহফিল ও হাফেজ ছাত্রদের পাগড়ি প্রদান অনুষ্ঠিত হবে। সকল অভিভাবকদের উপস্থিতি কাম্য।',
    audience: 'সকল',
    date: '২০২৬-১২-২৫',
    urgent: true,
  },
  {
    id: 'nt-2',
    title: 'জানুয়ারি মাসের বেতন ও বোর্ডিং ফি পরিশোধের নোটিশ',
    body: 'সকল অভিভাবকদের অবগতির জন্য জানানো যাচ্ছে যে আগামী ১০ তারিখের মধ্যে চলতি মাসের বেতন ও বোর্ডিং ফি অফিসে অথবা বিকাশে জমা দেওয়ার অনুরোধ রইল।',
    audience: 'অভিভাবক',
    date: '২০২৬-১২-২৪',
    urgent: false,
  },
];

const INITIAL_LEAVES: LeaveRequest[] = [
  {
    id: 'lv-1',
    studentName: 'মুহাম্মদ তালহা',
    roll: 'HF-101',
    guardianName: 'হাজী আব্দুর রহিম',
    reason: 'পারিবারিক অনুষ্ঠানে যোগদানের জন্য ২ দিনের ছুটি প্রয়োজন।',
    fromDate: '২০২৬-১২-২৮',
    toDate: '২০২৬-১২-২৯',
    status: 'অপেক্ষমাণ',
  },
  {
    id: 'lv-2',
    studentName: 'আহমাদুল্লাহ সাদিক',
    roll: 'NR-401',
    guardianName: 'মোঃ জহিরুল ইসলাম',
    reason: 'হালকা জ্বরের কারণে ১ দিন বিশ্রাম।',
    fromDate: '২০২৬-১২-২৬',
    toDate: '২০২৬-১২-২৬',
    status: 'অনুমোদিত',
  },
];

interface MadrasaContextType {
  students: MadrasaStudent[];
  hifzRecords: HifzRecord[];
  fees: FeeTransaction[];
  classes: MadrasaClass[];
  attendance: Record<string, AttendanceStatus>;
  exams: ExamResult[];
  hostelRooms: HostelRoom[];
  meals: MealScheduleItem[];
  teachers: MadrasaTeacher[];
  notices: MadrasaNotice[];
  leaveRequests: LeaveRequest[];
  addStudent: (student: Omit<MadrasaStudent, 'id' | 'attendanceRate'>) => void;
  addHifzRecord: (record: Omit<HifzRecord, 'id'>) => void;
  setStudentAttendance: (studentId: string, status: AttendanceStatus) => void;
  markFeePaid: (feeId: string) => void;
  addFeeTransaction: (tx: Omit<FeeTransaction, 'id' | 'receiptNo'>) => void;
  addExamResult: (result: Omit<ExamResult, 'id'>) => void;
  updateMealCount: (mealId: string, delta: number) => void;
  addTeacher: (teacher: Omit<MadrasaTeacher, 'id'>) => void;
  markTeacherPaid: (teacherId: string) => void;
  addNotice: (notice: Omit<MadrasaNotice, 'id'>) => void;
  updateLeaveStatus: (leaveId: string, status: 'অনুমোদিত' | 'প্রত্যাখ্যাত') => void;
  addLeaveRequest: (req: Omit<LeaveRequest, 'id' | 'status'>) => void;
}

const MadrasaContext = createContext<MadrasaContextType | null>(null);
const STORAGE_KEY = 'al_noor_madrasa_state_v2';

export function MadrasaProvider({ children }: { children: React.ReactNode }) {
  const [students, setStudents] = useState<MadrasaStudent[]>(INITIAL_STUDENTS);
  const [hifzRecords, setHifzRecords] = useState<HifzRecord[]>(INITIAL_HIFZ);
  const [fees, setFees] = useState<FeeTransaction[]>(INITIAL_FEES);
  const [classes] = useState<MadrasaClass[]>(INITIAL_CLASSES);
  const [attendance, setAttendance] = useState<Record<string, AttendanceStatus>>({
    'st-101': 'উপস্থিত',
    'st-102': 'উপস্থিত',
    'st-103': 'উপস্থিত',
    'st-104': 'উপস্থিত',
    'st-105': 'ছুটি',
    'st-106': 'উপস্থিত',
  });
  const [exams, setExams] = useState<ExamResult[]>(INITIAL_EXAMS);
  const [hostelRooms] = useState<HostelRoom[]>(INITIAL_ROOMS);
  const [meals, setMeals] = useState<MealScheduleItem[]>(INITIAL_MEALS);
  const [teachers, setTeachers] = useState<MadrasaTeacher[]>(INITIAL_TEACHERS);
  const [notices, setNotices] = useState<MadrasaNotice[]>(INITIAL_NOTICES);
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>(INITIAL_LEAVES);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.students) setStudents(parsed.students);
        if (parsed.hifzRecords) setHifzRecords(parsed.hifzRecords);
        if (parsed.fees) setFees(parsed.fees);
        if (parsed.attendance) setAttendance(parsed.attendance);
        if (parsed.exams) setExams(parsed.exams);
        if (parsed.meals) setMeals(parsed.meals);
        if (parsed.teachers) setTeachers(parsed.teachers);
        if (parsed.notices) setNotices(parsed.notices);
        if (parsed.leaveRequests) setLeaveRequests(parsed.leaveRequests);
      }
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          students,
          hifzRecords,
          fees,
          attendance,
          exams,
          meals,
          teachers,
          notices,
          leaveRequests,
        })
      );
    } catch {
      // Ignore storage errors
    }
  }, [students, hifzRecords, fees, attendance, exams, meals, teachers, notices, leaveRequests, hydrated]);

  const addStudent = (student: Omit<MadrasaStudent, 'id' | 'attendanceRate'>) => {
    const newStudent: MadrasaStudent = {
      ...student,
      id: `st-${Date.now()}`,
      attendanceRate: 100,
    };
    setStudents((prev) => [newStudent, ...prev]);
    setAttendance((prev) => ({ ...prev, [newStudent.id]: 'উপস্থিত' }));
  };

  const addHifzRecord = (record: Omit<HifzRecord, 'id'>) => {
    const newRecord: HifzRecord = { ...record, id: `hz-${Date.now()}` };
    setHifzRecords((prev) => [newRecord, ...prev]);
    setStudents((prev) =>
      prev.map((s) => (s.id === record.studentId ? { ...s, currentPara: record.paraNo } : s))
    );
  };

  const setStudentAttendance = (studentId: string, status: AttendanceStatus) => {
    setAttendance((prev) => ({ ...prev, [studentId]: status }));
  };

  const markFeePaid = (feeId: string) => {
    setFees((prev) => prev.map((f) => (f.id === feeId ? { ...f, status: 'পরিশোধিত' } : f)));
  };

  const addFeeTransaction = (tx: Omit<FeeTransaction, 'id' | 'receiptNo'>) => {
    const nextNum = Math.floor(1000 + Math.random() * 9000);
    const prefix = tx.type === 'যাকাত / সদকা' ? 'DN' : 'MR';
    const newTx: FeeTransaction = {
      ...tx,
      id: `fee-${Date.now()}`,
      receiptNo: `${prefix}-2026-${nextNum}`,
    };
    setFees((prev) => [newTx, ...prev]);
  };

  const addExamResult = (result: Omit<ExamResult, 'id'>) => {
    setExams((prev) => [{ ...result, id: `ex-${Date.now()}` }, ...prev]);
  };

  const updateMealCount = (mealId: string, delta: number) => {
    setMeals((prev) =>
      prev.map((m) =>
        m.id === mealId
          ? {
              ...m,
              totalMeals: Math.max(0, m.totalMeals + delta),
              estimatedCost: Math.max(0, m.estimatedCost + delta * 65),
            }
          : m
      )
    );
  };

  const addTeacher = (teacher: Omit<MadrasaTeacher, 'id'>) => {
    setTeachers((prev) => [{ ...teacher, id: `tc-${Date.now()}` }, ...prev]);
  };

  const markTeacherPaid = (teacherId: string) => {
    setTeachers((prev) =>
      prev.map((t) => (t.id === teacherId ? { ...t, salaryStatus: 'পরিশোধিত' } : t))
    );
  };

  const addNotice = (notice: Omit<MadrasaNotice, 'id'>) => {
    setNotices((prev) => [{ ...notice, id: `nt-${Date.now()}` }, ...prev]);
  };

  const updateLeaveStatus = (leaveId: string, status: 'অনুমোদিত' | 'প্রত্যাখ্যাত') => {
    setLeaveRequests((prev) =>
      prev.map((l) => (l.id === leaveId ? { ...l, status } : l))
    );
  };

  const addLeaveRequest = (req: Omit<LeaveRequest, 'id' | 'status'>) => {
    setLeaveRequests((prev) => [
      { ...req, id: `lv-${Date.now()}`, status: 'অপেক্ষমাণ' },
      ...prev,
    ]);
  };

  return (
    <MadrasaContext.Provider
      value={{
        students,
        hifzRecords,
        fees,
        classes,
        attendance,
        exams,
        hostelRooms,
        meals,
        teachers,
        notices,
        leaveRequests,
        addStudent,
        addHifzRecord,
        setStudentAttendance,
        markFeePaid,
        addFeeTransaction,
        addExamResult,
        updateMealCount,
        addTeacher,
        markTeacherPaid,
        addNotice,
        updateLeaveStatus,
        addLeaveRequest,
      }}
    >
      {children}
    </MadrasaContext.Provider>
  );
}

export function useMadrasa() {
  const ctx = useContext(MadrasaContext);
  if (!ctx) {
    throw new Error('useMadrasa must be used within a MadrasaProvider');
  }
  return ctx;
}
