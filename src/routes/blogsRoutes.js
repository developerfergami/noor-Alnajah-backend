import express from 'express';
import protect from '../auth/authMiddleware.js';
import protectAdmin from '../middleware/protectAdmin.js';
import blogController from '../controllers/blogController.js';

const router = express.Router();

router
  .route('/')
  .get(blogController.getAll)
  .post(protect, protectAdmin, blogController.createOne);

router
  .route('/:id')
  .get(blogController.getOne)
  .patch(protect, protectAdmin, blogController.updateOne)
  .delete(protect, protectAdmin, blogController.deleteOne);

export default router;
