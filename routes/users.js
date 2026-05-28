const express = require('express');
const router = express.Router();
const db = require('../config/database');
const authMiddleware = require('../middleware/auth');

// Get all users - requires authentication
router.get('/', authMiddleware, (req, res) => {
  const query = 'SELECT id, username, email, role, created_at FROM users';
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.json(results);
  });
});

// Get user by ID - requires authentication
router.get('/:id', authMiddleware, (req, res) => {
  const { id } = req.params;
  const query = 'SELECT id, username, email, role, created_at FROM users WHERE id = ?';
  db.query(query, [id], (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    if (results.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(results[0]);
  });
});

// Update user - requires authentication and authorization
router.put('/:id', authMiddleware, (req, res) => {
  const { id } = req.params;

  if (req.user.id !== parseInt(id) && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden: can only update your own profile' });
  }

  const { username, email } = req.body;

  if (!username || !email) {
    return res.status(400).json({ error: 'Username and email are required' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Invalid email format' });
  }

  const query = 'UPDATE users SET username = ?, email = ? WHERE id = ?';
  db.query(query, [username, email, id], (err) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.json({ message: 'User updated successfully' });
  });
});

// Delete user - requires admin role
router.delete('/:id', authMiddleware, (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden: admin access required' });
  }

  const { id } = req.params;
  const query = 'DELETE FROM users WHERE id = ?';
  db.query(query, [id], (err) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.json({ message: 'User deleted successfully' });
  });
});

// Search users - requires authentication, parameterized query
router.get('/search/:term', authMiddleware, (req, res) => {
  const { term } = req.params;
  const query = 'SELECT id, username, email FROM users WHERE username LIKE ? OR email LIKE ?';
  const searchTerm = `%${term}%`;
  db.query(query, [searchTerm, searchTerm], (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.json(results);
  });
});

module.exports = router;
