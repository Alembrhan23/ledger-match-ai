'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
// import { supabase } from '@/lib/supabase-client';
import {supabase} from '../../../../lib/supabase-client.ts'
import type { Database } from '../../../../lib/types/supabase.ts';
import Link from 'next/link';

type Business = Database['public']['Tables']['businesses']['Row'];
type TaxReturn = Database['public']['Tables']['tax_returns']['Row'];

export default function BusinessDetailPage() {
  const { id } = useParams();
  const [business, setBusiness] = useState<Business | null>(null);
  const [taxReturns, setTaxReturns] = useState<TaxReturn[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!id || typeof id !== 'string') return;

      // Fetch business info
      const { data: businessData, error: businessError } = await supabase
        .from('businesses')
        .select('*')
        .eq('id', id)
        .single();

      if (businessError) {
        console.error('❌ Failed to fetch business:', businessError);
        setLoading(false);
        return;
      }

      setBusiness(businessData);

      // Fetch tax returns
      const { data: taxReturnData, error: taxError } = await supabase
        .from('tax_returns')
        .select('*')
        .eq('business_id', id)
        .order('period_end', { ascending: false });

      if (taxError) {
        console.error('❌ Failed to fetch tax returns:', taxError);
      } else {
        setTaxReturns(taxReturnData || []);
      }

      setLoading(false);
    };

    fetchData();
  }, [id]);

  if (loading) return <p className="p-8">Loading...</p>;
  if (!business) return <p className="p-8">Business not found.</p>;

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-blue-600">{business.name}</h1>
          <p className="text-gray-500">📄 EIN: {business.ein || 'N/A'} | 📍 {business.city || 'N/A'}</p>
        </div>

        {/* Action Buttons */}
        <div className="space-x-3">
          <Link
            href={`/dashboard/businesses/${business.id}/upload`}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            ➕ Upload Files
          </Link>
          <Link
            href={`/dashboard/businesses/${business.id}/tax-return`}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
          >
            🧮 View Tax Return
          </Link>
          <Link
            href="#"
            className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-900 transition"
          >
            ✏️ Edit Business
          </Link>
        </div>
      </div>

      {/* Info Panels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold text-blue-600 mb-2">📂 Uploaded Files</h2>
          <p>Sales Reports: <span className="font-medium">TBD</span></p>
          <p>Bank Statements: <span className="font-medium">TBD</span></p>
          <p>Receipts: <span className="font-medium">TBD</span></p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold text-green-600 mb-2">📊 Latest Reconciliation</h2>
          <p>Status: <span className="font-medium">TBD</span></p>
          <p>Matched Total: <span className="font-medium">$TBD</span></p>
          <p>Unmatched Total: <span className="font-medium">$TBD</span></p>
        </div>
      </div>

      {/* Tax Returns */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-4 text-blue-700">📁 Filed Tax Returns</h2>

        {taxReturns.length === 0 ? (
          <p className="text-gray-500">No tax returns filed yet.</p>
        ) : (
          <ul className="space-y-2">
            {taxReturns.map((tr) => (
              <li key={tr.id}>
                <a
                  href={tr.storage_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline"
                >
                  🧾 {tr.month} Tax Return
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
