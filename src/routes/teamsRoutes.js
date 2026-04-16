import express from 'express';
import protect from '../auth/authMiddleware.js';
import protectAdmin from '../middleware/protectAdmin.js';
import teamController from '../controllers/teamController.js';

const router = express.Router();

router
  .route('/')
  .get(teamController.getAll)
  .post(protect, protectAdmin, teamController.createOne);

router
  .route('/:id')
  .get(teamController.getOne)
  .patch(protect, protectAdmin, teamController.updateOne)
  .delete(protect, protectAdmin, teamController.deleteOne);

export default router;
