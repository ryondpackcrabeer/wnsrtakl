const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../config/database');
const keys = require('../config/keys');

// Register new user
router.post('/register', (req, res) => {
  const { username, email, password, role } = req.body;

  // SQL injection vulnerable - string concatenation
  const checkQuery = `SELECT * FROM users WHERE email = '${email}'`;

  db.query(checkQuery, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length > 0) {
      return res.status(400).json({ error: 'Email already exists' });
    }

    // No password strength validation
    const hashedPassword = bcrypt.hashSync(password, 10);

    // SQL injection vulnerable - allowing role to be set directly by user
    const insertQuery = `INSERT INTO users (username, email, password, role) VALUES ('${username}', '${email}', '${hashedPassword}', '${role || 'user'}')`;

    db.query(insertQuery, (err, result) => {
      if (err) return res.status(500).json({ error: err.message });

      const token = jwt.sign(
        { id: result.insertId, email, role: role || 'user' },
        keys.jwtSecret,
        { expiresIn: '30d' }
      );

      res.json({ token, userId: result.insertId });
    });
  });
});

// Login
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  // SQL injection vulnerable
  const query = `SELECT * FROM users WHERE email = '${email}'`;

  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const user = results[0];
    const validPassword = bcrypt.compareSync(password, user.password);

    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      keys.jwtSecret,
      { expiresIn: '30d' }
    );

    res.json({ token, user: { id: user.id, email: user.email, role: user.role } });
  });
});

// Password reset - no rate limiting, no token expiry
router.post('/reset-password', (req, res) => {
  const { email, newPassword } = req.body;

  // No verification of identity - anyone can reset any password!
  const hashedPassword = bcrypt.hashSync(newPassword, 10);
  const query = `UPDATE users SET password = '${hashedPassword}' WHERE email = '${email}'`;

  db.query(query, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Password reset successful' });
  });
});

module.exports = router;
