'use client'

import { useState } from 'react'
import MatchingFlow from '../components/MatchingFlow'
import Link from 'next/link'

export default function HomePage() {
  const [dragging, setDragging] = useState(false)
  const [fileName, setFileName] = useState<string | null>(null)

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)

    const file = e.dataTransfer.files[0]
    if (file) {
      setFileName(file.name)
      // TODO: Upload to Supabase
    }
  }

  return (
    <main className="min-h-screen font-sans bg-white text-gray-800">
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-50 to-white text-center pt-28 pb-20 px-6">
        <h1 className="text-5xl font-extrabold text-blue-900 leading-tight mb-4">
          Automate Your Sales Tax Filing
        </h1>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-6">
          Upload your sales data and bank statements — we reconcile them with AI, flag discrepancies, and pre-fill your Denver sales tax return.
        </p>
        <Link
          href="/dashboard"
          className="inline-block bg-blue-700 hover:bg-blue-800 text-white font-semibold px-6 py-3 rounded-lg shadow-lg transition"
        >
          Try It Free — No Credit Card
        </Link>
      </section>

      {/* Drag & Drop Upload Simulation */}
      <section
        onDragOver={(e) => {
          e.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`mt-10 border-4 border-dashed transition-all duration-300 ${
          dragging ? 'border-blue-500 bg-blue-100' : 'border-gray-300 bg-white'
        } rounded-xl max-w-xl mx-auto py-16 px-6 text-center`}
      >
        <p className="text-xl font-semibold text-gray-700">
          📥 Drag & Drop Your Sales Report Here
        </p>
        <p className="text-sm text-gray-500 mt-1">
          CSV, Excel, PDF, or images — we support them all.
        </p>
        {fileName && (
          <p className="mt-4 text-green-600 font-medium">
            ✅ Uploaded: {fileName}
          </p>
        )}
      </section>

      {/* How It Works */}
      <section className="max-w-6xl mx-auto mt-28 px-4 grid md:grid-cols-3 gap-10 text-left">
        {[
          {
            icon: '📤',
            title: 'Upload',
            desc: 'Drop your sales logs, receipts, and bank statements. We support PDF, CSV, Excel, and image formats.',
          },
          {
            icon: '🤖',
            title: 'AI Reconciliation',
            desc: 'We automatically match sales and deposits, flag gaps, and summarize results for you.',
          },
          {
            icon: '📄',
            title: 'Generate Tax Return',
            desc: 'Download a clean, pre-filled Denver tax return. File in minutes — no accountant required.',
          },
        ].map((step, idx) => (
          <div
            key={idx}
            className="bg-gray-50 rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition"
          >
            <h3 className="text-lg font-semibold text-blue-800 mb-2">
              {step.icon} {step.title}
            </h3>
            <p className="text-gray-600 text-sm">{step.desc}</p>
          </div>
        ))}
      </section>

      {/* Matching Flow Visual */}
      <section className="mt-28 px-4">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">How We Work Behind the Scenes</h2>
        <MatchingFlow />
      </section>

      {/* Call-to-Action Footer */}
      <section className="mt-28 bg-blue-700 py-12 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Ready to Ditch the Spreadsheets?</h2>
        <p className="text-md mb-6">Join other Denver businesses saving time and money with automated sales tax filing.</p>
        <Link
          href="/dashboard"
          className="inline-block bg-white text-blue-700 font-semibold px-6 py-3 rounded-lg shadow hover:bg-gray-100"
        >
          Get Started Now
        </Link>
      </section>

      {/* Footer */}
      {/* <footer className="text-center text-sm text-gray-400 py-10">
        © {new Date().getFullYear()} LedgerMatch.ai — All Rights Reserved
      </footer> */}
    </main>
  )
}
