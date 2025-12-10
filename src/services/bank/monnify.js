// src/services/bank/monnify.js
const axios = require('axios');
const crypto = require('crypto');

const getAuthHeader = () => {
  const apiKey = process.env.MONNIFY_API_KEY;
  const secret = process.env.MONNIFY_SECRET;
  const token = Buffer.from(`${apiKey}:${secret}`).toString('base64');
  return `Basic ${token}`;
};

exports.verify = async (reference, amount) => {
  try {
    const authRes = await axios.post(
      'https://api.monnify.com/api/v1/auth/login',
      {},
      { headers: { Authorization: getAuthHeader() } }
    );
    const accessToken = authRes.data.responseBody.accessToken;

    const res = await axios.get(
      `https://api.monnify.com/api/v2/transactions/${reference}`,
      { headers: { Authorization: `Bearer ${accessToken}` } }
    );

    const tx = res.data.responseBody;
    const success = tx.amount === amount && tx.paymentStatus === 'PAID';
    return { success, rawResponse: tx };
  } catch (err) {
    return { success: false, error: err.message };
  }
};