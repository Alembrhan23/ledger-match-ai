'use client'

import { useRouter } from 'next/navigation'

export default function QuickActions() {
  const router = useRouter()

  return (
    <div className="p-6 bg-white rounded shadow space-y-4">
      <h2 className="text-lg font-semibold">Quick Actions</h2>
      <button onClick={() => router.push('/onboarding/upload')} className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Upload Files</button>
      <button onClick={() => router.push('/tax-returns')} className="w-full bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">View Tax Return</button>
      <button onClick={() => router.push('/onboarding/business-info')} className="w-full bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-900">Manage Business</button>
    </div>
  )
}
