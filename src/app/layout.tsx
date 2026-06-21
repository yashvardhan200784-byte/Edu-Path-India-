import type { Metadata } from 'next';
import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const metadata: Metadata = {
  title: 'EduPath India - Structured Learning Roadmaps',
  description: 'Helping Indian engineering students, GATE aspirants, and technical learners discover structured, month-by-month learning roadmaps and premium curated resources.',
  keywords: ['GATE CSE 2027', 'GATE Computer Science', 'Learning Roadmaps', 'Engineering India', 'Data Structures & Algorithms', 'DBMS Roadmap', 'Computer Networks Roadmap'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full scroll-smooth dark">
      <body className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 antialiased selection:bg-indigo-500/30">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
