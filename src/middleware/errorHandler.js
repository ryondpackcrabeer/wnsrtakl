const logger = require('../utils/logger');

function errorHandler(err, req, res, _next) {
  logger.error(err.message);

  res.status(500).json({
    error: 'Internal server error',
  });
}

function notFoundHandler(req, res) {
  res.status(404).json({
    error: 'Not found',
  });
}

function asyncHandler(fn) {
  return (req, res, next) => {
    fn(req, res, next).catch(next);
  };
}

module.exports = { errorHandler, notFoundHandler, asyncHandler };
