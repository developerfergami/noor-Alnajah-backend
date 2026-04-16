import express from 'express';
import protect from '../auth/authMiddleware.js';
import protectAdmin from '../middleware/protectAdmin.js';
import inquiryController, {
  checkClientByContact,
  updateInquiryStatus,
} from '../controllers/inquiryController.js';

const router = express.Router();

router.get('/check-client', protect, protectAdmin, checkClientByContact);

router
  .route('/')
  .get(protect, protectAdmin, inquiryController.getAll)
  .post(inquiryController.createOne);

router
  .route('/:id')
  .get(protect, protectAdmin, inquiryController.getOne)
  .put(protect, protectAdmin, updateInquiryStatus)
  .patch(protect, protectAdmin, inquiryController.updateOne)
  .delete(protect, protectAdmin, inquiryController.deleteOne);

export default router;
