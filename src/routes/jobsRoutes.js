import express from 'express';
import protect from '../auth/authMiddleware.js';
import protectAdmin from '../middleware/protectAdmin.js';
import jobController from '../controllers/jobController.js';

const router = express.Router();

router
  .route('/')
  .get(jobController.getAll)
  .post(protect, protectAdmin, jobController.createOne);

router
  .route('/:id')
  .get(jobController.getOne)
  .patch(protect, protectAdmin, jobController.updateOne)
  .delete(protect, protectAdmin, jobController.deleteOne);

export default router;
