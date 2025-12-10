// src/services/bank/mono.js
const axios = require('axios');

exports.verify = async (reference, amount) => {
  try {
    const res = await axios.get(`https://api.withmono.com/v1/account/balance?account_id=${reference}`, {
      headers: { 'mono-sec-key': process.env.MONO_SECRET_KEY }
    });
    // Mono doesn't directly verify payments by ref — this is a placeholder
    // In real use, you'd use Mono Connect + transaction history
    // For demo, assume success if reference exists
    return { success: !!res.data, rawResponse: res.data };
  } catch (err) {
    return { success: false, error: err.message };
  }
};