import type { Metadata } from 'next';
import { Amiri, Hind_Siliguri, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { MadrasaProvider } from '@/context/MadrasaContext';

const hindSiliguri = Hind_Siliguri({
  subsets: ['bengali', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-hind-siliguri',
});

const amiri = Amiri({
  subsets: ['arabic', 'latin'],
  weight: ['400', '700'],
  variable: '--font-amiri',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
});

export const metadata: Metadata = {
  title: 'আন-নূর মাদ্রাসা ম্যানেজমেন্ট | Al-Noor Madrasa ERP',
  description:
    'আধুনিক ও ইসলামিক পরিবেশে সম্পূর্ণ মাদ্রাসা ম্যানেজমেন্ট সফটওয়্যার — তালেবে ইলম, হিফজ সবক ট্র্যাকার, হাজিরা, বেতন ও কিতাব ব্যবস্থাপনা।',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="bn"
      className={`dark ${hindSiliguri.variable} ${amiri.variable} ${jakarta.variable}`}
    >
      <body className="bg-madrasa-950 text-slate-100 font-sans antialiased min-h-screen selection:bg-amber-500/30 selection:text-amber-200">
        <AuthProvider>
          <MadrasaProvider>{children}</MadrasaProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
