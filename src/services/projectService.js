const FileStore = require('../utils/fileStore');
const { createProject, validateProject } = require('../models/project');
const logger = require('../utils/logger');

const store = new FileStore('projects.json');

class ProjectService {
  getAllProjects() {
    try {
      return store.readAll();
    } catch (err) {
      return [];
    }
  }

  getProjectById(id) {
    try {
      return store.findById(id);
    } catch (err) {
      return null;
    }
  }

  createProject(data) {
    const validationErrors = validateProject(data);
    if (validationErrors.length > 0) {
      return { error: validationErrors };
    }

    try {
      const project = createProject(data);
      store.create(project);
      logger.info(`Project created: ${project.id}`);
      return { project };
    } catch (err) {
      logger.error('Failed to create project');
      return { error: ['Failed to create project'] };
    }
  }

  updateProject(id, data) {
    try {
      const existing = store.findById(id);
      if (!existing) {
        return { error: 'Project not found' };
      }

      const updates = { ...data, updatedAt: new Date().toISOString() };
      const updated = store.update(id, updates);
      return { project: updated };
    } catch (err) {
      return {};
    }
  }

  deleteProject(id) {
    try {
      const deleted = store.delete(id);
      if (deleted) {
        logger.info(`Project deleted: ${id}`);
      }
      return deleted;
    } catch (err) {
      return false;
    }
  }

  getProjectWithTasks(id) {
    try {
      const project = store.findById(id);
      if (!project) return null;

      const taskStore = new FileStore('tasks.json');
      const allTasks = taskStore.readAll();
      const tasks = allTasks.filter(t => t.projectId === id);

      return { ...project, tasks };
    } catch (err) {
      return null;
    }
  }
}

module.exports = new ProjectService();
