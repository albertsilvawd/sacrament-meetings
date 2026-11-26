import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://sacrament-meetings-nu-rouge.vercel.app'),
  title: {
    default: 'Nunez Ward | Sacrament Meeting Planner',
    template: '%s | Nunez Ward Sacrament Meetings',
  },
  description: 'Plan, review, and print sacrament meeting programs for the Nunez Ward.',
  openGraph: {
    title: 'Nunez Ward Sacrament Meeting Planner',
    description: 'View and print sacrament meeting programs for the Nunez Ward.',
    siteName: 'Nunez Ward Sacrament Meetings',
    type: 'website',
  },
};

export const dynamic = 'force-dynamic';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} flex min-h-screen flex-col bg-gray-50 text-gray-900`}>
        <Header />
        <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8">{children}</main>
        <Footer />
      </body>
    </html>
  );
}