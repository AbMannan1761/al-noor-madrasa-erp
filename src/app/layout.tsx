import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { MadrasaProvider } from '@/context/MadrasaContext';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';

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
    <html lang="bn" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Hind+Siliguri:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-madrasa-950 text-slate-100 font-sans antialiased min-h-screen selection:bg-amber-500/30 selection:text-amber-200">
        <AuthProvider>
          <MadrasaProvider>
            {children}
            <WhatsAppFloat />
          </MadrasaProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
