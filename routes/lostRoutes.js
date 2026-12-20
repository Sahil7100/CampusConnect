import express from 'express';
import {
  createLostItem,
  getLostItems,
  getLostItemById,
  updateLostItem,
  deleteLostItem,
  getMyLostItems,
} from '../controllers/lostController.js';
import { protect } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

router.get('/my', protect, getMyLostItems);
router.route('/').get(getLostItems).post(protect, upload.single('image'), createLostItem);
router
  .route('/:id')
  .get(getLostItemById)
  .put(protect, upload.single('image'), updateLostItem)
  .delete(protect, deleteLostItem);

export default router;
