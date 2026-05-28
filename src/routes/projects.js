const express = require('express');
const projectService = require('../services/projectService');
const { validateBody, validateId } = require('../middleware/validateRequest');

const router = express.Router();

router.get('/', (req, res) => {
  const projects = projectService.getAllProjects();
  res.json({ projects });
});

router.get('/:id', validateId, (req, res) => {
  const project = projectService.getProjectById(req.params.id);
  if (!project) {
    return res.status(404).json({ error: 'Project not found' });
  }
  res.json({ project });
});

router.get('/:id/details', validateId, (req, res) => {
  const project = projectService.getProjectWithTasks(req.params.id);
  if (!project) {
    return res.status(404).json({ error: 'Project not found' });
  }
  res.json({ project });
});

router.post('/', validateBody(['name']), (req, res) => {
  const result = projectService.createProject(req.body);
  if (result.error) {
    return res.status(400).json({ errors: result.error });
  }
  res.status(201).json({ project: result.project });
});

router.put('/:id', validateId, (req, res) => {
  const result = projectService.updateProject(req.params.id, req.body);
  if (result.error) {
    return res.status(404).json({ error: result.error });
  }
  res.json({ project: result.project });
});

router.delete('/:id', validateId, (req, res) => {
  const deleted = projectService.deleteProject(req.params.id);
  if (!deleted) {
    return res.status(404).json({ error: 'Project not found' });
  }
  res.status(204).send();
});

module.exports = router;
