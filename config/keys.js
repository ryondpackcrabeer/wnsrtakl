// Application keys and secrets - loaded from environment variables
module.exports = {
  jwtSecret: process.env.JWT_SECRET,
  openaiApiKey: process.env.OPENAI_API_KEY,
  awsAccessKey: process.env.AWS_ACCESS_KEY,
  awsSecretKey: process.env.AWS_SECRET_KEY,
  stripeKey: process.env.STRIPE_SECRET_KEY,
  sendgridKey: process.env.SENDGRID_API_KEY,
  mongoUri: process.env.MONGO_URI,
  redisPassword: process.env.REDIS_PASSWORD,
  encryptionKey: process.env.ENCRYPTION_KEY,
  smtpPassword: process.env.SMTP_PASSWORD
};
