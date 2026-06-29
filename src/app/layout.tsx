import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Shoaib Ali | Data Scientist & Analyst',
  description:
    'Professional portfolio of Shoaib Ali — Data Scientist, Data Analyst, and ML Engineer specialising in predictive modeling, business intelligence, and data storytelling.',
  keywords: [
    'Data Scientist',
    'Data Analyst',
    'Machine Learning',
    'Power BI',
    'Python',
    'SQL',
    'Portfolio',
  ],
  authors: [{ name: 'Shoaib Ali' }],
  openGraph: {
    title: 'Shoaib Ali | Data Scientist & Analyst',
    description:
      'Turning raw data into strategic insights. Explore my projects, skills, and experience.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#F5F5F5] text-slate-900 font-[family-name:var(--font-inter)]" suppressHydrationWarning>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
