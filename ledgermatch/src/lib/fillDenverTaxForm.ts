import { PDFDocument } from 'pdf-lib';

export async function fillDenverTaxForm({
  salesData,
  bankData,
}: {
  salesData: any;
  bankData: any;
}): Promise<Uint8Array> {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/templates/denver_tax_form.pdf`
  );
  const formPdfBytes = new Uint8Array(await res.arrayBuffer());
  const pdfDoc = await PDFDocument.load(formPdfBytes);
  const form = pdfDoc.getForm();

  // 🔍 Helper to safely fill form fields
  const safeSet = (fieldName: string, value: string | number) => {
    try {
      const stringValue = typeof value === 'number' ? value.toFixed(2) : value || '';
      console.log(`[✍️] Setting ${fieldName} = ${stringValue}`);
      form.getTextField(fieldName).setText(stringValue);
    } catch {
      console.warn(`⚠️ Missing PDF field: ${fieldName}`);
    }
  };

  // ========== 🏢 Business Info ==========
  safeSet('Primary Business Name', salesData?.supplierName?.value || 'My Business');
  safeSet('Primary Business Location', salesData?.supplierAddress?.value || '');
  safeSet('Phone Number', salesData?.supplierPhoneNumber?.value || '');
  safeSet('ACCOUNT NUMBER', '000000000006'); // Static or mock
  safeSet('PERIOD END', bankData?.date?.value || '');
  safeSet('Period End Date', bankData?.date?.value || '');
  safeSet('DUE DATE', '');
  safeSet('Title', 'Owner');
  safeSet('Date', new Date().toISOString().split('T')[0]);

  // ========== 💰 Financial Fields ==========
  const grossSales = salesData?.totalAmount?.value || 0;
  const deductions = 0; // Can be computed later
  const netSales = grossSales - deductions;
  const taxOwed = netSales * 0.0515;

  safeSet('Gross Sales & Services', grossSales);
  safeSet('3m', deductions);
  safeSet('4(scheduleA)', netSales);
  safeSet('5e', netSales);
  safeSet('5f', taxOwed);
  safeSet('6(schedule A)', 0);
  safeSet('7', taxOwed);
  safeSet('8', 0);
  safeSet('9', taxOwed);
  safeSet('10a', 0);
  safeSet('10b', 0);
  safeSet('11', taxOwed);

  // ========== ☑️ Amended Checkbox ==========
  try {
    if (salesData?.is_amended) {
      form.getCheckBox('CHECK HERE IF THIS IS AN AMENDED RETURN').check();
    }
  } catch {
    console.warn(`⚠️ Checkbox field not found`);
  }

  // ========== ✅ Finalize ==========
  form.flatten();
  const pdfBytes = await pdfDoc.save();
  return pdfBytes;
}
