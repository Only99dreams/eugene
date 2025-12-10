// src/services/support/supportService.js
const SupportTicket = require('../../models/SupportTicket');
const whatsappService = require('../whatsapp/whatsappService');

exports.createTicket = async (phoneNumber, issue) => {
  const ticket = await SupportTicket.create({
    userPhoneNumber: phoneNumber,
    issue: issue.substring(0, 500) // prevent abuse
  });
  await whatsappService.sendText('+2348000000000', `🆕 New ticket #${ticket._id} from ${phoneNumber}: ${issue}`);
  return ticket;
};