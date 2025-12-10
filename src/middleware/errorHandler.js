// src/middleware/errorHandler.js
const logger = require('../config/logger');

const errorHandler = (err, req, res, next) => {
  logger.error(`Unhandled error: ${err.stack || err.message}`);

  res.status(500).json({
    success: false,
    message: 'Internal server error',
    ...(process.env.NODE_ENV === 'development' ? { error: err.message } : {})
  });
};

module.exports = errorHandler;