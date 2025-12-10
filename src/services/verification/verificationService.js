const Verification = require('../../models/Verification');
const SupportTicket = require('../../models/SupportTicket');
const imageDownloader = require('../../utils/imageDownloader');
const ocrService = require('../ocr/ocrService');
const geminiService = require('../ai/geminiService');
const bankAdapter = require('../bank/bankAdapter');
const paymentParser = require('../../utils/paymentParser');
const whatsappService = require('../whatsapp/whatsappService');

exports.processReceiptMessage = async (message, from) => {
  const mediaId = message.image.id;
  const imageBuffer = await imageDownloader.download(mediaId);
  const text = await ocrService.extractTextFromImage(imageBuffer);
  
  const aiResult = await geminiService.analyzeFraud(text);
  const paymentData = paymentParser.extract(text);

  let finalStatus = 'pending';
  let bankResult = { success: false };

  if (aiResult.isFraud && aiResult.confidence > 0.7) {
    finalStatus = 'fraud';
    await whatsappService.sendText(from, '⚠️ Suspicious receipt detected. A support ticket has been created.');
    await SupportTicket.create({ userPhoneNumber: from, issue: 'AI fraud detection triggered', status: 'open' });
  } else if (paymentData.reference && paymentData.amount) {
    bankResult = await bankAdapter.verify(paymentData.reference, paymentData.amount);
    finalStatus = bankResult.success ? 'verified' : 'failed';
    
    const reply = bankResult.success
      ? `✅ Payment verified!\nRef: ${paymentData.reference}\nAmount: ₦${paymentData.amount}`
      : `❌ Could not verify transaction. Please check reference.`;
    await whatsappService.sendText(from, reply);
  } else {
    finalStatus = 'failed';
    await whatsappService.sendText(from, '📄 Could not extract payment details. Please resend a clear receipt.');
  }

  await Verification.create({
    userPhoneNumber: from,
    receiptText: text,
    extractedData: paymentData,
    aiFraudResult: aiResult,
    bankVerification: bankResult,
    status: finalStatus
  });
};