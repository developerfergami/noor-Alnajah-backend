import http from 'http';
import express from 'express';
import { bootstrap } from './index.js';

const app = express();
const port = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await bootstrap(app);
    http.createServer(app).listen(port, () => {
      console.log(`🚀 HTTP Server running on http://localhost:${port}`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error.message);
    process.exit(1);
  }
};

startServer();
