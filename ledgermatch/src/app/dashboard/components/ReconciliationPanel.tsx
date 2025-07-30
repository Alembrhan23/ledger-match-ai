'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase-client'

export default function ReconciliationPanel() {
  const [latest, setLatest] = useState<any>(null)

  useEffect(() => {
    const fetchLatest = async () => {
      const { data } = await supabase
        .from('reconciliations')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(1)
        .single()

      setLatest(data)
    }

    fetchLatest()
  }, [])

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-lg font-semibold mb-2">Latest Reconciliation</h2>
      {latest ? (
        <div>
          <p><strong>Status:</strong> {latest.status}</p>
          <p><strong>Matched Total:</strong> ${latest.matched_total}</p>
          <p><strong>Unmatched Total:</strong> ${latest.unmatched_total}</p>
        </div>
      ) : (
        <p>No reconciliation performed yet.</p>
      )}
    </div>
  )
}
