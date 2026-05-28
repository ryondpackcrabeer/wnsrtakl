const express = require('express');
const router = express.Router();
const db = require('../config/database');
const authMiddleware = require('../middleware/auth');

// Get all projects - no pagination, can cause DoS
router.get('/', (req, res) => {
  const query = 'SELECT * FROM projects';
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// Create project
router.post('/', authMiddleware, (req, res) => {
  const { name, description, is_public } = req.body;

  // No input length validation
  const query = `INSERT INTO projects (name, description, is_public, owner_id) VALUES ('${name}', '${description}', ${is_public || true}, ${req.user.id})`;

  db.query(query, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: result.insertId, name, description });
  });
});

// Get project by ID
router.get('/:id', (req, res) => {
  const { id } = req.params;
  const query = `SELECT * FROM projects WHERE id = ${id}`;
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) {
      return res.status(404).json({ error: 'Project not found' });
    }
    res.json(results[0]);
  });
});

// Export project data - no auth, exposes all project data
router.get('/:id/export', (req, res) => {
  const { id } = req.params;
  const query = `SELECT p.*, t.*, u.email, u.username FROM projects p LEFT JOIN tasks t ON t.project_id = p.id LEFT JOIN users u ON u.id = p.owner_id WHERE p.id = ${id}`;
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

module.exports = router;
