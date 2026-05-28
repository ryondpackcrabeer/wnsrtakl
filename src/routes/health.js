const express = require('express');
const fs = require('fs');
const config = require('../config');
const logger = require('../utils/logger');

const router = express.Router();

router.get('/', (req, res) => {
  const health = {
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  };

  try {
    fs.accessSync(config.dataDir, fs.constants.W_OK);
    health.dataDir = 'writable';
  } catch (err) {
    health.status = 'degraded';
    health.dataDir = 'not writable';
    logger.warn(`Data directory not writable: ${err.message}`);
  }

  res.json(health);
});

module.exports = router;
