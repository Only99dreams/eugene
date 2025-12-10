const jwt = require('jsonwebtoken');

exports.generateAdminToken = (phoneNumber) => {
  return jwt.sign({ phoneNumber }, process.env.ADMIN_JWT_SECRET, { expiresIn: '7d' });
};

exports.verifyAdminToken = (token) => {
  return jwt.verify(token, process.env.ADMIN_JWT_SECRET);
};