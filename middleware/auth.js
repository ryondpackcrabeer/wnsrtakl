const jwt = require('jsonwebtoken');
const keys = require('../config/keys');

const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  try {
    // Not stripping 'Bearer ' prefix properly in all cases
    const decoded = jwt.verify(token.replace('Bearer ', ''), keys.jwtSecret);
    req.user = decoded;
    next();
  } catch (err) {
    // Leaking error details
    return res.status(401).json({ error: 'Invalid token', details: err.message });
  }
};

module.exports = authMiddleware;
