const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const mongoose = require('mongoose');
const { connectDB } = require('../src/config/db');
const logger = require('../src/config/logger');

const webhookRoutes = require('../src/routes/webhook');
const verificationRoutes = require('../src/routes/verification');
const adminRoutes = require('../src/routes/admin');
const errorHandler = require('../src/middleware/errorHandler');

const app = express();

// Security & parsing
app.use(helmet());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Rate limiting for WhatsApp (25/sec per Meta guidelines)
const limiter = rateLimit({
  windowMs: 1000,
  max: 25,
  message: 'Too many requests from WhatsApp'
});
app.use('/webhook', limiter);

// Routes
app.use('/webhook', webhookRoutes);
app.use('/api/verifications', verificationRoutes);
app.use('/api/admin', adminRoutes);

// Error handling
app.use(errorHandler);

// DB
connectDB();

module.exports = app;