const express = require('express');
const taskService = require('../services/taskService');
const { validateBody, validateId } = require('../middleware/validateRequest');

const router = express.Router();

router.get('/', (req, res) => {
  const filters = {
    status: req.query.status,
    priority: req.query.priority,
    projectId: req.query.projectId,
  };
  const tasks = taskService.getAllTasks(filters);
  res.json({ tasks });
});

router.get('/stats', (req, res) => {
  const stats = taskService.getTaskStats();
  res.json({ stats });
});

router.get('/:id', validateId, (req, res) => {
  const task = taskService.getTaskById(req.params.id);
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }
  res.json({ task });
});

router.post('/', validateBody(['title']), (req, res) => {
  const result = taskService.createTask(req.body);
  if (result.error) {
    return res.status(400).json({ errors: result.error });
  }
  res.status(201).json({ task: result.task });
});

router.put('/:id', validateId, (req, res) => {
  const result = taskService.updateTask(req.params.id, req.body);
  if (result.error) {
    return res.status(404).json({ error: result.error });
  }
  res.json({ task: result.task });
});

router.delete('/:id', validateId, (req, res) => {
  const deleted = taskService.deleteTask(req.params.id);
  if (!deleted) {
    return res.status(404).json({ error: 'Task not found' });
  }
  res.status(204).send();
});

router.post('/bulk-status', (req, res) => {
  const { ids, status } = req.body;
  if (!ids || !Array.isArray(ids) || !status) {
    return res.status(400).json({ error: 'ids (array) and status are required' });
  }
  const results = taskService.bulkUpdateStatus(ids, status);
  res.json({ results });
});

router.post('/import', (req, res) => {
  try {
    const jsonString = JSON.stringify(req.body.tasks);
    const result = taskService.importTasks(jsonString);
    res.json(result);
  } catch (err) {
    res.json({ imported: [], count: 0 });
  }
});

router.get('/export/all', (req, res) => {
  const data = taskService.exportTasks();
  res.setHeader('Content-Type', 'application/json');
  res.send(data);
});

module.exports = router;
