const fs = require('fs');
const path = require('path');
const { fillDenverTaxForm } = require('../lib/fillDenverTaxForm');

async function test() {
  const jsonPath = path.join(process.cwd(), 'sample-invoice.json');
  const invoiceData = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));
  await fillDenverTaxForm(invoiceData);
}

test().catch(console.error);
