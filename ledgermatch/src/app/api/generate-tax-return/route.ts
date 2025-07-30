import { NextRequest, NextResponse } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase-server';
import { fillDenverTaxForm } from '@/lib/fillDenverTaxForm';

export async function POST(req: NextRequest) {
  const { businessId } = await req.json();
  const supabase = await createSupabaseServerClient();

  // 1. Get Business Info
  const { data: business, error: businessError } = await supabase
    .from('businesses')
    .select('*')
    .eq('id', businessId)
    .single();

  if (businessError || !business) {
    return NextResponse.json({ error: 'Business not found' }, { status: 404 });
  }

  // 2. Get Latest Reconciliation
  const { data: reconciliation, error: recError } = await supabase
    .from('reconciliations')
    .select('*')
    .eq('business_id', businessId)
    .order('created_at', { ascending: false })
    .limit(1)
    .single();

  if (recError || !reconciliation) {
    return NextResponse.json({ error: 'No reconciliation found' }, { status: 404 });
  }

  // 3. Assemble Invoice Object
  const invoice = {
    supplierName: { value: business.name },
    supplierAddress: { value: business.address || 'Unknown' },
    supplierPhoneNumber: { value: business.phone || '' },
    date: { value: reconciliation.created_at.slice(0, 10) },
    totalAmount: { value: reconciliation.cash_reported },
    lineItems: [
      {
        description: 'Cash Found in Bank',
        totalAmount: reconciliation.cash_found,
      },
      {
        description: 'Cash Declared in Sales Report',
        totalAmount: reconciliation.cash_reported,
      },
      {
        description: 'Gap (Over/Under)',
        totalAmount: reconciliation.gap,
      },
    ],
  };

  // 4. Fill PDF and Upload to Storage
  const pdfBytes = await fillDenverTaxForm(invoice, { returnBuffer: true });
  const period = reconciliation.created_at.slice(0, 7); // YYYY-MM
  const filename = `tax-returns/${businessId}/${period}.pdf`;

  const { error: uploadError } = await supabase.storage
    .from('tax-returns')
    .upload(filename, pdfBytes, {
      contentType: 'application/pdf',
      upsert: true,
    });

  if (uploadError) {
    return NextResponse.json({ error: 'Failed to upload tax return PDF' }, { status: 500 });
  }

  // 5. Record in tax_returns table
  const { data: urlData } = supabase.storage
    .from('tax-returns')
    .getPublicUrl(filename);

  const { error: insertError } = await supabase.from('tax_returns').insert({
    business_id: businessId,
    period_end: reconciliation.created_at,
    month: period,
    storage_url: urlData.publicUrl,
  });

  if (insertError) {
    return NextResponse.json({ error: 'Failed to save tax return record' }, { status: 500 });
  }

  return NextResponse.json({
    message: '✅ Denver Sales Tax PDF generated!',
    url: urlData.publicUrl,
  });
}
