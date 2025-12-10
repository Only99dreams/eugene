// src/utils/paymentParser.js
// Very basic parser – enhance with regex/NLP as needed
exports.extract = (text) => {
  const lines = text.split('\n').map(l => l.trim()).filter(l => l);

  let amount = null;
  let reference = null;
  let bank = null;

  // Amount (look for ₦ or NGN)
  const amountMatch = text.match(/(?:total|amount|paid).*(?:₦|NGN)?\s*([0-9,]+\.?[0-9]*)/i);
  if (amountMatch) {
    amount = parseFloat(amountMatch[1].replace(/,/g, ''));
  }

  // Reference (alphanumeric, 6+ chars)
  const refMatch = text.match(/(?:ref|reference|trans|tx)\s*[:\-]?\s*([A-Za-z0-9]{6,20})/i);
  if (refMatch) {
    reference = refMatch[1].toUpperCase();
  }

  // Bank (simple keyword match)
  const bankKeywords = {
    'access': 'Access Bank',
    'zenith': 'Zenith Bank',
    'gtb': 'GTBank',
    'first': 'First Bank',
    'uba': 'UBA',
    'kuda': 'Kuda',
    'opal': 'Opay',
    'monnify': 'Monnify',
    'paystack': 'Paystack'
  };
  for (const [key, name] of Object.entries(bankKeywords)) {
    if (text.toLowerCase().includes(key)) {
      bank = name;
      break;
    }
  }

  return { amount, reference, bank, rawText: text };
};