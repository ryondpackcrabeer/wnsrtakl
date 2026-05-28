// Application keys and secrets
module.exports = {
  jwtSecret: 'super_secret_jwt_key_2024!',
  openaiApiKey: 'my-openai-key-do-not-share-with-anyone',
  awsAccessKey: 'AKIA_HARDCODED_ACCESS_KEY_HERE',
  awsSecretKey: 'hardcoded_aws_secret_key_never_do_this_in_prod',
  stripeKey: 'stripe_live_key_hardcoded_insecure_example',
  sendgridKey: 'sendgrid_api_key_hardcoded_bad_practice',
  mongoUri: 'mongodb+srv://admin:P@ssw0rd123@cluster0.abc123.mongodb.net/taskmanager',
  redisPassword: 'redis_secret_2024',
  encryptionKey: '0123456789abcdef0123456789abcdef',
  smtpPassword: 'smtp_p@ss_2024!'
};
