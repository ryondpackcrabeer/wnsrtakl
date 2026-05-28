const express = require('express');
const router = express.Router();
const db = require('../config/database');
const authMiddleware = require('../middleware/auth');

// Get all projects - requires authentication, with pagination
router.get('/', authMiddleware, (req, res) => {
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 20));
  const offset = (page - 1) * limit;

  const query = 'SELECT * FROM projects WHERE is_public = true OR owner_id = ? LIMIT ? OFFSET ?';
  db.query(query, [req.user.id, limit, offset], (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.json(results);
  });
});

// Create project
router.post('/', authMiddleware, (req, res) => {
  const { name, description, is_public } = req.body;

  if (!name || name.length > 100) {
    return res.status(400).json({ error: 'Name is required and must be 100 characters or less' });
  }

  if (description && description.length > 1000) {
    return res.status(400).json({ error: 'Description must be 1000 characters or less' });
  }

  const query = 'INSERT INTO projects (name, description, is_public, owner_id) VALUES (?, ?, ?, ?)';
  db.query(query, [name, description || '', !!is_public, req.user.id], (err, result) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.status(201).json({ id: result.insertId, name, description });
  });
});

// Get project by ID - with access control
router.get('/:id', authMiddleware, (req, res) => {
  const { id } = req.params;
  const query = 'SELECT * FROM projects WHERE id = ? AND (is_public = true OR owner_id = ?)';
  db.query(query, [id, req.user.id], (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    if (results.length === 0) {
      return res.status(404).json({ error: 'Project not found' });
    }
    res.json(results[0]);
  });
});

// Export project data - requires ownership
router.get('/:id/export', authMiddleware, (req, res) => {
  const { id } = req.params;
  const query = 'SELECT p.id, p.name, p.description, p.is_public, t.id as task_id, t.title, t.status FROM projects p LEFT JOIN tasks t ON t.project_id = p.id WHERE p.id = ? AND p.owner_id = ?';
  db.query(query, [id, req.user.id], (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    if (results.length === 0) {
      return res.status(404).json({ error: 'Project not found or unauthorized' });
    }
    res.json(results);
  });
});

module.exports = router;
