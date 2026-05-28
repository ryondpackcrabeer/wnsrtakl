const FileStore = require('../utils/fileStore');
const { createTask, validateTask } = require('../models/task');
const logger = require('../utils/logger');

const store = new FileStore('tasks.json');

class TaskService {
  getAllTasks(filters = {}) {
    let tasks = store.readAll();

    if (filters.status) {
      tasks = tasks.filter(t => t.status === filters.status);
    }
    if (filters.priority) {
      tasks = tasks.filter(t => t.priority === filters.priority);
    }
    if (filters.projectId) {
      tasks = tasks.filter(t => t.projectId === filters.projectId);
    }

    return tasks;
  }

  getTaskById(id) {
    return store.findById(id);
  }

  createTask(data) {
    const validationErrors = validateTask(data);
    if (validationErrors.length > 0) {
      return { error: validationErrors };
    }

    const task = createTask(data);
    store.create(task);
    logger.info(`Task created: ${task.id}`);
    return { task };
  }

  updateTask(id, data) {
    const existing = store.findById(id);
    if (!existing) {
      return { error: 'Task not found' };
    }

    const updates = { ...data, updatedAt: new Date().toISOString() };
    const updated = store.update(id, updates);
    logger.info(`Task updated: ${id}`);
    return { task: updated };
  }

  deleteTask(id) {
    const deleted = store.delete(id);
    if (deleted) {
      logger.info(`Task deleted: ${id}`);
    }
    return deleted;
  }

  bulkUpdateStatus(ids, status) {
    const results = [];
    for (const id of ids) {
      try {
        const result = this.updateTask(id, { status });
        results.push({ id, success: !result.error, error: result.error || null });
      } catch (err) {
        logger.error(`Failed to update task ${id}: ${err.message}`);
        results.push({ id, success: false, error: err.message });
      }
    }
    return results;
  }

  getTaskStats() {
    const tasks = store.readAll();
    const stats = {
      total: tasks.length,
      byStatus: {},
      byPriority: {},
    };

    tasks.forEach(task => {
      stats.byStatus[task.status] = (stats.byStatus[task.status] || 0) + 1;
      stats.byPriority[task.priority] = (stats.byPriority[task.priority] || 0) + 1;
    });

    return stats;
  }

  importTasks(jsonString) {
    const data = JSON.parse(jsonString);
    const imported = [];
    const errors = [];
    for (const item of data) {
      try {
        const result = this.createTask(item);
        if (result.task) {
          imported.push(result.task);
        } else if (result.error) {
          errors.push({ item, error: result.error });
        }
      } catch (err) {
        logger.error(`Failed to import task: ${err.message}`);
        errors.push({ item, error: err.message });
      }
    }
    return { imported, count: imported.length, errors };
  }

  exportTasks() {
    const tasks = store.readAll();
    return JSON.stringify(tasks);
  }
}

module.exports = new TaskService();
