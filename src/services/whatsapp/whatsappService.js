const axios = require('axios');
const logger = require('../../config/logger');

const sendText = async (to, message) => {
  try {
    await axios.post(
      `https://graph.facebook.com/v20.0/${process.env.WHATSAPP_PHONE_ID}/messages`,
      {
        messaging_product: 'whatsapp',
        to,
        type: 'text',
        text: { body: message }
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
          'Content-Type': 'application/json'
        }
      }
    );
    logger.info(`Sent WhatsApp message to ${to}`);
  } catch (err) {
    logger.error('WhatsApp send error:', err.response?.data || err.message);
  }
};

module.exports = { sendText };