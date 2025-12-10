// src/utils/imageDownloader.js
const axios = require('axios');
const logger = require('../config/logger');

exports.download = async (mediaId) => {
  try {
    // Step 1: Get media URL
    const metaRes = await axios.get(
      `https://graph.facebook.com/v20.0/${mediaId}`,
      {
        headers: { Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}` }
      }
    );

    const mediaUrl = metaRes.data.url;
    if (!mediaUrl) throw new Error('Media URL not found');

    // Step 2: Download image
    const imageRes = await axios.get(mediaUrl, {
      headers: { Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}` },
      responseType: 'arraybuffer'
    });

    logger.info(`📥 Downloaded image: ${mediaId}`);
    return imageRes.data; // Buffer
  } catch (err) {
    logger.error('Image download error:', err.message);
    throw new Error('Failed to download receipt image');
  }
};