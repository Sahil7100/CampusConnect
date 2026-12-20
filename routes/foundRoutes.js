import express from 'express';
import {
  createFoundItem,
  getFoundItems,
  getFoundItemById,
  updateFoundItem,
  deleteFoundItem,
  getMyFoundItems,
} from '../controllers/foundController.js';
import { protect } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

router.get('/my', protect, getMyFoundItems);
router.route('/').get(getFoundItems).post(protect, upload.single('image'), createFoundItem);
router
  .route('/:id')
  .get(getFoundItemById)
  .put(protect, upload.single('image'), updateFoundItem)
  .delete(protect, deleteFoundItem);

export default router;
