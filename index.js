import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';

import config from './src/config/config.js';
import connectDB from './src/config/db.js';
import authRoutes from './src/routes/authRoutes.js';
import blogsRoutes from './src/routes/blogsRoutes.js';
import testimonialsRoutes from './src/routes/testimonialsRoutes.js';
import servicesRoutes from './src/routes/servicesRoutes.js';
import projectsRoutes from './src/routes/projectsRoutes.js';
import teamsRoutes from './src/routes/teamsRoutes.js';
import jobsRoutes from './src/routes/jobsRoutes.js';
import applicationsRoutes from './src/routes/applicationsRoutes.js';
import inquiriesRoutes from './src/routes/inquiriesRoutes.js';
import newsSubscriptionRoutes from './src/routes/newsSubscriptionRoutes.js';
import settingsRoutes from './src/routes/settingsRoutes.js';
import feedbackRoutes from './src/routes/feedbackTokenRoutes.js';
import uploadRoutes from './src/routes/uploadRoutes.js';
import clientsRoutes from './src/routes/clientsRoutes.js';
import globalErrorHandler from './src/middleware/errorHandler.js';

export const bootstrap = async (app, options = {}) => {
  await connectDB();

  // API responses should not be cached (prevents 304 on auth/me etc.)
  app.set('etag', false);

  app.use(express.json({ limit: '10kb' }));
  app.use(cookieParser());
  app.use('/uploads', express.static('uploads'));
  app.use(morgan(options.morganFormat || config.morganFormat));

  app.use('/api', (req, res, next) => {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Pragma', 'no-cache');
    next();
  });

  const allowedOrigins = [
    process.env.CLIENT_URL,
    'http://localhost:5173',
    'http://127.0.0.1:5173',
  ].filter(Boolean);

  app.use(
    cors({
      origin: (origin, callback) => {
        // Allow non-browser clients (no Origin header)
        if (!origin) return callback(null, true);
        if (allowedOrigins.includes(origin)) return callback(null, true);
        return callback(new Error(`CORS blocked for origin: ${origin}`));
      },
      credentials: true,
    })
  );

  app.use('/api/v1/auth', authRoutes);
  app.use('/api/v1/feedback-tokens', feedbackRoutes);
  app.use('/api/v1/blogs', blogsRoutes);
  app.use('/api/v1/testimonials', testimonialsRoutes);
  app.use('/api/v1/services', servicesRoutes);
  app.use('/api/v1/projects', projectsRoutes);
  app.use('/api/v1/teams', teamsRoutes);
  app.use('/api/v1/jobs', jobsRoutes);
  app.use('/api/v1/applications', applicationsRoutes);
  app.use('/api/v1/inquiries', inquiriesRoutes);
  app.use('/api/v1/news-subscription', newsSubscriptionRoutes);
  app.use('/api/v1/clients', clientsRoutes);

  app.use('/api/v1/settings', settingsRoutes);
  app.use('/api/v1/uploads', uploadRoutes);

  app.use(globalErrorHandler);

  console.log('🛡️ Auth Engine: System Bootstrapped Successfully.');
};

export { default as factory } from './src/crud/factory.js';
export { default as ApiResponse } from './src/utils/ApiResponse.js';
export { default as protect } from './src/auth/authMiddleware.js';
