// ✅ /app/api/reconcile/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase-server';

export async function POST(req: NextRequest) {
  const supabase = await createSupabaseServerClient();
  const { businessId, salesReportId, bankStatementId } = await req.json();

  if (!businessId || !salesReportId || !bankStatementId) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }

  const { data: sales, error: salesError } = await supabase
    .from('sales_reports')
    .select('parsed_data')
    .eq('id', salesReportId)
    .single();
  if (salesError || !sales?.parsed_data) {
    return NextResponse.json({ error: 'Sales report not found or invalid' }, { status: 404 });
  }

  const { data: bank, error: bankError } = await supabase
    .from('bank_statements')
    .select('parsed_data')
    .eq('id', bankStatementId)
    .single();
  if (bankError || !bank?.parsed_data) {
    return NextResponse.json({ error: 'Bank statement not found or invalid' }, { status: 404 });
  }

  const cashReported = sales.parsed_data.total_sales || 0;
  const cashFound = bank.parsed_data.total_deposits || 0;
  const gap = cashReported - cashFound;

  const { data: insertedReconciliation, error: insertError } = await supabase
    .from('reconciliations')
    .insert({
      business_id: businessId,
      sales_report_id: salesReportId,
      bank_statement_id: bankStatementId,
      cash_reported: cashReported,
      cash_found: cashFound,
      gap,
      insights: `Cash gap is ${gap >= 0 ? '+' : ''}${gap.toFixed(2)}`
    })
    .select()
    .single();

  if (insertError) {
    return NextResponse.json({ error: 'Failed to store reconciliation' }, { status: 500 });
  }

  const host = req.headers.get('host');
  const protocol = host?.includes('localhost') ? 'http' : 'https';
  const baseUrl = `${protocol}://${host}`;

  const generateRes = await fetch(
    `${baseUrl}/api/reconcile/generate-tax-return`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        business_id: businessId,
        reconciliation_id: insertedReconciliation.id,
      })
    }
  );

  if (!generateRes.ok) {
    let errorMessage = 'Unknown error';
    try {
      const error = await generateRes.json();
      errorMessage = error?.error || error?.message || errorMessage;
    } catch (e) {
      console.error("❌ Failed to parse tax return error:", e);
    }

    return NextResponse.json({
      message: 'Reconciled, but failed to generate tax return',
      reconciliation: insertedReconciliation,
      tax_return_error: errorMessage,
    }, { status: 207 });
  }

  const taxReturn = await generateRes.json();
  return NextResponse.json({
    message: '✅ Reconciliation and Tax Return completed',
    reconciliation: insertedReconciliation,
    tax_return: taxReturn,
  });
}
