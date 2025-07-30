import { NextRequest, NextResponse } from 'next/server';
import { createSupabaseServerClient } from '../../../../lib/supabase-server.ts';
import { fillDenverTaxForm } from '../../../../lib/fillDenverTaxForm.ts';
import { randomUUID } from 'crypto';

export async function POST(req: NextRequest) {
  const supabase = await createSupabaseServerClient();

  try {
    const { business_id, reconciliation_id } = await req.json();

    console.log('[🔧] Incoming request:', { business_id, reconciliation_id });

    if (!business_id || !reconciliation_id) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // 1. Fetch reconciliation
    const { data: reconciliation, error: recErr } = await supabase
      .from('reconciliations')
      .select('*')
      .eq('id', reconciliation_id)
      .single();

    if (recErr || !reconciliation) {
      console.error('[❌] Reconciliation not found:', recErr);
      return NextResponse.json({ error: 'Reconciliation not found' }, { status: 404 });
    }

    // 2. Fetch parsed data
    const { data: salesReport, error: salesErr } = await supabase
      .from('sales_reports')
      .select('parsed_data')
      .eq('id', reconciliation.sales_report_id)
      .single();

    const { data: bankStatement, error: bankErr } = await supabase
      .from('bank_statements')
      .select('parsed_data')
      .eq('id', reconciliation.bank_statement_id)
      .single();

    if (salesErr || bankErr || !salesReport?.parsed_data || !bankStatement?.parsed_data) {
      console.error('[❌] Missing parsed data:', { salesErr, bankErr });
      return NextResponse.json({ error: 'Missing or invalid parsed data' }, { status: 400 });
    }

    // 3. Generate PDF
    const pdfBuffer = await fillDenverTaxForm({
      salesData: salesReport.parsed_data,
      bankData: bankStatement.parsed_data,
    });

    // 4. Upload to storage
    const filePath = `tax-returns/${business_id}/${randomUUID()}.pdf`;

    console.log('[🗂️] Uploading to:', filePath);

    const { error: uploadError } = await supabase.storage
      .from('tax-returns')
      .upload(filePath, pdfBuffer, {
        contentType: 'application/pdf',
      });

    if (uploadError) {
      console.error('[❌] Failed to upload PDF:', uploadError);
      return NextResponse.json({ error: 'Failed to upload PDF' }, { status: 500 });
    }

    // 5. Insert metadata
    const { data: insertData, error: insertError } = await supabase
      .from('tax_returns')
      .insert({
        business_id,
        reconciliation_id,
        file_url: filePath,
        created_at: new Date().toISOString(),
      })
      .select('id')
      .single();

    if (insertError) {
      console.error('[❌] Failed to insert into tax_returns:', insertError);
      return NextResponse.json({ error: 'Failed to insert into tax_returns' }, { status: 500 });
    }

    console.log('[✅] Tax return inserted:', insertData.id);
    // console.log('[🧾] salesData:', JSON.stringify(salesReport.parsed_data, null, 2));
// console.log('[🏦] bankData:', JSON.stringify(bankStatement.parsed_data, null, 2));


    return NextResponse.json({ message: '✅ Tax return generated', url: filePath }, { status: 200 });

  } catch (err) {
    console.error('[generate-tax-return] Unexpected error:', err);
    return NextResponse.json({ error: 'Unexpected error' }, { status: 500 });
  }
}