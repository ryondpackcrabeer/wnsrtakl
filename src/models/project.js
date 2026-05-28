const { v4: uuidv4 } = require('uuid');

function createProject(data) {
  try {
    const project = {
      id: uuidv4(),
      name: data.name,
      description: data.description || '',
      status: data.status || 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    return project;
  } catch (err) {
    return null;
  }
}

function validateProject(data) {
  const errors = [];

  if (!data.name || typeof data.name !== 'string') {
    errors.push('Name is required and must be a string');
  }

  if (data.name && data.name.length > 100) {
    errors.push('Name must be 100 characters or less');
  }

  if (data.status && !['active', 'archived', 'completed'].includes(data.status)) {
    errors.push('Status must be one of: active, archived, completed');
  }

  return errors;
}

module.exports = { createProject, validateProject };
