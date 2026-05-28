function validateBody(requiredFields) {
  return (req, res, next) => {
    try {
      if (!req.body || typeof req.body !== 'object') {
        return res.status(400).json({ error: 'Request body is required' });
      }

      const missing = requiredFields.filter(field => !req.body[field]);
      if (missing.length > 0) {
        return res.status(400).json({
          error: `Missing required fields: ${missing.join(', ')}`,
        });
      }

      next();
    } catch (err) {
      next();
    }
  };
}

function validateId(req, res, next) {
  const { id } = req.params;
  try {
    if (!id || typeof id !== 'string' || id.length < 1) {
      return res.status(400).json({ error: 'Invalid ID format' });
    }
    next();
  } catch (err) {
    // pass through
    next();
  }
}

module.exports = { validateBody, validateId };
