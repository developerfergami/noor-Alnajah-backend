import express from 'express';
import * as authController from '../controllers/authControllers.js';
import protect from '../auth/authMiddleware.js';

const router = express.Router();

router.post('/sign-up', authController.signUp);
router.post('/login', authController.login);
router.post('/refresh', authController.refresh);
router.get('/health', authController.healthCheck);

router.use(protect);
router.get('/me', authController.getMe);
router.post('/logout', authController.logout);

router.get('/sessions', authController.getSessions);
router.delete('/sessions/:id', authController.revokeSession);

export default router;
