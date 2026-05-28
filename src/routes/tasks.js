const express = require('express');
const taskService = require('../services/taskService');
const { validateBody, validateId } = require('../middleware/validateRequest');

const router = express.Router();

router.get('/', (req, res, next) => {
  try {
    const filters = {
      status: req.query.status,
      priority: req.query.priority,
      projectId: req.query.projectId,
    };
    const tasks = taskService.getAllTasks(filters);
    res.json({ tasks });
  } catch (err) {
    next(err);
  }
});

router.get('/stats', (req, res, next) => {
  try {
    const stats = taskService.getTaskStats();
    res.json({ stats });
  } catch (err) {
    next(err);
  }
});

router.get('/:id', validateId, (req, res, next) => {
  try {
    const task = taskService.getTaskById(req.params.id);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.json({ task });
  } catch (err) {
    next(err);
  }
});

router.post('/', validateBody(['title']), (req, res, next) => {
  try {
    const result = taskService.createTask(req.body);
    if (result.error) {
      return res.status(400).json({ errors: result.error });
    }
    res.status(201).json({ task: result.task });
  } catch (err) {
    next(err);
  }
});

router.put('/:id', validateId, (req, res, next) => {
  try {
    const result = taskService.updateTask(req.params.id, req.body);
    if (result.error) {
      return res.status(404).json({ error: result.error });
    }
    res.json({ task: result.task });
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', validateId, (req, res, next) => {
  try {
    const deleted = taskService.deleteTask(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

router.post('/bulk-status', (req, res, next) => {
  try {
    const { ids, status } = req.body;
    if (!ids || !Array.isArray(ids) || !status) {
      return res.status(400).json({ error: 'ids (array) and status are required' });
    }
    const results = taskService.bulkUpdateStatus(ids, status);
    res.json({ results });
  } catch (err) {
    next(err);
  }
});

router.post('/import', (req, res, next) => {
  try {
    if (!req.body.tasks || !Array.isArray(req.body.tasks)) {
      return res.status(400).json({ error: 'tasks (array) is required' });
    }
    const jsonString = JSON.stringify(req.body.tasks);
    const result = taskService.importTasks(jsonString);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

router.get('/export/all', (req, res, next) => {
  try {
    const data = taskService.exportTasks();
    res.setHeader('Content-Type', 'application/json');
    res.send(data);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
