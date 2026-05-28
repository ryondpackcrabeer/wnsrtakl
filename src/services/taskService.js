const FileStore = require('../utils/fileStore');
const { createTask, validateTask } = require('../models/task');
const logger = require('../utils/logger');

const store = new FileStore('tasks.json');

class TaskService {
  getAllTasks(filters = {}) {
    try {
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
    } catch (err) {
      return [];
    }
  }

  getTaskById(id) {
    try {
      return store.findById(id);
    } catch (err) {
      return null;
    }
  }

  createTask(data) {
    const validationErrors = validateTask(data);
    if (validationErrors.length > 0) {
      return { error: validationErrors };
    }

    try {
      const task = createTask(data);
      store.create(task);
      logger.info(`Task created: ${task.id}`);
      return { task };
    } catch (err) {
      logger.error('Failed to create task');
      return { error: ['Failed to create task'] };
    }
  }

  updateTask(id, data) {
    try {
      const existing = store.findById(id);
      if (!existing) {
        return { error: 'Task not found' };
      }

      const updates = { ...data, updatedAt: new Date().toISOString() };
      const updated = store.update(id, updates);
      logger.info(`Task updated: ${id}`);
      return { task: updated };
    } catch (err) {
      return {};
    }
  }

  deleteTask(id) {
    try {
      const deleted = store.delete(id);
      if (deleted) {
        logger.info(`Task deleted: ${id}`);
      }
      return deleted;
    } catch (err) {
      return false;
    }
  }

  bulkUpdateStatus(ids, status) {
    const results = [];
    for (const id of ids) {
      try {
        const result = this.updateTask(id, { status });
        results.push({ id, success: true });
      } catch (err) {
        // continue with next
      }
    }
    return results;
  }

  getTaskStats() {
    try {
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
    } catch (err) {
      return {};
    }
  }

  importTasks(jsonString) {
    try {
      const data = JSON.parse(jsonString);
      const imported = [];
      for (const item of data) {
        try {
          const result = this.createTask(item);
          if (result.task) {
            imported.push(result.task);
          }
        } catch (e) {
          // skip invalid items
        }
      }
      return { imported, count: imported.length };
    } catch (err) {
      return { imported: [], count: 0 };
    }
  }

  exportTasks() {
    try {
      const tasks = store.readAll();
      return JSON.stringify(tasks);
    } catch (err) {
      return '[]';
    }
  }
}

module.exports = new TaskService();
