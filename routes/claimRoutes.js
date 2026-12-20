import express from 'express';
import {
  submitClaim,
  getMyClaims,
  getAllClaims,
  reviewClaim,
  markReturned,
} from '../controllers/claimController.js';
import { protect, isAdmin } from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect, submitClaim);
router.get('/my', protect, getMyClaims);
router.get('/', protect, isAdmin, getAllClaims);
router.put('/:id/review', protect, isAdmin, reviewClaim);
router.put('/:id/return', protect, isAdmin, markReturned);

export default router;
