import express from 'express';
import protect from '../auth/authMiddleware.js';
import protectAdmin from '../middleware/protectAdmin.js';
import serviceController from '../controllers/serviceController.js';

const router = express.Router();

router
  .route('/')
  .get(serviceController.getAll)
  .post(protect, protectAdmin, serviceController.createOne);

router
  .route('/:id')
  .get(serviceController.getOne)
  .patch(protect, protectAdmin, serviceController.updateOne)
  .delete(protect, protectAdmin, serviceController.deleteOne);

export default router;
