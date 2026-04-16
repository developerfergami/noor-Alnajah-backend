import express from 'express';
import protect from '../auth/authMiddleware.js';
import protectAdmin from '../middleware/protectAdmin.js';
import testimonialController from '../controllers/testimonialController.js';

const router = express.Router();

router
  .route('/')
  .get(testimonialController.getAll)
  .post(testimonialController.createOne);

router
  .route('/:id')
  .get(testimonialController.getOne)
  .patch(protect, protectAdmin, testimonialController.updateOne)
  .delete(protect, protectAdmin, testimonialController.deleteOne);

export default router;
