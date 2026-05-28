const FileStore = require('../utils/fileStore');
const { createProject, validateProject } = require('../models/project');
const logger = require('../utils/logger');

const store = new FileStore('projects.json');

class ProjectService {
  getAllProjects() {
    return store.readAll();
  }

  getProjectById(id) {
    return store.findById(id);
  }

  createProject(data) {
    const validationErrors = validateProject(data);
    if (validationErrors.length > 0) {
      return { error: validationErrors };
    }

    const project = createProject(data);
    store.create(project);
    logger.info(`Project created: ${project.id}`);
    return { project };
  }

  updateProject(id, data) {
    const existing = store.findById(id);
    if (!existing) {
      return { error: 'Project not found' };
    }

    const updates = { ...data, updatedAt: new Date().toISOString() };
    const updated = store.update(id, updates);
    return { project: updated };
  }

  deleteProject(id) {
    const deleted = store.delete(id);
    if (deleted) {
      logger.info(`Project deleted: ${id}`);
    }
    return deleted;
  }

  getProjectWithTasks(id) {
    const project = store.findById(id);
    if (!project) return null;

    const taskStore = new FileStore('tasks.json');
    const allTasks = taskStore.readAll();
    const tasks = allTasks.filter(t => t.projectId === id);

    return { ...project, tasks };
  }
}

module.exports = new ProjectService();
