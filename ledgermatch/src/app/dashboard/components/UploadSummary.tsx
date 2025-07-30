'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase-client'

export default function UploadSummary() {
  const [counts, setCounts] = useState({ sales: 0, bank: 0, receipt: 0 })

  useEffect(() => {
    const fetchCounts = async () => {
      const [sales, bank, receipt] = await Promise.all([
        supabase.from('sales_reports').select('*', { count: 'exact' }),
        supabase.from('bank_statements').select('*', { count: 'exact' }),
        supabase.from('receipts').select('*', { count: 'exact' }),
      ])
      setCounts({
        sales: sales.count || 0,
        bank: bank.count || 0,
        receipt: receipt.count || 0,
      })
    }

    fetchCounts()
  }, [])

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-lg font-semibold mb-2">Uploaded Files</h2>
      <ul className="space-y-1 text-gray-700">
        <li>Sales Reports: {counts.sales}</li>
        <li>Bank Statements: {counts.bank}</li>
        <li>Receipts: {counts.receipt}</li>
      </ul>
    </div>
  )
}
