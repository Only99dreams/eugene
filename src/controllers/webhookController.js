const logger = require('../config/logger');
const whatsappService = require('../services/whatsapp/whatsappService');
const verificationService = require('../services/verification/verificationService');

exports.verifyWebhook = (req, res) => {
  const { 'hub.mode': mode, 'hub.verify_token': token, 'hub.challenge': challenge } = req.query;
  if (mode === 'subscribe' && token === process.env.VERIFY_TOKEN) {
    logger.info('Webhook verified');
    return res.status(200).send(challenge);
  }
  logger.warn('Webhook verification failed');
  res.status(403).send('Forbidden');
};

exports.handleIncomingMessage = async (req, res) => {
  const body = req.body;
  if (!body.object || body.object !== 'whatsapp_business_account') {
    return res.sendStatus(404);
  }

  const entry = body.entry?.[0];
  const changes = entry?.changes?.[0];
  const value = changes?.value;
  const message = value?.messages?.[0];

  if (!message) return res.sendStatus(200);

  const from = message.from;
  const messageId = message.id;

  // Acknowledge immediately
  res.sendStatus(200);

  try {
    if (message.type === 'image') {
      await whatsappService.sendText(from, '📄 Processing your receipt...');
      await verificationService.processReceiptMessage(message, from);
    } else if (message.type === 'text') {
      const text = message.text.body.toLowerCase();
      if (text.includes('complaint') || text.includes('issue')) {
        await require('../services/support/supportService').createTicket(from, text);
        await whatsappService.sendText(from, '🎫 Support ticket created. We’ll contact you soon.');
      }
    }
  } catch (err) {
    logger.error('Webhook processing error:', err);
    whatsappService.sendText(from, '❌ Error processing your request. Support notified.');
  }
};