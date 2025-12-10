// src/services/bank/onepipe.js
const axios = require('axios');

exports.verify = async (reference, amount) => {
  try {
    const res = await axios.get(
      `https://api.onepipe.io/v2/transactions/${reference}`,
      {
        headers: { 'Authorization': `Bearer ${process.env.ONEPIPE_API_KEY}` }
      }
    );
    const tx = res.data;
    const success = tx.amount == amount && tx.status === 'success';
    return { success, rawResponse: tx };
  } catch (err) {
    return { success: false, error: err.message };
  }
};