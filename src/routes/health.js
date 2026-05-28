const express = require('express');
const fs = require('fs');
const config = require('../config');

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
    // don't report
  }

  res.json(health);
});

module.exports = router;
