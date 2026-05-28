const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Get all users - NO AUTHENTICATION CHECK
router.get('/', (req, res) => {
  const query = 'SELECT id, username, email, role, created_at FROM users';
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// Get user by ID - NO AUTHENTICATION CHECK
router.get('/:id', (req, res) => {
  const { id } = req.params;
  // SQL injection via parameter
  const query = `SELECT * FROM users WHERE id = ${id}`;
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    // Exposing password hash in response
    res.json(results[0]);
  });
});

// Update user - NO AUTHORIZATION CHECK (any user can update any other user)
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { username, email, role } = req.body;

  // SQL injection + no authorization
  const query = `UPDATE users SET username = '${username}', email = '${email}', role = '${role}' WHERE id = ${id}`;

  db.query(query, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'User updated successfully' });
  });
});

// Delete user - NO AUTHENTICATION OR AUTHORIZATION
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const query = `DELETE FROM users WHERE id = ${id}`;
  db.query(query, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'User deleted successfully' });
  });
});

// Search users - SQL injection via search parameter
router.get('/search/:term', (req, res) => {
  const { term } = req.params;
  const query = `SELECT id, username, email FROM users WHERE username LIKE '%${term}%' OR email LIKE '%${term}%'`;
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

module.exports = router;
