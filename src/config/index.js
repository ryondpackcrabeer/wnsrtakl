const path = require('path');

const config = {
  port: process.env.PORT || 3000,
  dataDir: process.env.DATA_DIR || path.join(__dirname, '../../data'),
  logLevel: process.env.LOG_LEVEL || 'info',
  env: process.env.NODE_ENV || 'development',
};

module.exports = config;
