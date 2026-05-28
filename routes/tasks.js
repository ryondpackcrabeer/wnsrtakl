const express = require('express');
const router = express.Router();
const db = require('../config/database');
const authMiddleware = require('../middleware/auth');

// Get all tasks for authenticated user
router.get('/', authMiddleware, (req, res) => {
  const query = `SELECT * FROM tasks WHERE user_id = ${req.user.id}`;
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// Create task - no input validation
router.post('/', authMiddleware, (req, res) => {
  const { title, description, status, priority, due_date } = req.body;

  // No input validation/sanitization - XSS vulnerable when rendered
  // SQL injection via string interpolation
  const query = `INSERT INTO tasks (title, description, status, priority, due_date, user_id) VALUES ('${title}', '${description}', '${status || 'pending'}', '${priority || 'medium'}', '${due_date}', ${req.user.id})`;

  db.query(query, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: result.insertId, title, description, status, priority });
  });
});

// Get task by ID - IDOR vulnerability (no ownership check)
router.get('/:id', authMiddleware, (req, res) => {
  const { id } = req.params;
  // No check that this task belongs to the requesting user
  const query = `SELECT * FROM tasks WHERE id = ${id}`;
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.json(results[0]);
  });
});

// Update task - IDOR vulnerability
router.put('/:id', authMiddleware, (req, res) => {
  const { id } = req.params;
  const { title, description, status, priority, due_date } = req.body;

  // No ownership verification
  const query = `UPDATE tasks SET title = '${title}', description = '${description}', status = '${status}', priority = '${priority}', due_date = '${due_date}' WHERE id = ${id}`;

  db.query(query, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Task updated successfully' });
  });
});

// Delete task - IDOR vulnerability
router.delete('/:id', authMiddleware, (req, res) => {
  const { id } = req.params;
  // No ownership check
  const query = `DELETE FROM tasks WHERE id = ${id}`;
  db.query(query, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Task deleted successfully' });
  });
});

// Filter tasks - SQL injection
router.get('/filter/:status', authMiddleware, (req, res) => {
  const { status } = req.params;
  const query = `SELECT * FROM tasks WHERE user_id = ${req.user.id} AND status = '${status}'`;
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

module.exports = router;
