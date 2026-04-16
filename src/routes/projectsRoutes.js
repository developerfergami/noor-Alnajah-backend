import express from 'express';
import protect from '../auth/authMiddleware.js';
import protectAdmin from '../middleware/protectAdmin.js';
import projectController from '../controllers/projectController.js';

const router = express.Router();

router
  .route('/')
  .get(projectController.getAll)
  .post(protect, protectAdmin, projectController.createOne);

router
  .route('/:id')
  .get(projectController.getOne)
  .patch(protect, protectAdmin, projectController.updateOne)
  .delete(protect, protectAdmin, projectController.deleteOne);

export default router;
