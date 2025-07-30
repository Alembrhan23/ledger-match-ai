'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { supabase } from '@/lib/supabase-client';
import type { Database } from '@/lib/types/supabase';

type TaxReturn = Database['public']['Tables']['tax_returns']['Row'];

export default function TaxReturnViewerPage() {
  const { id: businessId } = useParams();
  const [taxReturns, setTaxReturns] = useState<TaxReturn[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!businessId || typeof businessId !== 'string') return;

    const fetchReturns = async () => {
      setLoading(true);
      setError(null);

      const { data, error } = await supabase
        .from('tax_returns')
        .select('*')
        .eq('business_id', businessId)
        .order('period_end', { ascending: false });

      if (error) {
        console.error('❌ Failed to fetch tax returns:', error.message);
        setError('Failed to load tax returns');
      } else {
        setTaxReturns(data || []);
      }

      setLoading(false);
    };

    fetchReturns();
  }, [businessId]);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4 text-blue-700">📁 Denver Sales Tax Returns</h1>

      {loading && <p className="text-gray-500">Loading tax returns...</p>}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && taxReturns.length === 0 && (
        <p className="text-gray-500">No tax returns found for this business.</p>
      )}

      {!loading && !error && taxReturns.length > 0 && (
        <div className="space-y-4">
          {taxReturns.map((ret) => (
            <div
              key={ret.id}
              className="border border-gray-200 rounded-md p-4 bg-white shadow-sm"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-semibold text-blue-600">📅 {ret.month}</p>
                  <p className="text-gray-600 text-sm">Period End: {ret.period_end?.slice(0, 10)}</p>
                  {ret.reconciliation_id && (
                    <p className="text-sm text-gray-500">Reconciliation ID: {ret.reconciliation_id}</p>
                  )}
                </div>

                <a
                  href={ret.storage_url ?? '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition"
                >
                  📄 View PDF
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
