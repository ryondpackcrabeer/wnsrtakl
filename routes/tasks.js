const express = require('express');
const router = express.Router();
const db = require('../config/database');
const authMiddleware = require('../middleware/auth');

// Get all tasks for authenticated user
router.get('/', authMiddleware, (req, res) => {
  const query = 'SELECT * FROM tasks WHERE user_id = ?';
  db.query(query, [req.user.id], (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.json(results);
  });
});

// Create task - with input validation
router.post('/', authMiddleware, (req, res) => {
  const { title, description, status, priority, due_date } = req.body;

  if (!title || title.length > 255) {
    return res.status(400).json({ error: 'Title is required and must be 255 characters or less' });
  }

  const allowedStatuses = ['pending', 'in_progress', 'completed'];
  const allowedPriorities = ['low', 'medium', 'high'];

  const taskStatus = allowedStatuses.includes(status) ? status : 'pending';
  const taskPriority = allowedPriorities.includes(priority) ? priority : 'medium';

  const query = 'INSERT INTO tasks (title, description, status, priority, due_date, user_id) VALUES (?, ?, ?, ?, ?, ?)';
  db.query(query, [title, description || '', taskStatus, taskPriority, due_date || null, req.user.id], (err, result) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.status(201).json({ id: result.insertId, title, description, status: taskStatus, priority: taskPriority });
  });
});

// Get task by ID - with ownership check
router.get('/:id', authMiddleware, (req, res) => {
  const { id } = req.params;
  const query = 'SELECT * FROM tasks WHERE id = ? AND user_id = ?';
  db.query(query, [id, req.user.id], (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    if (results.length === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.json(results[0]);
  });
});

// Update task - with ownership check
router.put('/:id', authMiddleware, (req, res) => {
  const { id } = req.params;
  const { title, description, status, priority, due_date } = req.body;

  if (!title || title.length > 255) {
    return res.status(400).json({ error: 'Title is required and must be 255 characters or less' });
  }

  const allowedStatuses = ['pending', 'in_progress', 'completed'];
  const allowedPriorities = ['low', 'medium', 'high'];

  const taskStatus = allowedStatuses.includes(status) ? status : 'pending';
  const taskPriority = allowedPriorities.includes(priority) ? priority : 'medium';

  const query = 'UPDATE tasks SET title = ?, description = ?, status = ?, priority = ?, due_date = ? WHERE id = ? AND user_id = ?';
  db.query(query, [title, description || '', taskStatus, taskPriority, due_date || null, id, req.user.id], (err, result) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Task not found or unauthorized' });
    }
    res.json({ message: 'Task updated successfully' });
  });
});

// Delete task - with ownership check
router.delete('/:id', authMiddleware, (req, res) => {
  const { id } = req.params;
  const query = 'DELETE FROM tasks WHERE id = ? AND user_id = ?';
  db.query(query, [id, req.user.id], (err, result) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Task not found or unauthorized' });
    }
    res.json({ message: 'Task deleted successfully' });
  });
});

// Filter tasks - parameterized query with validation
router.get('/filter/:status', authMiddleware, (req, res) => {
  const { status } = req.params;
  const allowedStatuses = ['pending', 'in_progress', 'completed'];
  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({ error: 'Invalid status. Allowed: pending, in_progress, completed' });
  }

  const query = 'SELECT * FROM tasks WHERE user_id = ? AND status = ?';
  db.query(query, [req.user.id, status], (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.json(results);
  });
});

module.exports = router;
