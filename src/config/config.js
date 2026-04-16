import dotenv from 'dotenv';

dotenv.config();

const config = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',

  mongoUri: process.env.MONGO_URI,

  jwtSecret: process.env.JWT_SECRET || 'super-secret-key-change-me',
  jwtExpire: process.env.JWT_EXPIRE || '15m',

  refreshSecret: process.env.REFRESH_SECRET || 'even-more-secret-key-change-me',
  refreshExpire: process.env.REFRESH_EXPIRE || '7d',

  cookieExpire: process.env.COOKIE_EXPIRE || 7,

  corsOrigin: process.env.CORS_ORIGIN || '*',

  morganFormat: process.env.MORGAN_FORMAT || 'dev',
};

if (config.nodeEnv === 'production') {
  if (!process.env.JWT_SECRET || !process.env.REFRESH_SECRET) {
    console.warn(
      '⚠️ WARNING: JWT_SECRET or REFRESH_SECRET is missing in production!'
    );
  }
  if (!process.env.MONGO_URI) {
    console.error('❌ ERROR: MONGO_URI is required in production!');
  }
}

export default config;
