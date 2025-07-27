'use client'

import Link from 'next/link'

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-white py-24 px-6 text-center">
      <h1 className="text-4xl font-bold mb-4 text-gray-900">Welcome to Your Tax Dashboard</h1>
      <p className="text-gray-600 mb-8">Upload documents, view reconciliations, and download your Denver tax return.</p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link href="/onboarding/upload" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded shadow">
          Upload Documents
        </Link>
        <Link href="/dashboard/reconciliation" className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded shadow">
          View Reconciliation
        </Link>
        <Link href="/dashboard/tax-returns" className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded shadow">
          Tax Returns
        </Link>
      </div>
    </main>
  )
}
