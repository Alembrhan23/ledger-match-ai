'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase-client';
import { useRouter, useParams } from 'next/navigation';

export default function OnboardingUploadPage() {
  const router = useRouter();
  const params = useParams();
  const businessId = params?.id as string;

  const bucket = 'files';
  type FileType = 'sales' | 'bank' | 'receipt';

  const [files, setFiles] = useState<Record<FileType, File | null>>({
    sales: null,
    bank: null,
    receipt: null,
  });
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [status, setStatus] = useState<'success' | 'error' | null>(null);

  const handleFileChange = (type: FileType, file: File) => {
    setFiles((prev) => ({ ...prev, [type]: file }));
  };

  const handleUploadAll = async () => {
  setUploading(true);
  setMessage(null);
  setStatus(null);

  let salesReportId: string | null = null;
  let bankStatementId: string | null = null;

  try {
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) throw new Error('You must be logged in.');

    for (const [type, file] of Object.entries(files) as [FileType, File | null][]) {
      if (!file) continue;

      const path = `${type}/${businessId}/${Date.now()}-${file.name}`;
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from(bucket)
        .upload(path, file, { cacheControl: '3600', upsert: false });

      if (uploadError || !uploadData) throw new Error(uploadError.message);

      const uploadedFilePath = uploadData.path;

      const tableMap: Record<FileType, string> = {
        sales: 'sales_reports',
        bank: 'bank_statements',
        receipt: 'receipts',
      };

      const { data: dbInsertData, error: dbInsertError } = await supabase
        .from(tableMap[type])
        .insert({
          business_id: businessId,
          file_url: uploadedFilePath,
          uploaded_at: new Date().toISOString(),
        })
        .select('id')
        .single();

      if (dbInsertError || !dbInsertData) throw new Error(dbInsertError.message);

      if (type === 'sales') salesReportId = dbInsertData.id;
      if (type === 'bank') bankStatementId = dbInsertData.id;

      const { data: signedUrlData, error: signedUrlError } = await supabase.storage
        .from(bucket)
        .createSignedUrl(uploadedFilePath, 300);

      if (signedUrlError || !signedUrlData?.signedUrl)
        throw new Error('Failed to generate signed URL.');

      const apiRoutes: Record<FileType, string> = {
        sales: '/api/parse-sales-report',
        bank: '/api/parse-bank-statement',
        receipt: '/api/parse-receipt',
      };

      const requestBody = {
        fileUrl: signedUrlData.signedUrl,
        salesReportId: type === 'sales' ? dbInsertData.id : undefined,
        bankStatementId: type === 'bank' ? dbInsertData.id : undefined,
        receiptId: type === 'receipt' ? dbInsertData.id : undefined,
      };

      const parseRes = await fetch(apiRoutes[type], {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

    


      if (!parseRes.ok) {
        const errorData = await parseRes.json();
        throw new Error(errorData.error || `Failed to parse ${type}`);
      }
    }

    // ✅ Reconcile only if both files are uploaded
    if (salesReportId && bankStatementId) {
      const reconRes = await fetch('/api/reconcile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ businessId, salesReportId, bankStatementId }),
      });

      if (!reconRes.ok) {
        const error = await reconRes.json();
        throw new Error(`❌ Reconciliation failed: ${error.message}`);
      }
      

      const { reconciliation_id } = await reconRes.json();

//       // ✅ Now trigger tax return generation
//       const taxRes = await fetch('/api/reconcile', {
//   method: 'POST',
//   body: JSON.stringify({ businessId, salesReportId, bankStatementId }),
// });


//       console.log("🧾 businessId:", businessId);
// console.log("🧾 reconciliation_id:", reconciliation_id);

//       if (!taxRes.ok) {
//   let errorMsg = 'Unknown error';
//   try {
//     const error = await taxRes.json();
//     errorMsg = error?.error || error?.message || errorMsg;
//   } catch {
//     // JSON parse error
//   }
//   throw new Error(`Tax return generation failed: ${errorMsg}`);
// }


      // const { url } = await taxRes.json(); // Optional: use the generated PDF URL

      setStatus('success');
      setMessage('✅ Tax return generated successfully! Redirecting...');
      setTimeout(() => router.push(`/dashboard/businesses/${businessId}`), 2000);
      return;
    }

    setStatus('success');
    setMessage('Files uploaded and parsed, but waiting for both to reconcile.');
  } catch (err: any) {
    setStatus('error');
    setMessage(`❌ ${err.message}`);
  } finally {
    setUploading(false);
  }

    
};


  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-white p-8 rounded-lg shadow-md">
        <p className="text-sm text-gray-500 mb-1">Step 2 of 4</p>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Upload Business Files</h1>
        <p className="text-gray-500 mb-6">Sales reports, bank statements, and receipts.</p>

        <div className="space-y-5">
          {(['sales', 'bank', 'receipt'] as FileType[]).map((type) => (
            <div
              key={type}
              className="flex justify-between items-center border border-gray-300 rounded-lg px-4 py-3 shadow-sm"
            >
              <div>
                <p className="text-sm font-medium text-gray-700 capitalize">{type} file</p>
                {files[type] && <p className="text-xs text-gray-500">{files[type]?.name}</p>}
              </div>
              <label className="bg-blue-100 hover:bg-blue-200 text-blue-700 text-xs font-medium py-1 px-3 rounded cursor-pointer">
                Browse
                <input
                  type="file"
                  accept=".pdf,.csv,.jpg,.png"
                  className="hidden"
                  onChange={(e) => e.target.files && handleFileChange(type, e.target.files[0])}
                />
              </label>
            </div>
          ))}
        </div>

        <button
          onClick={handleUploadAll}
          disabled={uploading}
          className={`mt-6 w-full py-3 rounded-md text-white font-semibold transition-all ${
            uploading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {uploading ? 'Uploading...' : 'Upload & Continue'}
        </button>

        {message && (
          <div
            className={`mt-4 text-center text-sm p-3 rounded ${
              status === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}
          >
            {message}
          </div>
        )}
      </div>
    </div>
  );
}
