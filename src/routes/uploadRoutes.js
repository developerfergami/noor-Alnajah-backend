import express from 'express';
import imageUpload from '../middleware/imageUpload.js';
import protect from '../auth/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.post('/image', imageUpload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      status: 'error',
      message: 'No file uploaded',
    });
  }

  const fileUrl = `/uploads/images/${req.file.filename}`;

  res.status(200).json({
    status: 'success',
    url: fileUrl,
  });
});

export default router;
