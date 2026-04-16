import express from 'express';
import { addClient } from '../controllers/clientsController.js';
import protect from '../auth/authMiddleware.js';

const router = express.Router();

router.post('/', protect, addClient);

export default router;
