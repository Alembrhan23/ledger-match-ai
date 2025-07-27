import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'LedgerMatch.ai — Effortless Sales Tax Filing for Small Businesses',
  description: 'Upload sales and bank data. Reconcile automatically. Download tax-ready forms. Save hours and thousands in fees.',
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900 font-sans antialiased tracking-tight">
        {/* Sticky header space buffer */}
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-grow mt-16">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
