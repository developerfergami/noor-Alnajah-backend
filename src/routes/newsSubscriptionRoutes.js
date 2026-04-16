import express from 'express';
import protect from '../auth/authMiddleware.js';
import protectAdmin from '../middleware/protectAdmin.js';
import newsSubscriptionController, {
  subscribeNews,
} from '../controllers/newsSubscriptionController.js';

const router = express.Router();

router
  .route('/')
  .get(protect, protectAdmin, newsSubscriptionController.getAll)
  .post(subscribeNews);

router
  .route('/:id')
  .get(protect, protectAdmin, newsSubscriptionController.getOne)
  .patch(protect, protectAdmin, newsSubscriptionController.updateOne)
  .delete(protect, protectAdmin, newsSubscriptionController.deleteOne);

export default router;
