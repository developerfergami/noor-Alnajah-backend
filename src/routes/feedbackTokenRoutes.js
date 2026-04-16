import express from 'express';
import protect from '../auth/authMiddleware.js';
import feedbackTokenController from '../controllers/feedbackTokenController.js';

const router = express.Router();

router.post('/generate', protect, feedbackTokenController.generateToken);
router.get('/', protect, feedbackTokenController.getAllTokens);
router.get('/validate/:token', feedbackTokenController.validateToken);
router.patch(
  '/:id/invalidate',
  protect,
  feedbackTokenController.invalidateToken
);
router.delete('/:id', protect, feedbackTokenController.deleteToken);

export default router;
