import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { fillDenverTaxForm } from '../../../../lib/fillDenverTaxForm.ts';

export async function GET() {
  const jsonPath = path.join(process.cwd(), 'sample-invoice.json');
  const invoiceData = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));

  await fillDenverTaxForm(invoiceData);

  return NextResponse.json({ message: '✅ Denver Sales Tax PDF generated!' });
}
