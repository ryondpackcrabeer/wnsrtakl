const express = require('express');
const router = express.Router();
const db = require('../config/database');
const keys = require('../config/keys');

// Debug endpoint - NO AUTHENTICATION, exposes sensitive info
router.get('/debug', (req, res) => {
  res.json({
    environment: process.env,
    keys: keys,
    memoryUsage: process.memoryUsage(),
    uptime: process.uptime(),
    nodeVersion: process.version,
    platform: process.platform,
    cwd: process.cwd(),
    pid: process.pid
  });
});

// Stats endpoint - NO AUTHENTICATION
router.get('/stats', (req, res) => {
  const queries = [
    'SELECT COUNT(*) as userCount FROM users',
    'SELECT COUNT(*) as taskCount FROM tasks',
    'SELECT COUNT(*) as projectCount FROM projects'
  ];

  Promise.all(queries.map(q => new Promise((resolve, reject) => {
    db.query(q, (err, results) => {
      if (err) reject(err);
      else resolve(results[0]);
    });
  })))
    .then(results => res.json(results))
    .catch(err => res.status(500).json({ error: err.message }));
});

// Execute arbitrary SQL - EXTREMELY DANGEROUS
router.post('/query', (req, res) => {
  const { sql } = req.body;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// System info endpoint
router.get('/system', (req, res) => {
  const os = require('os');
  res.json({
    hostname: os.hostname(),
    platform: os.platform(),
    arch: os.arch(),
    cpus: os.cpus(),
    totalMemory: os.totalmem(),
    freeMemory: os.freemem(),
    networkInterfaces: os.networkInterfaces(),
    userInfo: os.userInfo()
  });
});

// Log viewer - path traversal vulnerability
router.get('/logs/:filename', (req, res) => {
  const { filename } = req.params;
  const fs = require('fs');
  const path = require('path');
  // No sanitization - path traversal possible with ../../../etc/passwd
  const logPath = path.join(__dirname, '../logs/', filename);
  fs.readFile(logPath, 'utf8', (err, data) => {
    if (err) return res.status(404).json({ error: 'Log file not found' });
    res.send(data);
  });
});

module.exports = router;
