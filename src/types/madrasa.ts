export type MadrasaRole = 'MUHTAMIM' | 'USTAD' | 'GUARDIAN' | 'STUDENT';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  titleBn: string;
  role: MadrasaRole;
  madrasaId: string;
}

export type Department = 'নূরানী বিভাগ' | 'নাজেরা বিভাগ' | 'হিফজ বিভাগ' | 'কিতাব বিভাগ';

export type ResidenceType = 'আবাসিক' | 'অনাবাসিক' | 'ডে-কেয়ার';

export type StudentStatus = 'সক্রিয়' | 'ছুটিতে' | 'ফারেগ';

export interface MadrasaStudent {
  id: string;
  roll: string;
  name: string;
  fatherName: string;
  guardianPhone: string;
  department: Department;
  className: string;
  residence: ResidenceType;
  roomNo?: string;
  monthlyFee: number;
  admissionDate: string;
  status: StudentStatus;
  currentPara?: number;
  attendanceRate: number;
}

export type HifzGrade = 'মুমতাজ (অসাধারণ)' | 'জায়্যিদ জিদ্দান (খুব ভালো)' | 'জায়্যিদ (ভালো)' | 'মাকবুল (চলনসই)';

export interface HifzRecord {
  id: string;
  studentId: string;
  studentName: string;
  date: string;
  paraNo: number;
  sabaq: string;
  sabqi: string;
  manzil: string;
  mistakes: number;
  grade: HifzGrade;
  ustadNote: string;
}

export type AttendanceStatus = 'উপস্থিত' | 'অনুপস্থিত' | 'ছুটি';

export type FeeType = 'মাসিক বেতন' | 'বোর্ডিং / খানা' | 'ভর্তি ফি' | 'যাকাত / সদকা';
export type PaymentStatus = 'পরিশোধিত' | 'বকেয়া' | 'আংশিক';

export interface FeeTransaction {
  id: string;
  receiptNo: string;
  studentId?: string;
  payerName: string;
  department?: Department;
  type: FeeType;
  month: string;
  amount: number;
  status: PaymentStatus;
  date: string;
  method: 'নগদ' | 'বিকাশ' | 'নগদ অ্যাপ' | 'ব্যাংক';
}

export interface MadrasaClass {
  id: string;
  name: string;
  department: Department;
  ustadName: string;
  ustadTitle: string;
  room: string;
  schedule: string;
  studentCount: number;
  kitabs: string[];
}

// Phase 2: Exams & Printable Marksheet
export interface ExamSubjectMark {
  subject: string;
  fullMarks: number;
  obtained: number;
}

export interface ExamResult {
  id: string;
  examName: string;
  studentId: string;
  studentName: string;
  roll: string;
  department: Department;
  className: string;
  date: string;
  subjects: ExamSubjectMark[];
  totalMarks: number;
  obtainedMarks: number;
  percentage: number;
  grade: HifzGrade;
  position: string;
}

// Phase 2: Hostel & Khana / Meal Management
export interface HostelRoom {
  id: string;
  building: string;
  roomNo: string;
  wardenName: string;
  capacity: number;
  occupied: number;
  department: Department;
}

export interface MealScheduleItem {
  id: string;
  mealTime: 'সকাল (নাস্তা)' | 'দুপুর (খানা)' | 'রাত (খানা)';
  menu: string;
  totalMeals: number;
  estimatedCost: number;
}

// Phase 2: Teachers / Ustads & Payroll
export interface MadrasaTeacher {
  id: string;
  name: string;
  designation: string;
  department: Department | 'প্রশাসন ও বোর্ডিং';
  phone: string;
  joiningDate: string;
  monthlySalary: number;
  salaryStatus: 'পরিশোধিত' | 'বকেয়া';
}

// Phase 2: Notices & Leave Applications
export interface MadrasaNotice {
  id: string;
  title: string;
  body: string;
  audience: 'সকল' | 'অভিভাবক' | 'উস্তাদ' | 'আবাসিক ছাত্র';
  date: string;
  urgent: boolean;
}

export interface LeaveRequest {
  id: string;
  studentName: string;
  roll: string;
  guardianName: string;
  reason: string;
  fromDate: string;
  toDate: string;
  status: 'অপেক্ষমাণ' | 'অনুমোদিত' | 'প্রত্যাখ্যাত';
}
