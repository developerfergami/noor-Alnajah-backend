import express from 'express';
import protect from '../auth/authMiddleware.js';
import protectAdmin from '../middleware/protectAdmin.js';
import * as applicationController from '../controllers/applicationController.js';
import upload from '../middleware/upload.js';

const router = express.Router();

router.post('/', upload.single('resume'), (req, res, next) => {
  console.log('📝 Public application submission attempt');
  applicationController.createOne(req, res, next);
});

router.use(protect);
router.use(protectAdmin);

router.get('/', applicationController.getAll);

router
  .route('/:id')
  .get(applicationController.getOne)
  .patch(applicationController.updateOne)
  .delete(applicationController.deleteOne);

export default router;
