'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase-client'
import Link from 'next/link'

export default function BusinessPanel() {
  const [business, setBusiness] = useState<any>(null)

  useEffect(() => {
    const fetchBusiness = async () => {
      const { data, error } = await supabase.from('businesses').select('*').limit(1).single()
      if (!error) setBusiness(data)
    }
    fetchBusiness()
  }, [])

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-lg font-semibold mb-2">Business Overview</h2>
      {business ? (
        <div>
         <Link href={`/dashboard/businesses/${business.id}`}>
  <div className="hover:shadow-lg p-4 border rounded-lg">
    <h3 className="text-lg font-semibold">{business.name}</h3>
    <p className="text-sm text-gray-600">EIN: {business.ein}</p>
  </div>
</Link>

        </div>
      ) : (
        <p>No business found. <a href="/onboarding/business" className="text-blue-600 underline">Add your business</a></p>
      )}
    </div>
  )
}
