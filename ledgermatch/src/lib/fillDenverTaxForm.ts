import { PDFDocument } from 'pdf-lib';

export async function fillDenverTaxForm(
  {
    salesData,
    bankData,
  }: {
    salesData: any;
    bankData: any;
  },
  opts = { returnBuffer: false }
): Promise<Uint8Array> {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/templates/denver_tax_form.pdf`
  );
  const formPdfBytes = new Uint8Array(await res.arrayBuffer());
  const pdfDoc = await PDFDocument.load(formPdfBytes);
  const form = pdfDoc.getForm();

  const safeSet = (fieldName: string, value: string) => {
    try {
      form.getTextField(fieldName).setText(value);
    } catch {
      console.warn(`⚠️ Missing PDF field: ${fieldName}`);
    }
  };

  // Fill only real fields you've listed
  safeSet('Primary Business Name', salesData?.business_name || '');
  safeSet('Primary Business Location', salesData?.business_address || '');
  safeSet('Phone Number', salesData?.business_phone || '');
  safeSet('Period End Date', salesData?.period_end || '');
  safeSet('ACCOUNT NUMBER', salesData?.account_number || '');
  safeSet('PHONE NUMBER', salesData?.business_phone || '');
  safeSet('PERIOD END', salesData?.period_end || '');
  safeSet('DUE DATE', salesData?.due_date || '');

  // Optional checkbox
  try {
    if (salesData?.is_amended) {
      form.getCheckBox('CHECK HERE IF THIS IS AN AMENDED RETURN').check();
    }
  } catch {
    console.warn(`⚠️ Missing checkbox: AMENDED RETURN`);
  }

  return await pdfDoc.save();
}
