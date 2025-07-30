import { fillDenverTaxForm } from '../../lib/fillDenverTaxForm';

export async function generateDenverTaxPDF(invoiceData: any) {
  await fillDenverTaxForm(invoiceData);
}
