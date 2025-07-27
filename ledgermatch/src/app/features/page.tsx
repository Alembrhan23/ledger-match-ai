'use client'

import Image from 'next/image'
import Link from 'next/link'

export default function FeaturesPage() {
  return (
    <div className="bg-white text-gray-900">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h1 className="text-4xl font-extrabold mb-4">
          Everything You Need for Effortless Tax Filing
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          LedgerMatch.ai automates reconciliation and tax form generation so you can focus on growing your business.
        </p>
        <Image
          src="/illustrations/tax-documents.svg"
          alt="Tax Automation Illustration"
          width={600}
          height={400}
          className="mx-auto"
        />
      </section>

      {/* Features */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold mb-4">📥 Upload & Auto-Parse</h2>
            <p className="text-gray-600 mb-4">
              Upload sales reports, bank statements, or receipts. We extract and structure the data automatically.
            </p>
            <Image src="/dashboard/upload-preview.png" alt="Upload Preview" width={600} height={400} className="rounded shadow" />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-4">🧾 Reconcile with Confidence</h2>
            <p className="text-gray-600 mb-4">
              Instantly match income and deposits. Our AI flags mismatches and generates tax-ready summaries.
            </p>
            <Image src="/dashboard/reconciliation-preview.png" alt="Reconciliation Preview" width={600} height={400} className="rounded shadow" />
          </div>
        </div>
      </section>

      {/* Video Demo */}
      <section className="max-w-5xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold mb-6">🎥 Watch a 1-Minute Demo</h2>
        <div className="relative pb-[56.25%] h-0 mb-8">
          <iframe
            className="absolute top-0 left-0 w-full h-full rounded-lg shadow-lg"
            src="https://www.youtube.com/embed/dQw4w9WgXcQ" // Replace with your actual demo video
            title="LedgerMatch Demo"
            frameBorder="0"
            allow="autoplay; encrypted-media"
            allowFullScreen
          ></iframe>
        </div>
        <Link
          href="/signup"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-md font-semibold shadow hover:bg-blue-700 transition"
        >
          Get Started Free
        </Link>
      </section>

      {/* Testimonials */}
      <section className="bg-gray-100 py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12">💬 What Our Users Say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "LedgerMatch saved us hours every month and over $2,000 in accounting fees.",
                name: "Sarah L.",
                role: "Founder, NatureSip"
              },
              {
                quote: "The reconciliation dashboard is beautiful and clear. I never touch Excel anymore.",
                name: "James K.",
                role: "Co-Founder, Bolt Coffee"
              },
              {
                quote: "We filed Denver taxes in 2 clicks. This is a game changer.",
                name: "Maria T.",
                role: "Owner, Thrive Books"
              }
            ].map(({ quote, name, role }) => (
              <div key={name} className="bg-white p-6 rounded shadow">
                <p className="italic text-gray-700 mb-4">“{quote}”</p>
                <p className="font-semibold text-gray-900">{name}</p>
                <p className="text-sm text-gray-500">{role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
