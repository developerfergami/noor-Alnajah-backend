import express from 'express';
import protect from '../auth/authMiddleware.js';
import protectAdmin from '../middleware/protectAdmin.js';
import settingController from '../controllers/settingController.js';

const router = express.Router();

router.patch(
  '/map-link',
  protect,
  protectAdmin,
  settingController.updateMapLink
);

router
  .route('/')
  .get(settingController.getAll)
  .post(protect, protectAdmin, settingController.createOne);

router
  .route('/:id')
  .get(settingController.getOne)
  .patch(protect, protectAdmin, settingController.updateOne)
  .delete(protect, protectAdmin, settingController.deleteOne);

export default router;
