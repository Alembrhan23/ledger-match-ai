// app/layout.tsx (or wherever RootLayout is defined)
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';
import { UserProvider } from '@/app/context/UserProvider'; // ✅ import this

export const metadata: Metadata = {
  title: 'LedgerMatch.ai — Effortless Sales Tax Filing for Small Businesses',
  description:
    'Upload sales and bank data. Reconcile automatically. Download tax-ready forms. Save hours and thousands in fees.',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900 font-sans antialiased tracking-tight">
        <UserProvider>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-grow mt-16">{children}</main>
            <Footer />
          </div>
        </UserProvider>
      </body>
    </html>
  );
}
