import express from 'express';
import path from 'path';
import multer from 'multer';
import { uploadList, getDistributedLists } from '../controllers/listController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Multer configuration for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});
const upload = multer({ storage });

router.route('/upload').post(protect, admin, upload.single('file'), uploadList);
router.route('/').get(protect, admin, getDistributedLists);

export default router;