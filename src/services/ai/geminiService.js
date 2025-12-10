const fetch = require('node-fetch');

exports.analyzeFraud = async (receiptText) => {
  const prompt = `
Analyze this receipt for fraud indicators (altered amounts, fake vendor, mismatched totals, etc.):
"${receiptText}"

Respond ONLY with valid JSON:
{
  "isFraud": boolean,
  "confidence": number,
  "reasons": string[]
}
`;

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent?key=${process.env.GEMINI_API_KEY}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      })
    }
  );

  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
  if (!text) throw new Error('Gemini returned no content');

  // Clean and parse (Gemini sometimes wraps in ```json)
  const jsonMatch = text.match(/```json\s*({[\s\S]*})\s*```/) || text.match(/({[\s\S]*})/);
  if (!jsonMatch) throw new Error('Invalid Gemini response format');
  return JSON.parse(jsonMatch[1]);
};