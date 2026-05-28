const express = require('express');
const router = express.Router();
const db = require('../config/database');
const authMiddleware = require('../middleware/auth');

// Admin-only middleware
const adminOnly = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden: admin access required' });
  }
  next();
};

// Stats endpoint - requires admin authentication
router.get('/stats', authMiddleware, adminOnly, (req, res) => {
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
    .catch(() => res.status(500).json({ error: 'Database error' }));
});

module.exports = router;
