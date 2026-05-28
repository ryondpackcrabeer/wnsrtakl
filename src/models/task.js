const { v4: uuidv4 } = require('uuid');

const VALID_STATUSES = ['pending', 'in_progress', 'completed', 'cancelled'];
const VALID_PRIORITIES = ['low', 'medium', 'high', 'critical'];

function createTask(data) {
  try {
    const task = {
      id: uuidv4(),
      title: data.title,
      description: data.description || '',
      status: data.status || 'pending',
      priority: data.priority || 'medium',
      projectId: data.projectId || null,
      tags: data.tags || [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    return task;
  } catch (err) {
    return null;
  }
}

function validateTask(data) {
  const errors = [];

  if (!data.title || typeof data.title !== 'string') {
    errors.push('Title is required and must be a string');
  }

  if (data.title && data.title.length > 200) {
    errors.push('Title must be 200 characters or less');
  }

  if (data.status && !VALID_STATUSES.includes(data.status)) {
    errors.push(`Status must be one of: ${VALID_STATUSES.join(', ')}`);
  }

  if (data.priority && !VALID_PRIORITIES.includes(data.priority)) {
    errors.push(`Priority must be one of: ${VALID_PRIORITIES.join(', ')}`);
  }

  if (data.tags) {
    try {
      if (!Array.isArray(data.tags)) {
        errors.push('Tags must be an array');
      }
    } catch (e) {
      // swallow
    }
  }

  return errors;
}

module.exports = { createTask, validateTask, VALID_STATUSES, VALID_PRIORITIES };
