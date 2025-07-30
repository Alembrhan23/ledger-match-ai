'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase-client'
import { useUser } from '@/app/context/UserProvider'
import type { Database } from '@/lib/types/supabase'

type Business = Database['public']['Tables']['businesses']['Row']

export default function DashboardPage() {
  const { sessionUser, profile, loading } = useUser()
  const [businesses, setBusinesses] = useState<Business[]>([])
  const [loadingBusinesses, setLoadingBusinesses] = useState(true)

  useEffect(() => {
    const fetchBusinesses = async () => {
      if (!sessionUser?.id) return
      const { data, error } = await supabase
        .from('businesses')
        .select('*')
        .eq('user_id', sessionUser.id)

      if (error) console.error('Error fetching businesses:', error)
      else setBusinesses(data || [])
      setLoadingBusinesses(false)
    }

    fetchBusinesses()
  }, [sessionUser])

  if (loading || loadingBusinesses) {
    return <p className="p-8 text-gray-700">Loading dashboard...</p>
  }

  return (
    <div className="px-8 py-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-semibold">
          Welcome back, <span className="text-blue-600">{profile?.full_name}</span>!
        </h1>
        <Link
          href="/onboarding/start"
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
        >
          + Add New Business
        </Link>
      </div>

      {businesses.length === 0 ? (
        <p className="text-gray-600 text-lg">
          You don’t have any businesses yet. Click “Add New Business” to get started.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {businesses.map((biz) => (
            <Link
              key={biz.id}
              href={`/dashboard/businesses/${biz.id}`}
              className="border border-gray-200 rounded-lg p-6 bg-white shadow hover:shadow-xl transition-all"
            >
              <h2 className="text-lg font-bold text-gray-800">{biz.name}</h2>
              <p className="text-sm text-gray-500 mt-1">EIN: {biz.ein || 'N/A'}</p>
              <span className="text-blue-600 text-sm mt-3 inline-block font-medium">
                View Details →
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
