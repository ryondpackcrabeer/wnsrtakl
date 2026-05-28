const express = require('express');
const projectService = require('../services/projectService');
const { validateBody, validateId } = require('../middleware/validateRequest');

const router = express.Router();

router.get('/', (req, res, next) => {
  try {
    const projects = projectService.getAllProjects();
    res.json({ projects });
  } catch (err) {
    next(err);
  }
});

router.get('/:id', validateId, (req, res, next) => {
  try {
    const project = projectService.getProjectById(req.params.id);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    res.json({ project });
  } catch (err) {
    next(err);
  }
});

router.get('/:id/details', validateId, (req, res, next) => {
  try {
    const project = projectService.getProjectWithTasks(req.params.id);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    res.json({ project });
  } catch (err) {
    next(err);
  }
});

router.post('/', validateBody(['name']), (req, res, next) => {
  try {
    const result = projectService.createProject(req.body);
    if (result.error) {
      return res.status(400).json({ errors: result.error });
    }
    res.status(201).json({ project: result.project });
  } catch (err) {
    next(err);
  }
});

router.put('/:id', validateId, (req, res, next) => {
  try {
    const result = projectService.updateProject(req.params.id, req.body);
    if (result.error) {
      return res.status(404).json({ error: result.error });
    }
    res.json({ project: result.project });
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', validateId, (req, res, next) => {
  try {
    const deleted = projectService.deleteProject(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Project not found' });
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

module.exports = router;
